import type { RunState } from './budget.js'
import type { ChatRequest, ChatResponse, ModelSelection } from './contracts.js'
import type { LlmRuntime } from './llm-runtime.js'
import type { SessionRuntime } from './session-runtime.js'

export class ModelNotDispatchedError extends Error {
  constructor(message: string, readonly reason: 'request_limit' | 'amount_limit' | 'usage_unknown' | 'other_limit' | 'cancelled' | 'interrupted', cause?: unknown) {
    super(message, { cause })
    this.name = 'ModelNotDispatchedError'
  }
}

interface ModelDispatch {
  sessions: Pick<SessionRuntime, 'append' | 'flush'>
  llm: Pick<LlmRuntime, 'chat'>
  state: RunState
  requestId: string
  inputTokens: number
  model: ModelSelection
  modelLabel: string
  schemaDigest: string
  request: ChatRequest
  waitForPreparation?(work: () => Promise<void>): Promise<void>
  waitForModel?(work: () => Promise<ChatResponse>): Promise<ChatResponse>
}

export async function dispatchModelAttempt(input: ModelDispatch) {
  const { sessions, state, requestId, request } = input
  const { sessionId, taskId, runId } = state
  const dispatchScope = { sessionId, taskId, runId, requestId }
  sessions.append(sessionId, 'model/start', { taskId, runId, requestId, tracksDispatch: true, purpose: request.purpose,
    estimatedInputTokens: input.inputTokens, model: input.modelLabel, schemaDigest: input.schemaDigest }, state)
  state.counters.modelRequests++
  let invoked = false
  try {
    const flush = () => sessions.flush(sessionId)
    await (input.waitForPreparation ? input.waitForPreparation(flush) : flush())
    const invoke = () => input.llm.chat({ ...request, dispatchScope, dispatchBoundary: {
      prepare: async () => {
        request.signal?.throwIfAborted()
        sessions.append(sessionId, 'model/dispatch', { requestId }, state)
        await flush()
      },
      entered: () => { invoked = true },
    } }, input.model)
    request.signal?.throwIfAborted()
    return await (input.waitForModel ? input.waitForModel(invoke) : invoke())
  } catch (error) {
    if (invoked && !(error instanceof ModelNotDispatchedError)) throw error
    const rejected = error instanceof ModelNotDispatchedError ? error
      : new ModelNotDispatchedError('model request stopped before adapter invocation', request.signal?.aborted ? 'cancelled' : 'other_limit', error)
    state.counters.modelRequests--
    sessions.append(sessionId, 'model/rejected', { requestId, reason: rejected.reason }, state)
    throw rejected
  }
}
