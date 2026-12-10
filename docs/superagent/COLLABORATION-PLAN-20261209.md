# mini-DSH 多 Agent 协作开发方案

2026-12-09 初稿 · 2026-12-10 评审修订 · 架构提案。源码基线为 `main@384b5e5`，包版本为 `0.3.1`。面向维护 TypeScript / Cordis 本地编码 Harness 的开发者。[源码快照](https://github.com/BeforeLanding/mini-DSH/tree/384b5e5fd1a56992ddb64e1c3e8f088896c4ab28)

## 建议先做哪件事

**先修复跨波次交接与恢复，再补委派观测。** 当前派工按最近成功的 attempt 取摘要和 worker 原始提交。下游实际使用的是整合分支上的提交，且崩溃重放可能改变已记录的整合 SHA。首要验收是下游引用的实际提交属于其基线，即使中途冲突重试或恢复也能验证。只读委派优先降低结果解析失败和父 Agent 的重复读取成本，提示 A/B 实验留给未来重启真实模型对照时评估。[四臂实测](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/docs/superagent/RESULTS-20261108.md) · [交接实现](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/orchestrator.ts#L183) · [恢复实现](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/recovery.ts#L51)

推荐沿用一个用户任务负责人。单点修复由当前会话完成，能独立回答的问题交给只读子 Agent，写入范围与依赖清楚的任务进入显式 `orchestrate`。宿主继续持有写集、预算、整合顺序和验收权。下一轮的交付物是一套可离线验证的改进。项目在 11 月 23 日已收口第二批付费实验，模型效果仍是开放问题。[项目收口记录](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/PROGRESS.md)

## 当前 main 做到了哪一步

- **会话内的只读委派。** `MINI_DSH_DELEGATION=read-only` 暴露同步批次工具 `delegate_tasks`。主 Agent 先读取需要引用的文件，宿主绑定哈希。analyst、test_designer、reviewer 返回发现、证据和未解项。并发上限 2，每个任务累计最多 4 个子 Agent。编辑与执行检查归主 Agent。已有提示明确要求衡量成本，因此历史零调用有多种可能原因，包括夹具缺少独立调查问题。[工具入口](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/plugins/delegation.ts) · [输入输出及限制](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/core/delegation-contracts.ts)
- **可写的独立编排。** 文件计划或只读 planner 给出目标、依赖、写集和验收命令。宿主检查环、保护路径和同波次写集交叉。现有 `--mode auto` 在计划合法后按波次宽度选串行或并行。它在编排入口内部生效。`single` 仍逐子任务创建 attempt，与普通单 Agent 会话的开销不同。[计划判定](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/plan.ts) · [CLI](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/app/orchestrate-cli.ts)
- **隔离、恢复和验收。** 每个 worker 有自己的 worktree、会话和审批通道，接入同一个任务组预算。宿主收集实际 diff，按顺序整合，再在整合后的 head/tree 上运行验收。JSONL、Git 提交和产物引用支持恢复。未知副作用交给已有人工决策路径。worktree 划分 Git 写入空间，命令执行环境另由 runner 和现有策略控制。[worker](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/worker.ts) · [恢复](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/recovery.ts) · [验收](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/verifier.ts)
- **已有实验的解释边界。** 11 月 8 日实验为两类任务 × 四臂 × 两次重复。普通会话 S 与开放只读工具的 D 各通过 2/4。使用同一固定计划的并行 R 与串行 R-serial 各通过 4/4。前两臂少了一条重复人员的规格，缓存命中比例也明显不同，D 实际委派 0/4。单子任务上两种编排方式也有明显时延差。这批数据能验证执行通道，不能据此归因成功率、模型规划能力、成本或加速。ET-2 后续已将缺失条款补进根目标，旧批次仍按原条件解释。[结果与修订](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/docs/superagent/RESULTS-20261108.md) · [机器可读摘要](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/docs/samples/orchestration-four-arm-20261108.json)

## 七个一手案例如何影响设计

开源样本以 GitHub 显示至少 10,000 stars 为筛选门槛，并要求在协调、交接或恢复方面有可核查的实现或文档。以下为 2026-12-09 调研时仓库页面显示的约数。stars 衡量关注度，工程取舍依据是机制能否解决上面的项目问题。字节的开源实践同时计入项目样本和厂商样本。

1. **Anthropic Research · 把独立调查写成有边界的委托。** 主 Agent 将不同方向交给子 Agent，并规定目标、来源、工具和输出形式，再汇总证据。团队也报告高依赖编码任务较难获得研究类任务的并行收益。对 mini-DSH，先在 D 的任务里明确两个独立问题与各自证据，统计重复读取和有效发现。不要把 Research 的 token 倍数当成本项目的预算参数。[Anthropic 工程复盘](https://www.anthropic.com/engineering/multi-agent-research-system)
2. **OpenAI Agents SDK · 区分调用专家和转移会话。** manager 调用作为工具的专家后仍负责最终回答，handoff 则将当前对话交给新 Agent。mini-DSH 的只读复核需要主 Agent 继续编辑、复验和解释结果，适合前一种语义。是否开启可写编排留给明确的 CLI 入口，避免一次调查调用隐式取得写权限。[OpenAI 编排文档](https://openai.github.io/openai-agents-python/multi_agent/)
3. **字节跳动 DeerFlow · 86.3k stars · 委派结果需要验收。** 其子 Agent 模块按并行收益、专业能力或上下文隔离价值选择委派，由代码核对子任务声明与已记录工具结果，并处理迟到结果。mini-DSH 可将“worker 说做了什么”“宿主应用了什么”“哪棵树已验收”分别展示。其持久化批处理面向服务化场景，本项目已有本地单写者日志，迁移成本高于本轮收益。[仓库](https://github.com/bytedance/deer-flow) · [子 Agent 契约](https://github.com/bytedance/deer-flow/blob/main/backend/packages/harness/deerflow/subagents/AGENTS.md)
4. **美团 AIDE · 单主控按需委派。** AIDE 由主 Agent 保留需求口径、进度和已确认事项，专门能力或独立环境能抵消交接成本时才委派。平台状态与测试承担结果核验。在 mini-DSH，根目标中的公共行为条款要对每个执行方可见，worker 可报告疑点，宿主以当前整合版本裁决。AIDE 的业务审批点与数据平台相关，本项目沿用已有审批和冲突处理。[美团技术团队，§2.4、§3](https://tech.meituan.com/2026/12/03/Agent-AIDE-in-meituan.html)
5. **LangGraph · 46.0k stars · 让恢复状态可重建。** checkpointer 按 thread 保存图执行状态，用于中断和故障恢复。对 mini-DSH 的借鉴是从已落盘事实重建交接视图。现有 JSONL 已记录应用与整合事件，再引入图数据库或第二个调度运行时会产生两个权威状态源。[仓库](https://github.com/langchain-ai/langgraph) · [持久化说明](https://docs.langchain.com/oss/python/langgraph/persistence)
6. **CrewAI · 61.6k stars · 用有类型的流程状态触发后续步骤。** Flows 可对结构化状态做校验，再按条件流向后续步骤。对 mini-DSH，将下游所需的依赖 ID、提交、路径和证据状态放进一个宿主构造的结构，条件继续由 TypeScript 校验；实现范围集中在既有派工接口。[仓库](https://github.com/crewAIInc/crewAI) · [Flows 文档](https://docs.crewai.com/en/concepts/flows)
7. **MetaGPT · 71.6k stars · 用交付物约定上下游。** 软件团队 SOP 定义需求、数据结构、接口等中间产物和角色分工。可借鉴的是在有消费者时定义交付物。例如 report worker 需要上游函数的导出名、语义和已整合版本。单文件修复可直接交付补丁与测试，多设产品经理、架构师等常驻角色会增加模型轮次。[MetaGPT 项目说明](https://github.com/FoundationAgents/MetaGPT)

## 拟议的协作路径

### 1. 只读委派的适用条件与结果解析

普通会话直接处理明确的局部缺陷。有独立调查价值时，`contextRefs` 只提供父 Agent 已观察并经宿主验明的少量入口文件。例如接口兼容调查从公共导出入口出发，边界测试设计从代表性用例出发。子 Agent 用已有 `glob`、`grep`、`read_file` 分别追踪调用方或找相关测试，再返回有来源的摘要。这样可以把广泛阅读留在子会话。父 Agent 复读会影响修复的关键证据。reviewer 继续遵守候选锚点与版本校验。父 Agent 已读全量材料时，派发、等待和复核会放大成本。这一机制解释了一个潜在阻力，历史 0/4 调用无法归因到具体原因。[工具说明](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/plugins/delegation.ts) · [锚点与证据核验](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/core/delegation-runtime.ts)

`parseChildFindings` 目前直接解析裸 JSON，格式偏差或不匹配的哈希会让该子任务返回 `invalid_result`。本轮允许单个包住完整响应的 JSON 代码块，兼容无语言标记和 `json` 标记、LF 和 CRLF，保留裸 JSON。对原始响应先实施字节与 token 上限。拆除首尾围栏前确认块内部没有额外的独立围栏行，含缩进或行尾空白的围栏也计入，防止把相邻两块误判为一块。解析后继续执行原有字段、路径和当前文件哈希校验。带围栏外说明、多个代码块、错误 SHA 和过期证据均应被拒绝。同批其他合法子结果继续可用。同步更新 `delegation:usage` 和 `delegate_tasks` 的描述，说明父 Agent 提供少量已读入口锚点，子 Agent 用 `glob`、`grep`、`read_file` 扩展调查。测试继续核对默认关闭委派时的工具 schema 哈希。格式修复先走本地解析，无需追加模型请求。需要去掉 64 位哈希手抄时，可另行评估由宿主绑定子会话实际读取记录，先证明有足够的错误样本和可追溯的读取事件。[解析契约](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/core/delegation-contracts.ts) · [发布子结果](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/core/delegation-runtime.ts) · [默认工具清单测试](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/test/agent-capabilities.test.ts)

用户选择写入编排后，planner 或文件计划提供 DAG。合法计划中若只有一个 ready 节点，则串行推进。若同波有两个独立写集、清楚的接口和验收方式，则在现有预算许可下并行。若两个任务都要修改同一注册表，则计划校验拒绝该波次，改计划为先产生接口、后更新调用方，或交由单一 writer。**首版将选择理由显示给维护者，普通会话不会自动切换成多写入者。**

### 2. 让下游消费实际整合的版本

在现有 `WorkerAssignment.dependencies` 扩展宿主生成的依赖信息。输入取当前根的有效整合历史、子任务依赖和下游基线。以 `integration/applied.attemptId` 找到生产者，通过同一整合周期的完成记录确认结果可用，再生成下面的交接。source commit 是 worker 原提交，applied commit 是应用到整合分支后的提交，两者可能不同。下游读取文件以自身的 `baseCommit` 为准。worker 的自由文本仅作说明。[派工类型](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/worker.ts#L16) · [整合实现](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/integrator.ts)

```text
依赖 st-1 → 消费者 st-3                         示例字段，值来自本次运行
生产者       subtaskId、attemptId、sourceCommit
整合事实     integrationId、appliedCommit、消费者 baseCommit
读取提示     changedFiles、精简摘要、可选 resultRef
验收状态     待根验收，或引用该 head/tree 已落盘的检查结果
```

#### 崩溃恢复与提交身份

正常派工只使用已完成整合周期中的应用记录，确认周期 `head` 在消费者 `baseCommit` 的历史上，再确认实际应用的提交属于该周期。核对 `attemptId`、`sourceCommit` 与生产者的终态记录，绝不按最新成功 attempt 猜测。交接里的验收证据必须匹配被检查的 `head/tree`。更早版本的根验收结果可以作为历史记录展示。

`recoverOpenIntegration` 当前在重置整合 worktree 后逐条重新 cherry-pick，最后写入 `integration/finished`。提交者时间或父提交变化都可能改变重放 SHA，原 `integration/applied.commit` 仍留在旧日志。本轮优先直接恢复已记录的 Git 提交链。**先只读校验 Git 对象库，再操作 worktree。** 以 `integration/started.baseCommit` 为起点，按 `integration/applied` 顺序确认每个应用提交恰有一个父提交（`parents.length === 1`），其父提交须等于前一个应用提交或波次基线。逐条核对宿主绑定的 root、attempt、subtask 和 cherry-pick 来源。整条链通过后，才调用可能创建 worktree 的 `ensureIntegration`，并根据现场状态执行 `cherryPickAbort` 与重置。将受管整合 worktree 恢复到最后一个已记录提交，空链则回到波次基线，再写入实际 head/tree。这样保留已落盘的 SHA，也能撤掉仅写入 Git、尚未写入 JSONL 的尾部候选。对象缺失、父提交数量异常或链路不一致时，保留 worktree 现场并报告 `integrationId` 与可定位的 `attemptId`。采用已有对象也避免依赖单独固定 `GIT_COMMITTER_DATE` 的重放技巧。[整合写入顺序](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/integrator.ts) · [恢复流程](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/recovery.ts#L51)

历史上已完成重放的周期，按 `integration/started.baseCommit` 到已记录 `integration/finished.head` 的第一父链逐条匹配应用顺序、精确 trailer 值和 cherry-pick 来源，验证 head/tree 后再检查消费者基线的祖先关系。唯一匹配时使用链上的 SHA 并标注来自历史重放。模糊匹配、未整合或证据缺失时，暂停下游并保留 inspect 能力。历史事件原样保存，Git 仅用于核验日志指向的对象。为此加入两个崩溃点，分别覆盖至少一条 `integration/applied` 已落盘时和恢复已移动 worktree 但还未写 `integration/finished` 时。测试显式制造不同的提交者时间，覆盖历史漂移、匹配失败和二次恢复。

#### 报告有效性与冲突重跑

选用可选 `attempt/finished.reportValid: boolean`，同步更新 `contracts.ts`、`validation.ts`、`state.ts` 和 `inspect.ts`。正常完成时写入 worker 解析结果。通过恢复采纳提交但没有可信解析结果时省略该字段，旧日志同样显示为“未知”。`true` 配空摘要代表有效空报告，`false` 代表解析失败，缺字段代表无已落盘的判定。只有 `true` 的非空摘要进入下游提示。产物引用可供排查，折叠与恢复无需加载 artifact。结构有效的摘要依旧只是模型陈述。宿主对 diff、整合与测试分别判定，已有代码完成状态由各自证据决定。

用户选择 `rerun-serially` 时，为派工增加单独的冲突上下文。由 `integration/conflict`、对应的 `human/resolved` 和当前整合分支派生，包含被拒的 attempt、原始提交、冲突路径、重跑基线，以及在冲突点前已应用且改动路径重叠的候选提交。候选项可含多个，无法定位时保留冲突路径或日志中的未知标记。此信息独立于计划的 `dependsOn`，支持当前整合周期尚未关闭的情况。执行前确保候选提交是新基线的祖先。恢复时利用同一冲突与决策记录重建上下文，并将已决策重跑或跳过的旧候选排除在整合队列外。覆盖即时重跑、决策落盘后崩溃、重跑 attempt 已完成但还未整合三条路径，检查重跑基线、上下文一致且旧候选不再应用。[即时冲突处理](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/orchestrator.ts#L482) · [恢复决策](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/recovery.ts)

恢复对账须主动处理已落盘的 `conflict → rerun-serially` 决策。当前 `resolvePendingHumans` 跳过已响应请求，旧冲突 attempt 已结束，派工也依赖 `retry` 集合放行。如果冲突子任务尚未整合、没有更高 `epoch` 的后续 attempt、下一次 attempt 未超过 `maxAttemptsPerSubtask`，且本次恢复未显式要求跳过该子任务，将其自动加入 `retry`。若更高 `epoch` 的 attempt 已存在，由现有对账处理该 attempt。故障注入点放在 `human/resolved` 落盘后、下一条 `attempt/planned` 前。验收时直接执行无 `--retry` 的 `resume`，核对仅补派一个新 attempt、沿用已选重跑理由且旧候选未再整合，并覆盖新 attempt 已落盘后再次恢复的去重路径。[恢复对账](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/recovery.ts) · [派工准入](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/orchestrator.ts#L442)

`workerGuidance` 保留职责、写集纪律、工具约束和输出要求等静态规则。`renderAssignment` 一次渲染目标、子任务、写集、建议读取路径（`readHints`）、验收命令、共享说明、依赖和冲突上下文。裁剪时优先保留 ID、提交、路径与证据引用，将摘要放在之后。测试用非空 `readHints` 检查建议路径随派工传递，动态字段各出现一次，冻结布局下不同派工共享相同的静态指引。缓存收益留待真实模型数据检验。[现有 worker 提示](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/worker.ts#L71)

**现有夹具的例子。** 第一波 `st-1` 修 `normalizeName`、`st-2` 修 `uniqueById`，两者独立写入。第二波 `st-3` 在两个整合提交都可见的基线上实现 `describePeople`。`names` 对所有输入保序且保留重复 ID 的人员，`count` 才按 ID 去重。此公共条款已由 ET-2 补入目标。新验收故意注入一份“names 也去重”的上游摘要，要求宿主展示摘要来源、交接仍指向正确提交，最终隐藏检查能拒绝错误实现。这个例子把“交接到了正确代码”和“理解了正确需求”分别测出来。[夹具与校验器](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/scripts/orchestration-fixtures.ts)

### 3. 历史委派观测

`orchestrate inspect` 从既有编排事件展示 `plan/decision.reason`、每个波次的子任务和实际启动数。历史评测报告以 manifest 的 `runOrder` 和各目录 `run.json.runId` 对齐记录。冻结的 `orchestration-four-arm-v1` 只存组标识，由该版矩阵定义将 D 映射为配置开放只读委派。历史会话缺少发送给模型的工具清单，报告应标明“按协议推导”。未来协议可在 manifest 显式记录每组配置，并在需要时记录实际工具可用性。[四臂定义](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/scripts/eval-orchestrate.ts) · [现有报告](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/scripts/eval-orchestration-report.ts)

只读加载 `runs/<运行目录>/session/<sessionId>/events.jsonl` 中的父会话，扩展 `session-inspect.ts` 的验证后流式聚合。现有 trace 视图只保留尾部，采集走完整已验证事件流。每条指标保留可解释的事件来源。

- **配置暴露。** v1 由协议与组标识推导，未知协议或缺失配置时标为未知。
- **模型发起。** 在 `assistant/tool_calls` 统计 `delegate_tasks`，另记 `tool/start` 表示进入工具执行。发起后遇到预算或取消的 `skipped` 结果与执行后返回错误分别计数。
- **宿主建批。** 在同一父会话内，按事件信封的 `runId`、`assistant/tool_calls.seq === delegation/start.data.toolSequence` 和 `toolCallId` 精确匹配模型发起与建批。`tool/start` 和 `tool/result` 无 `toolSequence`，在同一 `runId` 内按调用 ID 与事件顺序配对。跳过的结果归到对应的模型调用，缺少 `tool/start` 的结果不能借用其他轮次的开始事件。缺少键或归属不明时标为缺证。有 `tool/start` 且对应结果 `isError=true`、状态 `completed`，同时无建批记录时，计为建批前错误。中断或未知结果单列。
- **有效子结果。** 按 `batchId` 和 `delegationId` 统计 `delegation/child-finish(status=completed)`。它代表当时通过运行时格式和哈希校验。失败、过期、取消、跳过和未知按各自状态计数。有效率以 `delegation/child-created` 所记录的已创建子 Agent 为分母，零分母显示不适用。

父日志缺失、会话映射歧义、尾部半行或运行缺少终态时，保留已确认的观测计数，并将该 run 标为缺证。汇总分别给出计划分母与日志完整的分母，只有完整记录才能支持“零调用”。报告只输出计数、运行标识和证据状态。冻结证据目录原样保留。复用原有分母、通过率和重评分结果，另以脚本事件覆盖未调用、发起后跳过、建批前错误、有效结果与损坏日志。[调用事件顺序](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/core/agent-loop-runtime.ts#L309) · [日志检查器](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/core/session-inspect.ts)

### 4. 预算、中断与降级

调度继续通过 `TaskGroupBudgetCoordinator` 预留和结算。额度不足时记录预算停止，保留已完成的交付物和未完成的子任务。只读子 Agent 返回后由父会话收敛。同步 worker 池在关闭日志前等待子任务收尾，`attempt/late` 目前只有协议与折叠定义，调度器尚未发射。恢复时复用已落盘的整合事实，涉及未知副作用时沿用现有 `resume` 决策。交接证据无法验证时，inspect 显示原始状态和阻塞原因。[预算账本](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/core/task-group-budget.ts) · [编排状态机](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/state.ts)

## 实施顺序与独立验收

以下为熟悉仓库的单人粗估，共 7–9 个开发日。优先交付前两项。进入实施时，将获采纳的契约写回 `docs/superagent/DEVELOPMENT.md`，任务和验证记录进入同目录的 TASKS 与 CHANGES。

1. **整合恢复与可靠交接，3–4 天。** 按可独立回退的行为拆提交。先改 `git.ts`、`recovery.ts` 及故障注入，验证已记账提交链的精确恢复和未记账尾部的处理。再更新交接解析与 worker 派工，验证正常两波及旧重放日志。最后补 `reportValid` 与冲突重跑上下文，各自覆盖旧记录、恢复和提示渲染。主验收为交接引用对应有效应用事件且属于消费者基线，已记账提交不重复应用，无可信依赖时不派发。
2. **决策与委派观测，1–2 天。** 更新 `src/orchestration/inspect.ts`、`src/core/session-inspect.ts` 与 `scripts/eval-orchestration-report.ts`。验收为旧四臂分母与判决一致，D 组 4 份完整父会话可重复得到 0 次发起、0 次进入执行、0 次建批，脚本用例能区分跳过、错误和缺证。核对采集前后冻结证据的哈希。
3. **加固只读结果格式与入口指引，1 天。** 修改 `delegation-contracts.ts` 与 `src/plugins/delegation.ts`。脚本模型覆盖裸 JSON、LF 与 CRLF 单一围栏、相邻两块拒绝、格式错误、超限、哈希误抄、过期证据和同批部分成功。验收以现有权限、锚点约束、预算及最终结果为准。模型实际使用率留给将来可能进行的真实模型对照。
4. **离线对照与发布判定，2 天。** 在 `scripts/{orchestration-fixtures,eval-orchestrate-arms,eval-orchestration-report}.ts` 用新协议装配冲突、只读多源调查和最小局部修复用例。计划级冲突用相交写集验证派发前拒绝。运行时冲突复用已有文件/目录碰撞思路，在计划校验允许的写集下制造实际 Git 整合冲突，覆盖串行重跑与恢复；共享注册表本身若两方声明同一路径，归入计划级拒绝用例。组合夹具注入误导摘要，验证真实上游提交仍能交接，隐藏验收仍能拒绝按错误摘要生成的实现。参考解、隐藏反例、证据归属和取消恢复可用脚本模型与临时 Git 仓库独立复验。

## 如何判断值得继续投入

- **按问题配对。** R 对 R-serial 使用同一目标、计划、基线、执行器与预算，仅改变并发上限。S 对 D 使用同一普通会话和输入，仅改变委派能力，按完整日志报告委派调用率并标注覆盖率。未来若重启真实模型评测，再考虑同一 D 配置下的提示版本对照及端到端 planner 实验，并单列 planner 的失败、时延和消耗。
- **先消除已知混杂。** 在新协议里统一执行器的 context layout、时钟策略、验收口径、审批策略和根预算，单独记录每 worker 的时间上限。预先登记必要条款并检查所有组可见。保留外部隐藏验收，隔离模型可见材料。固定同一批中的模型标识、夹具版本、运行顺序的随机种子，记录实际缓存命中；固定配置仍可能产生不同的缓存效果。
- **分开看正确性与代价。** 报告隐藏验收通过数 / 计划运行数，以及通过数 / 可评分数。单列基础设施错误、未启动和证据缺失。报告实际调用委派的运行数 / 开放工具的运行数，已验证结果数 / 已启动子任务数，冲突、过期引用、人工接管数。按任务列出配对总墙钟、provider tokens、请求数及价格口径，脚本模型的 token 或墙钟仅用于工程回归。
- **推广条件。** 离线阶段要求交接版本错配、越写集整合、恢复重复应用各为 0，隐藏反例全部被拒，并在过小任务上保有直接执行路径。满足这些条件可交付可选能力。要主张实际提速或改变默认路由，需另有同规格的真实模型配对数据，预登记最小有意义提升、成本上限和重复数，同时报告区间。当前项目维持零付费路线，因此默认值保持在已有证据支持的范围。

## 本次已核验

初稿基于已核对的远程源码快照。基线矩阵共有 16 项，装配通过，provider 请求为 0。基线报告从冻结证据重算 16 份记录，对照公开摘要和历史重评分，输出 `RESULT: PASS`。本次评审修订额外读取 D 组的 4 份父会话日志，每份都有 `run/finish`，`assistant/tool_calls` 中的委派发起、对应的 `tool/start`、建批及有效子结果均为 0。工具配置按 v1 协议推导。新增恢复和报告逻辑属于待实施方案。

```powershell
node dist/scripts/eval-orchestrate.js --validate-only
node dist/scripts/eval-orchestration-report.js --evidence-root '<历史 batch-01 证据目录>' --public-sample docs/samples/orchestration-four-arm-20261108.json
```

新检出先按仓库说明安装并执行 `pnpm build`。第二条命令需要历史原始证据目录，仓库内的公开摘要可用于核对汇总数据。实施变更后另跑 `pnpm check`、`pnpm lint`、`pnpm test` 及对应的离线演示。[仓库开发约定](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/AGENTS.md)
