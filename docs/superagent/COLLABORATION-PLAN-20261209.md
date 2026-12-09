# mini-DSH 多 Agent 协作开发方案

2026-12-09 · 架构提案 · 基线为远程 `main@384b5e5`，包版本为 `0.3.1`。面向维护 TypeScript / Cordis 本地编码 Harness 的开发者。[源码快照](https://github.com/BeforeLanding/mini-DSH/tree/384b5e5fd1a56992ddb64e1c3e8f088896c4ab28)

## 建议先做哪件事

**第一项改动是让维护者能从一次运行回答三个问题：任务有没有委派、下游用的是哪次实际整合的改动、最终有哪些验收证据。** 现有运行时已经能并发写代码。眼下最影响取舍的是两个具体问题。第一，打开只读委派后，历史实验里 4 次都没调用工具。第二，跨波次派工已经传递摘要和提交号，但交接代码从成功 attempt 中取最近一次，整合日志另有实际应用的 attempt 和提交。把两者关联起来，维护者才能定位错误交接，随后才值得调整调度策略。[四臂实测](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/docs/superagent/RESULTS-20261108.md) · [交接实现](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/orchestrator.ts#L183) · [整合事件](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/contracts.ts)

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

### 1. 先观察选择，再引导委派

普通会话处理一个明确缺陷、一个可执行检查的任务。用户已开启只读委派且存在可独立回答、可给出来源的问题时，主 Agent 可调用现有工具。例如接口兼容调查与边界测试设计分别使用 analyst 和 test_designer，输入为已读取的路径、各自问题和输出要求。主 Agent 逐条复核证据，决定采用哪些结论。只读结果过期或证据不足时，将该问题保留为未解项，重新读取相关文件。

用户选择写入编排后，planner 或文件计划提供 DAG。合法计划中若只有一个 ready 节点，则串行推进。若同波有两个独立写集、清楚的接口和验收方式，则在现有预算许可下并行。若两个任务都要修改同一注册表，则计划校验拒绝该波次，改计划为先产生接口、后更新调用方，或交由单一 writer。**首版将选择理由显示给维护者，普通会话不会自动切换成多写入者。**

在 `orchestrate inspect` 展示已记录的 `plan/decision.reason`、波次和实际启动数。在 D 的评测报告中区分工具暴露、模型发起调用、宿主建批、有效子结果四步。可从工具列表、工具调用和 `delegation/*` 事件观察前三步，末步按完成并通过证据校验的子结果计。缺少历史字段标为“未知”。只要没有决策记录，就将未调用原因记为“未观测”；任务文本只用于人工分析。[现有 inspect](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/inspect.ts) · [只读运行时](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/core/delegation-runtime.ts)

### 2. 让下游消费实际整合的版本

在现有 `WorkerAssignment.dependencies` 扩展宿主生成的依赖信息。输入取当前根的有效整合历史、子任务依赖和下游基线。以 `integration/applied.attemptId` 找到生产者，通过同一整合周期的完成记录确认结果可用，再生成下面的交接。source commit 是 worker 原提交，applied commit 是应用到整合分支后的提交，两者可能不同。下游读取文件以自身的 `baseCommit` 为准。worker 的自由文本仅作说明。[派工类型](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/worker.ts#L16) · [整合实现](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/orchestration/integrator.ts)

```text
依赖 st-1 → 消费者 st-3                         示例字段，值来自本次运行
生产者       subtaskId、attemptId、sourceCommit
整合事实     integrationId、appliedCommit、消费者 baseCommit
读取提示     changedFiles、精简摘要、可选 resultRef
验收状态     待根验收，或引用该 head/tree 已落盘的检查结果
```

同一依赖出现重试时，仅选择当前有效整合链上实际应用的 attempt。缺少应用事件或无法确定基线时，暂停该依赖的下游派发并输出原因。旧日志若足以推导便恢复派工，证据不足的旧日志仍可 inspect。报告摘要超长时保留提交、路径与引用，再裁剪文本。子任务成功、改动已整合、目标已验收分别展示。一个无效的结构化 worker 报告不能提供文字证据，已有 diff 和宿主验收仍按各自的事实判定。

**现有夹具的例子。** 第一波 `st-1` 修 `normalizeName`、`st-2` 修 `uniqueById`，两者独立写入。第二波 `st-3` 在两个整合提交都可见的基线上实现 `describePeople`。`names` 对所有输入保序且保留重复 ID 的人员，`count` 才按 ID 去重。此公共条款已由 ET-2 补入目标。新验收故意注入一份“names 也去重”的上游摘要，要求宿主展示摘要来源、交接仍指向正确提交，最终隐藏检查能拒绝错误实现。这个例子把“交接到了正确代码”和“理解了正确需求”分别测出来。[夹具与校验器](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/scripts/orchestration-fixtures.ts)

### 3. 预算、中断与降级

调度继续通过 `TaskGroupBudgetCoordinator` 预留和结算；启动建议只读根余额、在途请求和已配置上限，最终准入仍以账本为准。没有启动额度时记录预算停止，保留已完成的交付物和未完成的子任务。在同一根上悄悄另开一个不计费的单 Agent 会话，会破坏预算可解释性。只读子 Agent 返回后由父会话收敛，worker 不再派孙任务。迟到结果按 attempt 和 epoch 归属，恢复时复用已有整合事实，涉及未知副作用时沿用现有 `resume` 决策。若启用新提示或交接格式后表现退化，可关闭提示、退回原执行策略；已写入日志继续可读。[预算账本](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/src/core/task-group-budget.ts) · [编排决策与恢复约束](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/docs/superagent/DECISIONS.md)

## 实施顺序与独立验收

以下为单人熟悉仓库时的粗估，共 6–9 个开发日。每项可独立评审和回退。进入实施时，将获采纳的契约写回 `docs/superagent/DEVELOPMENT.md`，任务和验证记录进入同目录的 TASKS 与 CHANGES。

1. **观察现有决策，1–2 天。** 改 `src/orchestration/inspect.ts` 与 `scripts/eval-orchestration-report.ts`，只读派生指标。复用旧批次重评分，另设一份工具可用但未调用和一份发起后被拒的脚本轨迹。验收为旧四臂分母与判决一致、零调用与拒绝可区分、读取同一日志两次结果一致且无写入。
2. **绑定实际整合的交接，2–3 天。** 改 `src/orchestration/{orchestrator,worker}.ts`，在现有 types、state 与 recovery 中仅补必要的读取逻辑。先覆盖正常两波，再构造同一子任务有多个 attempt、冲突后串行重跑、整合已完成但下游尚未派发的崩溃点。验收为每个消费引用都能连回有效的应用事件，恢复前后选中同一版本，未整合依赖派发数为零。现有模型报告与宿主证据各自可追溯。
3. **实验性只读委派提示，1–2 天。** 在 `src/plugins/delegation.ts` 现有 usage 指引中，经可关闭的配置加入两组正反例。多模块调查给出互补问题和明确证据要求，局部修复直接执行。工具参数沿用现有契约，默认关闭委派的会话维持已有 schema。以 `test/delegation.test.ts` 的脚本模型覆盖合法调用、错误引用、陈旧证据和零委派负对照。验收以输入约束、权限、预算和返回值为准，脚本选择仅用于覆盖分支。
4. **离线对照与发布判定，2 天。** 扩展 `scripts/{orchestration-fixtures,eval-orchestrate-arms,eval-orchestration-report}.ts` 的新协议，冻结旧 manifest。加入共享注册表冲突、只读多源调查和一个过小的负对照。先跑矩阵装配，再跑脚本模型和临时 Git 仓库。验收为参考解全部通过、故意的错误解全部被对应检查抓到、旧日志可读、取消或崩溃恢复无重复写入。交付可复现报告和开关说明。

## 如何判断值得继续投入

- **按问题配对。** R 对 R-serial 使用同一目标、计划、基线、模型与预算，仅改变并发上限。S 对 D 使用同一普通会话和输入，仅改变委派能力，在所有计划运行中报告真实调用率。提示实验则在启用 D 的同一条件下做新旧提示配对。端到端 planner 另作实验组，单独计算其失败、时延和消耗。
- **先消除已知混杂。** 在新协议里统一执行器的 context layout、时钟策略、验收口径、审批策略和根预算，单独记录每 worker 的时间上限。预先登记必要条款并检查所有组可见。保留外部隐藏验收，隔离模型可见材料。固定同一批中的模型标识、夹具版本、运行顺序的随机种子，记录实际缓存命中；固定配置仍可能产生不同的缓存效果。
- **分开看正确性与代价。** 报告隐藏验收通过数 / 计划运行数，以及通过数 / 可评分数。单列基础设施错误、未启动和证据缺失。报告实际调用委派的运行数 / 开放工具的运行数，已验证结果数 / 已启动子任务数，冲突、过期引用、人工接管数。按任务列出配对总墙钟、provider tokens、请求数及价格口径，脚本模型的 token 或墙钟仅用于工程回归。
- **推广条件。** 离线阶段要求交接版本错配、越写集整合、恢复重复应用各为 0，隐藏反例全部被拒，并在过小任务上保有直接执行路径。满足这些条件可交付可选能力。要主张实际提速或改变默认路由，需另有同规格的真实模型配对数据，预登记最小有意义提升、成本上限和重复数，同时报告区间。当前项目维持零付费路线，因此默认值保持在已有证据支持的范围。

## 本次已核验

远程 `HEAD`、`refs/heads/main` 与本地源码提交一致。在仓库现有构建产物上运行下列命令。第一条返回矩阵 16 项、`passed=true`、provider 请求 0；第二条从本地冻结证据目录重算 16 份记录，对照仓库公开摘要与历史重评分，输出 `RESULT: PASS`。两项均为基线检查。本方案中的新增交接、提示和对照组待开发验证。

```powershell
node dist/scripts/eval-orchestrate.js --validate-only
node dist/scripts/eval-orchestration-report.js --evidence-root D:/Agent/outputs/orchestration-four-arm-20261108/batch-01 --public-sample docs/samples/orchestration-four-arm-20261108.json
```

新检出先按仓库说明安装并执行 `pnpm build`。第二条命令需要历史原始证据目录，仓库内的公开摘要可用于核对汇总数据。实施变更后另跑 `pnpm check`、`pnpm lint`、`pnpm test` 及对应的离线演示。[仓库开发约定](https://github.com/BeforeLanding/mini-DSH/blob/384b5e5/AGENTS.md)
