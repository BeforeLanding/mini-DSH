# 开发进度

更新：2026-12-13。本页维护当前分支的状态、实际阻塞与下一步。历史实验与分支决定按原日期归档。

## 当前状态

- 第四阶段候选分支 `improve/portfolio-delivery-phase4` 交付本地 Trace Viewer、零模型费用的 Git 演示和三份脱敏历史样例。示例中调用层局部修复只能通过狭窄测试，共享层修复经预算停止和重开会话后通过独立验收。候选 `37508d1` 的六项必需 CI 均通过，等待合入决定。公开 Release 仍为 v0.3.2。 [合入审查](docs/PORTFOLIO-REVIEW.md) · [Viewer](docs/TRACE-VIEWER.md) · [演示](docs/RECRUITER_WALKTHROUGH.md)

- 第三阶段从 `82c171e` 开发。整合验收隔离检出、两条编排历史失败的压力复验、固定外部 runner 本地回收、180 条轨迹的进展分析与 Git A/B 影子通道已完成本地验收。官方 Docker 重评分有环境阻塞，生产停止策略保持默认。 [任务与验收](docs/context-budget/TASKS.md#第三阶段--验证可信度与效率研究2026-12-13)

- 第二阶段在 `improve/auditable-harness-phase2` 交付。逐次预算、持久化派发、共享账本与 Windows 命令完成专项验收。正常默认 PATH 下 `pnpm test` 最终 751 项，721 通过、30 条平台条件跳过。实验侧加入双产物快照、历史 270 次评测复算、180 条轨迹的离线规则比较，以及五个答辩案例。历史外部适配器和官方重评分未迁移或执行，生产停止策略保持原样。 [任务与验收](docs/context-budget/TASKS.md#可审计-harness-第二阶段2026-12-12) · [工程案例](docs/HARNESS-CASES.md)

- **协作加固步骤 4 已完成离线验收。** `pnpm eval:orchestrate --offline-controls` 覆盖写集重叠、Git 冲突恢复、多源委派、最小修复和误导性摘要。组合反例通过公开检查，在 `st-3` 被隐藏验收拒绝。batch-01 冻结证据复算一致。[验证记录](docs/superagent/CHANGES.md#协作加固离线误导性摘要2026-12-11)

- **协作加固步骤 3 已完成离线验收。** 只读委派接受裸 JSON 和单个 LF/CRLF 围栏。父 Agent 提供少量已读入口锚点，子 Agent 自行调查并由宿主核验证据。[验证记录](docs/superagent/CHANGES.md#协作加固委派入口指引2026-12-11)

- **协作加固步骤 2 已完成离线验收。** inspect 显示编排判定与启动数。历史评测报告依据父会话日志给出委派观测，batch-01 的 D 组 4/4 证据完整，0/4 发起委派。[验证记录](docs/superagent/CHANGES.md#协作加固历史委派观测2026-12-11)

- **协作加固步骤 1 已完成离线验收。** 已记账整合 SHA 在恢复中保持，下游派工绑定实际整合提交，已批准的冲突重跑可由普通 `resume` 补派一次。契约见 [DEVELOPMENT](docs/superagent/DEVELOPMENT.md)，验收见 [CHANGES](docs/superagent/CHANGES.md)。

- **交付范围：单 Agent、本地工作区。** TypeScript / Cordis CLI 保留文件与 Bash 工具、项目规则、版本化检查证据、上下文投影/压缩/回读、预算、JSONL 持久化与恢复、只读日志检查、显式配置 MCP。
- **多 Agent 编排 M1–M4 已合入 main（2026-11-08，PR #27–#30），随 v0.3.0 发布。** 组合夹具、单/并行离线演示、四臂离线装配与 `--validate-only` 零付费校验已完成；真实模型四臂第一批已执行（[结果页](docs/superagent/RESULTS-20261108.md)）：第一批（2026-11-08，16 runs，峰值价上界 $0.37）已执行，但因夹具规格不对称、提示缓存配置不同且 D 臂未委派，不能说明编排优于单 Agent。验证命令与边界见 [CHANGES.md](docs/superagent/CHANGES.md)。
- **只读委派已回到 main（默认关闭，2026-11-06，M0）；项目记忆不合入 main。** `MINI_DSH_DELEGATION=read-only` 时主 Agent 可调用 `delegate_tasks`，只读子 Agent 并发 2、共用任务组预算、崩溃后不重跑；关闭时工具 schema 哈希与 v0.2.0 相同（测试钉住）。项目记忆原在 `feat/memory-team-eval-v2@2f2dca9`，决定不合入 main，该分支已于 2026-11-23 删除。多 Agent 编排 M1—M4 已按 [docs/superagent/DEVELOPMENT.md](docs/superagent/DEVELOPMENT.md) 完成离线部分并合入 main。
- **SWE 实验：结果入 main，运行器留分支。** main 保留旧版预注册与零模型评分通道及移植后的组件；三臂运行器、manifest 与完整过程在 [improve/swe-harness-advantage-20261031@b4b7c43](https://github.com/BeforeLanding/mini-DSH/tree/b4b7c43)，结果摘要见 [SWE-BENCH-RESULTS](docs/SWE-BENCH-RESULTS.md)。更早的正式四臂实现在 [feat/swebench-formal-results@dc7e659](https://github.com/BeforeLanding/mini-DSH/tree/dc7e659883b9729f6f10510d5067f31a42361fee)，不重新合入 main。
- **SWE 长单任务组件已并入 main，默认关闭（2026-11-01）。** 观测遮蔽、预算提示、收尾检查与复核、紧凑命令结果、宿主提示从 SWE 分支移植；`CLI_BUDGET` 与默认能力清单不变，CLI 用户可经 `MINI_DSH_BUDGET` 打开前三项。SWE 运行器与原始证据仍在分支。
- **组件开发评测已收口。** 三组件离线对照与实际开发消融均有记录；真实归因均为 `inconclusive`，摘要后裁剪继续默认关闭。历史样本不支撑泛化或效率收益主张，见 [开发批结果](docs/context-budget/COMPONENT-LOO-PAID-RESULT.md)。
- **main 功能撤回验收已通过（v0.2.0 时点；M0 之后 `src/` 已新增只读委派，下列比对不再适用）。** `src/` 与 PR #7 第一父提交 `a5d9191` 一致；构建和 202 文件语法检查、232 文件 lint 通过；正常用户环境完整回归 546 项：516 pass、0 fail、30 平台条件 skipped。公开样例复算、编程夹具及组件基准通过。命令与边界见 [PORT-1 证据](docs/context-budget/CHANGES.md#port-1-main-撤回记忆与只读协作2026-10-30)。
- **v0.3.1 发布前基线的 CI 证据。** [CI 43438729288](https://github.com/BeforeLanding/mini-DSH/actions/runs/43438729288) 对应 PR #40 合并后的 `20becba`。Ubuntu/Windows × Node 22/24、Linux isolation、Ubuntu package-install 六个必需 job 全部 success，SWE PoC 按配置 skipped。
- **2026-11-18 的 README 曾使用 34 秒离线演示短片。** 第四阶段候选以实际 Viewer 截图作为首屏。原预算续跑动图可用 [`scripts/demo-resume.tape`](scripts/demo-resume.tape) 重新生成。架构图以 [architecture.svg](docs/images/architecture.svg) 为矢量源。
- **v0.3.2 已发布（2026-12-11）。** 标签指向 `main` 上的发布提交 `cd5964d`，包含协作加固步骤 1–4。六项必需 CI 检查全部通过。已从公开 Release 重新下载 tarball 与 `SHA256SUMS`，两个附件的 SHA-256 均与本地发布产物一致，下载包也通过清单校验。batch-01 冻结证据 1,340 个文件的 SHA-256 逐一一致，真实模型请求与付费均为 0。[GitHub Release](https://github.com/BeforeLanding/mini-DSH/releases/tag/v0.3.2) · [发布 CI](https://github.com/BeforeLanding/mini-DSH/actions/runs/48760835972) · [验收与摘要明细](docs/superagent/CHANGES.md#v032-发布验收2026-12-11)

## 阻塞

- 暂无已确认的单 Agent 功能或交付检查阻塞。[DELIVERY-20261030](docs/DELIVERY-20261030.md) 记录 v0.1.x 的单 Agent 验收，v0.3.x 的打包、仓库外安装和完整回归见 [superagent/CHANGES](docs/superagent/CHANGES.md) 的各版本发布条目。
- 本次 Windows 离线回归按平台条件跳过 30 项。Linux 隔离的历史 CI 证据对应上述发布前基线。
- 完整讲解视频尚未录制，不作为源码作品投递前置条件。npm 发布、ECS 部署及新付费评测已决定不做，不作为源码作品投递前置条件。

## 下一步

1. 以 [v0.3.2 Release](https://github.com/BeforeLanding/mini-DSH/releases/tag/v0.3.2) 交付，验收记录见 [superagent/CHANGES](docs/superagent/CHANGES.md#v032-发布验收2026-12-11)。
2. 核对本地简历锚点与五题问答；个人实际贡献和 AI 辅助范围由本人确认，不根据 Git 作者名代作身份判断。
3. 完整讲解视频待用户安排录制。以下三项已决定不做（2026-11-23）：npm 发布（保持 `private: true`，仅以 GitHub Release 分发）；四臂编排第二批付费评测；项目记忆合入 main（`feat/memory-team-eval-v2` 已删除）。
4. 多 Agent 编排 M0–M4 的离线部分已经由 PR #26–#30 依次合入 main（2026-11-08）：组合夹具、单/并行/崩溃演示、四臂离线装配与 `--validate-only`。随 v0.3.0 发布。验收证据见 [docs/superagent/CHANGES.md](docs/superagent/CHANGES.md)。四臂第一批结果见[结果页](docs/superagent/RESULTS-20261108.md)；第二批不再执行（2026-11-23 决定），第一批的结论与混杂因素按原样保留。
5. 评测可信度三步（ET，零付费，方案见 [TASKS](docs/context-budget/TASKS.md) 顶部）：ET-1 统一分母与区间（PR #33）、ET-2 评测器自检（PR #34）已合入 main；ET-3 历史重评分（`pnpm eval:regrade`）与三处补丁（#36、#37）已合入 main；零付费端到端报告 `pnpm eval:report-orchestration` 用 batch-01 真实证据跑通，ET 本轮关闭。历史重评分只证明 grader 对旧产物的判决符合预期，不证明新版 Agent 不再犯错。

## 历史记录

- [2026-09-28 至 2026-09-30](docs/history/PROGRESS-2026-09-28--2026-09-30.md)
- [2026-10-01 至 2026-10-28](docs/history/PROGRESS-2026-10-01--2026-10-28.md)：保存原进度、当时的阻塞与下一步；不代表现行计划。
- [逐项改动与验收](docs/context-budget/CHANGES.md)、[当前收尾清单](docs/context-budget/TASKS.md)

## 更新规则

- 当前状态发生变化才更新本页；逐提交命令与结果记入 CHANGES，历史状态归档。
- 不修改历史实验数字来描述当前实现；未执行、平台跳过及未获支持的结论明确标注。
