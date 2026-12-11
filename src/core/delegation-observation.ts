import type { SessionEvent } from './contracts.js'
import type { ChildStatus } from './delegation-contracts.js'

const toolName = 'delegate_tasks'
const emptyChildOutcomes = (): Record<ChildStatus, number> => ({
  completed: 0, failed: 0, cancelled: 0, interrupted: 0, invalid_result: 0, skipped: 0, stale: 0,
})
interface PendingCall { name: string; seq: number; started: boolean; batched: boolean }

// The session parser already validates batch/child ownership. Keep only the metadata needed
// to link unsequenced tool events to the call that is currently pending in that run.
export class DelegationObservationCollector {
  #pending = new Map<string, Map<string, PendingCall>>()
  #counts = {
    proposed: 0, started: 0, skipped: 0, preBatchErrors: 0, unknownToolOutcomes: 0,
    batches: 0, childrenCreated: 0, childOutcomes: emptyChildOutcomes(),
  }
  #openBatches = 0
  #plannedChildren = 0
  #unfinishedCalls = 0
  #unmatchedEvents = 0

  observe(event: SessionEvent) {
    if (event.type === 'run/start') {
      this.#pending.set(event.data.state.runId, new Map())
      return
    }
    const calls = event.runId ? this.#pending.get(event.runId) : undefined
    switch (event.type) {
      case 'run/finish':
        this.#unfinishedCalls += this.#countUnfinished(calls)
        this.#pending.delete(event.data.state.runId)
        break
      case 'assistant/tool_calls':
        for (const { id, name } of event.data.toolCalls) {
          if (name === toolName) this.#counts.proposed++
          const prior = calls?.get(id)
          if (!calls || prior) {
            if (name === toolName || prior?.name === toolName) this.#unmatchedEvents++
            calls?.delete(id)
          } else {
            calls.set(id, { name, seq: event.seq, started: false, batched: false })
          }
        }
        break
      case 'tool/start':
      case 'tool/result': {
        const call = calls?.get(event.data.toolCallId)
        if (call?.name !== toolName && event.data.name !== toolName) {
          if (event.type === 'tool/result') calls?.delete(event.data.toolCallId)
          break
        }
        if (!call || call.name !== toolName || (event.data.name !== undefined && event.data.name !== toolName)) {
          this.#unmatchedEvents++
          break
        }
        if (event.type === 'tool/start') {
          if (call.started || event.data.runId !== event.runId) this.#unmatchedEvents++
          else { call.started = true; this.#counts.started++ }
          break
        }
        calls?.delete(event.data.toolCallId)
        if (event.data.status === 'skipped' && !call.batched) this.#counts.skipped++
        else if (event.data.status === 'unknown') this.#counts.unknownToolOutcomes++
        else if (event.data.status === 'completed' && call.started) {
          if (!call.batched && event.data.isError === true) this.#counts.preBatchErrors++
          else if (!call.batched) this.#unmatchedEvents++
        } else this.#unmatchedEvents++
        break
      }
      case 'delegation/start': {
        const call = calls?.get(event.data.toolCallId)
        if (!call?.started || call.batched || call.seq !== event.data.toolSequence || call.name !== toolName) this.#unmatchedEvents++
        else call.batched = true
        this.#counts.batches++
        this.#openBatches++
        this.#plannedChildren += event.data.children.length
        break
      }
      case 'delegation/child-created':
        this.#counts.childrenCreated++
        break
      case 'delegation/child-finish':
        this.#counts.childOutcomes[event.data.status]++
        break
      case 'delegation/finish':
        this.#openBatches--
        break
    }
  }

  #countUnfinished(calls: ReadonlyMap<string, PendingCall> | undefined) {
    return calls ? [...calls.values()].filter(call => call.name === toolName).length : 0
  }

  summary() {
    const unfinishedCalls = this.#unfinishedCalls + [...this.#pending.values()].reduce((sum, calls) => sum + this.#countUnfinished(calls), 0)
    const finishedChildren = Object.values(this.#counts.childOutcomes).reduce((sum, count) => sum + count, 0)
    return {
      ...this.#counts, unfinishedCalls, unmatchedEvents: this.#unmatchedEvents,
      openBatches: this.#openBatches, unknownChildren: this.#plannedChildren - finishedChildren,
    }
  }
}

export type DelegationObservation = ReturnType<DelegationObservationCollector['summary']>
