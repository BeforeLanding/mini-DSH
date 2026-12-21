# 任务清单

### 作品展示（2026-12-21）

按以下三个可独立回退的提交验收。仅改公开展示，保持 CLI、模型调用、原始日志与评测口径不变。

1. 已验收。静态回放支持脚本任务及三份历史案例，核对数据来源，检查桌面、手机、键盘和直接打开。
2. 已验收。Pages 工作流只打包公开页面，验证子路径加载、产物范围和部署触发条件。远端发布由 main 手动触发。
3. 已验收。README 与个人贡献对照，检查源码链接、截图、历史评测披露与仓库回归。

### 发布 v0.4.0（2026-12-13）

从 `413f983` 收尾，目标是通过保留提交历史的合入 PR 发布 GitHub Release。拆分 Viewer lint 清理与发布版本及文档两个提交。依次验收 PR CI、main CI 与本地构建打包，再核对公开附件及干净克隆。

### 第四阶段 · 工程交付与作品集（2026-12-13）

从第三阶段 `44a82a2` 建立 `improve/portfolio-delivery-phase4`。对照 `main` 的 `e404543`，保留实验分支 `b4b7c43`。公开 PR、合入和发布需另行确认。

| 独立验收和预计提交边界 | 验收 | 状态 |
| --- | --- | --- |
| M1 合入审查与本地 PR 草稿 | 回看 20 个提交及风险点，检查生产、实验、证据边界 | [基线审查](../PORTFOLIO-REVIEW.md)完成，PR 草稿随交付提供 |
| M2 本地 Trace Viewer | 限量只读导出、隐私和兼容夹具、真实浏览器尺寸与交互 | `85493bd`、`000a1f9`、`7d73224`，专项通过 |
| M3 离线流程演示 | 同一 Git 任务跨 run、公开检查与独立验收、安装包入口 | `85200c5`，Windows 两次及 WSL 通过 |
| M3 历史案例 | 区分脚本与历史证据，来源及覆盖度可追溯 | `852e545`，三份投影与冻结分数一致 |
| M4 公开文档 | 来源归属、实测截图、演示手册与有边界的实验摘要 | `2515d3a`，文档专项通过 |
| M5 交付验证 | 本机全量、干净检出和 tarball、分支 Actions | `431aaf8`、`37508d1`，[交付证据](CHANGES.md#第四阶段--本地观测与交付2026-12-13) |
| M6 作品集 | 本地投递材料、面试与贡献证据索引 | 三个岗位方向、五档演示和发布草稿已交付 |

### 第三阶段 · 验证可信度与效率研究（2026-12-13）

基线 `82c171e`，开发分支 `improve/verified-execution-phase3`。保持历史分支和 main。

| 独立验收 | 状态 | 检查 |
| --- | --- | --- |
| M1 整合证据绑定 | 专项通过 | Git 漂移、单检查隔离、兼容与崩溃恢复 |
| M2 稳定性与跨平台 | 已完成；偶发根因未确认 | 固定重复矩阵、失败上下文、真实 CI |
| M3 外部共同快照 | Linux 本地进程通过；Docker 阻塞 | 原生与快照不互相覆盖、明确生命周期、分级验证 |
| M4 离线进展研究 | 已验收 | 180 条开发轨迹、证据正反例与前缀判据 |
| M5 前瞻影子通道 | 离线已验收 | 实际 Git A/B、独立评分、资源限额与预注册 |
| M6 交付复核 | 已验收 | 保持实验和生产边界、验收与答辩 |

### 可审计 Harness 第二阶段（2026-12-12）

开发基线 `e404543`，分支 `improve/auditable-harness-phase2`。按以下可独立回退的验收边界推进，详见 [设计](PLAN.md#可审计-harness-第二阶段)。

| 独立提交 | 状态 | 验收 |
| --- | --- | --- |
| M1a 主模型与摘要逐次准入 | 已验收 | 模拟适配器记录输出上限，余量不足拒发、刚好够即缩减、摘要拒绝或成功均占请求额、请求及运行时钟独立 |
| M1b 本地派发取消、未知和重放 | 已验收 | 受控落盘、派发边界、结算故障和旧 JSONL 回归 |
| M1b2 共享账本冷却和取消边界 | 已验收 | 冷却期间只保留预留；已知未进入适配器释放；已进入仍遵循未知用量规则 |
| M1b3 组截止后阻止实际发送 | 已验收 | 组时钟在会话边界落盘期间到期，适配器零调用、组预留释放 |
| M1c 请求用途与投影归属 | 已验收 | inspect 和 request trace 测试覆盖摘要 retry 与最终投影 |
| M2 宿主解释器解析 | 已验收 | Windows 默认/Git/WSL PATH、显式配置、缺失解释器及 POSIX 原行为 |
| M3a 统一快照及生命周期 | 已验收（离线） | 两种后端的离线产物夹具，确认生产者停止后回收，在释放工作区之前完成 |
| M3b 历史公平性口径和复算 | 已验收 | 原始评分、原生提交和停止后候选分列，区间与配对复算 |
| M4 离线轨迹与终止策略 | 已验收 | 已曝光开发集量化，因果时间边界、负例与未知项 |
| M5 工程案例和答辩入口 | 已验收 | 五例含源码、复现、决策、量化验收、限制、追问 |

### ET 评测可信度三步：分母、评测器自检、历史重评分（2026-11-11，ET-1、ET-2、ET-3 及三处补丁已合入 main；端到端报告收尾，本轮关闭）

目标只有一条：让每个绿灯说清它证明了什么。不新增模块，不接 Langfuse，不做模型重放（cassette 后置）；全部零付费。三个里程碑各一个 PR，PR 内按 AGENTS.md 的"可单独 revert + revert 前后有可观察差异"判据拆提交。

**边界（开工前钉住）**

- 历史重评分只验证"grader 对旧产物的判决是否符合预期"，**不证明新版 Agent 不再犯同样的错**；涉及模型决策的变化另行授权真实模型复验。
- 修补 st-3 的规格修的是**未来批次的输入公平性**；batch-01 的 S/D 旧产物重评分**仍应判失败**，同时标注该批对照存在规格不对称。不得为让回归变绿而放宽 grader。
- 统一任务要求不等于各臂拿相同的解题计划：R/R-serial 仍用固定计划，结论限定为"给定计划下的编排执行"。
- 判决只有 `pass / fail / unknown`；`unknown` 必须带原因。grader 执行错误不得算任务失败，也不得静默跳过；被选为必跑门禁的 case 判不出结果即检查失败。

**ET-1（PR1）统一分母与区间。** 完成条件：选定的历史格式可归一化；计划、执行、可评分三种分母明确；缺失和重复记录不会静默改变统计；原报告的字段与语义保留。

- ET-1a（完成，`4443e6d`，与 ET-1b 同次提交）：新增 `scripts/eval-trials.ts`。`PlannedTrial {taskId, arm, repeat}` 与 `TrialRecord`（`verdict`，以及 `unknown` 时的 `reason`：`infrastructure | grader_error | missing_evidence`）；`summarizeTrials(planned, records)` 按臂输出：
  - `delivery`：分子 pass，分母为计划数，带 Wilson 区间；
  - `gradable`：分子 pass，分母 pass+fail，带各自的 Wilson 区间；
  - `coverage`：未执行和三类 unknown 各多少。

  遇到重复 key 或计划外记录直接抛错并报出 key，与 `swebench/run.ts` resume 的既有拒绝口径一致；缺失记录计入"未执行"。复用 `swebench/protocol.ts` 的 `wilsonInterval`。验收用例：计划 3、执行 2、通过 1，报告 `delivery 1/3` 和 `gradable 1/2`，两个区间各自绑定口径；外加重复、计划外、全未执行三条反例。
- ET-1b（完成，`4443e6d`，与 ET-1a 同次提交）：两个格式适配器。
  - **SWE**：计划取自 manifest 的 `schedule`，记录取自 `runs.jsonl` 和 `scores.json`。`status=infrastructure` 且未 resolved 的记 `unknown/infrastructure`；`classification=error` 的记 `unknown/grader_error`（修正原来把评分错误计为未解决的问题）；已执行但没有评分的记 `unknown/missing_evidence`。
  - **编排四臂**：计划取自 `assembleRunMatrix`，记录兼容原始 `RunResult` 和公开样例 `docs/samples/orchestration-four-arm-20261108.json`。`status=infrastructure_error` 的记 `infrastructure`；验收器退出码为 `null`（超时或无法启动）的记 `grader_error`。

  验收：公开样例归一化后得到 S 2/4、D 2/4、R 4/4、R-serial 4/4，与[结果页](../superagent/RESULTS-20261108.md)一致。
- ET-1c（完成，`3cfd858`，单独提交）：SWE 报告接入。`buildReport` 的 `perArm` 保留全部原字段及其取值，新增 `trials` 块；修正两处错误说明：`summarizeEpisodes` 的分母说明从"all planned episodes"改为"传入的记录（`buildReport` 传入的是已执行记录）"，`perArm.note` 写明 `resolvedRate`/`wilson95` 用的是已执行分母，`resolvedRateOverPlanned` 用的是计划分母。同步改掉 `test/swebench-protocol.test.ts` 中钉住错误说明的断言。
- 提交边界：ET-1a 与 ET-1b 合为一次提交（适配器是统计模块的首次使用）；ET-1c 单独提交（会改变 SWE 报告的输出）。

**ET-2（PR2）评测器自检。** 完成条件：st-3 的必要规格对每个臂可见；删除该条款会被检查发现；编排夹具的错误实现会被验收拒绝。

- ET-2a（完成，`7eb75e1`，含 ET-2c 文档）：`orchestration-fixtures.ts` 为每个夹具登记 `requiredClauses`。每条包含 `id`、`text`，以及它对应的隐藏验收断言（人工审核）。`parallel-composite` 的第一条：`names` 按输入顺序列出每一位输入人员，重复 id 也保留。把这句写进夹具 `goal`，使 S/D 可见。新增 `checkClauseVisibility(spec)`：对 `assembleRunMatrix` 实际装配出的每个 RunSpec，检查各臂可见材料（S/D 为 `goal`，R/R-serial 为 `goal` 加计划 objective）是否逐字包含所有已登记条款。`--validate-only` 和测试都调用它。反例测试：从 goal 中删去这句后检查必须失败。自动检查只证明"已登记的条款装配到位"，不证明隐藏验收没有未公开的语义要求；后者由人工审核条款与断言的对应关系负责，并在 DECISIONS 中说明这一分工。
- ET-2b（完成，`23292cf`）：新增 `test/fixtures/orchestration/parallel-composite/weak/`，放入"先去重再列名"的错误实现（即 batch-01 中 S/D 的写法）；`single-repair` 也补一份看似合理但错误的实现。`validateOrchestrationFixture` 增加 `weakRejected`，`--validate-only` 与测试要求它为真。
- ET-2c（完成，随 ET-2a）：文档。superagent DEVELOPMENT §14 和 RESULTS 写明三点：本次补齐的规格只影响此后的批次；batch-01 的 manifest 仍冻结在 `23358c9`；R 的结论限定为"给定计划下的编排执行"。这一项文档与 ET-2a 同次提交。
- 提交边界：ET-2a（条款登记、可见性检查与 goal 修订）一次提交，ET-2b（错误实现反例）一次提交。

**ET-3（PR3）历史重评分。** 完成条件：一个可移植的历史样本能在无模型调用的 CI 中重评分；预期失败能被正确验证；缺证据、不兼容和 grader 错误三种情况分别可见。

- ET-3a（完成，与 ET-3b 同次提交）：从 batch-01 的 `01-parallel-composite_S_1/repo` 提取最小样本到 `test/fixtures/regrade/batch01-parallel-composite-S-1/`。只取 `packages/*/src`、`index.mjs` 和 `package.json`，不带 `.mini-dsh/` 下的工具输出。`case.json` 记录以下内容：
  - 来源：批次、runId、`run.json` 与各文件的 sha256；
  - `validates: "grader"`；
  - `expected: { verdict: "fail", failedTasks: ["st-3"] }`；
  - `annotation: "spec-asymmetry; batch comparison not supported"`。
- ET-3b（完成，与 ET-3a 同次提交）：新增 `scripts/eval-regrade.ts`。先把样本复制到临时目录，再用当前版本的隐藏验收器评分，输出一条新的 grade 记录：样本摘要、grader 文件哈希、`verdict`、`reason`、逐子任务结果。原始记录不覆盖。各种 `unknown` 的含义：
  - `missing_evidence`：缺少验收目标文件；
  - `incompatible`：样本布局或所声明的夹具与当前 grader 契约不匹配；
  - `grader_error`：验收器无法启动或超时。

  CI 的检查标准是"实际判决等于预期判决"；判出 `unknown` 视为未通过。三种 `unknown` 各有一条测试，通过注入缺失文件、错误夹具 id、不存在的验收脚本来构造。新增 `pnpm eval:regrade` 命令，跟随现有 `pnpm test` 进入 CI，不新增 job。
- ET-3c（完成，随 ET-3a/3b）：报告支持面。本 PR 只支持编排夹具类样本；V2 已有阶段快照，可以作为后续来源，本次不接，在文档中写明。
- 提交边界：ET-3a 与 ET-3b 合为一次提交（样本是重评分器的首次使用）；ET-3c 仅是文档，与之同次提交。

**分支与合并**：ET-1 → `feat/eval-trust-denominators`，基于 main；ET-2 → `feat/eval-grader-checks`，基于 main；ET-3 → `feat/eval-regrade`，要等 ET-1 和 ET-2 都合入 main 后再从 main 切出：它复用 ET-1 的判决类型，并且要用 ET-2 修订后的夹具定义验证"仍判失败"。三个 PR 都用 merge commit 合并。

### v0.2.0 发布（2026-11-01）

- PORT-13（完成，本提交）：`package.json` 版本 0.1.1 → 0.2.0（新增可选组件，次版本号）；README、PROGRESS 与讲解页的 Release 链接改为 v0.2.0。与 PORT-12 同一 PR 合并，合并后在合并提交上打 `v0.2.0` 并发布带 tarball 与 `SHA256SUMS` 的 Release。

### SWE full harness 组件与结果并入 main（2026-11-01）

SWE 分支 `improve/swe-harness-advantage-20261031@b4b7c43` 在 90 道未曝光 SWE-bench Verified 题上测得 full 74 / minimal 61 / mini-SWE-agent 57。该分支切自已撤回的 `feat/swebench-formal-results`，直接合并有 13 处冲突并会带回 main 已撤回的记忆/协作装配与外部 SWE 运行器，因此按用户选择只移植产品侧组件并新增结果页；SWE 运行器与原始证据留在分支。

- PORT-12a（完成，`8fae801`）：移植可选组件——任务内观测遮蔽（`observationWindow` / `observationStep`）、预算提示（`budgetNotices`，含无改动时的进度提示）、收尾检查与一次复核（`completionChecks`）、紧凑命令结果（`toolOutputCommandFormat: 'text'`）与宿主提示（`hostGuidance`）；默认全部关闭，`CLI_BUDGET` 不变；`capabilityManifest.policy` 只在显式设置时记录新字段，默认清单不变。随附 `test/run-guidance.test.ts`；DECISIONS 中因插入行而偏移的代码锚点按原行内容重新定位。
- PORT-12b（完成，`c05a5ef`）：新增 `docs/SWE-BENCH-RESULTS.md`；README、EVALUATION、讲解页、文档索引、PROGRESS 与 USAGE 同步；展示边界回归从“不展示结果”改为“结果须与成本、限制和结果页一起出现”。

### v0.1.1 发布（2026-10-31）

- PORT-11（完成，本提交）：`package.json` 版本 0.1.0 → 0.1.1；CI 仓库外安装检查改为从 `package.json` 读取期望版本，不再写死；README、PROGRESS 与讲解页的 Release 链接改为 v0.1.1。合并后在合并提交上打 `v0.1.1` 并发布带 tarball 与 `SHA256SUMS` 的 Release。

### 依赖漏洞修复（2026-10-31）

`pnpm audit --prod` 报 16 个已知漏洞（6 high、8 moderate、2 low），全部经 `@deepseek-ai/dsh-mcp-client@0.1.1-rc.2` 引入；其声明范围（`@modelcontextprotocol/sdk ^1.12.0`、`zod ^4.4.3`）已覆盖修复版本，只是锁文件停在旧版。

- PORT-10（完成，本提交）：只在既有范围内更新锁文件中的受影响包，不改 `package.json`、不加 overrides、不换 MCP 客户端版本。验收：`pnpm audit` 0 漏洞；冻结安装、构建、lint 与完整离线回归通过；手工 MCP stdio 冒烟在新旧锁文件下行为一致。

### v0.1.0 发布与远端整理（2026-10-31）

用户确认后整理远端并发布首个版本；仓库外操作不形成提交，记录与文档同步在本提交：

- PORT-9（完成，本提交）：远端删除 9 个实验分支、5 个已合并 PR 分支与 4 个 `nx51-loo/source-*` tag，删除前以 `archive/experiments` 保留全部实验末端；开启合并后自动删除分支，关闭空的 Wiki 与 Projects；在 `4de3219` 打 `v0.1.0` 并发布带 tarball 与 `SHA256SUMS` 的 GitHub Release。PROGRESS、README、USAGE 与讲解页改为指向 Release；`test/progress-sync.test.ts` 新增回归，文档中的 Release 链接版本须与 `package.json` 一致。

### context-budget 目录说明（2026-10-31）

本目录约 1.4 MB，大头是在维护的 CHANGES/TASKS/PLAN；NX 报告与探针约 250 KB，其中四份协议文档被 `scripts/eval-v2-report.ts` 的冻结清单按路径与 SHA-256 引用，不能移动。按用户选择不搬文件，只加目录说明：

- PORT-8（完成，本提交）：新增 `docs/context-budget/README.md`，把全部文件分为工作文档、冻结协议文档、历史报告与诊断探针；文档索引的开发档案加入口；新增 `test/context-budget-index.test.ts`，目录里每个文件都须被说明页列出，冻结清单引用的文档都须在协议一节。

### 配置模板与环境变量说明（2026-10-31）

对照文档与源码时发现：`.env.example` 后半段是付费评测变量，与 README“不展示模型评测结果”的定位不符，也让普通用户在复制模板时看到计费批次；`src/models/deepseek.ts` 读取的 `DEEPSEEK_THINKING` 在 `.env.example` 与 USAGE 中都没有说明。按两次提交：

- PORT-7a（完成，`9968b3e`）：`MINI_DSH_EVAL_*` 三个变量及 `--plan-only` 说明从 `.env.example` 移到唯一读取它们的 `scripts/eval-screening.ts` 页首；新增 `test/env-docs.test.ts`，`.env.example` 不得再出现 `MINI_DSH_EVAL_`。
- PORT-7b（完成，本提交）：`.env.example` 与 USAGE 说明 `DEEPSEEK_THINKING`（`enabled` 默认 / `disabled`）；同一测试文件增加回归，`src/` 与 `plugins.config.ts` 读取的每个 `MINI_DSH_*`、`DEEPSEEK_*` 变量都须出现在 `.env.example` 或 USAGE。

### 跨 shell 使用说明与路线图归档（2026-10-31）

快速开始与使用指南的部分命令只有 PowerShell 写法；核对 bash 版本时发现使用指南的 `inspect --json` 版本号过期；内部路线图仍在 docs 顶层。按三次提交：

- PORT-6a（完成，`afb58fc`）：README 与 USAGE 中只适用于 PowerShell 的四处命令（复制 `.env`、恢复会话、`inspect`、本地打包安装）补 bash 版本，两种 shell 通用的命令块改标 `shell`。验收：在 Git Bash 逐条实跑 bash 版本，打包安装结束输出 `demo result: PASS`。
- PORT-6b（完成，`4de68a8`）：USAGE 的 `inspect --json` 版本由 1 改为实际的 2，并加回归比对文档版本与 `InspectReport.version`。
- PORT-6c（完成，本提交）：`docs/INTERNSHIP_ROADMAP.md` 移入 `docs/history/`，同步仍在使用的链接与 DECISIONS 页首路径；带日期记录里的纯文本路径保留原样。

### 进度页与 10-31 展示改动同步（2026-10-31）

10-31 的演示动图、架构图重绘与演示标题改动之后，PROGRESS 仍写 10-30 的 CI 与“演示录制暂缓”。按两次提交收尾：

- PORT-5a（完成，`2ab7cab`）：PROGRESS 改为 `06846d5` 的 CI 41175510465，写明相对 `46b8fb1` 仅演示标题文案变化、本地安装包未重打；演示状态改为“README 含脚本化预算续跑动图，完整讲解视频尚未录制”，PLAN/REQUIREMENTS/本页的范围行同步。验收：文档链接、展示边界与 DECISIONS 回归通过，Biome 通过。
- PORT-5b（完成，本提交）：新增 `test/progress-sync.test.ts`，PROGRESS 更新日期不得早于 CHANGES 最新条目，README 嵌入演示图时 PROGRESS 不得再写演示录制暂缓。验收：新测试在本提交通过，在 PORT-5a 之前的 PROGRESS 上两项均失败。

### 求职版本收尾与扩展分支隔离（2026-10-30）

用户范围：main 默认单 Agent；只读委派自 2026-11-06（M0）起为默认关闭的可选能力，项目记忆不合入 main，原所在分支 `feat/memory-team-eval-v2` 已于 2026-11-23 删除。完整讲解视频尚未录制（README 自 2026-10-31 起含脚本化动图），不启动真实模型评测、公开发布或部署。

按可独立验收和回退的结果分三次提交，每步通过后再进入下一步：

- PORT-1（完成，本提交）：撤回 PR #7 引入 main 的记忆/协作源码、配置、CLI、专属测试与文档；保留组件优化与后续独立评测代码。远端分支 `2f2dca9` 包含已审查核心 `5841f79`；main 的 `src/` 与 PR #7 第一父提交 `a5d9191` 无差异。构建/202 文件语法、232 文件 lint、完整离线 546 项（516 通过、30 平台跳过、0 失败）、单 Agent 装配边界、公开复算/夹具/组件基准通过。
- PORT-2（完成，本提交）：修订 MCP 显式环境启动器、Windows/Ubuntu 安装边界与 CI lint 说明；进度页只呈现当前状态，旧正文完整移入带日期归档并核对未改事实。修正索引中的消融状态及两条旧相对链接。8/8 文档锚点/展示边界/代码锚点回归、520 个本地文件链接、232 文件 lint、diff 检查通过。
- PORT-3（完成，本提交）：新增当前源码验收 `docs/DELIVERY-20261030.md`，绑定代码 `46b8fb1`、安装包来源 `14ec973` 与六项全绿 CI。Windows 新建含空格目录安装、版本/帮助/配置/inspect、包白名单与 checksum 通过；8/8 文档回归、526 个本地链接、232 文件 lint、代码基线相同检查通过。本地收尾索引、验收、简历技术锚点与问答已更新，旧记录保留。演示录制暂缓；个人贡献事实由本人核准，不代作确认。

### README 架构图与目录介绍（2026-10-28）

- DOC-R2（完成，本提交）：将现有架构图移到 README 第一行，后部架构章节改用实际项目目录树解释职责，保留实现入口锚点与关键代码链接。作为一个文档提交验收；图像仅出现一次，12 个目录/文件路径均存在；类型/构建与 227 文件语法检查通过，完整离线回归 584 项（554 通过、30 平台条件跳过、0 失败），不改产品行为。

### README 产品介绍与使用入口（2026-10-28）

- DOC-R1（完成，本提交）：按“定位 → 任务体验 → 核心能力 → 快速开始 → 日常使用 → 状态与边界 → 架构与文档”重组 README；详细配置、日志检查和本地安装迁入使用指南，同步文档索引与现有锚点引用。作为一个可独立回退的文档提交验收，不改产品行为。验收：类型/构建与 227 文件语法检查通过；正常用户权限完整回归 584 项（554 通过、30 平台条件跳过、0 失败），包含文档锚点与展示边界检查；离线演示、配置查看、72 个本地链接、PowerShell 示例语法和 Biome 259 文件检查均通过。未调用真实模型，详细命令见 CHANGES。

### SWE 实验分支隔离（2026-10-28）

- SW-R1（完成，本提交）：撤回 PR #12 的 main 变更；保留后续 README/中文文档整理，SWE 完整结果保存在 `feat/swebench-formal-results@dc7e659`。验收：构建通过、227 文件语法通过、完整离线回归 584 项（554 通过、30 平台条件跳过、0 失败）、Biome 259 文件零诊断；diff 与独立分支提交核对通过。没有重跑付费实验。


### 组件 LOO 付费结果收口（2026-10-28，完成）

按可独立回退的验收结论分两步提交：

- CE-P1（完成，本提交）：修正 LOO 后处理中的重复方向字段和“离线变差／付费反向”原因；构造双重复反例验收，重新计算四臂比较。构建/语法与完整 579/579 测试通过；只读复用原始付费证据，模型请求 0。
- CE-P2（完成，本提交）：记录四份完整批次的描述性结果、原 no-report 中断证据的排除边界、费用估价与逐题配对读数；更新进度与变更记录，公开汇总不包含原始 prompt 或工具正文。证据见 [开发批结果](COMPONENT-LOO-PAID-RESULT.md) 与 [机器比较记录](../samples/component-loo-paid-20261028.json)。

### 合并后组件 LOO 重冻（2026-10-27，零付费完成）

- CE-F1（完成，本提交）：在 main merge `54a1921` 的干净工作树重新冻结 full；三回退臂应用 `0fdc666` 与 `92538c9` 两项评测修复后分别重冻。四份 check、定向测试、`--validate-only` 与统一审计通过；共同配置、tool schema、精确源码差异、源码身份与离线输出哈希全部成立。48 条仅计划，实际运行/付费请求 0。新 digest、模型价格与证据见 [合并后冻结](COMPONENT-LOO-POSTMERGE-FREEZE.md)。这是独立的冻结验收记录，与旧 CE-2 结果分别保存。
- CE-F2（完成，2026-10-28）：四批分别取得明确授权并按固定顺序执行，每批上限 $22。首次 no-report 中断只产生 4/12 条完整观察，保留原证据且不补跑；另获一次 $22 完整重跑授权后完成 12/12。四份完整批次各 12/12，比较器全部可比性检查通过；三项归因均 `inconclusive`，详见 [开发批结果](COMPONENT-LOO-PAID-RESULT.md)。

### PR #8 合并前审查补强（2026-10-27）

两个可分别验收和回退的步骤，均在付费执行前完成：

- CE-R1（完成，`0fdc666`）：冻结与运行入口检查 `sourceBaseCommit..evaluationCommit` 的 `src/**` 无差异；临时仓库正反例覆盖文档变更允许、产品源码变更拒绝。验收 `pnpm check`、定向测试与 lint。合并后四臂须重新冻结。
- CE-R2（完成，`92538c9`）：LOO 归因中质量差异双向超过 1 条都要求轨迹审阅；去掉组件后质量明显提高时不得判组件 `signal`。验收比较器反例与相关回归；同步协议说明。

### 组件评测收口（2026-10-27，完成，付费未授权）

从最新 main `0b8b973` 开发，复用未合并的 `3752ca4` LOO 实现，重新验证；不沿用旧分支的测试通过声明。按可独立回退的验收结论分两次提交：

- CE-1（完成，`4251382`）：独立 LOO 协议、集中配置/允许变化/验收规则；显式冻结 `postCompactionPrune=false`；保持 NX-50 历史比较器；拒绝共同配置漂移、调换顺序、重复观察、伪造报告和意外源码差异。验收：完整隔离 576/576，最终定向 26/26、check 224、lint 253 无诊断；fixtures/offline/bench 通过，详见 CHANGES。
- CE-2（完成，`6bbc1de`；另有证据 LF 换行修正）：统一消融文档、从当前基线重新派生四臂并冻结 manifest，逐臂 `--validate-only` 与离线探针；记录 commit/digest/命令、零付费结果。旧准备材料保留；不执行付费批次。四份 validate-only 全过；共同字段、精确源码差异与离线输出审计通过，付费请求与实际 episode 均 0。证据见 [冻结验收](COMPONENT-EVAL-CLOSURE.md)。两个步骤分别提交并推送，一个 PR；三个回退源码分支仅供复现。

### NX-51 四臂逐项消融：旧分支准备记录（2026-10-26）

协议见 [NX-51 四臂消融](NX-51-COMPONENT-ABLATION.md)。`full`／`no-preview`／`no-projection`／`no-report` 四份 manifest 各 12 条，合计 48 条；每份仍是单 `context` 执行臂，`variant` 标识源码变体。四个可独立验证的步骤：

- NX-51-5a（旧分支已验证，`3752ca4`；本 PR 重新验收）：新增 `component-loo` split / `NX-51-component-loo-v1`、通用 LOO 比较器与离线探针校验。验收：`pnpm typecheck`、`pnpm check`、`pnpm lint`、隔离完整 `pnpm test` 536/536/0/0；新增 `eval-v2-loo-compare` 定向 7/7；NX-50 legacy 比较器测试保持不变。真实模型请求 0。
- NX-51-5b（待做）：从合并后的 `main` 派生四臂；三个变体各做一个只含预期 `src/**` 与测试适配的源码提交，同一份评测代码 cherry-pick 到四臂；每臂在源码提交上生成离线探针。
- NX-51-5c（待做）：四份 config/manifest 冻结到 `D:\Agent\outputs\nx51-component-loo-20261026\`，逐臂 `--validate-only`，记录 `paidRequests=0`。付费执行尚未授权。
- NX-51-5d（待做）：48 条真实批次，单批 $22、合计 $88 上限；只有取得该批授权后才执行 `--execute`，任一批 incomplete 即停，不补跑。

### NX-51 变慢任务诊断、摘要后裁剪与持久化（2026-10-25，零付费完成）

只读复用 NX-50 两批轨迹做耗时分解，诊断与逐题读数见 [NX-51-TIMING-DIAGNOSIS](NX-51-TIMING-DIAGNOSIS.md)。两个可独立验证的步骤：

- NX-51-1（完成，`9e30f5c`）：补两条回归测试并修复。第一条钉住目标案例确实裁掉“已结束且非当前”的旧任务，且摘要后的后续轮次不再带回；第二条钉住 `/continue`、重启恢复与“摘要用掉最后一次请求额度”的边界，同时用 `read_history` 验证原始事件仍可回读。实现为 `ContextBudgetRuntime.project()` 的 `pruneTargetTokens`／`prunedTaskIds`、`context/prune` 事件与主循环 `afterApplied` 钩子；原“不可约前缀”与“溢出兜底”用例改用当前 task 自身构造，语义不变。验收：定向 `budget`／`context`／`compaction-recovery`／`nx38-covenant` 28/28（covenant 4/4）；设置 `MINI_DSH_V2_RUNTIME` 后完整 `pnpm test` **525/525，0 fail，0 skipped**；`pnpm check` 197 files、`pnpm lint` 223 files 0 诊断、`pnpm fixtures:check` 25 项 `expected=true`、`pnpm eval:offline` 12/12 completed/accepted、`pnpm bench:components` 三项比较全过，均 exit 0。真实模型请求 0。
- NX-51-2（完成，本条目所在提交）：回填诊断证据（`scripts/analyze-eval-timing.mjs`、`docs/samples/nx51-timing.json`）、PLAN／REQUIREMENTS／DECISIONS 的规范条目，以及 [24 条 prune 开/关协议](NX-51-PRUNE-AB.md) 与 [48 条逐项消融设计](NX-51-COMPONENT-ABLATION.md)。24 条协议尚未生成 manifest、未执行、未授权；48 条放在它之后。
- NX-51-3（完成，2026-10-25）：从 `9e30f5c` 与 `cc2b769` 两个干净 HEAD 各冻结一臂 12 条，`--validate-only` 后先跑 `prune-on` 再跑 `prune-off`；实际 usage 估价 `$3.087115`，低于 $44 上限。结果：摘要 3→7、摘要耗时 43,249→105,394 ms、主动耗时 +37.7%、输出 token +48.4%，可靠完成 11→10、产物验收 12→12。结论为**摘要下降假设未获支持**，不把该行为作为默认推广；完整读数见 [NX-51-PRUNE-RESULT](NX-51-PRUNE-RESULT.md)。
- NX-51-4（完成，本条目所在提交）：按预注册规则改为显式 opt-in——`postCompactionPrune` 默认关闭，只有显式设为 true 才启用；两条持久化回归测试显式开启，另增默认关闭用例。验收：隔离完整 526/526/0/0；定向 28/28；check 197 / lint 224 / fixtures 25 / eval:offline 12/12 / bench:components 全过。默认行为回到 main；48 条三项组件消融在开关决定后冻结，当前建议统一以默认背景运行。任何复跑或新批次需重新授权。

### NX-50 PR5 组件版本对照（2026-10-25，零付费准备完成）

协议见 [NX-50-COMPONENT-AB](NX-50-COMPONENT-AB.md)。旧版 `74f8e89`、优化版 `0b24b32`，两边 cherry-pick 同一份评测代码；只跑 `context` 臂，6 题 × 2 次 = 每版 12 条。四个可独立回退的步骤：

- CMP-1（完成，`f3aab1f`）：`component` split、`NX-50-component-ab-v1`、单臂报告与 `sourceBaseCommit` 冻结。验收：plan-only 为 6 题/1 臂/12 episodes、caps 768 请求/1,536 工具/12M token/7.2M ms；component 冻结与单臂报告测试通过；`--split component --tier 2m` 拒绝。
- CMP-2（完成，`5665293`）：runner 的 1 episode/block、严格 HEAD/金额/usage 守卫、`startedAt`/`finishedAt`/环境 provenance。验收：错误协议在隔离与模型调用前拒绝；单臂 block 与 reserve 测试通过。
- CMP-3（完成，`e4dfe4b`）：离线比较器 `eval:v2-compare`，检查协议/任务/episode/臂/种子/模型/价格/tool schema，只允许 `src/**` 与 `package.json` 的已知差异，按预注册容差给出 pass/review/fail。验收：比较器定向 3/3；1 条容差、2 条失败、15% token 边界、双题退步 review、incomparable 拒绝。
- CMP-4（完成，`adabea5`）：本文件、CHANGES、PROGRESS 与 `docs/COMPONENT-OPTIMIZATION.md` 的零付费回填；不改变协议或门槛。
- CMP-5（完成，2026-10-25）：两批各 12/12 执行，旧/新可靠完成 12/12 对 12/12、产物验收 12/12 对 12/12；token 4,065,419→3,791,203（-6.75%），主动耗时 898,977→958,913 ms（+6.67%），均在预注册 15% 内，`gate=pass`、`mergeEligible=true`。逐题与边界见 [NX-50-RESULT](NX-50-RESULT.md)；main 合并待用户确认，不自动合并。

零付费验证（优化版 checkout）：`pnpm check` 197 files；设置 `MINI_DSH_V2_RUNTIME` 后 `pnpm test` 523/523/0/0（含全部隔离用例）；`pnpm lint` 221 files 0 诊断；`pnpm fixtures:check`、`pnpm eval:offline`、`pnpm bench:components` 均 exit 0。真实模型请求 0，未冻结付费批次、未合并 main。下一步是建 `74f8e89` 工作树、冻结两版 manifest 并做 `--validate-only`；付费执行需单批 $22 的独立授权。

### OPT-20261025 组件优化（进行中）

基线：远端 main `74f8e89721820ef514e26df71cbb05e0c69683c7`，本机 Node 24.16.0 / pnpm 11.22.0；509 tests / 479 pass / 0 fail / 30 skipped，check 193 files。沙箱 Bash 环境失败后已在正常用户权限下复跑。保留其他 checkout 的未提交工作。

按可独立回退的行为分五次提交，不修改历史模型实验或隐藏验收：

- OPT-0（完成，`c2ee97b`）：冻结同源离线组件测试集和基线。验收：工具边界/UTF-8/完整回读、长历史摘要投影、重复检查的交付报告均产生可复算 JSON，记录脚本及模块哈希。只测机制和资源量，不冒充模型成功率。
- OPT-1（完成，`00c8e32`）：工具预览的头尾共享字节额度，截断边界保留尾部。验收：12/12 固定探针满足尾标记、额度与回读，新增 UTF-8/重叠边界测试；完整 511/481/0/30。压力探针以双流填满原额度，阈值/预算/断言不变。
- OPT-2（完成，`cd17cbc`）：摘要可见性投影使用索引，避免反复扫描事件及无用消息序列化。验收：80 seed × 12 次差分与旧实现一致，嵌套/非法/unknown/原始请求保护不变；最大历史事件属性读取 2,133,569→25,070（-98.82%）。定向 37/37，完整 513/483/0/30。
- OPT-3（完成，`fda47d0`）：报告查询共享本次查询的文件版本，避免按检查条目重复读取。验收：1/8/32 检查的文件打开次数 5/19/67→2/2/2，报告证据哈希不变；下一次查询重新读盘、取消/分页/失败检查保留。定向 8/8，完整 513/483/0/30。
- OPT-1b（复核新增边界，完成，`14a0d1c`）：1～2 字节命令预览必须清空放不下的原采集 tail；奇数字节额度按 stdout ceil/stderr floor 分配。新增双流/UTF-8/ref 回读验收；不修改冻结探针。此修复按独立失败边界单独提交，随后完成 OPT-4。
- OPT-4（本地完成）：三组件固定量化门槛接入 `pnpm test` 和 `pnpm bench:components`；基线/脚本 SHA-256 钉版，空改进拒绝探针通过。完整 517/487/0/30、check 195 files、lint 无诊断；fixture checker、12/12 离线筛查、估算器核对、两条公开证据复算通过。结果与复现见 `docs/COMPONENT-OPTIMIZATION.md`；跨平台 CI 由 PR checks 提供，不用本机跳过替代隔离验收。

OPT-0 与 OPT-4 属于各自独立的验收结论；OPT-1/2/3 分别独立提交，全部完成后核对实际提交。真实模型泛化与供应商缓存收益须另行冻结并取得具体预算授权，当前不发模型请求。

### R10 正式评测执行器零付费准备（2026-10-20，工作分支验收完成）

独立提交 `430234e`：新增 `scripts/swebench/{run,report,workspace}.ts`，并扩展 `protocol.ts`/`preregister.ts`/`docs/EVALUATION-SWEBENCH.md`。行为边界：① 冻结文件同时包含开发批次（默认 5 题）与正式批次（50 题），开发题先选并从正式批排除，排除规则与确定性 arm 交错顺序写入 manifest；② 原始数据集只保留 `instance_id/repo/base_commit/version/environment_setup_commit/problem_statement/image`，gold/hidden 字段在预注册时剥离，执行器再拒绝仍带 `patch`/`test_patch`/`FAIL_TO_PASS` 的输入；③ `preregister` 缺模型、价格、基线命令、镜像 digest 或批次上限时保持 `draft`，只有齐备且 `--finalize` 才成为 `frozen`；④ 执行器复用 `createHarness`，每任务应用请求/工具/时间/输出/token 上限（金额上限按最大单价反推保守 token 上限），保存 session JSONL、终态、usage、空/非空 patch，基础设施失败与未知 usage 停批，批次金额与 episode 数量有硬上限，`--resume` 跳过已完成/中断 episode 而不重跑；⑤ 独立判分只读已保存 prediction，每批每臂使用新 run_id，官方判分失败保留为 error 分类并留在主分母；⑥ 报告给出 planned/executed 分母、每臂 Wilson 区间、预先声明的 candidate/baseline 与 context 两臂配对四格、精确 McNemar、失败分类与三条预声明失败轨迹，并关联 events/patch/session 路径。

验收：`node --test dist/test/swebench-protocol.test.js dist/test/swebench-preregister.test.js dist/test/swebench-run.test.js` 17/17；脚本化零模型端到端覆盖正常批次（空 patch、独立 mock 判分、四格统计）、基础设施停批、未知 usage 停批、批次恢复、draft 与 gold 拒绝。完整 `pnpm test` 508 tests／478 pass／0 fail／30 skipped，`pnpm check` syntax 192 files，`pnpm lint` 213 files／0 diagnostics。**未执行**任何付费模型调用、5 题开发批次或正式 50 题；外部 mini-SWE-agent 臂只有配置契约（执行器明确拒绝未提供适配器的 external arm），50 题镜像 digest、价格快照、开发批次观测与付费授权仍缺，manifest 保持 draft。

### R07 后续：MCP stdio 显式 env 边界（2026-10-20，工作分支 CI 验收完成）

提交 `6113bc7`：`createHarness` 对 stdio MCP 条目应用 `secureStdioEntry`，由 `src/app/mcp-stdio-launcher.ts` 用 `childEnvironment` 构造子进程 env 并代理 stdio。只继承 PATH、locale、临时目录与 Windows 系统目录；HOME/USERPROFILE 指向独立临时目录；显式 `${ENV_NAME}` 引用按名转交，值不进入 argv；provider key、代理、SSH agent、`NODE_OPTIONS` 与真实 HOME 不再继承；`HOME`/`USERPROFILE`/`XDG_*`/`NODE_OPTIONS` 拒绝显式转发。启动器对启动器自身显式置空 `NODE_OPTIONS`，避免 SDK 继承的 loader 注入先于清洗生效。SDK 继续负责连接、协议与生命周期；未修改 `node_modules`，也未临时改写 `process.env`。官方 server 若不响应 stdin EOF，启动器在 1 秒宽限后终止，避免 Windows 留下孙进程。

验收：真实 mock stdio 子进程测试验证 provider key/代理/SSH agent/`NODE_OPTIONS` 不泄漏、显式引用与 PATH 按契约传入、HOME 为独立临时目录、dispose 后 server 进程被回收；既有 list/call/timeout/disconnect/dispose 与拒绝审批用例保持通过；`secureStdioEntry` 幂等；show-config 仍只输出变量名。完整 `pnpm test` 497 tests／467 pass／0 fail／30 skipped，`pnpm check` syntax 187 files，`pnpm lint` 208 files／0 diagnostics；[CI 39421704013](https://github.com/BeforeLanding/mini-DSH/actions/runs/39421704013) 六个 job 全绿，SWE-bench 手动 PoC 按未触发配置跳过。上述记录取代本节 R07 残差中“仍可能继承代理/SSH agent/NODE_OPTIONS/真实 HOME”的历史描述。

### R10 候选环境一致性与无模型 PoC（2026-10-20，工作分支 CI 验收通过）

独立提交：`5b296d3` 改为逐路径 blob OID 比较（忽略 mode），并用 `git diff-tree --raw` 交叉核对，内容、增删路径或类型差异仍拒绝；`74144db` 修正 bind mount 参数并断言 `/testbed` 可写；`bc7a704` 恢复官方镜像 HOME（该提交把根因写成 `/root/.gitconfig` 不准确，后续实测证明镜像并未持久化 `safe.directory`），`217fd95` 最终以 `GIT_CONFIG_COUNT/KEY_0/VALUE_0` 注入 `safe.directory=/testbed`；`9bff11a` 输出失败工具调用的有界诊断；`f52699c` 让候选容器使用宿主 uid/gid，避免 `--cap-drop ALL` 下 root 不能写宿主创建的文件。

最终提交 `f52699c` 的手动 [CI 39395532729](https://github.com/BeforeLanding/mini-DSH/actions/runs/39395532729) 七个 job 全绿。候选证据 `D:\Agent\outputs\mini-dsh-swebench-poc\ci-39395532729\candidate-evidence.json`：镜像 HEAD `5efaed…`／base `cffd4e0…`，1828 个条目内容完全一致，1758 个仅 `100644→100755` mode 差异，`git diff-tree --raw` 为 1758 个 `M` 且对象变化 0；`write_file`、容器 Bash 与 `read_file` 双向可见，路径逃逸拒绝；网络 `none`、只挂 `/testbed`、只读根、非特权、`--cap-drop ALL`、容器用户 `1001:1001`；provider 请求 0。候选 patch 的独立官方判分为 1 submitted／1 completed／1 resolved、0 unresolved／0 empty／0 error、0 unstopped containers／0 unremoved images；同一 run 的两次 gold 判分也均 resolved／0 error。本地 `pnpm test` 494 tests／464 pass／0 fail／30 skipped、`pnpm check` 186 files、`pnpm lint` 206 files／0 diagnostics。

边界：本项只验收候选工作区、文件/Bash 同树、补丁导出与官方评分通道，不证明 mini-DSH 的模型能力或环境在所有任务上的等价性；5 题开发批次、正式 50 题、付费模型调用与新增云资源仍未执行、未授权。

### R06 后续：运行时可选校准（2026-10-20，工作分支验收完成）

独立验收步骤：运行策略新增默认关闭的 `tokenCalibration` 与有界 `tokenCalibrationMaxMultiplier`。主请求只从当前会话已确认的 provider usage 重建同模型／同工具 schema 样本；投影与硬输入约束使用不小于原估算的值，`model/start` 保留原始估算以免反馈污染。投影事件记录校准版本、参数、样本数及原始／有效估算；同一日志可复算。摘要请求仍只观测，未启用运行时校准。提交 `d4dc476`：定向 7/7、完整 487 tests／457 pass／0 fail／30 platform skip、check syntax 181 files、lint 201 files／0 diagnostics；[CI 39385717730](https://github.com/BeforeLanding/mini-DSH/actions/runs/39385717730) 六 job 全绿。默认开启须另有真实观测收益证据。

### R10 后续：官方无模型判分 PoC（2026-10-20，判分通道通过；候选适配已由顶部条目验收）

固定官方 Verified 数据集 revision `c104f840cc67f8b6eec6f759ebc8b2693d585d4a`，parquet SHA-256 `a45b1fe4e2f0c8390b2b2938ac83e92ed5979000856808f3679c07812e9e6dcd`；官方兼容 harness v3.0.17 commit `3f01bd622c0a22c00406139f69a234ef08225f22`。固定 `sympy__sympy-20590`（base `cffd4e0f…`），本地 500 行数据与 commit/hash/instance 预检通过。提交 `1007c68` 的手动 [CI 39387381791](https://github.com/BeforeLanding/mini-DSH/actions/runs/39387381791) 七 job 全绿；金标准 patch 仅用于无模型判分通道，两个不同 run_id 都为 resolved／0 error／无残留容器。镜像 digest `swebench/sweb.eval.x86_64.sympy_1776_sympy-20590@sha256:3a282752833ce34730ee0621e22033501c993f45742775ca57f04c9ff27178a0`。本机 Docker Desktop Service 停止，当前账户无法启动，但云端既有 CI runner 已完成判分。随后验证候选目录中文件工具与 Bash 同树、无密钥／oracle 挂载、失败清理与路径边界，不能把判分通道通过当完整候选适配。五题及正式付费运行需另行授权。

（历史记录：以下候选适配步骤已由顶部「R10 候选环境一致性与无模型 PoC」验收；保留原文作为当时计划与验收顺序的证据。）候选适配作为下一独立提交：把 Docker exec runner 接入 `createHarness`，只映射候选目录到 `/testbed`，用脚本化零模型请求验证宿主文件工具写入→容器 Bash 读取、容器 Bash 写入→宿主文件工具读取。由官方镜像导出 base checkout，记录一致的 base commit；探针结束后才由控制器在候选目录应用公开已知 patch，导出预测并交给新的官方 run_id 判分。预期验收还包括无网络／密钥／oracle／Docker socket 挂载、超时撤销容器、失败清理、路径逃逸拒绝和镜像 digest；CI 实测通过之前不能标记完成。

候选代码、脚本与手动 CI 步骤已写，本地 `pnpm check` syntax 184 files、`pnpm test` 489/459/0/30、`pnpm lint` 204 files／0 diagnostics；新增路径／env／超时定向契约 2/2。固定镜像上的候选容器与独立预测判分已由顶部 2026-10-20 条目验收。候选脚本结束前不把公开 gold patch 输入 Agent。

首次候选实测 [CI 39388591825](https://github.com/BeforeLanding/mini-DSH/actions/runs/39388591825) **红灯**：官方 gold 判分及构建通过，候选目录从官方发布镜像导出后 `git rev-parse HEAD` 为 `5efaed257c694e4452b4c8361aae1cd9cdefd6d1`，固定数据集的 `base_commit` 为 `cffd4e0f86fefd4802349a9f9b19ed70934ea354`。程序在运行 Agent 前拒绝该不一致。需核查导出目录的 Git 根与 base 对象是否存在，再决定重建镜像或修正导出路径；不能跳过校验，也不能把两次 gold resolved 当作环境匹配证据。

[诊断 run 39389384812](https://github.com/BeforeLanding/mini-DSH/actions/runs/39389384812) 确认 Git 根正确、base 对象存在（commit）、HEAD 标题为 `SWE-bench`。已把下一道门槛改为比较 HEAD 与 base 的整棵 Git tree 哈希；只有字节树完全相同时才能把候选 HEAD 重置到 base 后继续。若 tree 不同仍需重建镜像，不能仅靠 `git reset` 掩盖环境差异。后续 `5b296d3` 的逐路径 OID 比较与 `f52699c` 的手动 CI 已完成该差异的界定与验收（见顶部条目）。

[tree run 39389944509](https://github.com/BeforeLanding/mini-DSH/actions/runs/39389944509) 证实镜像 tree `67df329450c30a6d53661f9c01ce3d486df750ba` 与数据集 base tree `7d23c0279ecd62722b2c0d71d6596bbd9eabdd32` 不同，继续红灯。后续 `5b296d3` 的逐路径 OID 比较证明这是 **1758 个 `100644→100755` 的纯 mode 差异**，内容零差异；最终结果见顶部条目。原始发布镜像的两次 gold 成绩仍只是其自身评分通道证据。

### R11 可安装、可展示、可解释（2026-10-20，工作分支验收完成）

新增 `LICENSE` 与 `NOTICE`：教程基线 `huangjunsen0406/mini-dsh`（MIT，止于 `c5fc9c4`）的版权声明保留，自有扩展写 Jeffery JIA；`unknown`/`CodexSandboxOffline` 不映射为个人，不做 `.mailmap` 或历史改写。包名改为有效的 `@beforelanding/mini-dsh`，版本 `0.1.0`，保留 `private: true` 防误发；`npm view` 确认两个名称当前均未注册。新增打包内的 `mini-dsh demo [fix]`：在临时项目里脚本化完成失败测试→读文件→修复→通过，零网络、零 key、不依赖 `test/fixtures`。新增 `docs/CASES.md`、`docs/ARCHITECTURE.md`、`docs/README.md`；README 首屏加入证据入口与 `demo fix`，本地 tarball 安装命令改为通配实际文件名。CI 新增 `package-install` job：在仓库外含空格路径安装 tarball，运行版本/帮助/show-config/demo/inspect，并拒绝包含 test/docs/samples/.env 的包。

验收：Windows 含空格路径安装后 `--version`=0.1.0、`--help`、`--show-config`、`inspect` 样例与 `demo fix`（PASS）均通过；tarball 内容仅 `dist/`、`plugins.config.js`、README/LICENSE/package.json。本地完整 `pnpm test` 485 tests／455 pass／0 fail／30 skipped、`pnpm check` syntax 181 files、`pnpm lint` 201 files／0 diagnostics。`30ec880` 的 [CI 39382540216](https://github.com/BeforeLanding/mini-DSH/actions/runs/39382540216) 六 job 全绿，其中 `package-install` 在 Ubuntu 完成同一套 tarball 安装与零 key 命令验证。R11 在工作分支验收完成；未发布 npm、未打 tag/Release、未部署 ECS，这些仍需明确授权。

### R10 外部子集与上下文消融（2026-10-20，执行器零付费准备完成，付费运行阻塞）

新增 `scripts/swebench/protocol.ts` 与 `scripts/swebench/preregister.ts`、`test/swebench-protocol.test.ts`、`docs/EVALUATION-SWEBENCH.md`。离线适配包括：按 repository 分层、固定 seed 的确定性子集选择（不使用事后自造难度）；配置上限预算（题数 × 臂数 × 每题 cap + 开发批次 + 计算储备，明确不是预期花费）；官方 predictions 三字段校验（空 patch 允许）；宿主候选目录→容器 `/testbed` 的显式映射与越界拒绝；episode 汇总保留基础设施失败在主分母、未知成本单列。预注册 CLI 需要真实 dataset revision 与官方 harness commit，写入 arms、scoring、镜像 digest 待补项与 `paidRequests: 0`。

验收：协议测试 5/5；用 60 条合成元数据跑 CLI，得到 50 题、3 个 repository、4 臂、上限 $109.50、`paidRequests: 0`。真实数据集 revision、官方 harness commit、单题镜像 digest 与无模型判分/候选 PoC 已由顶部 2026-10-20 条目执行并验收。后续 `430234e` 补齐开发/正式批次冻结、执行器、独立判分与报告；其零付费端到端验收见顶部「R10 正式评测执行器零付费准备」。**仍未执行**：5 题开发批次、正式 50 题或任何付费模型调用；同模型基线适配器、50 题选择文件与镜像 digest、价格快照仍需在付费授权前冻结。不预填“50 题约 $2”。

### R09 公开合成证据包与离线复算（2026-10-20，工作分支验收完成）

新增 `scripts/export-public-evidence.ts`：用脚本化 `repair` fixture 生成两条专门合成的完整轨迹——`normal-fix`（正常修复）与 `provider-recovery`（首次 429 后重试成功）。每条包含 `events.jsonl`、`patch.diff`、`verification.json`、`manifest.json`（schemaVersion、source commit/dirty、模型标签、预算、任务集与 seed、工具 schema digest、策略版本、环境、价格快照、缺失计数）、`report.json` 与 `SHA256SUMS`。事件在写入前把临时工作区/主目录替换为 `<tmp>`/`<home>`，不包含密钥、真实用户提示或私有工具输出。新增 `docs/EVALUATION.md` 与 `docs/RESULTS.md`，明确合成轨迹不是能力证据、历史 NX-45 原始日志保持私有。新增 `scripts/recompute-report.ts`：离线校验 checksum、从事件复算 report、用 `inspect` 确认完整可读，并重建/比对 RESULTS，不需要 API key 或网络。成本按 `(input−cacheRead)×inputPrice + cacheRead×cacheReadPrice + output×outputPrice` 计算；estimated 尝试单列不进成本，不用零填补。

验收：新目录只需 `events.jsonl` 与已提交文件即可复算；`node dist/scripts/recompute-report.js docs/samples --check` 输出完全匹配；`test/public-evidence.test.ts` 在 CI 中执行同一校验，并断言 provider-recovery 至少有一次 retry；两条样例均通过 fixture 验收。样例提交 `f334b3e`，checksum 行尾修复 `acd193e`；`30ec880` 的 [CI 39382540216](https://github.com/BeforeLanding/mini-DSH/actions/runs/39382540216) 六组通过，R09 在工作分支验收完成。真实 provider 请求 0。

### R08 隔离测试进入 required CI（2026-10-20，工作分支验收完成）

抽出 `IsolationBackend` 接口（`visibleHostPath`、`capabilityManifest`、`preflight`、`run`、`dispose`）：Windows 保留 WSL→bwrap；新增 Linux 原生 bwrap，使用宿主 Linux 路径与 `MINI_DSH_V2_RUNTIME` 固定的 Node 22 runtime，不搬 WSL 路径转换。preflight 实际验证命名空间可用、无非回环网络接口、工作区可写、工作区外 sentinel 不可见、超时能收掉后代进程，并输出 runtime digest。CI 新增 `Isolation (ubuntu-latest, Node 22)` job：安装 bubblewrap、用 `eval-v2-prepare-runtime.sh` 准备固定 runtime、运行契约/隔离/fixture 三组测试；TAP 中出现 `# SKIP` 即失败，失败上传 TAP。平台无关契约测试与平台专用实测分开；WSL 专用参数仍在 `isolatedCommandArgs`，Linux 自动选择 `linux-bwrap`。`eval-v2-run`、`smoke-run`、fixture probe 改用统一后端；`distro` 只在 WSL 需要。

首次远端 isolation job 在准备 runtime 时失败（旧 `.deb` 清单的 `libada-url0-3` 不在 ubuntu-latest 仓库），已改为官方 Node 22.22.1 tarball + 固定 SHA。第二次已进入测试，但 Ubuntu 24.04 的 AppArmor 限制使 bwrap 配置 loopback 失败（`RTM_NEWADDR: Operation not permitted`）；CI 改为关闭 `kernel.apparmor_restrict_unprivileged_userns`，不降低隔离参数、不跳过测试。本地用 WSL 原生 bwrap 和同一 runtime 实跑：契约 4/4、隔离 3/3、V2 fixture 31/31，**0 skipped**；Windows 宿主完整 `pnpm test` 478 tests／448 pass／0 fail／30 skipped（本机无 Linux runtime，按条件跳过），`pnpm check` syntax 173 files，`pnpm lint` 187 files／0 diagnostics。`642f693` 的 [CI 39381000750](https://github.com/BeforeLanding/mini-DSH/actions/runs/39381000750) 五个 job 全部通过，isolation job TAP 为 38 tests／38 pass／0 fail／0 skipped。R08 在工作分支验收完成，main 未合并；真实 provider 请求 0。

### R07 MCP 成为可控插件能力（2026-10-20，工作分支验收完成）

删除内置 context7 条目，`plugins.config.ts` 默认为空；MCP 只从用户目录级 `~/.mini-dsh/mcp.json`、`MINI_DSH_MCP_CONFIG` 或显式 `--mcp-config <path>` 读取，工作区本地文件不自动加载，`MINI_DSH_MCP=0` 可关闭。新增 `src/app/mcp-config.ts`：严格校验 serverName/transport/字段，stdio `env` 与 HTTP `headers` 只接受完整 `${ENV_NAME}` 引用，缺变量时启动失败并点名，`--show-config` 只展示变量名与缺失项、不连接 server。MCP 装配移入 `createHarness` 的可选 `mcpServers`，评测/离线入口不传即禁用；重复 serverName 拒绝，连接失败固定 `failOnStartupError=false`。第三方工具经 ToolRuntime 中央授权按 unknown 默认询问，`autoApprove` 不自动授权；dispose 释放注册项与子进程。

残差（2026-10-20 核查，**已由 `6113bc7` 解决**）：当时 stdio 子进程最终由 MCP SDK 启动，使用 `@deepseek-ai/dsh-subprocess` 的共享清洗（只丢弃名称含 `KEY`/`PASSWORD`/`SECRET`/`TOKEN` 的变量与 `DSH_*`，再合并显式引用），**没有**复用 Bash 的 `childEnvironment` 严格允许列表；代理、SSH agent、`NODE_OPTIONS` 与真实 HOME 仍可能被继承。该历史边界不再成立；当前实现见顶部「R07 后续」条目与 README「已知限制」。显式配置 MCP server 属于用户主动授权。

验收：默认无配置时无 MCP 工具、不加载插件；用户级/显式配置可加载本地 stdio mock server 的 list/call；超时与调用中退出返回错误而非挂住；拒绝审批时 mock 计数器不增加；重复 serverName、字面 secret、缺失变量、非法 transport/url/未知字段均拒绝；show-config 不展开 secret 且不连接；dispose 后工具不可解析。新增 `test/mcp-config.test.ts` 6 条与 `test/fixtures/mcp/mock-server.mjs`；本地 `pnpm check` syntax 172 files、`pnpm test` 474 tests／444 pass／0 fail／30 skipped、`pnpm lint` 186 files／0 diagnostics。`f413f44` 的 Node 20.18.1 两组因 MCP SDK 的 `Promise.withResolvers` 红灯；最低版本已提高到 Node 22，CI matrix 改为 22/24，配置 MCP 时低版本显式失败，未删除或跳过测试。`642f693` 的 [CI 39381000750](https://github.com/BeforeLanding/mini-DSH/actions/runs/39381000750) 五个 job 全部通过，R07 在工作分支验收完成。真实 provider 请求 0。

### R06 token 估算在线观测与受控校准（2026-10-20，工作分支验收完成；阶段 B 运行时接入未启用）

新增 `src/core/token-calibration.ts` 与 `scripts/report-token-error.ts`，并以可选字段 `model`、`schemaDigest` 扩展 `model/start`（旧日志缺字段时归 unknown，读取兼容）。阶段 A 默认只读：`inspect` 文本/JSON 与 `pnpm token:error <events.jsonl>` 都只用 `usage.source=provider` 的已配对请求，报告 `(estimated−actual)/actual`、低估率、绝对相对误差 p50/p95，按 main/summary、model、schema digest 和估算器版本分层；缺 usage、estimated usage、实际为零、孤立 usage、被拒绝与重复 usage 单列且不参与统计。阶段 B 校准是默认关闭的纯函数：rolling `actual/estimated` 保守分位乘安全边际，样本不足回退 1，乘数下限 1、上限可配置；确定性可由同一事件序列重建。保留 `token-estimator.ts` 原文件与 NX-08c 语料/估算器哈希，不删也不放宽历史测量。

验收：合成 provider usage 可逐条复算误差；摘要重试归入摘要组；缺 usage/估算 usage 等不进样本；`inspect` 与 JSONL 重放得到相同摘要；校准关闭时乘数为 1，样本不足回退，异常巨大比率被上限夹紧且 `applyTokenCalibration` 不会降低原估算；历史 40 条语料测试保持通过。本地新增 5 条测试，完整 `pnpm test` 468 tests／438 pass／0 fail／30 skipped，`pnpm check` syntax 170 files，`pnpm lint` 184 files／0 diagnostics；提交 `051f962`：[CI 39378725489](https://github.com/BeforeLanding/mini-DSH/actions/runs/39378725489) 六组通过。R06 在工作分支验收完成。运行时默认不应用校准，阶段 B 接入需观测收益与独立验收。真实 provider 请求 0。

### R05 稳定前缀与压缩策略（2026-10-20，工作分支验收完成）

R04 `0e19c0c` 的 [CI 39349743566](https://github.com/BeforeLanding/mini-DSH/actions/runs/39349743566) 六组通过。① 时间与规则选择分离提交 `740a453`：[CI 39350164894](https://github.com/BeforeLanding/mini-DSH/actions/runs/39350164894) 六组通过。② 规则版本提交 `da7d728`：[CI 39350675148](https://github.com/BeforeLanding/mini-DSH/actions/runs/39350675148) 六组通过。③ 摘要目标及修订引用提交 `23e036c`：[CI 39351116486](https://github.com/BeforeLanding/mini-DSH/actions/runs/39351116486) 六组通过。④ 摘要结构校验提交 `e7b2985`：[CI 39351872653](https://github.com/BeforeLanding/mini-DSH/actions/runs/39351872653) 仅五组绿，Windows Node 20 的既有 Bash 验证组合用例在 800 ms 超时下误使落盘失败探针未执行。修复把超时/取消与落盘失败拆成独立测试，后者用正常命令超时并在缺标记时带出实际错误，提交 `fd0277a`：[CI 39352323711](https://github.com/BeforeLanding/mini-DSH/actions/runs/39352323711) 六组通过，R05d 验收完成。⑤ 阈值分名、压缩后目标线与滞回抑制已实现：硬输入上限、压力触发线（预算 × 0.8）与压缩后目标线（预算 × 0.65）分名；应用压力压缩后仍高于目标线或减少不足 `max(64, 5%)` 时，本 run 抑制重复压力压缩并记录 `context/pressure-suppressed`；溢出兜底与显式 `/compact` 保留。既有 52k–65k 反复压缩用例改为断言只压缩 1 次并记录原因。提交 `8521547`：[CI 39378211275](https://github.com/BeforeLanding/mini-DSH/actions/runs/39378211275) 六组通过；本地 `pnpm check` syntax 167 files、`pnpm test` 463 tests／433 pass／0 fail／30 skipped、`pnpm lint` 181 files／0 diagnostics。R05 在工作分支验收完成，main 未合并。真实 provider 请求 0。

### R04 保留真实命令尾部（2026-10-20，工作分支验收完成）

R03c `9cac19b` 的 [CI 39348950645](https://github.com/BeforeLanding/mini-DSH/actions/runs/39348950645) 六组通过。>9 MiB stdout/stderr 真实尾部反例先红后绿。各流独立计实际字节，内存保留有界前缀与 8 KiB 尾环，管道始终排空；provider 预览含真实尾。稀疏结果版本 2 保存前后可读区间，`read_tool_result` 在缺口返回 `unavailable` 与尾部起点，不能伪称全文可回读；旧结果版本 1 保持可读。新测试验证重启回读。提交 `0e19c0c` 本地 `pnpm check`（syntax 166 files）、`pnpm test`（459 tests / 429 pass / 0 fail / 30 skipped）、`pnpm lint`（180 files / 0 diagnostics）通过；[CI 39349743566](https://github.com/BeforeLanding/mini-DSH/actions/runs/39349743566) 六组通过。真实 provider 请求 0。

### R03 有账本的 provider 重试（2026-10-20，工作分支验收完成）

R02b `7519753` 的 [CI 39261106135](https://github.com/BeforeLanding/mini-DSH/actions/runs/39261106135) 六组通过。独立提交：① `Retry-After` 与纯策略 `6b04b03`，[CI 39347765168](https://github.com/BeforeLanding/mini-DSH/actions/runs/39347765168) 六组通过。② 主请求逐次账本 `f6afb07`，[CI 39348450133](https://github.com/BeforeLanding/mini-DSH/actions/runs/39348450133) 六组通过；本地完整 424 通过／30 跳过。③ 摘要请求复用有账本策略，合成 429/503→成功与 401/部分流即停、AgentLoop 压缩集成通过；提交 `9cac19b`，本地完整 427 通过／30 跳过、check/lint 通过，[CI 39348950645](https://github.com/BeforeLanding/mini-DSH/actions/runs/39348950645) 六组通过。本项真实 provider 请求 0；进入 R04。

### R02 环境与统一工具授权（2026-10-19，工作分支验收完成）

R01b 提交 `2eb28d3` 的 [CI 39258324293](https://github.com/BeforeLanding/mini-DSH/actions/runs/39258324293) 六组通过。独立提交边界：① R02a 子进程环境最小继承、独立临时 HOME、显式额外变量提交 `70d4048`，[CI 39259211634](https://github.com/BeforeLanding/mini-DSH/actions/runs/39259211634) 六组通过。现有 MCP 配置为 streamable HTTP，没有 stdio 子进程启动点；R07 增 stdio 时必须调用同一环境构造器。② R02b ToolRuntime 执行前中央授权、未知/第三方默认请求单次批准、内置工具保留已有审批和操作前复核提交 `7519753`，[CI 39261106135](https://github.com/BeforeLanding/mini-DSH/actions/runs/39261106135) 六组通过；本地 418 通过／30 跳过、check/lint 通过。env 过滤降低传播面，HOME 隔离不等于文件系统或进程级沙箱。

### R01 结构化错误与可恢复诊断（2026-10-19，工作分支验收完成）

基线为 R00 工作分支 `b8ba09d`。① provider 安全分类 `5a96257` 已独立提交、推送，[CI 39256249087](https://github.com/BeforeLanding/mini-DSH/actions/runs/39256249087) 六组通过。② `run/error` 契约、运行时校验、JSONL 解析/恢复/inspect 和主请求、摘要、工具阶段记录提交 `2eb28d3`，[CI 39258324293](https://github.com/BeforeLanding/mini-DSH/actions/runs/39258324293) 六组通过；本地 `pnpm test` 413 通过／30 跳过、check/lint 通过。测试覆盖旧日志可读、新日志可重放、唯一 `run/finish`、坏 JSONL 与假 token 脱敏。旧读取器遇新事件可能只显示部分前缀。

### R00 可信 CI 恢复（2026-10-19，工作分支验收完成；main 待合并）

基线 `32e25989d1d36354cba91664cd304fb8250769a2`，独立克隆 `D:\Agent\mini-DSH-execution`，分支 `fix/mini-dsh-portfolio-r00`。历史 [CI 39133594202](https://github.com/BeforeLanding/mini-DSH/actions/runs/39133594202) 四个 required job 在测试步骤失败：Windows Node 22/24 各 1 条、Ubuntu Node 22/24 各 2 条；共同错误为 `smoke replay project context workspace mismatch; no API fallback`。根因：工作区路径在嵌入 JSON 中的转义形式未被规范化，重放又按原路径而非规范化 token 检查；Windows 本机基线定向测试 9/9 通过，未复现 CI 的路径环境，但新增跨平台用例覆盖了该分支。

独立验收与提交：① 首个修复 `93c6ab0` 本地通过，但 [PR run 39254115258](https://github.com/BeforeLanding/mini-DSH/actions/runs/39254115258) Ubuntu 3/3 通过、Windows 3/3 仍在 repair smoke 失败；真实路径补丁 `21fac6b` 补齐 `fs.realpath`／`path.resolve` 别名映射和回归。本地定向 12/12、完整 408 通过／30 跳过、check/lint 通过；[PR CI 39255149181](https://github.com/BeforeLanding/mini-DSH/actions/runs/39255149181) 六组均通过，**完成**。② CI 失败诊断 `ed9151d`；[手动失败探针 39254181030](https://github.com/BeforeLanding/mini-DSH/actions/runs/39254181030) 六个 job 全红、六份 TAP 均上传，已下载 Ubuntu Node22 产物核对 `not ok 21 - CI diagnostic probe`，**完成**。③ `21fac6b` 的 Ubuntu/Windows × Node 20.18.1/22/24 各 job `438 executed / 408 passed / 0 failed / 30 skipped`，工作分支 R00 验收完成。main 尚未合并，不能宣称 main CI 已恢复。

### NX-49 只读会话 inspect（2026-10-18，done）

基线 `1de2d5007e26024a764e1084cc55c009cd1486b6`，工作树干净。独立验收和预计本地提交边界：① 复用 JSONL 校验规则的逐行解析，提供无模型／工具运行时的 `mini-dsh inspect <events.jsonl> [--json]`、证据完整性告警和会话／最近 run 统计；合成日志覆盖正常、预算、拒绝、缺 usage、摘要缓存、多轮、legacy-current 与坏尾，验证只读及 NX-45 交叉读数（**done**，`64477e1`）。② 增 `--trace` 的有界脱敏事件轨迹，只显示事件号／类型／工具名称／停止原因；测试敏感正文不泄露（**done**，`1ac11c1`）。③ README 说明命令、口径和退出码，从新 tarball 在仓库外安装验证无 key 的文本／JSON／轨迹（**done**，本步提交）。每步通过相关检查后独立本地提交；不改策略、预算、旧日志或回放规则，不付费、不发布或推送。

### NX-48 可安装 CLI（2026-10-18，进行中）

基线 `fa9e6542092191c708665badccc5333f1075b40c`，工作树干净。独立验收和本地提交边界：① 复用生产入口，为 `mini-dsh` 增加可执行 bin、`--help`／`--version`、有限打包清单与缺配置提示；从本地 pack 在仓库外隔离安装，验证无密钥命令、空格路径、工作区与 `.env` 来源、交互启动退出及包内容；必要定向测试（**done**，`3289c14`）。② README 增可复现的本地 pack／安装／启动说明及未发布、配置和数据路径边界（**done**，本步文档提交）。两步均不调用真实模型、不发布／推送、不更改 Harness 策略、预算或历史回放。

### NX-47 frozen 会话快照生命周期（2026-10-18，进行中）

基线 `0a4f1311ac3654ead01d0b0bfc43349f9e8a7262`，工作树干净。独立验收与本地提交边界：① 用会话 JSONL 保存并恢复 frozen 时钟与项目提示快照，同会话稳定、新会话及 reset 刷新、切换不串用；旧会话缺快照时标记按当前环境取样并由 CLI 提示，模型派发前确认落盘；定向离线测试覆盖这些边界及 live（**done**，`b2be72c`）。② 更新 README，清楚区分提示快照与 `project_context` 当前磁盘结果，记录旧日志及回放边界（**done**，本步文档提交）。两步均不调用真实模型、不修改历史实验或预算、不推送。

### NX-46 生产配置对齐与求职交付（2026-10-18，进行中）

基线 `5140e41c14f02839e13b4393aee4394ede74f079`，工作树干净。独立验收和本地提交边界：① 生产入口对既有 `contextLayout` 与工具预览大小提供有校验的显式选择，保持 live/16 KiB 默认（**done**，`e1598af`，定向 5/5）；② 增加不需要 API key 的新会话有效配置只读查看，标出值与来源，不暴露环境全集或项目正文，验证非法值与零请求（**done**，`403692c`，定向 6/6）；③ 简化 README 首次上手路径，核实并实际运行零付费演示，写清 v2.1 两臂映射、frozen 时钟/规则生命周期与 NX-45 结果（**done**，本步文档提交，完整测试 398 通过/30 跳过）。三项可分别回退；不改冻结协议或预算，不运行真实模型、不推送。

### NX-45 探索收口（2026-10-17，进行中）

基线 `fed19a7c648b9f7f49f4a0254f7f15c80c8df099`，工作树干净。独立验收与提交边界：① 摘要 usage 缓存累计修复（**done**，`4241964`；定向 14/14、全套 394 通过/30 跳过）；② 从原始 `model/usage` 独立重算费用与字段，在新目录保存哈希及差异（**done**，`3dda2ff`）；③ 交付两臂探索结论与 UC01/RC01 末尾离线轨迹分析（**done**，本步文档提交）。后两项只读原始证据；真实模型请求 0，不推送或重跑。

### NX-45 两臂开发探索零付费冻结（2026-10-17，离线完成，待最终 manifest）

基线 `7befdb4`，工作树干净。只做 6 个独立开发任务 × Baseline/Full × 2 次的 24 episode；不调用真实模型、不推送。独立验收和本地提交：① `2e2d06c` 给现有 v2.1 计划/冻结/报告增加独立 development 协议、六题固定 block 与平衡顺序、固定分母及探索性结论，定向 7/7；② `0ff5943` 复用现有运行器补干净 HEAD/schema/usage/费用异常停批门禁及每请求费用预留，正常任务失败继续；定向 21/21、六题隔离验收 31/31、完整离线测试 393 通过/30 跳过；③ 本步回填协议、历史曝光、价格快照、费用区间、命令与报告结构后提交。随后在最终干净 HEAD 冻结新命名空间 manifest，复核 digest，不再改仓库。原 NX-42/NX-44 证据只读。

### NX-44 smoke-v2 repair 零付费回放收口（2026-10-17）

基线 `98c8971`，工作树干净；原录制、原 smoke 结论只读，不调用真实模型、不推送。可独立回退的步骤：① 限定 Bash `cwd` fixture 根映射与 `durationMs` 指纹归一化，保留其真实审计值；其余内容逐字核对，加入正反例和录制主请求上限的预派发拒绝。验收：定向测试、完整离线测试、无 API 后备。② 在新隔离 fixture 完整回放六条真实请求，保存首分歧、消费数、候选 hash、独立验收与分开账本；验收：录制消费完毕、`max_steps`、候选 hash 相同且独立验收通过。两步分别提交；不扩展录制平台或更改生产任务与预算。结果见 [回放复盘](NX-44-REPAIR-REPLAY.md)。

### NX-44 smoke-v2 短修复重测零付费准备（2026-10-17，离线实现完成，待最终冻结）

基线 `69c0fb4`、工作树干净；只选 repair，不改题面、模型参数及上限。独立提交：① `bdd8eab` 冻结与运行入口显式场景选择、所选有序场景参与 digest、运行前逐项核对并仅调度所选场景，模拟 repair 与篡改拒绝通过；② `92829ed` 所选场景金额下限和主/摘要单次预留，预算停止后保存候选并独立验收通过；③ 本步修正官方模型版本标签，并验证合成 repair 的完整 Harness 回放、录制完整及无 API 回退，提供未来真实多请求轨迹的回放步骤。完整离线套件 389 通过、30 跳过、隔离探针 3/3；真实请求 0。最终在干净 HEAD 上零付费冻结，新证据目录只预留、不执行；不推送。

### NX-44 smoke 后续零付费修复（2026-10-17，离线完成）

基线 `7aead4e`，历史批次只读。独立提交：① `cfe3008` edit_file 仅 CRLF/LF 兼容，原 fixture 的 seq 53/85 及唯一性、hash、字节边界测试；② `96d3fd0` 预派发拒绝与已派发未知用量分开记录和计数，覆盖请求/金额闸门及网络中断；③ `09b3841` 修复场景停止后保存候选并独立验收，三个状态和失败证据分别落盘；④ `3d61209` 注入录制环境使动态 system 可严格核对，旧轨迹在新工具 schema 首个分歧处停止。阶段末完整测试 386 通过、30 跳过、0 失败，真实请求 0。短修复重测只形成拟议清单，需新冻结、新目录、另行授权。

### NX-44 真实 smoke 零付费准备（2026-10-17，离线完成）

基线 `dc4d700`、工作树干净。独立验收：①专用录制/严格回放适配器和隔离 fixture 快照，提交 `1a09020`；②三场景 smoke 清单、独立执行入口及离线预算/隔离门禁，模拟协议/回读及完整测试通过，提交 `0820e8f`；③逐请求金额闸门通过离线验收，本次提交后按最终 HEAD 冻结清单及官方价格预算，生成物写 `D:/Agent/outputs/mini-dsh-smoke-freeze-final-v2-20261017/`，以其中 manifest 为准。旧日志仍不能严格回放，付费执行待单独授权。

冻结前补充的独立金额边界：`--max-usd` 除了检查整批储备，还按 provider usage 逐请求累计峰时估算，下一次请求前预留 1M 输入及该次输出上限；usage 未知即停。模拟模型金额闸门及完整测试已通过，待本步提交后按新最终 HEAD 重新冻结。此前外部 freeze 仅作中间证据，不能作为最终执行清单。

### NX-43 测试准备（2026-10-17）

独立提交边界：①历史证据只读索引与失败事件脱敏诊断，可单独重建与回退；②共用生产/v2装配、能力差异门禁和 v2.1 协议隔离，独立改变模型可见工具表。两项均不改变提示词文案、预算、thinking 或旧证据。验收分别是 8 批/137 条及结构事件复核，和生产/四臂 schema 一致、回读/预算/unknown/部分响应离线测试与完整仓库检查。详见 [NX-43 记录](NX-43-TEST-PREP.md)。严格回放因旧日志缺完整请求指纹，按证据边界不实现；真实 smoke 待新冻结、当时价格和单独授权。

### NX-42 20-task Harness Benchmark v2（离线题库与执行基础设施已实现）

**NX-42-20 正式1M清单已冻结、待单批授权（2026-10-16）**：在1M通过预注册档位条件后，于干净提交`51a93ff`冻结20题×4组×3次清单`dc9ed2d5…`，240次，零费用隔离预检通过、付费请求0。按本次5题20次校准实耗简单外推约$31，但正式题型和两项中间消融臂尚无同版本实耗，此数不是上限；串行耗时约10小时量级亦仅为校准外推。正式批次的金额上限与运行须独立授权，现未启动；见CHANGES的NX-42-20。

**NX-42-19 新冻结1M校准完成（2026-10-16）**：清单`b4a3bcbb…`的5题20次获单批$8上限授权，20/20完整执行、无基础设施错误，峰时价估算$2.6090。独立重算摘要一致；可靠成功Baseline 5/10、Full 4/10，产物验收10/10、8/10。Baseline落在预注册3～8区间，Full主动机制触发9/10次，压力压缩覆盖UC01/RC01、旧任务裁剪出现在多阶段题、信息题有预览截断，故1M通过档位选择；Full−Baseline为−10个百分点，不能宣称效果提升。正式240次未启动，下一步冻结正式清单、形成费用估算并取得独立授权；见CHANGES的NX-42-19。

**NX-42-18 恢复产物验收计数（2026-10-16，完成）**：此前补基础设施错误上界时误删报告中的`artifactAccepted`；现恢复该字段并新增“产物验收通过但预算停止”的回归，可靠成功口径未改。第三批2M原始记录独立重算摘要和Full−Baseline主值不变，补回Baseline 10/10、Full 8/10的产物验收计数。完整测试368通过/30跳过、语法与Biome通过；见CHANGES的NX-42-18。

**NX-42-17 第三批2M校准完成（2026-10-16）**：预检清理修复后重新冻结于提交`a828401`、清单`3c5e28f8…`，沿用同一批未开始的$10上限授权；20/20执行、无基础设施错误、估算$3.2628。独立报告摘要一致；可靠成功Baseline 10/10、Full 6/10，Full−Baseline为−40个百分点，不能宣称Harness有效。Full 9/10次触发主动机制，压力压缩覆盖3根、旧任务裁剪2次、信息题预览截断存在。按预注册Baseline 9～10次分支，下一步仅可重冻结并另行授权1M档校准；正式240次未启动。见CHANGES的NX-42-17。

**NX-42-16 第三批2M预检临时目录锁（2026-10-16，已解决）**：用户对清单`15cbd215…`的5题20次、$10上限单批授权后，付费入口三次均在模型调用前因Windows/WSL临时目录清理`EBUSY`失败，证据目录未创建、付费请求0。空目录稍后可删除；预检清理增加有限重试，题目、模型、策略与金额上限不变。提交`a828401`后重冻结并通过零费用预检；同批授权下的实际20次见NX-42-17。

**NX-42-14 修复后2M批次中途流失败（2026-10-16，批次已封存）**：冻结提交`e63dc97`、清单`ac045b41…`的20次校准获单批$10授权；运行器在第11条FC01/1/full的基础设施错误后按新闸门停批，执行11/20、缺失9条，估算$1.8636。该条前三次模型请求成功，第四次产生部分流后`complete=false`且usage为估计值；无HTTP状态，具体错误文本未落盘。独立报告摘要一致、`incomplete=true`、主效应不可估计。下一独立步骤是补充脱敏错误诊断并离线验证，然后重新冻结；新付费批次须另行金额授权。

**NX-42-15 脱敏错误诊断（2026-10-16，离线验收完成）**：返回型错误和抛出型错误共用有限长度诊断，写外部`error.json`：类别、脱敏消息、HTTP状态、最后一次模型请求是否完整及usage来源；不写凭证或原始流。边界测试覆盖密钥遮盖、长度上限和中途流用量。完整测试368通过/30跳过、语法与Biome通过。下一步在干净提交重新冻结；新付费校准须另取金额授权。

**NX-42-13 2M校准基础设施失败处置（2026-10-16，离线验收完成）**：①冻结提交`96709c6`的2M校准已获单批上限$10授权，20/20条运行记录落盘，估算$1.1695；其中15条`error`（RC01/0/full及其后14条），后14条首请求即失败，跨两臂和题型，原报告虽输出数值但批次无效。②评测器现在遇provider/runtime错误立即停批、单条证据记录可识别的HTTP状态码，报告将任何基础设施错误列为`invalid`并使主效应不可估计；完整测试367通过/30跳过、模拟评测12/12、Biome零诊断。③旧证据未保存错误文本或HTTP码，余额查询仍显示可用，具体服务错误待新证据辨认；任何新付费批次须重新冻结并单独授权，不沿用本次$10。见CHANGES的NX-42-13。

**NX-42-12 长题上下文增长诊断与后续修订（离线实现与验收完成，2026-10-16）**：①RC01/UC01配对日志显示，反复摘要来自新内容再次越线；另查到Full重复收到截断且非完整JSON的`task_report`，见[轨迹诊断](NX-42-POSTFIX-TRACE.md)。②将模型默认报告改为紧凑单检查页，显式完整页和CLI行为保留；长命令/下一页回归通过。③构建、完整测试367通过/30跳过、fixture及模拟评测12/12通过，见CHANGES的NX-42-12。④源码已改变，下一步须重新冻结并按预注册2M→1M校准；付费批次依运行手册另取金额授权，当前不启动正式240次。

**修复后1M诊断批次（2026-10-16，已完成）**：提交`81caed1`冻结新清单，5题×Baseline/Full×2次共20/20完整执行，估算$2.5335（授权上限$8）；可靠完成Baseline 6/10、Full 7/10，产物两组均10/10。Full主模型请求201对181、摘要23对0、工具调用364对334、工具错误14对9；缓存计费优势仍在，但响应、工具与耗时未下降。RC01 Full两轮均`token_budget`，UC01 Full一轮可靠完成。此批是改题面与压缩行为后的**探索性修复诊断**，没有按新版本重新走2M→1M预注册档位选择，不能当正式240次结论；详见CHANGES的NX-42-11。下一步先诊断RC01/UC01新增上下文与自写测试轨迹，确定是否需要v2.1修订，再按协议重做校准。

**校准后修正（2026-10-15，已完成，零付费）**：①25题46份公开阶段说明都列出与`meta.json`一致的文件范围，附离线门禁（提交`b4c98e2`）；②RC01/UC01日志证明压缩后仍高于压力线导致同一run反复摘要，已加压缩反馈抑制及三条边界回归；工具错误区分自写测试失败、预期复现失败与skipped（本次独立提交，见CHANGES的NX-42-10b）。旧付费校准仍是旧题面/旧实现的历史读数，正式清单须重新冻结、重新校准；本项未进行付费模型调用。

**付费校准现场修复（2026-10-15，已完成）**：首批20次在第6次后因摘要流片段晚于 `model/end` 导致事件日志无法严格解码，运行器停止；另发现异常恢复把已落盘用量漏计。已分两步独立验收并提交：①修正摘要流关闭顺序，回归断言所有片段早于 `model/end`；②异常时从结构有效的原始日志恢复供应商用量，回归断言损坏顺序仍计费。旧批次只保留为不完整诊断证据。

**2M档校准（2026-10-15，已完成）**：新清单20/20完整执行，Baseline与Full均为可靠成功9/10；按预注册仅继续1M档20次校准。结果与费用见CHANGES的NX-42-9c。

**1M档校准（2026-10-15，已完成）**：20/20完整执行，Baseline可靠成功6/10，Full 5/10；预注册难度和机制条件满足，1M成为正式候选档位，但没有正向效应证据。正式240次尚未运行，按方案需单独估价和授权；详见CHANGES的NX-42-9d。

**开发状态（2026-10-15）**：已获授权按方案实施，工作树 `D:/Agent/mini-DSH-nx42` 的 `nx42-benchmark-v2` 分支隔离于主工作区未提交的NX-40改动。第1～8步离线验收完成：V2计划入口、episode预算/快照、[候选隔离](NX-42-V2-ISOLATION.md)、20道正式题与5道独立校准题均有四组合同和离线门禁；L题及UC01/RC01各有四阶段参考态；报告及冻结清单支持六指标、缺失范围、根级配对区间和源码/题库哈希；付费执行入口在模型调用前核对冻结文件、隔离、回显与金额上限，零付费`--validate-only`已通过。第9步付费校准与正式执行仍需分别授权。每步独立验证/提交；实际结果回填CHANGES。

用户2026-10-15授权“确定当前项目测试方案”，范围为设计。规范见 [NX-42方案](NX-42-EVAL-V2-PLAN.md) 与 R-24：五类各4题、四组、三次重复共240个episode；独立5题校准，整题共享预算，可靠完成率为主指标，六类指标与配对报告。旧NX-41是可借鉴的候选，不是V2每题的硬门槛；旧NX-39/40结果不改写。

本次独立验收边界：新方案、PLAN/R-24同步、文档一致性及现有check/test，完成后一次设计提交。后续独立步骤：V2配置入口→episode预算/停止/快照→候选环境与隐藏验收隔离→基本及跨模块10题/四合同验收→大信息5题→多阶段5题及独立校准题→V2配对报告→离线准入→另行授权的校准/正式执行。每步验收与提交边界详见方案第8节。本次不实施上述功能、不启动模型调用；当前工作区已有NX-40未提交改动须保留，不能混入本次提交。

### NX-39 五类代码任务 × 四条件的全因子对照实验

**问题（2026-10-14，用户提出）**。要一次能写进简历/面试的实证：建一套覆盖**代码理解／bug 修复／功能实现／重构／测试编写**五类的评测集，统一模型、权限与预算，对**四个条件**做对照，产出六类指标（成功率、Model Rounds、Tool Calls、Tool Errors、Token、Latency）。现有评测设施只覆盖三类、从未做过多因子对照，且**六类指标里有四类不完整**——Tool Errors 在事件里有 `isError` 却无人聚合，缓存 token 被 `normalizeUsage` 丢弃，逐请求延迟没有，跨批次聚合器不存在。

**四个条件 = 两个因子 × 两个水平的四个格子（2×2 全因子）**（用户 2026-10-14 定的口径）：

- **因子 1 上下文管理** = 裁剪/压缩 ＋ 工具输出有界（**复合处理**，同开同关）。报告不下「裁剪 vs 有界」的分解结论；要分解得另跑一批。
- **因子 2 提示优化** = **前缀缓存安全**的提示布局。依据取自参照项目 `earthwalker17/MiniDSH`：它的 `core/prompt` 明文要求 section 在会话内逐字节稳定（`time-varying context goes through agent/pre-step as a durable message, not a section`）。mini-DSH 违反它的地方有**两处**，且两处的 `text` 都在 `src/core/agent-loop-runtime.ts` 的循环里每轮被重新求值一次：`src/plugins/runtime-context.ts` 把 `Time: ${new Date().toISOString()}`（**毫秒**精度）放进系统提示，`src/plugins/project-context.ts` 把项目上下文注册成**每轮重读工作区文件**的 section。NX-39-2 的实测结论：**只有前者必然触发**（后者在 fixture 上读的那几个文件一个都不会变），这一维的可测量性由前者承担。

| 条件 | 上下文管理 | 提示优化 |
|---|---|---|
| `baseline` | off | off |
| `context` | on | off |
| `prompt` | off | on |
| `full` | on | on |

**必须先承认的两条**（写进报告，不能事后找补）：① 前三类**复用** `screeningIds` 的 12 个 fixture，它们的历史读数是 **12/12**，成功率在这些任务上有**天花板效应**，四格分不出来——它们测的是**效率**（轮次／工具／错误／token／延迟）而不是能力；能力对比由新两类承担，两类必须分开呈现。② 前三类是**单任务**，而 `ContextBudgetRuntime` 的裁剪只移除「已结束且非当前」的 task（R-21 已明文），**单任务会话无论多大都不会触发裁剪**——Context 维在它们身上只测到「压缩 + 有界」两半。

**不做**：不改 `screeningIds`／`sequenceIds`／`boundedIds`／`blindIds`／`ledgerIds`／`demoIds` 六份注册表本身（只新增一份**引用**它们的注册表）；不改 `batchCaps` 的 `{18, 3_200, 88_000_000}`；四个新阶段不进 `batchPhases`；不把 `.eval-evidence/` 入库；**本项不授权任何付费跑**——正式批次单独授权、首次与重跑分别确认。

| 子步骤 | 行为与状态 | 独立验收 | 预计提交 |
|---|---|---|---:|
| NX-39-1 | 三处指标埋点：`toolErrors`／`cacheReadTokens`／逐请求延迟（**done**，零付费，`src/` 有改动） | `Counters` 增三字段且两条路径一致（实时 ++ 与事件折叠）；`toolErrors` **排除** `status: 'skipped'`（预算/取消写下的结果 `isError` 同为 true，算进来会让错误数随预算松紧变化，而四格预算是同一个）；缓存字段按 provider 报的取、缺省不写；延迟由 `model/start→model/end` 的 `at` 现算、**不改事件词表**；`pnpm test` 305/305（基线 303，新增 2 条）；**反例**：把 `status !== 'skipped'` 去掉、或把延迟按未闭合请求补一条，各自让对应用例变红 | 1 次 |
| NX-39-2 | 把**易变提示段落**装进评测装配（**done**，零付费，`src/` 有改动） | 原判据「装进 `project-context` 让每轮重读可观测」**被实测推翻**：它只读 `AGENTS.md`／`package.json`／标记文件，而前者在 fixture 里不存在、`package.json` 又进受保护集合改不动，因此它在 17 个 fixture 上**不产生任何字节变化**，这一维会空转。真正每轮必变的是 `runtime-context` 的 `runtime:environment`，且它本来就在生产装配里（`src/index.ts`）。两段按同一个 `layout` 处理：不传 = 都不装载（既有各阶段一字不变）；`frozen` 与 `live` 的**首帧逐字相同** | 1 次 |
| NX-39-3a | fixture 种类机制 ＋「代码理解」类（**done**，零付费） | `fixtureKind` 区分 `edit`／`repro`／`mutation`，现有 17 项全为 `edit` 且 `spawn` 参数逐字不变；代码理解按 FAIL_TO_PASS 判（缺陷上非零、`reference/` 上恰好 0），且**读数里那一对退出码要显式成立**；判据实现一份（`_shared/criteria.mjs`）、每个 fixture 的 `verify.mjs` 两行；`criteria.json` 与注册表不一致即抛错；Harness 对 `report.json` **复算**并与读数比对；前提自检按种类分查（新种类还要查「没产物判不过」「反例产物判不过」）；R-23 门禁：`initial/**` 与任务文本不得出现隐藏件名。反例实跑三处。**已知缺口如实记**：判据只看退出码，比对源码文本的产物可绕过；NX-39-3c 实测后收紧为——`equivalents` 机制只在 `mutation` 类上成立（那边变异体不可见，文本比对只剩「整体同一性」这一条路），`repro` 的缺陷源码可见，定向写法照旧能过 | 1 次 |
| NX-39-3b | 「代码理解」类补齐到 4 个（**done**，零付费） | 每个新增 `repro` fixture 都过 NX-39-3a 的全部门禁：恰好一处缺陷、反例产物与参考产物不同、隐藏件不进工作区与任务文本、产物不在 `initial/` 里、模拟模型能经 `write_file` 走到判过；四份各换一种**缺陷类别**，不是同一个 off-by-one 抄四遍；新增一条盯「复制模板改漏一处」的门禁 | 1 次 |
| NX-39-3c | 「测试编写」类（**done**，零付费） | 变异得分判据：原始源码上必须全绿 + 杀掉 ≥ `minKilled` 且**不杀**行为保持的等价体；变异体改动 ≤1 行 1 文件、导出面逐字一致；弱套件（公开 `check.mjs` 那级）的杀数必须 < `minKilled`——这条是唯一能机械证明「阈值不是白送的」的方式 | 1 次 |
| NX-39-3d | 重构类补「行为不变」断言（**done**，零付费） | `interface`／`inventory` 的判据分两段：**段 1 行为不变**以**改动前的那份实现**当参照物做差分（数值逐位相同 ＋ 不改入参），对初始态与参考态**都成立**；**段 2 新接口**只在参考态成立。门禁按 stderr 前缀分辨两者，并用两个反例（数整体算错／只在前几条上算对）钉住「这一段不是白送的」；输入空间 = 手写边界 ＋ 200 条确定性生成。**fixture 摘要钉因此变红且只点名这两个**，NX-08d 的 12/12 自此标注**过期**——重跑属付费，由 NX-39-6 四格批次一并重测 | 1 次 |
| NX-39-4 | 四个 phase 注册 ＋ 预注册（**done**，零付费） | 新增一份**引用** `screeningIds` 的注册表（现有七份两两互斥，这是第一个包含既有 id 的，须在注释里写清）；改动点由类型穷尽性兜底（`resolvePhasePolicy` 的 `default` 已删，加成员不处理即编译失败）；`repeatCount` 整除成立；R-21 条文改成「各格共用…，差异只在声明的维度」并补「每格处理的触发率与触顶率必报」；**「天花板效应」这条预判按新装配（含 coding 身份）重写**，不得沿用按旧提示写的版本；触顶率必报；四条 `--plan-only` 各自成立 | 1 次 |
| NX-39-8 | 把两类新 fixture 改成多阶段（**未排期，需单独授权**） | 只在 NX-39-5 的因子预检判「仪器未成立」时才升级为前置条件——**该预检已跑（2026-10-14）：机制两半都成立，故本项维持「未排期」**。打开的收益只有因子 1 的裁剪半边；代价是 8 份 fixture 的判据要按阶段重做（`repro`／`mutation` 的判据天然是整份产物级）。定案与理由见 [PLAN 的 NX-39 预注册](PLAN.md#预注册四格开跑前写死) | — |
| NX-39-5 | 跨批次聚合器 ＋ 离线因子预检（**done**，零付费，`src/` 有改动） | 聚合器**必须在付费之前建好**（否则口径变成事后挑指标）；预检逐 fixture 量出处理是否真的发生（裁剪 > 0／压缩 applied > 0／预览截断 > 0），R-21 的验收条款要求「不满足时不得开跑对照」；「禁止静默跳过」：一次付费 run 都没跑成也要退 1。**三项没有读数来源的必报量本步补上读数**（预览截断计数、系统提示摘要、触顶率的未执行项）；**「能不能」与「会不会」分开量**——预检判容量、聚合器判触发率，脚本化下界为 0 **不**构成「仪器未成立」 | 1 次 |
| NX-39-6 | 正式批次（**需单独付费授权**） | 每格单独 `--plan-only` 报价并逐次确认（四条臂四次确认）；证据目录一跑一用；先跑 `baseline`（最贵、最可能撞顶），其余三格按它的实测报价 | 1 次 |
| NX-39-7 | 报告（零付费） | 按参照项目 `BLUEPRINT.md §4` 的口径：通过数/总数 × 重复数，逐条**命名失败形状**，flake 不许一次通过就销案；前三类与后两类**分开呈现**；必报**触顶率**（Context 维压低每轮 token，在同一 token 天花板下天然占便宜，不报则成功率差异可能只是「谁先撞墙」） | 1 次 |

**NX-39-1 已完成（2026-10-14，零付费）**：`src/core/budget.ts` 的 `Counters` 增 `toolErrors`／`cacheReadTokens`（`Usage` 增可选 `cacheReadTokens`），`src/models/deepseek.ts` 的 `normalizeUsage` 补读 `prompt_cache_hit_tokens`（缺省写 `undefined` 而不是 0——「没有这个概念」与「命中 0」不该被压成同一个数；上界取 `input`，超过即抛错），`src/core/agent-loop-runtime.ts` 与 `src/core/session-runtime.ts` 各补实时与折叠两条路径，逐请求延迟**不进 `Counters`** 而在 `summarizeStage` 里由事件时间戳现算（属评测视图而非运行时状态，且**不改事件词表**）。摘要行加 `错误=` 与 `cache=`——cache 是提示优化那一维的主信号，跑的时候当场看得见才有意义。**一处口径判断照实记**：`tool/result` 的 `isError` 不是「工具失败」的同义词，预算耗尽与取消写下的结果同为 `isError: true`，只数 `status !== 'skipped'` 才能让这个指标不随预算松紧漂移。记在 [CHANGES 的 NX-39-1 节](CHANGES.md#nx-39-1-三处指标埋点)。

**NX-39-2 已完成（2026-10-14，零付费，`src/` 有改动）**：两个插件各增 `layout: 'live' | 'frozen'`（缺省 `live` = 历史行为），`src/core/system-prompt-runtime.ts` 增 `stableText()`，`scripts/eval-fixture.ts` 的 `runFixtureTask` 增第六个可选参数 `promptLayout`——**不传就一个插件都不装**，既有各阶段与全部离线用例的系统提示因此逐字不变（理由同 `scripts/demo-context.ts:21-29`）。

**这一步最重要的产出是它推翻了原来的判据。** 计划把这一维挂在 `project-context` 的每轮重读上，但实测：该插件只读 `AGENTS.md`、`package.json` 与几个标记文件，而 `AGENTS.md` 在 17 个 fixture 里只有 `repair` 有、`package.json` 又全部进受保护集合——**agent 改不动它读的任何东西**，因此 `live` 与 `frozen` 在既有 fixture 上渲染出的字节完全相同，这一维会**空转**。而 `runtime-context` 的 `Time: ${new Date().toISOString()}` 是毫秒精度、每轮必然不同：**这是 100% 触发、且就在生产装配里**（`src/index.ts:30`）的真实缺陷。

实测的量级（`boundary` + 两个插件，`live`）：系统提示 831 token，其中**只有 559 落在 `Time:` 之前**（67.3%）——`live` 下每轮请求的最长公共前缀止步于此，其后的 272 token 连同**整段对话历史**每轮重算；`frozen` 下整段提示在会话内逐字不变。

守住的两条边界：`frozen` 只作用于**系统提示那一份**——`project_context` 工具照旧实时读盘（否则冻掉的不只是前缀稳定性，而是实时读的能力）；两臂的**首帧字节逐字相同**（用 `mock.timers` 把时钟拨回同一刻渲染两条臂来钉），因此这一维测的是「同一段文本稳不稳」，不是「换了一段提示文本」。记在 [CHANGES 的 NX-39-2 节](CHANGES.md#nx-39-2-易变提示段落的冻结开关)。

**装配口径（用户 2026-10-14 拍板）**：四格装载 `runtime-context` 一律取 `profile: 'coding'`，与 `src/index.ts:27` 的生产缺省一致——评测要跑的是同一个 agent，不另外造一个只在评测里存在的形态。**代价如实记**：由此四格的系统提示**不再等同于历史 12/12 那一次**（那次既没有 coding 身份、也没有这两段易变段落），所以「前三类有天花板效应、四格大概率都接近 100%」这条预判是按**旧提示**写的，须由第 ④ 步的预注册按新装配重写。**它若因此不再饱和，那是实验的收益而不是偏差**——但预注册必须写在开跑之前，不能等看到分叉再回来改这句话。

**NX-39-3a 已完成（2026-10-14，零付费）**：`fixtureKind(id)` 区分三个种类，既有 17 个 fixture 全为 `edit` 且行为逐字不变；新种类在 fixture 目录里多一份 `criteria.json`（验收器与 Harness 读同一个文件，且它的 `kind` 必须与注册表一致，否则直接抛错），`Acceptance` 增可选 `evidence`，`evaluate()` 给新种类多传一个**工作区之外**的报告目录，Harness 对验收器写下的读数**复算**并与它自己的结论比对。第一个 fixture 是 `repro-sessions`（代码理解）：工作区只有权威规格与一处**静默的**缺陷（时间差**恰好等于** `gapMs` 时误判为新会话），agent 要**新建** `repro.mjs`，判据是它的退出码在缺陷上非零、在 `reference/` 上恰好 0（FAIL_TO_PASS）；可改文件为空，于是 `initial/` 全部受保护而新建的产物天然可写。**两处设计错误在本步被逮到并写进记录**：① `applyReference()` 对新种类**不能**把 `reference/` 覆盖进工作区——那样 agent 的产物在缺陷上也「通过」，判据当场失效（`fixtures:check` 报 reference 态 `initialExitCode=0`）；② 前提自检**不能**共用一句「初始失败、参考通过」——对新种类那句几乎恒真（初始态失败只是因为没有产物），要额外查「参考产物判过但读数显式成立」「反例产物判不过」。**一处已知缺口如实记**：判据只看退出码，比对源码文本的产物可绕过，堵它要等 `mutation` 类的等价体机制。记在 [CHANGES 的 NX-39-3a 节](CHANGES.md#nx-39-3a-fixture-种类机制与代码理解类)。

**NX-39-3b 已完成（2026-10-14，零付费，`src/` 一行未动）**：`comprehensionIds` 由 1 个补到 4 个，新增 `repro-money`（取整方向／符号：中点向远离零进位，实现用 `Math.round` 让负中点向 `+∞` 跑）、`repro-tally`（**漏掉一个分支**：类别不合法的条目该归入 `'other'`，实现把它 `continue` 掉）、`repro-order`（比较器不完整：同分该按 `id` 升序，实现只比分数）。**四份各换一种缺陷类别是这个决定的核心**——同一个 off-by-one 抄四遍，报告里的「4/4 vs 2/4」会被读成四个独立观测，而实际只测到一个能力点。两条硬约束四份都守：只在一处、只在一行偏离规格，且都是**静默的值错**（抛错的话一份「调用一下看它抛不抛」的产物就能满足判据）。规格都明写被违反的那条规则，但**例子一律不给能区分两者的输入**——给了这道题就退化成「把例子敲进脚本」。`repro-order` 依赖 ES2019 之后的 `sort` 稳定性，所以缺陷的输出是确定的而不是「次序随便多少」；`repro-money` 的算术选在二进制精确点上（`0.125`、`2.375`），两处分道不靠浮点误差。门禁泛化为遍历 `comprehensionIds`（脚本化那条同时是**逐 fixture 的 FAIL_TO_PASS 证明**，因为验收要求复算出的 `initialExitCode !== 0 && referenceExitCode === 0` 成立），并新增一条 `TASK.md` 点名的模块与导出名必须与 fixture 实际装配一致——它盯的正是「四个 fixture 共享一个模板」换来的风险：复制时改漏一处会让 agent 去 import 上一个 fixture 的模块，而判据照常工作、`fixtures:check` 照常全绿。反例实跑四处各自判红、还原后复绿。**一处执行失误如实记**：四个新文件当时未进 git，我用 `git checkout --` 还原反例改动，它对未跟踪文件静默 no-op，四处改动全部留在盘上，是「还原后应复绿」那一步仍 `pass 3 / fail 3` 才露出来的。**一处与设计的落差如实记**：NX-39 的设计要求这两类新任务做成**多阶段**（单任务会话永不触发裁剪，Context 维只剩「压缩 + 有界」两半），这四份沿用 3a 的**单任务**形状；处置是交给 NX-39-5 的离线因子预检按实测决定，并在 NX-39-4 重写 R-21 条文时落定。验收 `pnpm test` **316/316**（基线 315）、`pnpm check` 116 文件、`pnpm lint` 126 文件 0 诊断、`fixtures:check` **21 项**退出 0、`eval:offline`／`eval:estimate` 退出 0。记在 [CHANGES 的 NX-39-3b 节](CHANGES.md#nx-39-3b-代码理解类补齐到-4-个)。

**NX-39-3c 已完成（2026-10-14，零付费，`src/` 一行未动）**：`mutationIds` 由空补到 4 个——`mutation-bands`（阈值比较符与边界常量）、`mutation-quota`（越限判断、累加式、`break`→`continue`）、`mutation-slug`（兜底/长度守卫、首尾连字符、截断尾部）、`mutation-versions`（段数上限、相等短路、只比前两段、缺段补零）。每个 fixture 的**参考套件杀满全部变异体**（6/7/6/6），而**公开 `check.mjs` 只杀 2/2/1/2**，`minKilled` 取 4/5/4/4——**这张表就是「阈值不是白送的」的全部证据**，由 `pnpm test` 的门禁与 `fixtures:check` 各量一遍。两条硬约束与前一类同源：每个变异体只改**一个文件一处 hunk**且导出面逐字相同；每个**等价体是整文件重写**（≥2 处 hunk），否则一个按片段匹配的产物反而可能蒙混过关。Harness 侧新增一处复算：变异读数里的 `minKilled`／变异体总数／等价体总数必须与**Harness 自己数的目录项**一致，对不上整份作废——照抄读数的话，一个只跑了一个变异体却自称总数为一的验收器可以完全自洽地通过；口径上「跑不完」也不算「杀灭」（超时不是发现缺陷，否则会挂死的套件白拿分）。**设计阶段自己剔掉一处**：`slug` 的 `base.length > maxLength` → `>=` 看着像变异体，实际是等价体（`base` 已去首尾 `-`，`slice(0, base.length)` 恒等于 `base`），留着会让参考套件永远杀不掉它。**③a 记下的那处缺口本步只能如实收紧、不能宣称堵上**：实跑 `repro-money` 的「整文件比对」与「定向 grep」两种产物各自判过，根因是**两类不对称**——`mutation` 的变异体与等价体对 agent 全不可见，文本比对只剩「整体同一性」一条路（实测被杀等价体 2 份而判不过）；`repro` 的缺陷源码是**可见的**，定向写法在信息上完全够用，要收紧得给 `repro` 也配两侧等价体，而即便如此也只是抬高门槛而非证明（任何具体 token 都可能恰好落在同侧）。这条不改 `repro` 判据，与「单任务 vs 多阶段」一并交给 NX-39-4／NX-39-5 的预注册。验收 `pnpm test` **318/318**（基线 316）、`pnpm check` 116 文件、`pnpm lint` 126 文件 0 诊断、`fixtures:check` **25 项**退出 0、`eval:offline`／`eval:estimate` 退出 0；本步代码与门禁**一次跑绿**。记在 [CHANGES 的 NX-39-3c 节](CHANGES.md#nx-39-3c-测试编写类变异得分)。

**NX-39-3d 已完成（2026-10-14，零付费，`src/` 一行未动）**：两个重构类 fixture（`interface`／`inventory`）的 `verify.mjs` 补上此前缺的那一半判据。重构的定义是「改结构、不改行为」，而旧判据只判**终态**（4／2 条手写输入上形状与文本对不对），**没有一句**在说行为没变——一份把求和外加 `+0.01` 的实现，在旧判据下与参考解一样全绿。做法是把判据分两段：**段 1（行为不变）**以**改动前的那份实现**（fixture 目录下 `initial/src/`，工作区之外）当参照物做**差分**，断言数值逐位相同且不改入参——它**在初始态与参考态上都成立**；**段 2（新接口）**只看任务点名要改的那两个地方，只在参考态成立。两段若写混，初始态判不过的原因就不再唯一——「行为被改坏了」与「改动还没做完」给出同一个读数，而报告里前者是失败、后者只是没完成；这一点由门禁按 stderr 的「新接口」／「行为不变」前缀逐 fixture 钉住。参照物选**改动前的那份实现**而不是一张期望值表：那张表是照着参考解抄下来的答案，参考解改一次就得跟着改，而且它测不出「参考解与改动前在这一维上是否真的没变」——**那恰好是重构类判据要问的唯一一件事**；用改动前的那份实现当参照物，这条是定义上成立的。这不违反 R-23：`initial/` 本来就是交给 agent 的起点，隐藏的是判据本身（这批输入与「必须逐位相同」这条规则），它在工作区之外。输入空间 = 手写边界 ＋ 200 条 LCG **确定性**生成（不用 `Math.random`：判据的输入空间在任何机器、任何一次运行上必须逐字相同，否则「这次过了」与「上次没过」不是同一件事，失败也无法复现）。**反例实跑四处，一处「没咬住」是跑错了闸门**：把「参照物改从工作区读」这个反例拿去跑新用例**没红**——那时参照物与候选同时变成工作区里那一份，`before()` 返回对象而 `unwrap` 取出数，段 1 仍然抛错，**反例被判红的原因变了而用例分辨不出**；改跑 `fixtures:check` 才现形（参考态不再通过，两个 fixture 各报「行为不变：… 算出的数与改动前不同」，退出 1）。这与「反例当场没咬住」是两件事，分开记。**两处口径边界如实记**：`inventory` 的参考解在 `Object.prototype` 的名字上**确实改了行为**（原实现 `catalog['toString'] ?? 0` 取到继承来的函数、算出 `NaN`，参考解按 `Object.hasOwn` 把它归进 `missing`；实测原实现 `NaN`、参考解 `{total:1, missing:['toString']}`），这是任务没点名的变化，因此生成的 SKU 只用普通名字；同一个未知 SKU 重复出现时 `missing` 该不该去重，任务说明没有规定，因此生成的用例里每个未知 SKU 最多出现一次。**fixture 摘要钉响了，而这一次没有重跑**：新判据**严格强于**旧的（旧判据下通过的一次运行在新判据下可能不过），所以「12/12 是在旧判据上发布的」不再成立；重跑筛查批次是**付费**动作、本步未获授权，处置是只更新这两个 fixture 的数字与聚合摘要、在钉的注释里写明 NX-08d 的 12/12 自此**标注过期**、由 NX-39-6 的四格批次一并重测（`ablationIds` 已包含 `screeningIds`，四格本来就要把这 12 项各跑 3 遍）。验收 `pnpm test` **346/346**（基线 344，新增 2 条）、`pnpm check` 122 文件、`pnpm lint` 132 文件 0 诊断、`fixtures:check` **25 项**退出 0、`eval:offline` 退出 0；段 1 的两个失效方向各自实测命中一次。记在 [CHANGES 的 NX-39-3d 节](CHANGES.md#nx-39-3d-重构类补行为不变断言)。

**NX-39-4 已完成（2026-10-14，零付费，`src/` 一行未动）**：四格接进入口，预注册写死在 [PLAN 的 NX-39 预注册](PLAN.md#预注册四格开跑前写死)。**因子 1 落在两个预算字段上**（`inputTargetTokens` 与 `compactionBudgetTokens`，关档双双抬到窗口 ⇒ 裁剪与主动压缩都不触发，这正是 `ledgerA1` 已跑过的「不裁」配置）**加一个工具档**（`bounded`），**因子 2 落在 `layout` 上**（NX-39-2 已做好的冻结开关）。三处**偏离计划书字面**、理由都写进代码注释与预注册：`baseline`／`prompt` 也**装载** `tool-results` 插件（只是无界）、四格一律装载两个易变段落插件、因子 1 的「关」是「抬到窗口」而不是「不配目标」（`BudgetPolicy` 没有删键的机制）。理由是同一条：装与不装会让工具表或系统提示整段不同，两个因子就互相污染，R-21 的「同一 prompt 与工具」不再成立。**一处类型护栏顺手做了**：`resolvePhasePolicy` 原来的 `default: return evalPolicy` 已删，改成穷尽列举——有 default 时给 `PhaseName` 加成员不报错，新阶段会静默拿到生产策略，而四格里的 `baseline`／`prompt` 恰恰**不能**拿它（那会让因子 1 一直开着，两格退化成同一格）。反例实跑四处：把因子 1 的两档改成同一档 → 指名的那条变红；把 `pipeline` 混进任务集 → 4 条变红（含上限算术那条）；把 `promptLayoutPolicy` 的 `baseline` 冻上 → 格点名单条变红；删掉 `resolvePhasePolicy` 的一个 `case` → **编译期** `TS2366`。**两条欠账本步定案**（详见预注册末节）：八份新 fixture 保持单任务、`repro` 的文本比对缺口不修——前者由机制决定裁剪半边恒为零（`groupHistory` 令当前 task 恒受保护），已作为**范围声明**写进预注册并同步进 R-21，后者与两个因子无关，并进本批会把「实验前改任务集」与「实验本身」混成一次改动；两条都登记为可独立授权的后续项（NX-39-8）而不是默默丢掉。验收 `pnpm test` **322/322**（基线 318，新增 4 条）、`pnpm check` 116 文件、`pnpm lint` 126 文件 0 诊断、`fixtures:check` **25 项**退出 0、`eval:offline`／`eval:estimate` 退出 0；四条 `--plan-only` 预演各自成立且**两两可辨**（`baseline` 与 `prompt` 只差提示布局那一行、`context` 与 `full` 同理、`baseline` 与 `context` 差在因子 1 的三行）。记在 [CHANGES 的 NX-39-4 节](CHANGES.md#nx-39-4-四格注册与预注册)。

**NX-39-5 已完成（2026-10-14，零付费，`src/` 有改动）**：跨批次聚合器（`scripts/eval-aggregate.ts` ＋ `pnpm eval:ablation-report`）与离线因子预检（`scripts/eval-precheck.ts` ＋ `pnpm eval:factor-precheck`）双双落地。**先补了三项此前没有读数来源的必报量**，否则开跑后才发现报不出来：`Counters.previewTruncations`（工具结果的预览被换掉的次数；`ToolResult.previewTruncated` 由结果投影标出，事件与折叠两条路径一致——截断此前只以「渲染出的文本里有个字段」的形态存在，靠正则去认它是把渲染细节当契约）、`context/projection` 的 `systemPromptDigest`（本轮系统提示的 sha256 → `RunTaskDetail.promptRounds`；付费跑留下的只有日志，而系统提示原文从不进日志）、以及触顶率里「因整批上限未执行的计划运行数」（它不在 `runs.jsonl` 里，必须与 `phaseCaps[phase].runs` 对账）。**预检与聚合器问的不是同一个问题**：预检（合成驱动、开跑前）问「装置**能不能**出手」，聚合器（读付费证据）问「真实模型**会不会**触发」；脚本化最小序列的下界为 0 **不构成**「仪器未成立」——那段序列读不了需要先定位的大日志、也没有模型的自发探索，把它当判据会把 NX-08f 的结论倒过来误读（那次离线装置分辨得出来 39.5 倍、真实模型却从不触发）。**预检的实测读数**：20 项全是单任务（裁剪半边恒为零的读数，不再是推理）；两档脚本化峰值 3,320–4,529 token，离压缩阈值 52,429 还差约 47,900（这是开跑前唯一能提醒「会话规模离阈值太远」的地方）；机制探针两半都成立（有界档截断 16 次／无界档 0 次；推过阈值后主动压缩出手 1 次）；提示布局探针 live 每轮都变（5 份文本、稳定 0 轮）／frozen 逐字定住（1 份、稳定 4 轮）。**类别映射按值钉住并改正了 PLAN 一处计数错**：前三类实际是 **bug 修复 2 ＋ 功能实现 8 ＋ 重构 2**（`boundary`／`pagination` 是修复，`interface`／`inventory` 是改接口，其余八个是新增行为；`audit`／`repair` 看着像修复但不在筛查批次里），PLAN 初稿的「4 ＋ 6 ＋ 2」会让「bug 修复通过率」的分母差一倍。**「禁止静默跳过」落成纯函数 `reportExitCode`**：一次都没跑成、或任何一格没跑满，一律退 1。反例实跑六处、**其中一处当场没咬住**：把「触发率只在开着的两格上量」改成四格都会量时，原来那条用例照样通过——因为关着因子的两格按设计本来就是 0；补上「关着的格出现非零触发率 = 接线坏了」这一情形后该反例判红。其余五处各自指名变红、还原后复绿。验收 `pnpm test` **344/344**（基线 322，新增 22 条）、`pnpm check` 122 文件、`pnpm lint` 132 文件 0 诊断、`fixtures:check` 25 项退出 0、`eval:offline`／`eval:estimate`／两条新命令退出 0。**本步不授权任何付费跑**。记在 [CHANGES 的 NX-39-5 节](CHANGES.md#nx-39-5-跨批次聚合器与离线因子预检)。

### NX-38 区分度的获取（设计，零付费）

**问题（2026-10-14，NX-37 之后的口径讨论）**。NX-37 把「证据可核对」补齐之后，剩下的问题是**这套仪器能不能体现 mini-DSH 的优势**。答案是分层的：**回归层能**（反例实跑会让套件变红），**证明层不能**——而且不是样本量不够，是**结局饱和**：筛查 12/12、对照 A 6/6、`blind` 的 `accepted` 无分叉，以 `accepted` 为分子的统计量方差为零。NX-08-REPORT 的「两条独立的限制」已把「结局饱和」与「样本量小」分开写过，但**它们与「组数」的关系没有一处写清楚**，于是最容易被读成「多跑几次就有了」；同时 D-22 点名的正解（「正解是换任务类别，不是修补旧仪器」）只有一句话，没有可施工的形状。

**范围与方向**：只写设计与判据，`src/` 一行不动，零付费。产出两处——本节（可施工的步骤与独立验收）与 [PLAN 的 NX-38 节](PLAN.md#nx-38-区分度的获取设计)（设计本体：诊断三分、判据分层、指标资格表、组数的机制与成本、换任务类别的契约、必须先离线证明、NX-08h 踩过的预注册缺口）。

**不做**：不改 `pipeline`／`audit`／`blind` 的任何文件；不改现有 `phaseCaps`（那是按结果挑仪器，红线同 NX-08f-4c 与 NX-08e2）；不新增 `D-xx`（本项约束 fixture 设计与判据写法，不是 Harness 行为，处置同 NX-36）；不把 `.eval-evidence/` 入库；**本步不授权任何付费跑**——正式批次单独授权、首次与重跑分别确认。排期由用户决定；它不是 M9 的交付件，也不是求职前置条件。

| 子步骤 | 行为与状态 | 独立验收 | 预计提交 |
|---|---|---|---:|
| NX-38-0 | 立项与设计：本节 ＋ PLAN 的 NX-38 节（**done**，`8ded62f`） | `grep -cE '^\| NX-38-' docs/context-budget/TASKS.md` = 5（**该步完成时**的子步骤行数；后续每加一个子步骤都会增长，NX-38-4a 之后是 6）；每行「独立验收」列至少含一个可判定的命令或退出码；`pnpm test`（含 `docs-links` 与 `decisions-doc` 两条守卫）全绿；`git diff --stat` 只含 `docs/context-budget/TASKS.md` 与 `docs/context-budget/PLAN.md` | 1 次 |
| NX-38-1 | 判据分层与指标资格表落进报告口径（**done**，`05927e9`；回填即本提交） | NX-08-REPORT 的判据段改成层 A／层 B 两段，且层 A 不成立时明写「仪器未成立」；指标资格表逐项给出资格与依据；**反例**：把层 A 的读数去掉、只留结局时相应守卫为红 | 1 次 |
| NX-38-2 | 新任务类别的 fixture 契约与**离线**机制证明（**done**，`d69f421`，零付费；回填即本提交） | 脚本化适配器下「无裁剪档」验收通过、「有裁剪档」因该约定被裁掉而变红；两档**只差** `inputTargetTokens`；`pnpm eval:offline`、`pnpm fixtures:check`、`pnpm test` 退出 0 | 1 次 |
| NX-38-3 | 预注册（判据含 `context_overflow`、整批上限、组数与重复数）（**done**，`b8eface`，零付费；回填即本提交） | 判据在开跑前写死；「天花板被打破／未被打破／仪器未成立／被拒」四类各有唯一判据；`batchCaps` 的现有三个数字不因本步改动；`git diff --stat` 只含文档 | 1 次 |
| NX-38-4a | 四阶段接入与离线判定（**done**，`9987c1d`，零付费；回填即本提交） | 四条臂进 `phaseCaps`/`phaseNames`/`phaseRegistry`；四条 `--plan-only` 预演各自成立，且 `ledgerB1` 与 `ledgerB2` 的输出只差「主动压缩」一行；`ledgerA2` 缺 `--input-target`、或目标给了不消费它的阶段时退出 1 并点名；`pnpm eval:ledger-target` 无证据目录时退出 1；**反例**：去掉 A2 缺目标守卫、`derivePruningTarget` 用 `peaks[0]` 取代 `Math.max`、压缩计数不按 `runId` 过滤，三者各自让对应用例变红；`pnpm test`／`check`／`lint` 退出 0，`batchCaps` 仍为 `{18, 3_200, 88_000_000}`；`git diff --stat` 不含 `src/` | 1 次 |
| NX-38-4 | 正式批次（**需单独付费授权**）（**done**，`489da79`；回填即本提交） | 首次与重跑分别取得明确授权后开跑（四次开跑各自确认；第一次因授权不点名具体命令被权限层拦下）；证据目录一次一跑（`ensureWritable` 拒绝复用），四臂各占一个目录；报告按层 A／层 B 两段写、**不写任何比例或提升**，落 [NX-38-REPORT](NX-38-REPORT.md) | 1 次 |

**NX-38-0 已完成（2026-10-14，零付费）**：两处均为新增小节，`src/` 一行未动。设计本体见 [PLAN 的 NX-38 节](PLAN.md#nx-38-区分度的获取设计)。**本项不制造区分度**，它把「加组数治不了饱和」写成有顺序的判据，并把 D-22 的一句话展开成**离线可证、线上单独授权**的施工步骤。

**NX-38-2 已完成（2026-10-14，零付费）**：新增 fixture `ledger`（注册表 `ledgerIds`，17 项里的第 17 个，唯一一套判据载体在工作区之外的任务）、`docs/context-budget/nx38-ledger-probe.mjs`，以及覆盖契约守卫与两条上下文字段的 `test/nx38-covenant.test.ts`。两档只差 `inputTargetTokens` 的裁剪路与只差摘要一行的压缩路都实跑成立，四处反例逐一判红。**这一步更正了 PLAN 里一处说法**：压缩住在核心里（`src/core/compaction-runtime.ts`）而不是插件里，所以「被裁掉的内容没有检索入口」不成立——压缩只在当前 task 内部规划、动不到阶段说明，它其实是模型的自救通道。完整证据与两处照实记的失误见 [CHANGES 的 NX-38-2 节](CHANGES.md#nx-38-2-判据载体-fixture-与离线机制证明)。

**NX-38-3 已完成（2026-10-14，零付费）**：把两批的判据在开跑前写死，落在 [PLAN 的「预注册：两批」](PLAN.md#预注册两批开跑前写死)。用户选定「两路都跑，分两批预注册」——**A 批**（`ledgerA1` 不裁剪 / `ledgerA2` 裁剪）问「载体被拿走之后还守不守得住」，A2 的目标由 A1 实测峰值按写死的 `floor(0.75 × 峰值)` 现算，**目标冻结前不得读任一臂的 `accepted`**；**B 批**（`ledgerB1` 生产默认 / `ledgerB2` 关主动压缩）只差 `compactionBudgetTokens` 一个参数，问「模型会不会把口径带进自己写的摘要」。四臂各 3 次重复，共 12 次运行；四个新阶段的整批上限按逐阶段预算的理论上界机械推导（各 384 请求 / 24,000,000 token），**不是按实测的预注册**。四类结局（被拒 / 仪器未成立 / 天花板被打破 / 未被打破）按**固定顺序**判定，各有唯一判据；`context_overflow` 单列为第一类。**本步只动文档**：`src/` 与 `scripts/` 一行未动，`batchCaps` 的 `{18, 3_200, 88_000_000}` 不变，四个新阶段不进 `batchPhases`。**未授权、也未发生任何付费调用。**记在 [CHANGES 的 NX-38-3 节](CHANGES.md#nx-38-3-两批的预注册判据上限与重复数)。

**NX-38-4a 已完成（2026-10-14，零付费）**：把预注册的四条臂接进评测入口，并补上一条**不补就跑不起来**的读数。四条臂（`ledgerA1`/`ledgerA2`/`ledgerB1`/`ledgerB2`）进 `phaseCaps`/`phaseNames`/`phaseRegistry`，四条都**不进 `batchPhases`**，因此 `batchCaps` 仍是 `{18, 3_200, 88_000_000}`；`resolvePhasePolicy` 成为阶段 → 策略的唯一映射点，既有阶段按 `===` 钉住一字不变。`--input-target` 只由 `ledgerA2` 消费：缺目标、或把目标给了不消费它的阶段，各自抛错——静默接受等于让一次声称「裁得更狠」的运行其实没改裁剪目标。`derivePruningTarget` 把 `floor(0.75 × A1 峰值)` 写成函数，`pnpm eval:ledger-target` 读 `runs.jsonl` 打印一条可粘贴的命令行，**只读层 A 的处理量、绝不打印 `accepted`**（预注册的硬线）。**补读数是本步不能只做接线的原因**：预注册里 B 批的仪器判据是「主动压缩（`pressure`）有没有出手」，而 `RunTaskDetail` 此前**根本没记压缩次数**——`summarizeStage` 补上 `compactions`（`applied`/`pressure`/`declined`，按 `startSeq` 配对、按 `trigger` 拆开），不改它付费跑出的证据就归不了类。新增 `scripts/eval-classify.ts` 把四类结局（被拒 / 仪器未成立 / 天花板被打破 / 未被打破）按**固定顺序**做成纯函数，`pnpm eval:ledger-verdict` 是它的调用者——判定不该只活在测试里。三处反例实跑各自变红、还原后复绿。验收 `pnpm test` **303/303**（基线 287，新增 16 条）、`pnpm check` 114 文件、`pnpm lint` 124 文件 0 诊断、`fixtures:check` 17 项、`eval:offline`／`eval:estimate` 退出 0；`src/` 一行未动，未发生任何付费调用。记在 [CHANGES 的 NX-38-4a 节](CHANGES.md#nx-38-4a-四阶段接入与离线判定)。

**NX-38-4 已完成（2026-10-14，付费，四次开跑各自授权）**：四臂各 3 次重复、共 12 次真实运行全部 `completed`，累计 232 请求 / 3,832,743 token（对四条臂合计上限 1,536 请求 / 96,000,000），成本约 $1.30（peak 口径）。`provenance.git.sha` 四次均为 `e154358`、`dirty=false`。**层 A**：批次 A 成立（A2 每次运行都裁掉第 0 阶段的任务组、两臂处理量区间不重叠）；批次 B **不成立**（B1 的主动压缩计数为 0，自变量从未被触发）。**层 B**：批次 A 判 `ceiling-broken`——两臂结局取到两个不同的值，**只说明这台装置有能力分辨「裁」与「不裁」**，不含方向或幅度；批次 B 按预注册不进层 B，判 `instrument-not-established`。批次 A 唯一一次失败是真·任务失败（验收器账目校验值 `0 !== 550679`），如实单列，**不记成「裁剪使失败变多」**。报告按预注册分两段写、不写任何比例或提升，落 [NX-38-REPORT](NX-38-REPORT.md)（`489da79`）。**执行过程一处照实记**：第一次开跑被自动权限分类器拦下——「开跑」没有点名具体命令，而预注册要求首次与重跑分别取得**明确**授权；这正是那条护栏按设计起作用。**开跑前已由 A1 实测峰值预判 B 大概率仪器不成立**（B1 出手线 52,428.8 高于 A1 峰值 30,389），用户仍选择照预注册跑满两臂；事后该预判成立，但余量更窄（六次 B 批运行最高摸到 44,252）。记在 [CHANGES 的 NX-38-4 节](CHANGES.md#nx-38-4-正式批次两批四次开跑)。

### README 架构概览图 v1（2026-10-14）

- **done**：将用户确认的架构图片保存到 `docs/images/architecture-v1.png`，在 README 顶部引用。单独一次提交；图片路径有效、`git diff --check` 通过、`pnpm check` 108 文件、`pnpm test` 280/280。实际结果记录在 CHANGES。

更新：2026-10-14。每项只保留当前状态和证据入口；行为、边界、逐步提交与完整验收记录见 [CHANGES](CHANGES.md)。状态：`todo`、`in_progress`、`blocked`、`done`。

### NX-37 评测证据的来源指纹与 fixture 摘要钉

**问题（2026-10-14，P0 复审期间发现）**。`.eval-evidence/*/report.json` 的顶层字段只有 `phase`／`planned`／`totals`／`model`／`baseUrl`／`contextWindowTokens`／`probe`／`runs`——**没有提交号、没有时间戳、没有 fixture 内容摘要、没有采样参数**，而 `.gitignore` 又把整个 `.eval-evidence/` 排除在版本库之外（含模型正文，体积随批次增长，不入库是有意为之）。于是「哪份 12/12 出自哪个提交、哪版仪器」只能靠本文件的散文维持，机器读不出来：`blind-full/report.json` 与 `screening-full/report.json` 在结构上无法区分彼此属于哪个源码版本。

这正是 D-22／R-23 要求「仪器与结论对得上」时最先崩的一环。NX-36 写下的判断是「**准则没有机读护栏**——可推导性不可判定」，那句话对**可推导性**成立；但「仪器给结论留一个自指纹」是**可机读**的另一半，此前没有拿到。对照：`scripts/estimation-corpus.ts` 那条链早就有 `corpusDigest`／`estimatorDigest`（sha256），并由 `eval:estimate` 在语料或估算器一变时以退出码 1 拦下；coding fixture 这条链此前没有等价物。

**范围与方向**：只动 `scripts/` 与 `test/`，`src/` 一行不动，零付费（不跑真实批次，因此**历史批次不会被补上指纹**——那需要重跑）。

**不做**：不把 `.eval-evidence/` 入库；不给已完成的历史批次补指纹；不把「工作区脏就拒绝开跑」设成门禁（记录并警告，不阻断——评测不该因为环境问题跑不起来，但「出处是这个提交」与「不知道出处」必须可区分）。

| 子步骤 | 行为与状态 | 独立验收 | 预计提交 |
|---|---|---|---:|
| NX-37-0 | TASKS 立项：本节（**done**，`713e554`＋订正 `2f6bcc6`） | `grep -cE '^\| NX-37-' docs/context-budget/TASKS.md` = 4（本节的子步骤行数）；每行「独立验收」列至少含一个可判定的退出码或反例；`git diff --stat` 只含 `docs/context-budget/TASKS.md` | 1 次 |
| NX-37-1 | 来源指纹模块与评测入口接入（**done**，`2b8913e`） | `node --test dist/test/eval-provenance.test.js` 输出 `pass 5 / fail 0`；`provenance.git`／`fixtures`／`sampling`／`runtime`／`startedAt` 均落入 `report.json` 的顶层；**反例**：给 `src/models/deepseek.ts` 的请求体加 `temperature`／`seed` 后采样声明用例 `fail 1` 并点名，改回复绿；`pnpm check`、`pnpm test`、`pnpm lint` 退出 0 | 1 次 |
| NX-37-2 | 已发布仪器的 fixture 摘要钉（**done**，`d6cb679`） | `node --test dist/test/eval-provenance-pins.test.js` 输出 `pass 5 / fail 0`；**反例**：给四份仪器中任一份的任一 fixture 文件追加一个换行后 `fail 1` 且 `perFixture` 点名该 fixture，改回复绿；`git diff --stat` 只含 `test/eval-provenance-pins.test.ts` | 1 次 |
| NX-37-3 | 文档回填（**done**，即本提交） | 本表各行置 `done` 并记提交号；CHANGES 增 NX-37 节且命令与实际输出一致；PROGRESS 增已完成条目；`pnpm test`（含 `docs-links` 守卫）全绿 | 1 次 |

**已完成（2026-10-14，零付费）**：两步代码／测试与两步文档，`src/` 一行未动（被临时改坏以跑反例的 `src/models/deepseek.ts` 已 `git checkout` 还原，未进入任何提交）。逐步命令与实测输出见 [CHANGES 的 NX-37 节](CHANGES.md#nx-37-评测证据的来源指纹与-fixture-摘要钉)。**本项补的是 NX-36「准则没有机读护栏」那一句的另一半**：可推导性不可判定仍然成立，但仪器自指纹可机读，此前只是没拿到。**历史批次不会被补上指纹**——那需要重跑，本轮不做。

### NX-36 评测仪器自洽准则的固化（NX-08h）

**问题（2026-10-09，NX-08h 复盘）**。NX-08h 的 `blind` fixture 想用「删掉工作区里的公开检查」来打破任务集天花板——`check.mjs` 从 `initial/` 移除，其余可改文件与 `pipeline` 逐字相同。实测没有分叉：模型照着**仍然留在工作区**的 `docs/SPEC.md` 自建了等价的检查脚本（第 6、7 阶段各写一份 `tmp-verify-NN.mjs`；117 次 bash 调用里 31 次是 `node` 内联脚本），反馈回路的品质一点没变。**这是一次本可事先推出来的判断失误**：对完全确定性的编程任务，一份完整的权威规格同时就是验收判据的载荷，删掉规格的翻译件不等于删掉判据。那次付费诊断跑因此没回答它原本要回答的问题。

**要留下的不是这个失误，是它的纠正。** 三处已知违反（NX-08f 报告生成器的 `RULES` 映射把规范值写成可读句子、同 fixture 数据集每行自带期望值、NX-08h 的 `blind`）说明「验收器别放进工作区」这条惯例不够用：判据还可以由工作区**推导**出来。本条把惯例升为明文条件，并补上可推导性这一维。

**范围与方向**：只改文档，`src/` 一行不动，零付费。

**不做**：不新造 `blind` 式 fixture；不为「继续调 fixture 追分叉」开工作项（那是按结果挑仪器，NX-08e2 与 NX-08f 已有同类教训）；**不写进 `DECISIONS.md`**——本准则约束 fixture 设计而非 Harness 架构，不与 M9 点名的五条关键选择并列（用户 2026-10-09 决策）。`DECISIONS.md` 只按 PLAN 条目编号范围的变化同步一行。

**已完成（2026-10-09，零付费）**：三步均为文档，`src/` 一行未动，`pnpm test` 保持 270/270（R-21 订正为其中一步，因此计数不变）。逐步命令与实测输出见 [CHANGES 的 NX-36 节](CHANGES.md#nx-36-评测仪器自洽准则的固化nx-08h)。**准则没有机读护栏**——可推导性不可判定，验收动作是设计 fixture 时的人工步骤，这一点写进 R-23 的正文。

| 子步骤 | 行为与状态 | 独立验收 | 预计提交 |
|---|---|---|---:|
| NX-36-0 | TASKS 立项：本节（**done**，`e9e38b8`） | `grep -cE '^\| NX-36-' docs/context-budget/TASKS.md` = 3；每行「独立验收」列至少含一个反引号命令或可判定的退出码；`pnpm test` 基线 `pass 270 / fail 0` 不变；`git diff --stat` 只含 `docs/context-budget/TASKS.md` | 1 次 |
| NX-36-1 | 订正 R-21 的过期状态（**done**，`10ae871`） | REQUIREMENTS 的 R-21 状态行不再陈述「NX-08e／f／g 尚未开跑」，改列已开跑项、「仪器未成立」的收尾理由与报告链接；`grep -c '尚未开跑' docs/context-budget/REQUIREMENTS.md` = 0；`pnpm test` 仍全绿；`git diff --stat` 只含 `docs/context-budget/REQUIREMENTS.md` | 1 次 |
| NX-36-2 | PLAN D-22 与 REQUIREMENTS R-23 固化，`DECISIONS.md` 条目范围同步（**done**，`352d510`） | 新增规范条目 D-22 与验收条款 R-23 并互相引用；`DECISIONS.md` 的 `D-01…D-21` 不再与 PLAN 的条目范围矛盾；`pnpm check`、`pnpm test`（含 `decisions-doc` 与 `docs-links` 两条守卫）、`pnpm lint` 均退出 0；`git diff --stat` 只含 `PLAN.md`／`REQUIREMENTS.md`／`DECISIONS.md` | 1 次 |

### NX-35 NX-34 反转点的文档同步

**问题（2026-10-06，NX-34 复审期间发现）**。NX-34 修订了 R-03／D-02 的「当前 task 所有 run 原文进入请求」契约，并把修订显式写进 REQUIREMENTS 的 R-22 与 PLAN 的 D-21——但它**只同步了那两处，没同步那些「这个能力不存在」的散文**。全量门禁对此全绿，因为漂移不落在任何回归的覆盖面上。

**三处仍在陈述旧事实**：

- `DECISIONS.md` 第 1 节**代价**写「日志只增不减。没有 compaction……要压缩就得先改契约（NX-16 的前提正是如此）」；同节**替代方案**把「模型生成摘要 / 向量检索旧内容」列为**已否决**，而 NX-34 恰恰选了模型生成摘要这条路。该文件由自己的第 9 行定位成 PLAN 的**非规范性说明**（「要改决策请改那里，改完回来同步本文的锚点」），不是带日期的历史记录，读者按现状读到的是被代码推翻的结论。
- `TASKS.md` 的 NX-16 仍标 `todo`，但它的两个前提**都已落地**：NX-08 给出了 task 膨胀的证据，NX-34 修订了它要求「实施前必须先改」的那条契约并实现了压缩。它挂在路线图 M8 上，而 M8 自己写着「不作为求职前置条件」。
- `INTERNSHIP_ROADMAP.md` §1 的「当前 task 无法压缩」不在 10-02 注记列举的四类（§5／数字／术语／§4）里，且那条注记**早于 NX-34**；`PLAN.md` 的「后续功能不改变 D-02 当前 task 完整保护……不把未来压缩行为混入现有完成记录」同理。

**为什么回归没拦住**：`test/decisions-doc.test.ts` 只机读锚点表——文件存在、行号在界内、「它钉住什么」的首个 token 邻近、测试名逐字命中。NX-34 确实改过 `DECISIONS.md`，但**只重编了行号**（见 `git log -p -- docs/context-budget/DECISIONS.md`），散文级漂移不在覆盖内。

**范围与方向**：只改文档与一条测试，`src/` 一行不动，零付费。`DECISIONS.md` 仍保持「五条选择」的形状，压缩的参数与细节按该文件自己的约定留在 PLAN——只把两处说法改成真的，并**点出修订者编号**。护栏取**反例驱动**而非字符串黑名单：PLAN 里凡以「修订 D-xx」开头的决策，本文引用被修订编号的那一节必须出现修订者编号，否则为红。这样下一轮改契约时同样的漂移会当场变红，而不是等下一次人工复审。

**已于 2026-10-06 完成**（零付费）：三处均已订正，`pnpm test` 269 → 270（新增的那条即护栏），`src/` 一行未动。逐步命令与实测输出见 [CHANGES 的 NX-35 节](CHANGES.md#nx-35-nx-34-反转点的文档同步)。

| 子步骤 | 行为与状态 | 独立验收 | 预计提交 |
|---|---|---|---:|
| NX-35-0 | TASKS 立项：本节（**done**，`9619a66`） | `grep -cE '^\| NX-35-' docs/context-budget/TASKS.md` = 3；每行「独立验收」列至少含一个反引号命令或可判定的退出码；`pnpm test` 基线 `pass 269 / fail 0` 不变；`git diff --stat` 只含 `docs/context-budget/TASKS.md` | 1 次 |
| NX-35-1 | `DECISIONS.md` 两处反转注记与「修订必被承认」回归（**done**，`e582c99`） | 新测试在注记写入前**为红**、写入后为绿（反例实跑并留存输出）；`pnpm check`、`pnpm test`、`pnpm lint` 均退出 0；`git diff --stat` 只含 `DECISIONS.md` 与 `test/decisions-doc.test.ts` | 1 次 |
| NX-35-2 | NX-16 状态、路线图 §1 与 PLAN 过期口径同步（**done**，`b247596`） | 三处不再陈述旧事实且各自带日期与凭证；`pnpm test` 仍全绿；`git diff --stat` 只含 `TASKS.md`／`INTERNSHIP_ROADMAP.md`／`PLAN.md` | 1 次 |

### NX-34 上下文压缩

| 子步骤 | 行为与状态 | 独立验收 | 预计提交 |
|---|---|---|---:|
| NX-34-0 | R-22／D-21 立项与契约修订（**done**） | 不改 `src/`；原始用户请求在可压缩段之前保留；`git diff --check` 退出 0 | 1 次 |
| NX-34-1 | 事件词汇、纯 `planCompaction` 与事件校验（**done**） | 规划器确定性、边界与非法载荷测试；`node scripts/check-syntax.js` 退出 0；不调用模型 | 1 次 |
| NX-34-2 | 投影遮蔽、frame、保护集与协议完整性（**done**） | 重复投影逐条相等；保留原请求及 unknown 工具组；全量 225/225 | 1 次 |
| NX-34-3 | 脚本化假摘要闭环（**done**） | applied 投影、恢复与预算端到端，零付费 | 1 次 |
| NX-34-4 | 真实摘要调用、三入口、预算与失败闩（**done**） | 模拟模型验证计数、取消、失败及溢出上界 | 1 次 |
| NX-34-5 | `read_history`（**done**） | 原文逐字回读、分页、隔离与上限 | 1 次 |
| NX-34-6 | 恢复时闭合未完尝试（**done**） | `unclosed` 落盘且恢复不调模型 | 1 次 |
| NX-34-7 | 三类 fixture、CLI `/compact`、演示与文档（**done**） | 六条验收命令及 `pnpm demo:compact` 实跑；活锚点与计数复核 | 1 次 |
| NX-34-8 | 复审修复：`read_history` 字节游标分页（**done**） | 分页重装与「整页读」逐字节相等；超大事件全量取回；多字节不劈；全量 269/269 | 1 次 |
| NX-34-9 | 复审修复：截断摘要按失败、恢复补 `applied`、`/compact` 只报本次（**done**） | `complete=false` 落 `summary-failed`；部分 usage 来源为 `provider`；恢复闭合后投影逐条相等 | 1 次 |
| NX-34-10 | 复审修复：门牌号传递并集、保护集与区间对齐 §6.1／§7（**done**） | 三次压缩门牌号仍指向最早原文；后续 `user/message` 可遮蔽；区间不越出当前 task | 1 次 |

### NX-33 大工具结果的尾部窗口

| 子步骤 | 行为与状态 | 验收 | 预计提交 |
|---|---|---|---:|
| NX-33-0 | 立项、D-20 与 R-15 契约（**done**，`0db8f8d`） | PLAN 两条截断路径、尾部预算和中段省略规则已写明；R-15 保留现有回读与事件契约；`git diff --check` 退出 0 | 1 次 |
| NX-33-1 | 通用结果与 Bash 流的尾部窗口、工具描述及测试（**done**，`60d76a4`） | 新增三条测试；既有 eval 断言逐字保留并增加尾部哨兵断言；`pnpm check` 为 `syntax ok: 93 files`，`pnpm test` 为 220/220 | 1 次 |
| NX-33-2 | README／PLAN／CHANGES／PROGRESS／TASKS 回填与全量验收（**done**） | 活锚点实测并订正；`pnpm check` 93 文件、`pnpm test` 220/220、`pnpm lint` 102 文件 0 诊断、16 项 fixture、离线评测 12/12、估算器与语料钉版均通过；CHANGES 只追加 NX-33 节 | 1 次 |

## 待办

**NX-08 与 NX-09 两支均已收尾**：NX-08 的对照 A 完成（NX-08e）、对照 B 以「仪器未成立」的负面结果归档（NX-08f），结论合并进 [NX-08-REPORT](NX-08-REPORT.md)；NX-09 的 M9 交付件七步全部落地（子步骤见下方 [NX-09 一节](#nx-09-readme-定位原创增量架构图与零密钥运行入口)）。**NX-10（M9 演示）已完成**（2026-10-01，零付费，子步骤见下方 [NX-10 一节](#nx-10-固定代码修复演示三幕零付费)）——它是 NX-09 收尾后按用户指示从「其他待办」里选定的。**NX-11（整理设计取舍）已完成**（2026-10-01，零付费，子步骤见下方 [NX-11 一节](#nx-11-整理设计取舍五节零付费)）——M9 三块（NX-09／NX-10／NX-11）到此全部收尾。**NX-08h（打破任务集天花板，方案 2）进行中**（2026-10-01，子步骤见下方 [NX-08h 一节](#nx-08h-打破任务集天花板方案-2无公开检查变体)）——它是「其他待办」里由用户选定的下一项，离线部分零付费，付费烟测单独授权；其余待办仍未排期。下面 NX-08 各节保留为执行记录；整批上限、各臂一致的单次 run 预算与预注册口径见 [PLAN 的评测批次上限](PLAN.md#nx-08-评测批次上限预注册)，预注册参数在开跑后不得再单独调整某一臂或某次重复。

NX-08e 开跑前必须先解决其前置条件（2026-09-30 修正）：裁剪要求会话中存在**已结束且可裁剪的旧任务**，单任务会话无论多大都不会触发——当前 task 与 `/continue` 的续跑段恒受保护（依据见 [PLAN 的对照有效性条件](PLAN.md#nx-08-评测批次上限预注册)）。现有驱动每个 fixture 只发一次 `send`，因此筛查跑的 `removedTaskIds` 全为空属结构性必然。

前置设施 NX-08e0 三步均已完成：e0-1 修正条件与需求、e0-2 让驱动支持同一会话内的任务序列（契约见 [PLAN](PLAN.md#nx-08e0-阶段序列驱动契约)）、e0-3 离线量化越过输入目标所需的旧任务规模（实测同量级阶段约需 3～4 个）。

多阶段依赖 fixture 已落地并扩到**十四阶段**（`pipeline`，实现在 `test/fixtures/coding/pipeline/`，契约与阶段数依据见 [PLAN](PLAN.md#nx-08e1-多阶段依赖-fixturepipeline)）。e2 各步已完成：逐阶段投影观测（e2-1）、入口按阶段参数化与 `--plan-only`（e2-2）、真实模型烟测（e2-3）、验收放宽到 SPEC 的实际要求（e2-5）、按实测重预注册上限（e2-6），以及**重启后的 e2-4**——它把阶段数由 6 扩到 10、再扩到 14，因为 e2-3 基于 n=1 的「6 阶段足够」被 6 次运行的正式批次否证了。

**NX-08e 的正式批次已完成**（十四阶段 × 每臂 3 次重复 × 2 臂，证据在 `.eval-evidence/arm{A,B}-14stage/`，不入库）。逐项证据见 [CHANGES 的 NX-08e 节](CHANGES.md#nx-08e-对照-a全历史-vs-现有裁剪实测)。

**NX-08g0（任务集天花板效应）与 NX-08g（评测报告与结论）均已完成**（2026-10-01，均零付费）。g0 把此前散落各处的旁注展开为判据、机制与补救排序；g 把两次实验合并为读者面向的 [NX-08-REPORT](NX-08-REPORT.md)。**NX-08 的对照 A 这一支到此收尾**，下一步是 NX-08f（对照 B），它必须先单独预注册阶段与整批上限。

**NX-08f（对照 B）已收尾：仪器未成立，以负面结果归档**（2026-10-01，两次烟测共付约 $0.05）。两次烟测都**未观测到处理生效**：模型两次都没有在破损状态下跑过会产生大输出的那份报告（第一次用 `read_file` 分块抽样数据集，第二次改用 6 次 `node -e` 自写探针），峰值估算输入分别是输入目标的 51% 与 41%，最大一条工具结果第二次只有 4,843 字节。**机制可解释且可检验**：给 agent 一个通用 shell，它就能把大数据在**工具进程里**降维成小摘要，不需要读进上下文。**f-5/f-6 不开跑**——自变量从未被触发，预注册没有实测可依。结论并入 [NX-08-REPORT](NX-08-REPORT.md#nx-08f-对照-b仪器未成立)。**不得写成「有界工具输出无影响」**（n=2、两次同侧）；要重测需要换一类**无法被脚本降维**的任务，那是新仪器，不是继续调 `audit`。自变量是**工具输出是否有界**，实现为「同一 `tool-results` 插件、只改 `maxPreviewBytes`」——装/不装会让两臂的 `tools.schema` 相差一个条目，违反 R-21。子步骤：f-1 开关与两臂装配（**done**）、f-2 新增单任务 fixture `audit`（**done**，报告 909 KB ≈ 276,994 估算 token，是输入目标 65,536 的 4.23 倍）、f-3 离线机制证明（**done**，同一装置下无界臂峰值 343,813 token 并 `context_overflow`、有界臂 8,703 token 且通过验收）、f-4 接好诊断阶段 `smoke`（**done**）、**f-4b 付费烟测（done，结论「未观测到处理生效」）**、f-5 按实测预注册 `armC`/`armD`、f-6 正式批次（1 fixture × 6 次重复 × 2 臂）、f-7 报告回填。**f-4b 的结论是「未观测到处理生效」**：模型读 1.4 KB 的 `report.mjs` 源码就拿到全部规则，从未在破损状态下跑过报告，峰值只有输入目标的 51%。**这不是对照 B 的结论**，而是仪器自身两处泄露（`report.mjs` 源码里的 `RULES` 映射；数据行自带的 `expected` 加 `TASK.md` 的提示）——**修完并重跑烟测确认仪器成立之前，f-5 / f-6 都不应开跑**，重跑需单独授权。顺序不可调换：先离线证明开关有效（已完成），再花钱测模型是否产生差异，最后才按实测预注册。详细证据见 [CHANGES 的 NX-08f 节](CHANGES.md#nx-08f-对照-b现有裁剪-vs-裁剪加有界工具输出)。

### NX-08e 报告口径与实测结果

口径先定，再看数据——否则「哪些 run 进分母」会在看到结果之后才被决定。下表是开跑前定下的口径与跑完后的结果。

| 报告项 | 口径 | 实测 |
| --- | --- | --- |
| 两臂通过率 | 分子 = `accepted === true`；分母 = 可计分的 run（排除 `infeasible` 与基础设施 `error`，两者单列） | **6/6，两臂各 3/3。结局饱和**——不可用于比较，见下 |
| 越界位置 | 首次裁剪落在第几个阶段 | armB **8 / 6 / 6**；armA **从不裁剪** |
| 受处理阶段数 | `firstPrunedProjection !== null` 的阶段数 | armB **7 / 9 / 9**（共 14）；armA 0/0/0 |
| 重复间波动 | 逐阶段峰值与整次 token 的极差 | token：armA 1.82 倍（4.86～8.84M）、armB 1.68 倍（2.50～4.20M）；armB 的峰值几乎不动（65,533/65,145/65,314），因为它被输入目标钉住 |
| 每成功任务有效 token | 该臂总 token ÷ 该臂 `accepted` 数 | armA 6,620,335；armB 3,612,683（**45.4% 少**） |
| 延迟与停止原因 | 逐阶段 `activeDurationMs` 之和；`status`／`error` | armA 18.7 分钟、armB 19.6 分钟；**6 次全部 `completed`，零 `max_steps`、零 error** |
| 人工介入 | 自动化批次恒为 0 | 0 |
| provider/estimated 分列 | **报 token，不报条目数** | **508 条 usage 全部 `provider`，`estimated` 为 0**（从 `sessions/*/events.jsonl` 的 `model/usage` 按 `source` 求和） |
| 成本 | 价格页算法、无缓存命中假设 | **约 $4.81**（off-peak；peak 则 $9.61）。两臂时间窗落在 peak 内，但 10-01 为国庆、价格页写明法定假日不计 peak |

**三项曾记为「需另算」的项（编辑失败率、修复迭代次数、token 级分列）现已全部从 `sessions/*/events.jsonl` 算出**，未改 `src/`、未重跑任何一次运行。token 级分列见上表；工具级两项见下。

| 工具级报告项 | 口径 | 实测 |
| --- | --- | --- |
| 编辑失败率 | `file/change-result` 中 `status !== 'applied'` ÷ 全部 `file/change-result` | **6/150 = 4.0%**（armA 3/70、armB 3/80）。六次全是写入保护触发（5 次过期哈希冲突 + 1 次 `oldText not found`），非模型写出坏代码 |
| 修复迭代次数 | **真失败**（`check.mjs` 断言失败的阶段 = 当前阶段）后的再编辑轮次 | **真失败 5 次，全部随后修复（5/5）**，随后的编辑 8 个。armA 1 / armB 4——**n=3 且 4 次里 3 次挤在第 6 阶段，不可读成臂间效应** |
| 探针使用 | `bash` 里含 `node -e` 的自写探针数 | armA 21（1/1/19）、armB 75（18/24/33）；同口径 `check.mjs` 调用 armA 52 / armB 66。方向一致但仍属行为观察 |

**「非零退出的验证」全批 9 次是个会高估的数**：按断言失败的阶段号与当前阶段的关系拆开是 1 次自写探针 + 3 次预期失败（跑了后面的检查）+ 5 次真失败。报告引用修复迭代时必须用后者。`runs.jsonl` 的设计目标是逐阶段预算与裁剪观测，不是工具级统计；引用这几项须说明来源是原始事件。

**成本口径此前用过三种方法，现已统一**：PLAN 的最坏上界（98M token ≈ $43，明写「不是计费承诺」）、`PROGRESS` 里没写推导的历史金额、以及本轮一度从既有花费反推的 $/M。**统一采用价格页直接计算**，并把缓存命中未记录这一已知偏高因素写进报告。历史金额（「约 $0.15／$1／$4」）不可复现，**引用时须按同一算法重算或标注**——本轮就因拿它当基准，把成本报高了约 2～3 倍。

**本批不支持「裁剪是否损害任务成功」的结论**：不是样本量问题，而是二值结局在两臂都取满值（6/6 全通过），没有失败可解释。这与「只有 1 条 fixture 序列」是两个独立的限制，报告须分开写。任务集对这档模型太容易——NX-08d 筛查跑 12/12 是同一个病的另一处表现；该现象已由 **NX-08g0** 展开为判据、边界与补救排序，见 [CHANGES 的 NX-08g0 节](CHANGES.md#nx-08g0-任务集天花板效应定性边界与补救排序)。

| 子步骤 | 内容 | 验收 | 提交边界 |
| --- | --- | --- | --- |
| NX-08d0-1 | 评测预算接入上下文目标与模型窗口能力 | 极小 `inputTargetTokens` 经真实 Harness 跑出 `context_overflow`；适配器未声明 capabilities 时给出明确错误；`pnpm eval:offline` 仍 12/12 | 1 次 |
| NX-08d0-2 | run 结论分类与显式分子分母 | 拒绝但可解、不可行、基础设施失败三类各自进入正确的分子/分母口径 | 1 次 |
| NX-08d0-3 | 逐 run 证据落盘与 `pnpm eval:screening` 真实适配器入口 | 烟测 1 个任务：模型名被接受、回显 `model`、原始 usage 与 `reasoning_tokens` 记录、会话与结果 JSONL 可读回 | 1 次 |
| NX-08d0-4 | d0 文档回填与烟测结论 | 文档记录的命令与实际执行一致 | 1 次 |
| NX-08e0-1 | 修正对照触发条件与需求（文档） | 前置条件改为「会话组成 + 规模」，每处结论可在 `context-runtime.ts:29,68-70`、`session-runtime.ts:157`、`eval-fixture.ts:42-50` 找到依据；27,147 与 17,220 分列；新增 R-21 | 1 次 |
| NX-08e0-2 | 评测驱动支持同一会话内的任务序列 | 描述符支持 `TASKS/*.md` 布局且与 `TASK.md` 互斥；驱动按序 `send` 并逐阶段记录；新增用例证明第三个任务的 `removedTaskIds` 非空且原始事件一条未少；`pnpm eval:offline` 仍 12/12 | 1 次 |
| NX-08e0-3 | 离线量化裁剪触发所需的旧任务规模 | 诊断探针给出「第几次任务开始触发裁剪」的具体数值（实测：固定开销 1,909；每阶段 2,000/8,000/32,000 token 分别在 31/8/2 个阶段触发）；结论回填 PLAN/TASKS/PROGRESS；不调用真实模型 | 1 次 |
| NX-08e1-1 | 新增多阶段依赖 fixture 并让注册表区分筛查批次 | `pipeline` 六阶段：初始失败（退出码 1、AssertionError）、参考解六个阶段全绿、`verify.mjs` 用另一组输入通过；注册表拆出 `screeningIds`/`sequenceIds`，`pnpm fixtures:check` 13 项初始 0/13 参考 13/13、`pnpm eval:offline` 仍 12/12 | 1 次 |
| NX-08e1-2 | 离线覆盖多阶段驱动路径 | 补上 e0-2 声明未覆盖的三条：`runFixtureTask` 走完 6 个阶段且 `counters` 等于各阶段逐字段之和（独立求和，不复用实现的 `sumCounters`）；基础设施失败中止后续阶段且第三阶段正文一次未下发；`phaseCaps.screening.runs === screeningIds.length` | 1 次 |
| NX-08e1-3 | fixture 契约与基线回填 | PLAN 增 fixture 契约与规模依据、TASKS 增子步骤与已完成、CHANGES 增三个小节、PROGRESS 的 fixture 计数与下一步同步；文档数字与实际命令输出一致 | 1 次 |
| NX-08e2-1 | 逐阶段投影观测进入 `RunOutcome.tasks` | 每个阶段给出该阶段最后一次投影的估算输入、投影梯度最大值、投影次数、首次裁剪的投影序号（未裁剪为 `null`）、被移除任务 id 并集、未发出投影数与 usage 来源分列；新增纯函数 `summarizeStage` 的构造式单测，并在 `pipeline` 序列用例上把「未裁剪」断言成确定性事实；`pnpm eval:offline` 仍 12/12 | 1 次 |
| NX-08e2-2 | 真实适配器入口按阶段参数化并修正默认计划清单 | `--phase`（默认 `screening`）与 `--plan-only`（不落盘、不出网、无 key 也能跑）；默认清单改为按阶段注册表取，修掉「不带 `--tasks` 时计划 13 项对 12 次上限」的既有缺陷；`--tasks` 与当前阶段不匹配时报错并点名；`phaseCaps.sequence` 预注册为 runs 1 / requests 192 / tokens 12,000,000 且不计入 `batchCaps` 的 156；新增 `test/eval-cli.test.ts` 与 `pnpm eval:sequence` | 1 次 |
| NX-08e2-3 | `pipeline` 的真实模型烟测与结论回填 | 记录逐阶段估算输入、`firstPrunedProjection`、`removedTaskIds`、停止原因与 usage 来源；判定 6 个阶段是否越过 65,536，被 `max_steps` 截断的阶段单列；PLAN/TASKS/CHANGES/PROGRESS 的数字与 `runs.jsonl` 逐项一致。这一步调用付费模型 | 1 次 |
| NX-08e2-4 | 阶段数确认（按烟测实测） | 原判「无需执行」**已被 n=6 否证**（3 次 armB 只有 2 次真正裁剪，第三次末阶段峰值 50,719 未越界）。重启后把 `pipeline` 由 6 阶段扩到 10、再扩到 14，并按新规模重预注册上限；付费部分只到 10 阶段诊断跑（第 6 阶段首次裁剪、后 5 阶段受处理） | 1 次 |
| NX-08e2-5 | 验收放宽到 SPEC 的实际要求 | `verify.mjs` 不再钉参考解恰好吐出的两句错误措辞，改为断言 SPEC 第 5 节真正要求的「抛 Error 且消息带行号」；参考解补上行号以自洽；新增用例同时证明「换措辞仍通过」与「去掉行号仍失败」，防止放宽退化成空断言；`pnpm fixtures:check` 仍 13/13、`pnpm eval:offline` 仍 12/12 | 1 次 |
| NX-08e2-6 | 按实测重预注册 `phaseCaps` 与单次 run 预算 | `armA`/`armB`/`batchCaps` 按实测（单条六阶段序列 53 请求 / 2,188,159 token）与用户选定的样本量「1 fixture × 3 次 × 2 臂」重算，并逐字写入 PLAN；`pnpm test` 通过。**该步完成前不得开跑对照 A** | 1 次 |
| NX-08e | 对照 A：全历史 vs 现有裁剪 | 前置（2026-09-30 修正）：会话中必须存在**已结束且可裁剪的旧任务**，其累计估算输入还要足以让 `fits` 为假；当前 task 与续跑段恒受保护，加大单个任务无效。筛查跑 12 个 fixture 的单任务会话 `removedTaskIds` 全为空属结构性必然，全部不满足。前置设施见 NX-08e0，任务集见 NX-08e1，规模是否达标由 NX-08e2 的烟测判定。两臂预算一致、样本量为 1 条序列 × 3 次重复 × 2 臂 = 6 次运行（`phaseCaps.armA`/`armB` 各 3 次，NX-08e2-6 已按实测预注册）；报告通过率、回归失败数、编辑失败率、修复迭代次数、人工介入、provider/estimated token 分列、每成功任务有效 token、延迟与停止原因。**样本量只有 1 条 fixture，报告必须写明它不足以支撑需要分母的结论** | 1 次 |
| NX-08f | 对照 B：现有裁剪 vs 裁剪加有界工具输出 | 同 e 的模型、prompt、验收与单次 run 预算；两次比较的结论分开陈述，不合并收益。**不受 e 的会话组成前置限制**：有界工具输出改变的是当前 task 内部的历史规模，单任务会话下就会出现一臂 `context_overflow`、另一臂完成。**本轮没有为它预注册阶段与整批上限**（`phaseCaps` 的 `armA`/`armB` 已明确归属对照 A 的两臂），开跑前须单独预注册。**收尾结论（2026-10-01）：仪器未成立**——两次烟测都未观测到处理生效，模型两次都没在破损状态下跑过报告，而是用 `read_file` 分块或自写 `node -e` 探针把大数据在工具进程里降维。离线装置（同 fixture 同预算同工具序列）确实能分辨（39.5 倍），但**真实模型下自变量从未被触发**，因此 f-5/f-6 不开跑。结论见 [NX-08-REPORT](NX-08-REPORT.md#nx-08f-对照-b仪器未成立) | 1 次 |
| NX-08g0 | 任务集天花板效应：定性、边界与补救排序 | 判据是**方差为零**（NX-08d 12/12 与 NX-08e 6/6 都没有可用变异），与样本量是两个独立限制；机制三条可核对（公开受保护的 `check.mjs` 且十四个阶段说明全都给出该命令、收敛都在同阶段内完成、预算从未成为约束）；列出不该写的结论与五个补救方案的成本排序。**不调用付费模型、不改 `src/` 与 fixture**，方案 2～5 本轮一条都不执行 | 1 次 |

### NX-09 README 定位、原创增量、架构图与零密钥运行入口

**已完成（2026-10-01，零付费）**。M9 的入口件，也是路线图「M5～M7 加最小 M9 演示即可形成投递版本」里唯一还缺的那一块。**触发条件已成立**：路线图 M7 出口要求一条命令可重跑离线评测加真实模型对照报告，NX-08 已交付 [NX-08-REPORT](NX-08-REPORT.md)；此前拦住本项的「真实模型结果一节须等 NX-08 完成后回填」随之解除。

M9 出口要求「陌生读者能按说明运行并检查最终文件/测试；项目介绍清楚区分**教程基线、独立扩展、真实模型结果与模拟回归**」——下表逐步对齐这四件事。**只改文档、零付费**：不碰 `src/`，不改 `docs/INTERNSHIP_ROADMAP.md`（其状态段陈旧另立待办，见 NX-09-6）。任务名里的「5 分钟」承诺的是**零密钥与可复现**，不是墙钟时长——冷启动安装的耗时无命令可验，故 README 不写时长。

| 子步骤 | 内容 | 验收 | 提交边界 |
| --- | --- | --- | --- |
| NX-09-0 | TASKS 立项：NX-09 子步骤表（**done**；本行标记随 NX-09-1 补记——该步是建表本身，当时没有可回填的行状态） | `grep -cE '^\| NX-09-' docs/context-budget/TASKS.md` = 7；每行「验收」列至少含一个反引号命令或 `git`/`grep` 判据；`git diff --stat` 只含 `docs/context-budget/TASKS.md` | 1 次 |
| NX-09-1 | README 开篇：定位与范围/非目标（**done**） | `grep -c '结构化验证记录仍是后续规划' README.md` = 0（NX-15 已交付该能力，旧句随本段一并删除）；`grep -c '不支持 MCP' README.md` = 0（README 已记录可选 Context7 MCP）；三段齐备，非目标每一条都能在 `PLAN.md` 的 D-01 或路线图 §4.7 找到依据 | 1 次 |
| NX-09-2 | README 开篇：教程基线与独立扩展分界（**done**） | 分界表每条附可复现命令且实跑一致：`git ls-tree -r --name-only c5fc9c4 \| grep -c '\.ts$'` = 0、`git ls-tree -r --name-only c5fc9c4 src/ \| wc -l` = 22、基线 6 个工具（`git show c5fc9c4:src/tools/files.js` 五个 + `bash.js` 一个）、基线 22 条测试（core 20 + integration 2）、本项目起点为 `43e3829`（CB-00）；README 不出现「第 N 天 ↔ CB-xx」的映射 | 1 次 |
| NX-09-3 | README/PROGRESS 陈旧数字与过时表述订正（**done**） | `grep -nE '当前 [0-9]+ 条测试' README.md` 只有一处且数字等于 `pnpm test` 实测（200）；README 的 `tools/` 工具清单与实际注册的 9 个一致（补 `request_trace`、`task_report`）；README 同时出现「NX-05b 的 12 项」与「当前注册表 14 项 = 筛查 12 + pipeline + audit」，而 `eval:offline`/`eval:screening` 处仍为 12；PROGRESS 的主分支基线条改为 200/200 与 14 项，带日期的历史条（`198/198`）与 README 的 SHA 锚定历史（`147/147`、`check72/test123`）逐字不变 | 1 次 |
| NX-09-4 | README 结构节增加 Mermaid 架构图（**done**） | mermaid 围栏恰好 1 个，且 `grep -c '^```' README.md` 为偶数（围栏配对）；图内工具名集合与 `grep -o "name: '[a-z_]*'" src/tools/*.ts src/plugins/*.ts` 一致，其中 `tools/` 的 9 个与插件提供的 2 个在图中可区分；只表达三件事——请求路径、事件日志是唯一事实来源且投影由其派生、工具在两处注册；**不安装新依赖做渲染校验**，渲染由 GitHub 承担 | 1 次 |
| NX-09-5 | README 零密钥上手路径（**done**） | 在未设 `DEEPSEEK_API_KEY` 的环境逐条实跑且退出码 0：`pnpm install --frozen-lockfile` → `pnpm check`（`syntax ok: 84 files`）→ `pnpm test`（`pass 200` / `fail 0`）→ `pnpm fixtures:check`（14 项，初始全失败、参考全通过）→ `pnpm eval:offline`（12 planned / 12 accepted）；README 记的每个数字与实跑输出逐字一致；该块内不出现 `pnpm start`；`grep -nE '[0-9]+ ?分钟内\|分钟跑完' README.md` 输出为空 | 1 次 |
| NX-09-6 | README 实验报告一节 + TASKS/CHANGES/PROGRESS 回填（**done**） | 链 `docs/context-budget/NX-08-REPORT.md` 且锚点在文件内匹配；**该节内** `grep -nE '提升\|提高\|优于\|更好\|最好\|显著\|效率\|收益\|成功率\|%'` 输出为空（**故意严格**：连「token 少 45.4%（非效率提升）」这种带免责的写法也不写，直接链报告不复述数字）；把「结局饱和（方差为零）」与「样本量小」写成两条独立限制并引 NX-08g0 判据；教程基线／独立扩展／真实模型结果／模拟回归四类分列；回填的命令与实际输出一致 | 1 次 |

### NX-10 固定代码修复演示（三幕，零付费）

**已完成（2026-10-01，零付费）**。路线图 M9 在 NX-09 之后剩下的两块之一（另一块是 NX-11 的设计取舍整理）。M9 出口要求「陌生读者能按说明运行并检查最终文件/测试」——NX-09 给的是「怎么跑起来」，本项给的是「跑起来能看见什么」。

「固定」指**预设脚本化模型**而非真实模型：三条演示都只向本地注册 `scripted` 适配器、从不 import `src/index.ts`，因此不读 `.env`、不出网、不调用付费 API，逐字可复现。**不改 `src/`**，也不改 `docs/INTERNSHIP_ROADMAP.md`（其状态段陈旧归 NX-20）。

立项前核实的三个缺口：① `scripts/` 下没有任何读者面向的入口；② **项目规则这一段在演示路径上根本不存在**——规则源只有 `AGENTS.md`（`src/core/project-context-runtime.ts:122`），14 个 fixture 的 `initial/` 里一个都没有，而 `scripts/eval-fixture.ts:96-101` 的 `runFixtureTask` 也不装载 `runtime-context` 与 `project-context`；③ 预算停止/恢复、unknown、diff 与证据三块各自有测试（`coding-fixtures.test.ts:295`、`store.test.ts:44`、`task-*.test.ts`），但从未被串成读者能看的叙事。

一条必须照实写的发现：**子进程被杀会留下 `writer.lock`**，而 `JsonlStore.open` 对任何已存在的锁一律拒绝（`src/core/event-store.ts:40`）、`quarantineTail` 也要先抢同一把锁（`:17-20`），因此恢复的**唯一路径是先由人删掉该锁**，`src/plugins/cli.ts:36-40` 的启动恢复也没有对应入口。第三幕照实演示这一步，并据此另立 **NX-21**，本次不修。

| 子步骤 | 内容 | 验收 | 提交边界 |
| --- | --- | --- | --- |
| NX-10-0 | TASKS 立项：NX-10 子步骤表（**done**） | `grep -cE '^\| NX-10-' docs/context-budget/TASKS.md` = 9；每行「验收」列至少含一个反引号命令或可判定的退出码/`grep` 判据；`git diff --stat` 只含 `docs/context-budget/TASKS.md` | 1 次 |
| NX-10-1 | 演示 fixture `repair` 与 `demoIds` 注册表（**done**；本行标记随 NX-10-2 补记——该步是提交 `92b64ef` 本身，当时没有可回填的行状态） | `pnpm fixtures:check` 输出 15 行且 `expected` 全为真；`repair` 初始态退出码**恰为 1**（`check-coding-fixtures.ts:10` 的判据）；两份 `AGENTS.md`、`check.mjs`、`src/legacy/cart.mjs` 均不在 `sources.repair` 内因而进受保护集合；`test/eval-runner.test.ts:398` 的筛查/序列上限断言不受影响 | 1 次 |
| NX-10-2 | `repair` 三态基线用例（**done**） | `pnpm test` 201/201（新增 1 条）：初始失败（退出 1）、只应用 `partial/` 仍失败、应用 `reference/` 通过；改写任一受保护文件后该验收不通过 | 1 次 |
| NX-10-3 | 第一幕 `pnpm demo:fix`（**done**） | `pnpm demo:fix` 退出 0，且输出含系统提示四个 section 与顺序、`project_context` 返回的**作用域**规则、失败检查的原始输出、`task_changes` 的非空确认 diff、`task_report` 的 `[Run]`/`[File]`/`[Check]` 行、独立验收 `acceptance passed: repair`；任一不成立则退出 1 并点名 | 1 次 |
| NX-10-4 | 第二幕 `pnpm demo:resume`（**done**） | `pnpm demo:resume` 退出 0，且输出含 `max_steps`、在途工具的 `status:'skipped'`、`continuations === 1`、逐 `toolCallId` 无重复执行、两段 run 的 `previous=` 关系、最终独立验收 | 1 次 |
| NX-10-5 | 第三幕 `pnpm demo:unknown`（**done**） | `pnpm demo:unknown` 退出 0，且：子进程被 `taskkill /T /F` 异常终止；`JsonlStore.open` 先以 `/session writer lock exists/` 失败；显式 `unlink` 后重开成功；`restore` 合成恰好一条 `status:'unknown'`；`events.jsonl` 行数因此增加（证明合成落盘）；`.demo-side-effect` 仍在；`agent.continue()` 以 `/unknown tool outcome/` 被拒；连跑两次均退出 0 | 1 次 |
| NX-10-6 | 陈旧会话锁的显式恢复路径用例（**done**） | `pnpm test` 202/202（新增 1 条）：日志停在 `tool/start` 且目录残留 `writer.lock` 时 `open` 拒绝、`unlink` 后重开成功、`restore` 得恰好一条 `unknown`、副作用文件未被触碰、`continue()` 被拒；**子进程杀进程那半不写进用例**（平台相关），只把它之后确定性的断言写进用例 | 1 次 |
| NX-10-7 | 演示一节与计数订正（**done**） | README 新增 `## 演示`，其中每条命令与实测输出逐字一致；`grep -nE '当前 [0-9]+ 条测试' README.md` 只有一处且等于 `pnpm test` 实测；README／`test/fixtures/coding/README.md`／PROGRESS 的 `84→89` 文件、`200→202` 测试、`14→15` 项三处计数与实跑一致；带日期的历史证据（README 的 SHA 锚定行、`PROGRESS.md:7` 的 NX-09 条、NX-09 各行、CHANGES 各处）逐字未动 | 1 次 |
| NX-10-8 | TASKS/CHANGES/PROGRESS 回填与 NX-21 立项（**done**） | 各行置 `done` 并记提交号；CHANGES 增 NX-10 节且命令与实际输出一致；PROGRESS 的当前状态与下一步同步；NX-21 在 TASKS/PROGRESS 均出现 | 1 次 |

### NX-11 整理设计取舍（五节，零付费）

**已完成（2026-10-01，零付费）**。路线图 M9 的最后一块（`docs/INTERNSHIP_ROADMAP.md:227`）：

> `NX-11`：整理设计取舍：事件与投影分离、协议完整性、可靠编辑、验证时效和未知副作用恢复。**能从代码和测试解释选择**。

NX-09 给的是「怎么跑起来」，NX-10 给的是「跑起来能看见什么」，本项补的是**「为什么这么选，以及这个选择被钉在哪里」**，同时把路线图 §6 那七条「建议能回答的追问」接到可核对的位置上。

立项前核实的三个缺口：① PLAN 的 D-01…D-11 与 NX-13/NX-15 决策节**写下了选择**，却通篇没有一条代码锚点或测试锚点——「能从代码和测试解释选择」这句话当前在仓库里无法被任何人核对；② 五条主题散落在 PLAN、REQUIREMENTS 与 README 的四个功能节里，要拼五处才拼得出一条完整回答；③ 没有任何一份文档把「追问 → 选择 → 替代方案 → 锚点」串起来。

**约束**：`AGENTS.md:10` 写明 PLAN 是「技术取舍」的唯一维护位置，因此新文档定位成**非规范性说明**——不复述数值、不重定义决策编号，决策本身一律指向 PLAN，自己只给「替代方案的**具体**失效 + 代码锚点 + 测试锚点 + 代价」。

**设计要点**：锚点写成固定列数的表格（`| 类型 | 锚点 | 它钉住什么 |`），由一条回归测试机读，只处理表格行、不解析散文；每节必须各有一行 `代码` 与一行 `测试`，不允许某节静默退化成纯散文。另一条约定是**每条「替代方案」标注来源**（`【决策时记录】`／`【事后重构】`），使读者能区分当初真的权衡过的理由与会后补充的理由。

**不改 `src/`**，也不改 `docs/INTERNSHIP_ROADMAP.md`（其状态段陈旧归 NX-20）。

| 子步骤 | 内容 | 验收 | 提交边界 |
| --- | --- | --- | --- |
| NX-11-0 | TASKS 立项：NX-11 子步骤表（**done**） | `grep -cE '^\| NX-11-' docs/context-budget/TASKS.md` = 9；每行「验收」列至少含一个反引号命令或可判定的 `grep`/退出码判据；`git diff --stat` 只含 `docs/context-budget/TASKS.md` | 1 次 |
| NX-11-1 | 建 `DECISIONS.md`：开头与第 1 节「事件与投影分离」（**done**） | 文件存在；`grep -c '^### ' docs/context-budget/DECISIONS.md` = 1；该节锚点表至少各有一行 `\| 代码 \|` 与 `\| 测试 \|`；开头写明「回答什么／不回答什么」「锚点约定」「来源标注约定」三件 | 1 次 |
| NX-11-2 | 第 2 节「协议完整性」（**done**） | 该节锚点的每条 `file:line` 与测试名逐条 `grep` 命中，命令与输出记入 CHANGES；该节锚点表仍含代码与测试各一行 | 1 次 |
| NX-11-3 | 第 3 节「可靠编辑」（**done**） | 同上 | 1 次 |
| NX-11-4 | 第 4 节「验证时效」（**done**） | 同上 | 1 次 |
| NX-11-5 | 第 5 节「未知副作用恢复」与结尾总表（**done**） | 同上；结尾总表覆盖全部五节，并标明哪几节有可跑演示、其余明确写「无对应演示」 | 1 次 |
| NX-11-6 | 锚点回归测试与计数订正（**done**） | `pnpm test` 203/203（新增 1 条）、`pnpm check` 90 文件；**反例实跑**：把某条代码锚点的行号改成越界值后 `pnpm test` 必须红，改回必须绿（命令与输出记入 CHANGES）；README 与 PROGRESS 的 `89→90` 文件、`202→203` 测试与实跑逐字一致 | 1 次 |
| NX-11-7 | 三处入口指引（**done**） | README、PLAN 的「设计决策及取舍」节首行、`AGENTS.md` 文档入口列表各有一行指向 `DECISIONS.md` 且目标存在；README 的零密钥命令条数不变（本次不新增命令） | 1 次 |
| NX-11-8 | TASKS/CHANGES/PROGRESS 回填（**done**） | 各行置 `done` 并记提交号；CHANGES 增 NX-11 节且命令与实际输出一致；PROGRESS 的当前状态与下一步同步 | 1 次 |

NX-11-2…NX-11-5 这四步的验收**弱于** NX-11-6：那时锚点回归测试还不存在，只能逐条 `grep` 人工核对。这一点照实写进 CHANGES，不假装每步都有同等强度的验收。

### NX-08h 打破任务集天花板（方案 2，无公开检查变体）

**已完成（2026-10-01；离线部分零付费，付费烟测约 $1.43）。结果：未观测到失败，另暴露预注册的一处缺口。** 用户选定「只做方案 2」。承接 [NX-08g0](CHANGES.md#nx-08g0-任务集天花板效应定性边界与补救排序) 的**方案 2**：「增设**无公开检查**变体：工作区不含 `check.mjs`，只能按 SPEC 自验」。NX-08g0 判定的天花板效应是——两处独立测量都取满值（NX-08d 筛查 12/12、NX-08e 对照 A 6/6），**方差为零**，以 `accepted` 为分子的通过率统计量**没有分辨力**。机制之一是**公开且受保护的 `check.mjs` 就在工作区里、十四个阶段的说明全都给出 `node check.mjs N` 这个命令**，模型不必一次写对，只需能收敛到绿。

**它测的是另一件事。** 现有 fixture 测「有完整、即时、廉价 oracle 时能否收敛」；去掉 oracle 之后测的是「能否按 SPEC 独立产出正确实现」。

**实现方式：新建 fixture `blind`。** 从 `pipeline` 机械复制十四阶段，**只改三处**：删掉 `initial/check.mjs`、十四份阶段说明的末句改为按 `docs/SPEC.md` 自验、`docs/SPEC.md` 里两处提到 `check.mjs` 的句子改为只提独立验收。模型、prompt、初始工作区、验收器、单次 run 预算与输入目标 65,536 都与 NX-08e 的 `armB` 一致，**唯一差异是没有公开 oracle**——因此与既有读数可比。

**为什么不给 `runFixtureTask` 加「隐藏 check.mjs」开关**：`protectedFiles` 在 `createFixture` 时按 `initial/` 快照，删掉受保护的 `check.mjs` 会让 `passed` 恒为 false，除非再去特判验收器——那正是在改独立验收口径来配合隐藏文件。新建 fixture 让处理在 fixture 树里可见可评审，且对 `.eval-evidence` 里六个历史目录零扰动。

**为什么不并入 `sequenceIds`**：`repeatCount(1, 2)` 会抛 `cannot be split evenly across 2 fixtures`（`eval-cli.ts:83-88`），且 `phaseRegistry('armA') === ['pipeline']` 的既有断言会红。因此新增第五份注册表 `blindIds`。新阶段 `blind` 是**诊断烟测**，与 `smoke` 同口径：不进 `batchPhases`、`batchCaps` 保持 `{18, 3_200, 88_000_000}` 不变。

**约束**：`src/` 一行不动；**不得沿用本轮的 `phaseCaps` 数字**——`blind` 的 cap 取逐阶段预算的理论上界（14 × 32 / 14 × 2,000,000），是机械推导而非实测预注册；`blind` 上的正式对照批次留到烟测之后另行授权。**反 p-hacking 条款**：无论烟测结果如何都不再改 fixture，继续调直到出现预期分叉即按结果挑仪器（红线沿用 NX-08f-4c）。

| 子步骤 | 内容 | 验收 | 提交边界 |
| --- | --- | --- | --- |
| NX-08h-0 | TASKS 立项与 PLAN 预注册节（**done**） | `grep -cE '^\| NX-08h-' docs/context-budget/TASKS.md` = 9；每行「验收」列至少含一个反引号命令或可判定的 `grep`/退出码判据；PLAN 新节写死规模、可比性、三条判据（打破／因其它原因被拒／未被打破）与「无论结果如何不改 fixture」；`git diff --stat` 只含两份 `docs/context-budget/` 文件 | 1 次 |
| NX-08h-1 | 建 `blind` fixture 骨架与注册表（**done**） | `test/fixtures/coding/blind/` 存在且 `initial/` 下**无** `check.mjs`；`blind/verify.mjs` 与 `pipeline/verify.mjs` **仅 marker 一行不同**（`diff` 输出恰为该行）；`grep -c blindIds scripts/coding-fixtures.ts` ≥ 2；`sources.blind` 与 `sources.pipeline` 逐字相同；`pnpm check` 通过 | 1 次 |
| NX-08h-2 | 改写阶段说明与 SPEC（**done**） | `grep -rln 'check\.mjs' test/fixtures/coding/blind/initial test/fixtures/coding/blind/TASKS` **输出为空**；`grep -c '^\| NX-08h-' docs/context-budget/TASKS.md` 不变；十四份 `TASKS/*.md` 与 `pipeline` 对应文件的差异**只在末段**（`diff` 逐份核对记入 CHANGES）；文本不含「变体」等元信息 | 1 次 |
| NX-08h-3 | 阶段枚举与上限（**done**） | `pnpm test` 中 `pre-registered caps match PLAN…` 用例绿且 `batchCaps` 仍为 `{18, 3_200, 88_000_000}`；`grep -n "'blind'" scripts/eval-runner.ts scripts/eval-cli.ts` 各至少命中 `PhaseName`／`phaseCaps`／`phaseNames`／`phaseRegistry` 四处；无 default 的 switch 经 `pnpm check` 证明穷尽 | 1 次 |
| NX-08h-4 | `blind` 契约与机制证明用例（**done**） | `pnpm test` 新增用例全绿，其中机制证明断言：`blind/initial/` 无 `check.mjs`、`initial/` 与 `TASKS/` 文本不含 `check.mjs`、两份 `verify.mjs` 仅 marker 一行差、十四份阶段说明与 `pipeline` 只差末段；注册表五份数组两两互斥；`phaseRegistry('blind')` 逐字等于 `['blind']` | 1 次 |
| NX-08h-5 | 离线机制证明（零付费，**done**） | `pnpm fixtures:check` **16 项、初始 0/16、参考 16/16**；`pnpm test` 全绿；`pnpm check` 90 文件；`pnpm eval:offline` 仍 12/12；三条 `demo:*` 退出 0；**反例实跑**：`blind/verify.mjs` 的 marker 改回 `pipeline` 后 `pnpm fixtures:check` 必须红，改回必须绿（命令与输出记入 CHANGES） | 与 NX-08h-6 同一次（本步不产生文件改动，证据直接写进 CHANGES 的 NX-08h 节） |
| NX-08h-6 | 文档回填（离线收尾）（**done**） | CHANGES 增 NX-08h 节且命令与实际输出逐字一致；各行置 `done` 并记提交号；README／`test/fixtures/coding/README.md`／PROGRESS 的 `15→16` 项计数与实跑一致，`syntax ok: 90 files` 不变；带日期的历史证据逐字未动 | 1 次（NX-08h-5 的证据一并在此） |
| NX-08h-7 | 付费烟测（**done**） | `pnpm eval:screening --phase blind --plan-only` 输出含 `1 个任务 × 1 次重复 = 1 次运行：blind`、`448 请求 / 28000000 token`、末行 `只做计划预演，未建立目录、未发出请求`；随后 `MINI_DSH_EVAL_EVIDENCE_DIR=.eval-evidence/blind-full pnpm eval:screening --phase blind` 退出码与逐阶段读数落盘 | 1 次 |
| NX-08h-8 | 报告回填（**done**） | CHANGES 结果节含 `acceptance.output` 原文、逐阶段 `status`、`protectedFilesChanged`、是否出现 `max_steps`；结论按 PLAN 预注册的三条判据分类，n=1 只作存在性证据，不含任何比例或提升措辞（`grep -nE '提升\|提高\|优于\|更好\|显著\|效率\|收益\|成功率\|%'` 在新增报告节内输出为空） | 1 次 |

NX-08h-1／NX-08h-2 的全部内容是从 `pipeline` 机械复制后的改写，**验收只在事后核对差异范围**，不像 NX-11-6 那样有回归测试在写的时候挡住漂移——这一点照实写进 CHANGES。

**提交**：`75a4614`（NX-08h-0）、`9bfafb4`（NX-08h-1）、`32efaf3`（NX-08h-2）、`a1d1077`（NX-08h-3）、`935b769`（NX-08h-4）、NX-08h-5＋NX-08h-6（合并一次），以及本提交（NX-08h-7＋NX-08h-8）。详细证据见 [CHANGES 的 NX-08h 节](CHANGES.md#nx-08h-打破任务集天花板方案-2无公开检查变体)。

**结论（2026-10-01，付费约 $1.43）**：单次运行 `accepted`、退出码 0、输出逐字 `acceptance passed: blind`、受保护文件零改动、**零 `max_steps`**——按预注册字面命中**「未被打破」**，只可写「这一次没有失败」。222 请求 / 256 工具 / 8,710,662 token / 约 21.4 分钟，usage 全部来自 provider。**两处必须照实写的事实**：① **4/14 个阶段以 `context_overflow` 结束**（第 6、7、13、14），触发点是**输入目标** 65,536 而非窗口，且发生在裁剪到底之后——**预注册的判据只防了 `max_steps`，这是它的缺口**，判据正文逐字未改，缺口记在 CHANGES 与 PLAN 的追记里；② 模型**自建了检查脚本**（`tmp-verify-06.mjs`／`tmp-verify-07.mjs`，第 10 阶段还回头复用了一次），117 次 bash 里 31 次是 `node` 内联脚本，而提到 `check.mjs` 的**是 0 次**。**不得**写成「无公开检查不影响结果」，**不得**与 `armB` 并排读（本次是诊断烟测，与 `armB` 的比较不在预注册内），**不得**据此改 `blind` 或重跑。

### NX-19 出网拦截的真实缺口收口

**done（2026-10-01，零付费）。方向是「加强」而非「放宽」**：NX-17 把误拒的惰性形状放行，本轮把**能真正取网、而闸门当前放行**的形状判为拒绝。诊断矩阵 `docs/context-budget/nx17-gate-probes.mjs:43-46` 已登记其中四条（`known gap NX-19`），本轮把它们搬进约定组。**NX-17 记为「未放宽」的规则本次一行不动**——`..` 整串正则、系统路径、工作区外路径、递归删除、`sudo` 与「惰性输出接进管道」的处理全部保持。

**为什么不是「见到 `$(` 就拒」**：`src/tools/bash.ts:53` 把模型给的整串命令交给 `bash -lc`（`src/core/command-runner.ts:56` 是 `spawn(exe, ['-lc', command])`），所以 `$(...)`、反引号与 shell 的 `-c` 参数是**真的会被执行**的文本，而顶层分词恰恰看不见它们。判据取「这段文本会不会被执行」，把这类片段抽出来**递归检查**；按出现位置拒绝会误伤 `echo "$(date)"`。递归保留 allowHosts 语义——`bash -c "curl http://localhost/health"` 必须放行。

**本次唯一的净放宽**：`curl -o out.txt http://localhost/x` 这类今日被误拒（既有「裸主机名操作数」规则把 `-o` 的**取值**当成了主机；实测 `wget -O page.html`、`curl -sS -o out.json` 同样）。它违背 `CHANGES.md:855` 已记录的意图，且不先修就会把同类误报复制到 `ssh -i`／`scp`／`rsync`，因此**独立成一步、排在清单扩展之前**。

**不承诺闭合**：取网工具集是尽力而为的清单，形状启发式不是完备解析。`node -e`／`python -c` 的程序字符串、脚本文件内容、base64 解码后进 shell、here-doc 正文与未列入的工具都不在覆盖内，逐条写进 R-20 的边界句。

| 子步骤 | 内容 | 验收 | 提交边界 |
| --- | --- | --- | --- |
| NX-19-0 | 立项、PLAN 决策与边界句订正（**done**） | `grep -cE '^\| NX-19-' docs/context-budget/TASKS.md` = 7；每行「验收」列至少含一个反引号命令或可判定的 `grep`/退出码判据；PLAN 新增 `D-12` 且写明上限（深度 3／片段 32）与「清单只减少漏报、不承诺闭合」；R-20 的边界句不再声称出网规则「只覆盖可识别命令段内」的 URL 形态；`git diff --stat` 只含 `docs/context-budget/` 三份文件 | 1 次 |
| NX-19-1 | 取网工具的非目标取值旗标（**done**） | `curl -o out.txt http://localhost/x`、`wget -O page.html http://localhost/`、`curl -sS -o out.json http://localhost/api` 由 deny 变 allow；`curl --url example.com`、`curl -s example.com`（默认仍检查）、`curl -o /etc/cron http://localhost/x`（路径检查保留）仍 deny；`pnpm test` 全绿 | 1 次 |
| NX-19-2 | 工具集扩展与主机操作数形态（**done**） | `nc example.com 80`、`ssh user@example.com`、`scp report.pdf user@example.com:/tmp/`、`rsync -avz src/ example.com:/dest/`、`ping example.com` 由 allow 变 deny；`ssh -i key.pem localhost`、`nc -l 8080`、`ping 127.0.0.1`、`curl http://localhost:8080/health` 仍 allow | 1 次 |
| NX-19-3 | 嵌套文本递归检查：`$(...)` 与反引号（**done**） | `echo "$(curl https://example.com)"`、反引号形式、`x=$(curl https://example.com)`、`node -e "…; $(curl http://example.com)"` 由 allow 变 deny 且理由带 `in command substitution:` 前缀；`echo '$(curl …)'`、`echo \$(curl …)`、`echo $((1+2))`、`echo "$(curl http://localhost/health)"` 仍 allow；超深／超量按上限理由拒绝且**与出网理由不同串**；引号区间一致性用例绿 | 1 次 |
| NX-19-4 | shell `-c` 与 `eval` 的脚本参数抽取（**done**） | `bash -c 'curl http://example.com'`（单引号形式）、`bash -lc "curl …"`、`bash -c -- "curl …"`、`env bash -c '…'`、`xargs bash -c '…'`、`eval "curl http://example.com"` 由 allow 变 deny；`bash -c "echo hi"`、`bash -c 'echo hi' example.com`（只取一个 token）、`echo bash -c "curl x"` 仍 allow | 1 次（复用 NX-19-3 的递归底座） |
| NX-19-5 | 反斜杠 UNC（**done**） | `cat \\server\share\secret`、`cat "\\server\share"`、`cat \\?\C:\Windows\win.ini` 由 allow 变 deny 且理由为 `UNC path is blocked`；`printf '\\n'` 仍 allow | 1 次 |
| NX-19-6 | 契约、矩阵与回填（**done**） | 4 条 `known gap NX-19` 行**先跑到 `met` 留证**再搬进约定组，重跑**无 `drift`** 且新组全 `ok`；R-20 正文与验收补新条目、边界句逐条列出不可闭合的旁路；CHANGES 增 NX-19 节且命令与输出逐字一致；NX-23／NX-24 在 TASKS／PROGRESS 均出现；`pnpm check` 90 文件、`pnpm test` 全绿、`pnpm fixtures:check` 16 项、`pnpm eval:offline` 12/12 | 1 次 |

**提交**：`8ad5765`（NX-19-0）、`371eec9`（NX-19-1）、`fc23fcb`（NX-19-2）、`d2a045f`（NX-19-3）、`5e1f99c`（NX-19-4）、`8aacdf0`（NX-19-5），以及本提交（NX-19-6 回填）。详细证据见 [CHANGES 的 NX-19 节](CHANGES.md#nx-19-出网拦截的真实缺口收口)。

### NX-24 闸门词法偏差的误拒收口

**done（2026-10-01，零付费）**。NX-19 修的是「真正会执行的文本被顶层分词漏掉」（方向是**加强**）；本项修反面——**闸门自己的词法与真实 shell 不一致，把数据当成了路径或变量**（方向是**放宽**）。NX-17／NX-19 记为「未放宽」的那批规则（`..` 整串正则、系统路径、工作区外路径、软链、递归删除、`sudo`、UNC、出网与 allowHosts）本项**一行不动**。

**证据是实测的，不是推断。** 把 `.eval-evidence/` 下 33 份 `events.jsonl` 里 **782 次真实模型 bash 调用**逐条取出，按**各会话自己的 workspace**（从 `tool/result` 的 `cwd` 读回）重放到 `dist`：**32 条被拒**（`pnpm build && node docs/context-budget/nx24-replay-probe.mjs`）。

> **方法学陷阱（本次实测踩过）**：改用 `process.cwd()` 当 workspace 重放会得到 **64** 条，其中 32 条是**重放自身的伪影**——模型在评测里 `cd "C:\…\mini-dsh-fixture-*/workspace"`，而闸门的 workspace 就是那个临时目录。必须按会话读回 `cwd`，否则结论凭空翻倍。

逐条归因（每条都用 bisect 定位过触发点）：

| 族 | 条数 | 形状（原文） | 判定 |
| --- | --- | --- | --- |
| ① `for` 绑定变量 | **18** | `for f in src/*.mjs; do echo "=== $f ==="; cat "$f"; done`；`for n in 07 08 09 10; do node tmp-verify-$n.mjs > r$n.log 2>&1; echo "$n exit=$?"; done`；`for f in delta plan-parse plan-merge; do cat "src/$f.mjs"; done` | 误拒 |
| ② 反斜杠转义 | **2** | `node -e "…Array.from({length:2000},(_,i)=>\`n\${i}: n\${(i+1)%2000}\`).join('\n')…"`；`sed -n "$(grep -n '^## 11' docs/SPEC.md \| cut -d: -f1),\$p" docs/SPEC.md` | 误拒：`\$` 已转义，bash 不展开 |
| ③ 单引号内的 `$NAME` | **1** | `node --input-type=module -e '…throws("a: b$c\n", …)…'` | 误拒：单引号内 bash 不展开 |
| ④ 被引号成词的正文以 `/` 开头 | **5** | `awk '/^## 11/,/^## 12/' docs/SPEC.md`；`sed -n '/^## *9/,/^## *10/p' docs/SPEC.md`；`grep … \| awk '/stage\(7\|7\)\|phase 7/{f=1} f' check.mjs` | 误拒：awk／sed 程序正文被当成绝对路径 |
| ⑤ **必须继续拒绝（真阳性）** | **2** | `node -e "… show('a: b$ad'); …"`；`node -e "… ['a: b $c', /line 1[\s\S]*/] …"` | **拦对了**：`$ad`／`$c` 在**双引号内且未转义**，bash 真的会展开成空串、静默改坏模型写的程序 |
| 残留（另立项，本项不修） | 4 | `/tmp/…` ×2；`node --input-type=module <<'EOF'` ×1；一条触发点待定位 ×1 | 见 NX-25／NX-27／NX-28 |

**它改变了模型的行为**（原始事件里模型的自述，非推断）：`"Hmm, the bash tool rejects $f? Let me just cat each file."` 与 `"the tool reports \"unset environment variable in command\" … Let me write a temp test script file instead."`

**根因是一条，不是四条**：`:290` 的环境展开是**引号盲、反斜杠盲**的全局 `String.replace`（对**本串内刚绑定过的**名字也一无所知）；`:386` 的路径形态判据只认「两条以上前导斜杠 ＋ 首分量含空白」。所以修法是**一趟引号与转义感知的扫描**替换前者，再把后者的「前导斜杠条数」这一维去掉。

| 子步骤 | 内容 | 验收 | 提交边界 |
| --- | --- | --- | --- |
| NX-24-0 | 立项与契约订正（**done**；本行标记随本提交补记——该步就是本表本身） | `grep -cE '^\| NX-24-' docs/context-budget/TASKS.md` = 7；每行「验收」列至少含一个反引号命令或可判定的 `grep`/退出码判据；PLAN 新增 `D-13`；R-20 的边界句不再声称「单引号内的 `$NAME` 仍被环境展开、shell 变量被当未定义环境变量」，「双斜杠形态」改为「任意前导斜杠形态」；NX-25／NX-26／NX-27／NX-28 在 TASKS 均出现；`git diff --stat` 只含 `docs/context-budget/` 三份文件 | 1 次 |
| NX-24-1 | 反斜杠转义：`\X` 整对复制（族②）（**done**） | `echo \$HOME`、`echo "\$HOME"`、`sed -n "…,\$p" …` 由 deny 变 allow；`echo \$(curl http://example.com)` 仍 allow、`echo \\$(curl http://example.com)` 仍 deny；**反例**：把 `\X` 整对复制改成单字符前进后对应用例变红 | 1 次 |
| NX-24-2 | 引号感知：单引号内不展开（族③）（**done**） | `echo '$HOME'`、`node --input-type=module -e '… $c …'` 由 deny 变 allow；`cat "$HOME/.ssh/id_rsa"` 仍 deny、`cat "$HOME/mini-dsh-workspace/file"` 仍 allow、`cat $MINI_DSH_TEST_ROOT/../etc/passwd` 仍 deny；**两条真阳性**（`show('a: b$ad')`、`['a: b $c', …]`）仍 deny 且理由为 `unset environment variable`；**反例**：关掉单引号分支后 `echo '$HOME'` 变红 | 1 次 |
| NX-24-3 | 波浪号折进同一趟扫描（**done**） | `echo '~'` 由 deny 变 allow；`rm -rf ~`、`cat ~/.ssh/id_rsa` 仍 deny；CHANGES 写明**此前无任何测试或证据覆盖 `~`**，故独立成提交以便单独 revert；**反例**：把 `~` 还原成引号盲的那句 `replace` 后对应用例变红 | 1 次 |
| NX-24-4 | 命令内绑定：`for NAME in …` 与 `NAME=<字面量>`（族①）（**done**） | 18 条 `for` 形状与 `kind=local; echo $kind` 由 deny 变 allow；`for f in a /etc/passwd; do cat $f; done` 仍 deny **且理由匹配 `/unsafe for loop value/`**（不是 `unset environment variable`）、`X=/etc/passwd; cat $X` 的理由匹配 `/unsafe assigned value/`（两条**不与环境变量共用理由串**）；`cat $MINI_DSH_UNSET_VAR/file` 与 `read x; echo $x` 仍 deny；`for f in $(ls); do echo hi; done` 判定与今日逐字相同；**反例**：删 `for` 分支后 loop 用例变红，`isSafeBindingWord` 恒真后**理由断言**变红（命令仍 deny，只是理由变成 `system path is blocked`） | 1 次 |
| NX-24-5 | 被引号成词的正文以 `/` 开头（族④）（**done**） | 三条 awk／sed 用例由 deny 变 allow，`cat "/Program Files/secret"` 作为**接受的连带**写成 allow 行；`ls /`、`ls //etc`、`cat //home/user/.ssh/id_rsa`、`cat //server/share/secret`、`node -e "//comment"`、`cat /etc/passwd` 仍 deny；`node -e "// comment"`、`grep -n "//" src/index.ts` 仍 allow；**反例**：还原 `/^\/{2,}/` 后 awk 用例变红 | 1 次 |
| NX-24-6 | 契约、矩阵、回放探针与回填（**done**） | 矩阵两条 `known gap NX-24` 行**先跑到 `met` 留证**再搬进两个新契约组，重跑 `no contract drift` 且新组全 `ok`；第 83 行改登 `known gap NX-25`、新增 `known gap NX-26` 行；新建 `nx24-replay-probe.mjs`，退出码 0 且**逐条给出 9 条残留的归属**（不写未验证的断言）；R-20／CHANGES／README／PROGRESS 回填；`pnpm check` 90 文件、`pnpm test` 212/212、`pnpm fixtures:check` 16 项、`pnpm eval:offline` 12/12、三条 `pnpm demo:*` 退出 0 | 1 次 |

**结果（2026-10-01，零付费）**：回放 782 次真实模型 bash 调用，**拒绝由 32 条降到 9 条**（4.1% → 1.15%）。9 条逐条有归属：**2 条是真阳性**（双引号内未转义、未在本串绑定的 `$ad`／`$c`，bash 确实会展开成空串；本次**刻意保留**）、**4 条 NX-27**（`> /tmp/…`，Git Bash 的 `/tmp` 与 `node:path` 不一致）、**1 条 NX-28**（here-doc 正文里的盘符形状）、**1 条 NX-18**（`cat ../package.json` 的 `..` 整串正则）、**1 条 NX-29**（正则字面量 `/missing` 与绝对根路径同形，无形状判据可用）。`nx24-replay-probe.mjs` 对这 9 条做**集合断言**（不是计数断言），任何一次改动让这 782 次调用中的某一条翻面都会红。

**提交**：`fcd06e7`（NX-24-0）、`27f27aa`（NX-24-1）、`84d9555`（NX-24-2）、`a9708c1`（NX-24-3）、`a173952`（NX-24-4）、`f8f642c`（NX-24-5），以及本提交（NX-24-6 回填）。详细证据见 [CHANGES 的 NX-24 节](CHANGES.md#nx-24-闸门词法偏差的误拒收口)。

### NX-26 保留字之后的命令段起点

**方向是收紧**：`executable` 判据（`src/core/sandbox-runtime.ts:439`）只认「首 token」与「紧邻 `|`／`;`／`&`／换行」，而它是**命令段起点**的定义——为真时重置每段状态并开启取网工具的操作数模型（`:466` 的 `model && !executable` 守卫）。于是保留字后面的命令词永远不是段起点，**`for f in a; do curl example.com; done` 今日就是 allow**。这是一条**独立于 NX-24 的既有放行**（矩阵的 `known gap NX-26` 行），但 NX-24 绑定 `for` 变量后会有更多命令走到这条路径。修法与取舍见 [PLAN 的 D-14](PLAN.md#d-14-命令段起点的词法判定)。

**爆炸半径是实测的**：用闸门自己的分词正则把 `.eval-evidence/` 里 782 次真实模型 bash 调用重放，关键字处在命令位的共 24 处，后随 token 全是 `echo`／`printf`／`node`／`od`——**零个是取网工具**，即语料上不新增拒绝。

| 子步骤 | 内容 | 验收 | 提交边界 |
| --- | --- | --- | --- |
| NX-26-0 | 立项与契约订正（**done**；四行的编目与状态在本提交一次性写下，随后每步各自提交） | `grep -cE '^\| NX-26-' docs/context-budget/TASKS.md` = 4；每行「验收」列至少含一个反引号命令或可判定的 `grep`/退出码判据；PLAN 新增 `D-14` 且 D-13 尾句改成「2026-10-01 由 D-14 闭合」（痕迹不删）；R-20 标题加 `NX-26`、新增段落、验收追加 NX-26 行、边界句把 NX-26 换成 NX-30 登记；NX-30 在 TASKS 出现；矩阵此刻仍读 `open`（**留证**）；`git diff --stat` 只含 `docs/context-budget/` 四份文件 | 1 次 |
| NX-26-1 | 机制 ＋ `do`／`then`／`else`（**done**） | 四处改动：模块级 `commandIntroducers`、循环状态 `pendingCommandPosition`、`:439` 改两行、`:448` 后插一行；`for f in a; do curl example.com; done` 等由 allow 变 deny（理由 `/unauthorized outbound request/`）；`echo do curl example.com`、`printf do curl example.com`、`"do" curl example.com`、`./do curl example.com` 仍 allow；矩阵 NX-26 行读到 **`met`** 并留证；**反例三条**：删旗标赋值行→deny 行变 allow，把赋值行挪出 `if (executable)` 块→`echo do …` 变 deny，`raw === token` 换成 `basename`→`./do …` 变 deny | 1 次 |
| NX-26-2 | 扩到条件引导词 `if`／`elif`／`while`／`until`（**done**） | 集合加四个词后 `if curl example.com; then echo ok; fi`、`while curl …; do …; done`、`until …`、`elif …` 由 allow 变 deny；`if true; then echo a; else curl …; fi` 由 allow 变 deny；两条净放宽（`do echo <url>`、`do echo bash -c "curl …"`）与 `locked` 实例的 allowHosts 双向用例落地；**反例**：对集合那一行重跑反例 1；矩阵其余行不动 | 1 次 |
| NX-26-3 | 矩阵搬移、NX-30 登记与回填（**done**） | 矩阵 NX-26 行**先跑到 `met` 留证**再搬进新契约组 `closed: NX-26 reserved-word command position`，重跑 `no contract drift` 且新组全 `ok`；新增 `known gap NX-30` 组（`(curl example.com)`、`{ curl example.com; }`）；头部注释订正；`node docs/context-budget/nx24-replay-probe.mjs` 退出码 0 且**仍是那 9 条集合断言**；CHANGES／REQUIREMENTS／PLAN／PROGRESS 回填，README 的 207 → 214（NX-24 遗留漂移，顺带订正）；`pnpm check` 90 文件、`pnpm test` 214/214、`pnpm fixtures:check` 16 项、`pnpm eval:offline` 12/12、三条 `pnpm demo:*` 退出 0 | 1 次 |

**提交**：`784eb4a`（NX-26-0）、`4e7afd2`（NX-26-1）、`5c96ce0`（NX-26-2），以及本提交（NX-26-3 回填）。详细证据见 [CHANGES 的 NX-26 节](CHANGES.md#nx-26-保留字之后的命令段起点)。

### NX-30 子 shell 与分组的命令段起点

**方向是收紧**，与 NX-26 同族：`executable`（`src/core/sandbox-runtime.ts:446`）是**命令段起点**的定义（为真时重置每段状态、并开启取网工具的操作数模型，`:481` 的 `model && !executable` 守卫）。**引入命令位置的另一半不是保留字，是算子**——子 shell `( … )` 与分组 `{ …; }`。它们此前连算子都不算：词体类 `[^\s|;&<>]+`（`:432`）把括符粘进 token，于是 `networkTools[basename]` 与 `shellWords.has(basename)` 双双落空，**`(curl example.com)`、`{ curl example.com; }`、`(bash -c 'curl http://x')` 今日全是 allow**（矩阵的两行 `known gap NX-30`）。修法与取舍见 [PLAN 的 D-15](PLAN.md#d-15-命令段起点的算子支)。

**核心取舍是「规范 token，不动分词器」**，因为最自然的方案实测是错的：把四个字符从词体类里拿掉**不会产出 token、只是静默跳过**（`matchAll` 没有以它们开头的分支），于是「opener token」是死代码且 `( curl x )` 仍修不好；同一次改动还会**凭空造出裸 `/` 开头的 token**（`mkdir -p src/{a,b}/x` 被切成 `src/`、`a,b`、`/x`，最后那个是根路径操作数 → `path escapes the workspace`）；改用把 `(` 加进分隔符类则让 `$()` 内的 `commandWord` 被重置，`echo $(date) https://example.com` 由 allow 变 deny。分词器的下标对齐是 `pipedDownstream`（`:459`）、`eval` 参数切片（`:538-542`）、`-c` 片段抽取三处的承重墙，故改为在去引号后剥离 token 首尾未被引用的括符，并把 `(`／`{` 接进与保留字**同一支**的 `pendingCommandPosition` 前视。

**执行方式**：用户从四个单调递增的档位里选定**最窄一档**——只做算子。赋值／重定向／`exec` 前缀、包装命令（`env`／`nice`／`timeout`／`xargs`／`find -exec`）、`case … in a)` 臂体**都不做**，后两者分别留在本节的剩余半与新登记的 NX-31。

**爆炸半径是实测的**：把 `.eval-evidence/` 里 782 次真实模型 bash 调用（去重后 624 条命令）按闸门自己的分词与分隔符正则重放，「真正由算子引入命令位」**2 处**——一个 `(git status --porcelain || echo no-git)`、一个 `{ echo "FAIL(exit=$?)"; … }`，**0 处取网**；`exec`、真实赋值、前导重定向、真 `case` 均为 0 处。

| 子步骤 | 内容 | 验收 | 提交边界 |
| --- | --- | --- | --- |
| NX-30-0 | 立项与契约订正（**done**；三行的编目与状态在本提交一次性写下，随后每步各自提交） | `grep -cE '^\| NX-30-' docs/context-budget/TASKS.md` = 3；每行「验收」列至少含一个反引号命令或可判定的 `grep`／退出码判据；PLAN 新增 `D-15` 且 D-14 尾句改成「2026-10-01 由 D-15 补齐其中的算子支」（痕迹不删）；R-20 标题加 `NX-30`、新增段落、验收追加 NX-30 行、边界句把「子 shell 与分组」换成 NX-31 登记并补三条过拒；NX-31 在 TASKS 出现；矩阵此刻仍读 `open`（**留证**）；`git diff --stat` 只含 `docs/context-budget/` 四份文件；`pnpm test` 215/215 不变 | 1 次 |
| NX-30-1 | 机制 ＋ 测试组（**done**） | 三处改动：模块级 `commandPositionOpeners`、`:444` 的 `const token` → `let token` ＋ 首尾规范化（含 `$(` 的词跳过、空结果保留原样）、`:463` 旗标另半支并入保留字那一行；`(curl example.com)`、`( curl example.com )`、`{ curl example.com; }`、`(bash -c 'curl http://x')` 由 allow 变 deny（理由 `/unauthorized outbound request/`，`-c` 那条为 `in shell -c argument: …`）；四条净放宽（`(echo https://example.com)`、`{ echo https://example.com; }`、`(printf "%s" https://example.com)`、`(echo bash -c "curl https://evil/x")`）连同顶层对照落地，且 `(echo https://example.com \| cat)` 仍 deny；`echo $(date) https://example.com`、`mkdir -p src/{a,b}/x`、`cd $(dirname $0)/src`、`awk '{print $1}'`、`case a in a) echo hi;; esac` 仍 allow；矩阵 NX-30 两行读到 **`met`** 并留证；**反例四条**：删 opener 旗标行→`( curl … )`、`{ curl …; }` 变 allow 且 `{ echo https://…; }` 变 deny；只留首部规范化→6 行变 allow；整个规范化去掉→12 行翻转；集合缩成 `['(']`→分组那一对翻转 | 1 次 |
| NX-30-2 | 矩阵搬移、剩余半与 NX-31 登记、回填（**done**） | 矩阵 NX-30 两行**先跑到 `met` 留证**再搬进新契约组 `closed: NX-30 subshell and group command position`（16 行全 `ok`），重跑 `no contract drift; 8 known gap(s) still open`；新增 `known gap NX-30 arm body`（`case a in a) curl example.com;; esac`）与 `known gap NX-31` 两行（`timeout 5 curl example.com`、`env curl example.com`）；头部注释订正（gap 分「多拦」与「欠拦」两个方向）；`node docs/context-budget/nx24-replay-probe.mjs` 退出码 0 且**仍是那 9 条集合断言**；CHANGES／REQUIREMENTS／PLAN／PROGRESS 回填，README 与 PROGRESS 的 215 → 216；`pnpm check` 90 文件、`pnpm test` 216/216、`pnpm fixtures:check` 16 项、`pnpm eval:offline` 12/12、三条 `pnpm demo:*` 退出 0 | 1 次 |

**提交**：`7ae54f3`（NX-30-0）、`eaac0d5`（NX-30-1），以及本提交（NX-30-2 回填）。详细证据见 [CHANGES 的 NX-30 节](CHANGES.md#nx-30-子-shell-与分组的命令段起点)。**该机制随后由 NX-32 整体撤回**，NX-30 重开为已知缺口（矩阵 `known gap NX-30 reopened`）。

### NX-32 命令闸门的有意收缩与取消窗口

**方向与前面几项相反：不是补边界，是撤回判据。** 取舍与代价见 [PLAN 的 D-16](PLAN.md#d-16-命令闸门的有意收缩nx-32)，现行契约见 [R-20](REQUIREMENTS.md#r-20-命令策略闸门nx-17nx-19nx-24nx-25nx-26nx-30nx-32)。立项依据：`docs/INTERNSHIP_ROADMAP.md` 的 NX 编号全集只到 NX-16——整条闸门收紧线**不在路线图内**，而路线图写明「M5～M7 加最小 M9 演示即可形成投递版本」；`sandbox-runtime.ts` 此时已长成 `src/` 里最大的单文件（576 行，占全部源码 14.6%），且它**在唯一没有审批兜底的 `autoApprove`（评测跑用的就是它，`test/coding-fixtures.test.ts:62,377`）里也拦不住**——`node -e` 程序字符串本就不在覆盖内，实测里模型自写 `node -e` 探针 75 次。

| 子步骤 | 内容 | 验收 | 提交边界 |
| --- | --- | --- | --- |
| NX-32-1 | 闸门收缩（**done**） | `sandbox-runtime.ts` 576 → 120 行；`contracts.ts` 删 `SandboxConfig.allowHosts`；矩阵由 103 行重写为 71 行并读到 `no contract drift; 32 known gap(s) still open`（NX-23 两行**先读到 `met` 再搬进契约组**）；回放探针退出 0（782 次真实调用 7 条拒绝全部有归属，收缩前 9 条），两条 `$ad`／`$c` 真阳性条目按探针自己的规则**删除**而不是放宽断言；`pnpm test` 216 → **204/204**；`pnpm eval:estimate` 退出 0（语料 digest 未动，已实测确认 `corpusDigest` 只读语料文本、从不与 `src/` 比对）；**反例四条**，每条实测到红：去掉段首守卫→`cp foo /usr/bin/evil` 变 allow、段首判定改成看全部前文→`echo "x\|y" /usr/bin/ls` 变 allow、出网提前到路径检查之前→`wget -O /etc/passwd http://localhost/x` 的理由由 system path 变出网、出网赋值挪到段首白名单之后→`/usr/bin/curl example.com` 变 allow | 1 次 |
| NX-32-2 | 取消窗口（**done**） | `kill()` 改为返回永不 reject 的 `Promise<void>` ＋ 2 秒 deadline，`stop()` 记 `terminating`，`close` 在其存在时多等一步；`pnpm test` 204/204；**实测记录**：`durationMs` 新 418ms／老 457ms、返回时孙进程存活各 5/5 都已消失——**观测不到差别**，故**不加**「durationMs 不得短于一次 taskkill 往返」那条断言（它声称能区分实现却两边都过） | 1 次 |
| NX-32-3 | 文档回填（**done**） | R-20 重写为收缩后正文、被删机制降级为「既往」；D-12…D-15 各加一行「由 D-16 有意收缩覆盖」且历史正文保留；新增 D-16；README 门禁段重写与计数 216 → 204；TASKS／CHANGES／PROGRESS 回填；`AGENTS.md` 与 `DECISIONS.md` 不动（前者只说保留路径闸门与审批，仍真；后者无 `sandbox-runtime` 锚点） | 1 次 |

**提交**：`891b11b`（NX-32-1）、`8418c4d`（NX-32-2），以及本提交（NX-32-3 回填）。详细证据见 [CHANGES 的 NX-32 节](CHANGES.md#nx-32-命令闸门的有意收缩与取消窗口)。

### NX-20 路线图状态段的带日期修订注记

**todo（NX-09 期间发现）。零付费、只改一个文档。** `docs/INTERNSHIP_ROADMAP.md` 的状态段整体陈旧：它的 §5 按 2026-09-29 的时点写「其余功能均为 todo」，§6 的简历表述还停在「完成 57 条回归」，而这一线此后已走完（M5／M6／M7／M9 全部收尾，见本文件各节）。

**该文件自己的约束决定处置方式。** 它开头那条「修复更新（2026-09-29）」已把源码基线评估定为「作为历史证据保留」，紧接的「路线修订：2026-09-29」也写明「保留此前源码评估」。因此**不能逐处改写正文**——那样会让同一份文件里「带日期的历史证据」与「当前状态」混成一片。处置按该文件既有惯例：**在页首追加一条带日期的修订注记**，正文一字不动。（正文位置一律引标题与引文，不引行号：注记本身插在页首，引用行号会在插入后立刻漂移。）

**立项前核实（2026-10-02，逐行核对后归纳为四类）**：

1. **§5 完成标记过期**：NX-04／NX-07／NX-08／NX-09／NX-10／NX-11 的条目均无 done 标记，line 185 的「以下其余功能均为 todo」不再成立。
2. **数字订正**：回归数 57 → **205**（line 23、194、235）、产物数 46 → **91**（line 28）、真实模型付费额度 $0 → 约 **$6.44**（line 215，出处 `NX-08-REPORT.md:14`）。
3. **术语订正**：line 235 的「Windows/Linux × Node 22/24」中「Linux」不是仓库实际用词，CI 为 **Ubuntu/Windows**（`README.md:154`，该文件自己的 line 202 亦如此写）。
4. **§4 的将来时已落地**：line 22／24／111（大结果回读＝NX-07）、128（变更清单与 diff＝NX-13）、136（结构化命令结果＝NX-14）、138（verification 证据＝NX-15）、146（3 个与 12 个 fixture＝NX-05a／b）、148（`context/projection` 的 `requestId`＝NX-08a）——这些是**设计方向段落**，落地后仍读作计划。

**明确不改**：line 3 首句、5、9–11、19–21、126（自带日期注记）、189–191、198–199、201–203、211–212、219–221、253–255 —— 均为带日期的历史证据或截至其日期成立。

**不改 `src/`**，不动 fixture，不调用付费模型。

| 子步骤 | 内容 | 验收 | 提交边界 |
| --- | --- | --- | --- |
| NX-20-0 | TASKS 立项：NX-20 子步骤表（**done**） | `grep -cE '^\| NX-20-' docs/context-budget/TASKS.md` = 3；每行「验收」列至少含一个反引号命令或可判定的 `grep` 判据；`git diff --stat` 只含 `docs/context-budget/TASKS.md` | 1 次 |
| NX-20-1 | 页首追加 2026-10-02 修订注记（**done**） | 注记覆盖上述四类且**逐条可核对**：新增行只出现在页首注记区（用 `git diff` 确认正文行逐字未动）；三类数字与 `pnpm check` 实测（90 文件）、`PROGRESS.md:7`（204）、`NX-08-REPORT.md:14`（约 $6.44）一致；`git diff --stat` 只含 `docs/INTERNSHIP_ROADMAP.md` | 1 次 |
| NX-20-2 | TASKS/CHANGES/PROGRESS 回填 | 各行置 `done` 并记提交号；CHANGES 增 NX-20 节且命令与实际输出一致；PROGRESS 的「阻塞」段删去该条陈旧待办 | 1 次 |

**提交**：`ecf5249`（NX-20-0 立项）、`f3a04d2`（NX-20-1 注记），以及本提交（NX-20-2 回填）。详细证据见 [CHANGES 的 NX-20 节](CHANGES.md#nx-20-路线图状态段的带日期修订注记)。

### NX-22 文档内锚点的逐个校验与口径订正

**已完成（2026-10-02，零付费）**（NX-11 期间发现）。NX-11 把「相对链接与锚点目标逐个命中」做成可核对的检查时，只覆盖了 `DECISIONS.md` 一个文件；全仓其余 md 之间的锚点从未被校验过。**立项前核实（2026-10-02）：登记的是「四处」，实际是 6 处**，且其中一类多出一处新失效：

1. **`#其他待办按依赖排序` 共 3 处，不是 2 处**——`TASKS.md` 中 NX-30 与 NX-10 两节里的 `[NX-31]`／`[NX-21]`／`[NX-20]` 三个链接（NX-30 之后新增的那处此前未登记）。目标文本「其他待办，按依赖排序：」在文件中是**正文行**，全文无此标题，因此该锚点根本不存在。
2. **`PROGRESS.md` 两条 NX-08f 链接的 slug 与 `CHANGES.md` 标题对不上**；**且这不只是锚点问题**：同一批里 f-4b 标题写 `$0.02`、紧邻正文写 `$0.03`，PROGRESS 两条写 `$0.03`／`$0.04`，三个数字互相矛盾。
3. **新发现第 5 处**：`TASKS.md` 里 `[PLAN 的对照有效性条件](PLAN.md#nx-08 评测批次上限预注册)` 的锚点含**字面空格**，任何 slug 规则下都不存在；同文件上文已写对为 `#nx-08-评测批次上限预注册`。

**成本口径先固定（本项的第一个交付物，不是顺手改）**：以 **`NX-08-REPORT.md` 的成本表为准**——「两次烟测 … **$0.05**（第一次 139k token 约 **$0.02**、第二次 166k 约 **$0.03**）」，且该文件开头的总额 $6.44 按 $0.05 计入，内部自洽；按价格页 off-peak 输入 $0.15/M 复算 139k ≈ $0.021、166k ≈ $0.025，吻合。故**错的是 CHANGES 的 f-4b 正文与 PROGRESS 的两条数字**，**CHANGES 的两个标题是对的、不改**。

**检查器形态（用户选定）**：新增 `test/docs-links.test.ts` 进 `pnpm test` 与四组合 CI，沿用 NX-11 的 `test/decisions-doc.test.ts` 先例。必须按 **github-slugger v2 语义**：小写 → 去 Unicode 标点/符号 → **逐字面空格各换一个 `-`、不折叠连续空格**（折叠会把 `…--done…` 这类正确的双连字符误报）。

| 子步骤 | 内容 | 验收 | 提交边界 |
| --- | --- | --- | --- |
| NX-22-0 | TASKS 立项：子步骤表，并把「四处」订正为 6 处（**done**） | `grep -cE '^\| NX-22-' docs/context-budget/TASKS.md` = 5；每行「验收」列至少含一个反引号命令或 `grep` 判据；`git diff --stat` 只含 `docs/context-budget/TASKS.md` | 1 次 |
| NX-22-1 | 新增 `test/docs-links.test.ts` 并取**修前红**证据（**done**） | 测试按 github-slugger 语义逐个校验全仓相对 md 锚点；实跑结果**恰好 6 条失败**、其余去重锚点对（约 90 对）全部通过——**这同时证明无假阳性**；命令与逐条失败输出记入 CHANGES | 1 次 |
| NX-22-2 | 修 6 处锚点与三处成本数字（**done**） | `pnpm test` 全绿（205/205）；**反例实跑**：把任一条已修好的锚点改坏后 `pnpm test` 必须红、改回必须绿（命令与输出记入 CHANGES）；`grep -c '付费约 \$0\.04' PROGRESS.md` = 0，且 PROGRESS 两条的数字与 CHANGES 的 f-4b／f-4c 两个标题**逐字一致**（注意修好后 `$0.03` 仍会出现一次，判据不能写成「不含 `$0.03`」）；CHANGES 的 f-4b **正文**与标题数字一致 | 1 次 |
| NX-22-3 | 订正 `NX-08-REPORT.md` 的 fixture 计数（**done**） | 该行 `fixtures:check` 读数与 `pnpm fixtures:check` 实测（16 项、初始 0/16、参考 16/16）一致；`git diff --stat` 只含 `docs/context-budget/NX-08-REPORT.md` | 1 次 |
| NX-22-4 | TASKS/CHANGES/PROGRESS 回填与计数同步（**done**） | 各行置 `done` 并记提交号；CHANGES 增 NX-22 节且命令与实际输出一致；`pnpm test` 新增 1 条使用例数 204 → 205，README／PROGRESS／`test/fixtures/coding/README.md` 的计数与实跑一致 | 1 次 |

**提交**：`4c7946c`（NX-22-0 立项）、`5e170b7`（NX-22-1 测试与修前红）、`0d11876`（NX-22-2 修 6 处锚点与三处成本）、`e3ae322`（NX-22-3 报告计数），以及本提交（NX-22-4 回填）。详细证据见 [CHANGES 的 NX-22 节](CHANGES.md#nx-22-文档内锚点的逐个校验与口径订正)。

### NX-21 会话锁的陈旧核验入口与显式移除

**已完成（2026-10-02，零付费）**（NX-10-5 期间发现）。`JsonlStore.open` 对任何已存在的 `writer.lock` 一律拒绝（`src/core/event-store.ts` 的 `open`），提示语要求「verify stale locks explicitly」，而仓库里**没有任何可脚本化的核验入口**，于是崩溃之后唯一的恢复路径是由人手删文件。本项把这一步换成一条**只把证据摆出来、解除与否由操作者显式决定**的入口。

**立项前核实（2026-10-02）**：

1. **进程内子命令在真正需要它的时刻不可达**——`src/plugins/cli.ts:38` 在 `ctx.effect` 建立 REPL **之前**就 `await JsonlStore.open(...)`，撞上崩溃过的会话直接抛错，`/recover`／`/lock` 这类斜杠命令根本轮不到被输入。这一条决定了入口的形态：**独立脚本，不是斜杠命令**。
2. **`quarantineTail` 不是替代路径**：它也要先抢同一把锁（同一个 `writer.lock`），只能在**锁已被移除之后**才谈得上。
3. **锁体里写了 `pid`，但此前从不被读回**。本机实测（win32，Node 24）：`process.kill(存活 pid, 0)` 成功、对**已退出**的子进程抛 `ESRCH`——但 `process.kill(0, 0)` **同样成功**，pid 0 会被误报成「存活」。跨平台差异与 pid 复用因此要求这条探针只能是**线索**：读数只给人看，不参与任何判断。
4. **规范性依据已存在**：`PLAN.md` 的持久化一节写有「失效锁显式核验，**不仅凭 PID 自动移除**」。本项**不新增决策编号**——它实现这条既有决策，不是新决策。

**设计边界（写死，实施期不改）**：

- **PID 只作证据，不作判据**：探针结论是三态 `alive`／`not-found`／`inconclusive`，`pid` 非正整数或 `pid ≤ 0` 一律 `inconclusive`；输出必须写明「pid 复用下 `alive` 不等价于持有者还在」。
- **移除必须由操作者显式表达**：`--remove` **且** `--token <检视输出里的那个 token>`。token 比较是竞态守卫，与 `close()` 的 `writer lock ownership changed` 同一套语义——它挡住的正是「原持有者已死、新写入者刚拿到锁」这个窗口。
- **范围（用户选定「最小可用」）**：单会话检视 + 显式移除。**不做**无参列表、**不做** `--quarantine`（只在检视里**报告**尾部是否完整，供操作者决定下一步）。
- **不改 `open`／`close`／`quarantineTail` 的任何一行**——既有的拒绝语义逐字不动。

**带日期的历史证据逐字不动**（与 NX-20 同一条规则）：`TASKS.md` 的 NX-10 一节里「恢复的唯一路径是先由人删掉该锁」、`CHANGES.md` 的 NX-10-5／NX-10-6 两节、`PROGRESS.md:25`（`[NX-21](#阻塞)` 与「本次只立项不修」）。那条限制在写下时**为真**，本项不是「补上漏改」。

**两处只有真跑才会暴露的坑（已修，留在源码注释里）**：① `--token` 的取值既不是旗标也不是位置参数——用「过滤掉 `--` 开头的」挑参数会把它算成**第二个 sessionId**，四个状态里两个直接报用法错；改成按「谁消费了谁」逐个走才对。② 演示里判定「锁已移除」**不能到判定那一刻再查文件**：下一幕重开会装上一把**新锁**，`exists(lockPath)` 必然为真，必须就地取值。这两处都不是设计问题，是写的时候想不到、跑一次就露的。

**另一处连带修正**：本次向 `event-store.ts` 插入 45 行使 `DECISIONS.md` 钉住的 `src/core/event-store.ts:52`（`append`）漂到 `:97`，由 `test/decisions-doc.test.ts` 当场抓出并随 NX-21-2 订正——这正是那套锚点回归存在的理由。本节也因此**不再引行号**，一律引符号名。

| 子步骤 | 内容 | 验收 | 提交边界 |
| --- | --- | --- | --- |
| NX-21-0 | TASKS 立项：本节的设计边界与子步骤表（**done**，`4fb4e7c`） | `grep -cE '^\| NX-21-' docs/context-budget/TASKS.md` = 5；每行「验收」列至少含一个反引号命令或可判定的退出码／`grep` 判据；`git diff --stat` 只含 `docs/context-budget/TASKS.md` | 1 次 |
| NX-21-1 | 核心 `JsonlStore.inspectLock`／`removeStaleLock` 与入口脚本 `scripts/session-lock.ts`（含 `pnpm session:lock`）（**done**，`90b7733`） | `pnpm check` → `syntax ok: 92 files`；临时 `MINI_DSH_SESSION_DIR` 上造「无锁」「陈旧锁 `{token:'t',pid:1}`」两态，`node dist/scripts/session-lock.js <id>` 均退出 0 并打印 pid 探针与可复制的下一步命令；`--remove` 缺 `--token`、token 不符、`--token` 无 `--remove` 三种用法错误均退出 1 | 1 次 |
| NX-21-2 | `test/session-lock.test.ts`（**done**，`2d35d28`） | `pnpm test` → `fail 0`，用例数 **205 → 211**；**反例实跑**：把 `removeStaleLock` 的 token 比较改成恒真后 `pnpm test` 变 `fail 2`（核心用例与 CLI 冒烟各一条）并点名，改回 `pass 211 / fail 0`（命令与输出记入 CHANGES）；用例覆盖 `pidStatus` 三态与 `eventsTail` 两态、错 token 被拒后锁仍在、正 token 移除后 `JsonlStore.open` 成功且 `restore` 补出恰好一条 `unknown` | 1 次 |
| NX-21-3 | 第三幕改用新入口（含错 token 被拒的反例）（**done**，`4551e62`） | `pnpm demo:unknown` 退出 0，判定 9 条全 ✓（含 pid 探针、`✓ 错误 token 被拒、锁仍在`、`✓ 正确 token 显式移除`），且**不再**出现「没有可脚本化的核验入口」 | 1 次 |
| NX-21-4 | 口径订正、计数同步与三份清单回填（**done**） | 各行置 `done` 并记提交号；README／PROGRESS／DECISIONS／PLAN 四处口径与实现一致，且 `README.md` 的「不会仅凭PID自动解除」逐字保留；`sed -n '54,64p' README.md \| grep -c '^pnpm '` = 8（新命令不进零密钥八条）；`pnpm check` 93 文件／`pnpm test` 211 与实跑逐字一致；`pnpm eval:estimate` 仍退出 0（未碰 estimation corpus） | 1 次 |

**提交**：`4fb4e7c`（NX-21-0 立项）、`90b7733`（NX-21-1 核心与脚本）、`2d35d28`（NX-21-2 测试与 DECISIONS 锚点）、`4551e62`（NX-21-3 第三幕），以及本提交（NX-21-4 回填）。详细证据见 [CHANGES 的 NX-21 节](CHANGES.md#nx-21-会话锁的陈旧核验入口与显式移除)。

### T6 Biome 的收窄配置与处置

**诊断（2026-10-02，草稿副本内只读，仓库一行未动）**。`npx biome check .` 给出 **545 errors / 124 warnings / 48 infos = 717**。仓库里**没有 `biome.json`**，因此没有任何排除项：其中 **196 条落在 `dist/`、14 条落在 `.eval-evidence/`**（两者都在 `.gitignore` 里），余下 **507 条（366 err / 117 warn / 24 info）分布在 250 个文件**，而**每一个文件**都至少有一条 `format` 诊断。这不是 250 个文件各有风格问题，是**一次全局配置分歧**：Biome 默认制表符／双引号／分号，仓库是 2 空格／单引号／无分号。

**长行靠配置救不了**：Biome 2.5.14 拒绝 `lineWidth > 320`，而仓库有 **17 行超过 320**（最长 732，`src/core/event-validation.ts`）、131 行超 200、1219 行超 120。所以「修到绿」必然要重排约 2000 行。

**修绿成本实测（草稿副本，两种修法各跑一遍）**：

| 修法 | 触及文件 | 行数 | 剩余 | `pnpm check` | `pnpm test` |
| --- | --- | --- | --- | --- | --- |
| 安全 `--write` | 210 | −4928 / +7491 | 160 err | ✅ `93 files` | ❌ **fail 2** |
| `--write --unsafe` | 211 | −4961 / +7523 | 12 err | ❌ **8 条 TS 错误** | ❌ 构建先失败 |

**两条路都会打破仓库自己的回归套件，因为那里钉着机器不变量**：① `test/estimation.test.ts` 给 `src/core/token-estimator.ts` 钉了 SHA-256，重排即改字节，报错原文要求「re-run the NX-08c measurement and update the recorded conclusions and 核验日期」——**重排该文件等于作废一次实测结论**；② `test/decisions-doc.test.ts` 的三十行锚点随 `organizeImports` 位移而漂移（与 NX-21 咬过的那次同因）；③ unsafe 修法删掉 `!` 之后产生 8 处 `TS2532`／`TS2345`。

**用户选定方向（2026-10-02）：收窄配置，不设门禁**——不重排既有代码，只把 Biome 调成与仓库风格不冲突，并把它真正能抓到的 21 条发现逐条修掉。

**设计边界（写死，实施期不改）**：

- **关掉 formatter 与 organizeImports，而不是「暂时忽略」**：这两项的判定在本仓库**不可满足**——`lineWidth` 上限 320 小于仓库最长行 732，而 `organizeImports` 一开就位移行号、直接打破 `DECISIONS.md` 锚点。这不是偷懒，是它们与既有不变量无法共存。
- **`test/fixtures/**` 整体排除**：那里是**故意写坏的初始态**（`retry/initial/src/retry.mjs` 的未用参数就是待修缺陷），`pnpm fixtures:check` 的 16 项契约依赖它们保持坏。Biome 不得「修好」它们。
- **只关掉与仓库刻意风格正面冲突的规则**：`noNonNullAssertion`（107 处；且 unsafe 修法会删 `!` 破坏类型）、`useTemplate`（46 处，刻意拼接）、`noControlCharactersInRegex`（ANSI 剥离，见 `src/plugins/cli.ts` 的 `\x1b` 正则）。**其余真实发现逐条修，不用关规则绕过。**
- **`format` 脚本一并移除**：formatter 关掉之后 `biome format --write .` 是**静默空转**，留着比没有更糟。
- **不加 CI 步骤、不加测试**（用户选定）。**代价必须写明**：没有门禁就会漂移，这一条同时记进 `AGENTS.md:21` 与 CHANGES，不靠读者自觉。
- **不碰 `src/core/token-estimator.ts` 的任何一个字节**：它的哈希是 `test/estimation.test.ts` 的锚。上面的配置选择恰好使该文件**零诊断**（它只有 `noNonNullAssertion`／`organizeImports`／`format` 三类，全在关掉的范围内）——这是本方向能成立、而「修到绿」不能的**关键**。

| 子步骤 | 内容 | 验收 | 提交边界 |
| --- | --- | --- | --- |
| T6-0 | TASKS 立项：本节（**done**，`c01f253`） | `grep -cE '^\| T6-' docs/context-budget/TASKS.md` = 3；每行「验收」列至少含一个反引号命令或可判定的退出码／`grep` 判据；`git diff --stat` 只含 `docs/context-budget/TASKS.md` | 1 次 |
| T6-1 | `biome.jsonc` + `package.json`（移除 `format`）+ `AGENTS.md:21` + 9 个源码文件的逐条订正（**done**，`b46dd79`） | `pnpm lint` **0 诊断、退出 0**（修前 717 诊断含 545 错）；`pnpm check` → `syntax ok: 93 files`；`pnpm test` → `pass 211 / fail 0`（含 `decisions-doc` 与 `estimation` 两条不变量按名通过）；`git diff --stat` **不含** `src/core/token-estimator.ts`；**反例实跑**：把 `formatter.enabled` 与 `assist.organizeImports` 打开后 `biome check` 报 175 errors、`--write` 动 100 文件、`pnpm test` 变 `fail 2` 并点名那两条不变量，改回必须全绿（命令与输出记入 CHANGES） | 1 次 |
| T6-2 | 口径订正与三份清单回填（**done**） | `grep -rn '尚未通过 Biome' README.md` 为空；`grep -cE '^\*\*提交\*\*：待本项收尾时回填。$' docs/context-budget/TASKS.md` = 0（顺手删掉 NX-21 立项时遗留的占位提交行）；`sed -n '54,64p' README.md \| grep -c '^pnpm '` 仍 = 8（`lint` 不进零密钥八条）；`pnpm check`／`pnpm test` 的计数与实跑逐字一致；`pnpm eval:estimate` 仍退出 0；T6 在 TASKS 标 `done（2026-10-02，零付费）` 并链到本节 | 1 次 |

**配置落在 `biome.jsonc` 而非 `biome.json`**：2.5.14 的 `biome.json` 不接受 `//` 注释。更值得记的是**配置解析失败时 Biome 不报错，直接退回默认规则**——用 `.json` 写带注释的版本时 `pnpm lint` 会照常输出一整套默认规则的诊断，看上去像「配置生效了但代码不合规」。第一次跑就落进这个坑，靠「诊断条数与修前逐字相同」才发现。改用 `.jsonc` 既拿到注释（每条排除项就地带理由），也避开了静默失效。

**提交**：`c01f253`（T6-0 立项）、`b46dd79`（T6-1 配置与源码订正），以及本提交（T6-2 回填）。详细证据见 [CHANGES 的 T6 节](CHANGES.md#t6-biome-的收窄配置与处置)。

### NX-18 目录逃逸的 token 级判定

**问题（NX-17 期间发现；2026-10-02 按 D-16 的处置规则重开）**。`..` 是闸门保留的四条整串正则之一。整串正则的好处是廉价且稳定，代价是它**不区分「数据」与「代码」**：`echo "see ../docs for details"`、`grep -n ".." src/index.ts`、`git log --grep "../ fixes"` 三条全部被判 `.. path escape is blocked`——第一条里的 `../` 在双引号内是散文，后两条里的 `..` 是正则。它同时是用户「放宽不得削弱 `..`」条款点名保护的对象，所以 NX-17／NX-19／NX-24／NX-32 四轮都刻意没动它。

**先把这条例外的价格算清（`.eval-evidence/` 回放，782 次真实模型 bash 调用，按各会话自己的 workspace 重放）**：含 `..` 的调用 **57 条，其中只有 1 条被拒**（`062d867579`）。**但那一条不是整串正则的错**——命令是 `cd src && … ; cat ../package.json; ls ../data`，闸门**不知道命令内部的 `cd` 改过目录**，`../package.json` 相对 workspace 根确实越界。**因此本轮修完它仍然被拒**，继续留在 `nx24-replay-probe.mjs` 的 `expected` 集合里，只把注记从「`..` 整串正则」改成真实原因（**闸门不看命令内的 `cd`**，属 D-16 撤掉的命令位置状态族）。把它与「清掉回放拒绝」分开写，是因为「登记一条缺口」与「这条缺口会不会被本轮关掉」是两件事。

**新判据：token 级路径形状判定（整串正则退场）**。一个 token 判为 `..` 逃逸，当且仅当它的**去引号正文**同时满足三条：

1. **不含空白**——含空白的 token 不是可寻址的路径。NX-24-5 已用同一条先例处理过前导斜杠（真实的根级目录名不以空白开头），本轮沿用而不是新立。`"see ../docs for details"` 与 `"../ fixes"` 栽在这条。
2. **按 `[\\/=]` 切分后存在一个分量恰为 `..`**——判的是「路径分量」，不是「文本里出现过两个点」。`a..b`、`...`、`a/x../y` 因此都不算。`=` 一并计入分量边界，因为 `--file=../secret` 的取值同样是操作数，不计入就会**顺着这次放宽新开一个洞**。
3. **正文含分隔符，或它在原串里是裸词**——这是本轮**唯一**的放宽：引号成词、且不含分隔符的 `".."`（`grep -n ".."` 的正则）放行，**裸 `..` 照旧拒绝**（`ls ..`、`cd ..` 不动）。放行的只有这一种形状，理由记在 PLAN 的 D-17。

**必须保持被拒（用例逐条钉住）**：`echo ../secret`、`cat ../secret`、`cp ../a b`、`cat $MINI_DSH_TEST_ROOT/../etc/passwd`、`cat "../secret"`（引号成词但含分隔符）、`ls ..`、`cd .. && …`。

**残险与不修的部分（写进 R-20 与 D-17，不用「已闭合」措辞）**：这是一次**有界的放宽**，「用引号包住裸 `..`」的形状（`cd ".." && cat x`）从此放行。判据本身是粗形状检查，真正的边界仍是 `utils/path.ts` 的 `resolveInside` 与人工审批——**两者都不是操作系统隔离**。另外 `--grep=..` 这类「`=` 后紧跟 `..` 且无分隔符」的惰性文本**仍被拒**：它与 `--dir=..` 在形状上无判据可用，按 NX-29 的口径处理——**没有可用的形状判据就不放宽**。

| 子步骤 | 内容 | 验收 | 提交边界 |
| --- | --- | --- | --- |
| NX-18-0 | TASKS 立项：本节（**done**，`8e36afd`） | `grep -cE '^\| NX-18-' docs/context-budget/TASKS.md` = 4；每行「验收」列至少含一个反引号命令或可判定的退出码／`grep` 判据；**`pnpm test` → `pass 211 / fail 0`**（T6-0 的教训：新章里的锚点本身就是一条要跑的验证，本节的链接只指向既有标题）；`git diff --stat` 只含 `docs/context-budget/TASKS.md` | 1 次 |
| NX-18-1 | `src/core/sandbox-runtime.ts`：删掉整串 `..` 正则，改为 token 级判定；同步 `:18` 与 `:78` 两处注释（「四个整串正则」→「三个」）（**done**，`b9ca89f`） | `pnpm check` → `syntax ok: 93 files`；`pnpm test` → `pass 211 / fail 0`（既有 deny 行全部仍绿）；`node docs/context-budget/nx17-gate-probes.mjs` 的 `kept: escape and system paths` 组无 `drift`；**回放**：`node docs/context-budget/nx24-replay-probe.mjs` 退出 0 且拒绝集合**一条不增**（仍 7 条，`062d867579` 在内） | 1 次 |
| NX-18-2 | `test/core.test.ts` 扩表；`nx17-gate-probes.mjs` 把两行搬进契约组；`nx24-replay-probe.mjs` 订正注记（**done**，`dfcfa1c`） | `pnpm test` → `fail 0`；`node docs/context-budget/nx17-gate-probes.mjs` 输出 `no contract drift` 且 `known gap` 由 32 行降到 **29 行**（第三行是 `X=..; cat $X/secret` 的连带收紧，与 NX-18 两条一并搬出）；**反例实跑两条**：还原整串正则 → `fail 1` 点名 `echo "see ../docs for details"`；把分量判定退化成 `body.includes('..')` → `fail 2` 点名 `ls a/x../y`；改回必须 `pass 211 / fail 0`（命令与输出记入 CHANGES） | 1 次 |
| NX-18-3 | 口径订正与三份清单回填（**done**） | R-20 与 `src` 一致（整串正则四条→三条、`..` 并入 token 路径判定、边界句去掉 NX-18）；PLAN 新增 D-17 且 D-16 带日期的局部修订注记在位；CHANGES 增 NX-18 节且命令与实际输出一致；`pnpm check`／`pnpm test`／`pnpm fixtures:check`／`pnpm eval:offline` 的计数与实跑逐字一致；`sed -n '54,64p' README.md \| grep -c '^pnpm '` 仍 = 8；`pnpm eval:estimate` 仍退出 0；NX-18 在 TASKS 标 `done（2026-10-02，零付费）` 并链到本节；**连带订正 NX-21-4 遗留的两处陈旧计数**（`README.md` 分界表的 `205 条`、`PROGRESS.md` 主分支基线的 `91 文件`／`205/205`），用 `git blame` 指明引入提交为 `1081781f` | 1 次 |

**提交**：`8e36afd`（NX-18-0 立项）、`b9ca89f`（NX-18-1 判据替换）、`dfcfa1c`（NX-18-2 契约与矩阵），以及本提交（NX-18-3 回填）。详细证据见 [CHANGES 的 NX-18 节](CHANGES.md#nx-18-目录逃逸的-token-级判定)。

## NX-27 Windows Git Bash 的 `/tmp`

**问题（NX-24 回放实测；2026-10-02 由用户排期）**。Windows 上命令最终交给 Git Bash，Git Bash 把 `/tmp` 映射到用户临时目录；命令闸门却用 Windows `node:path` 直接解析 `/tmp/out.txt`，得到当前盘根下的 `D:\tmp\out.txt`，再按工作区外路径拒绝。782 次真实模型 bash 调用里有 4 条因此被误拒，最小复现是 `echo x > /tmp/out.txt`、`cat /tmp/out.txt` 与 `node tmp.mjs > /tmp/r.log`。

**选定方向：映射挂载点，不按字符串无条件放行。** 仅在 `process.platform === 'win32'` 且 token 归一化后仍位于 POSIX `/tmp` 下时，把 `/tmp` 后的相对部分交给 `resolveInside(os.tmpdir(), relative)`；其他平台与其他根路径维持现状。这样判据与 Git for Windows 的实际挂载语义一致，同时复用既有的词法越界与真实路径／软链检查：`/tmp/../etc` 仍由 `..` 判据拒绝，`/tmp-link` 不冒充临时目录，临时目录里的链接若指向目录外仍报 `through a symlink`。该例外只属于 bash 命令闸门，不扩大文件工具的 workspace 根，也不把 `/tmp` 加进 `SandboxConfig`。

**边界与代价**：Windows 上 bash 命令从此可读写用户临时目录，它不再受“仅工作区”这条粗形状判据限制；写入与执行仍走既有审批，`autoApprove` 评测则按其本来语义不询问。该闸门不是操作系统隔离，映射采用 Node 的 `os.tmpdir()` 作为 Git for Windows `/tmp` 的宿主目录；本项不探测任意 MSYS 挂载表，也不泛化到 `/var/tmp`、盘符以外的其他 POSIX 根。

| 子步骤 | 内容 | 验收 | 提交边界 |
| --- | --- | --- | --- |
| NX-27-0 | TASKS 立项：本节（**done**） | `grep -cE '^\| NX-27-' docs/context-budget/TASKS.md` = 3；每行「验收」列至少含一个反引号命令或可判定的退出码；`pnpm test` 基线仍为 `pass 213 / fail 0`；`git diff --stat` 只含 `docs/context-budget/TASKS.md` | 1 次 |
| NX-27-1 | `sandbox-runtime.ts` 加 Windows Git Bash `/tmp` → `os.tmpdir()` 映射；`core.test.ts` 钉住读、写、边界与软链（**done**） | Windows 上 `echo x > /tmp/nx27.txt`、`cat /tmp/nx27.txt`、`node tmp.mjs > /tmp/nx27.log` 均 allow；`cat /tmp-link/x`、`cat /tmp/../etc/passwd` 与临时目录内指向外部的链接仍 deny；非 Windows 分支不放宽；`pnpm check`、`pnpm test`、`pnpm lint` 全部退出 0；反例把映射短路后至少 3 条 allow 用例变红 | 1 次 |
| NX-27-2 | 同步 R-20／PLAN D-19／矩阵与回放探针，回填 CHANGES、PROGRESS、README 状态（**done**） | `node docs/context-budget/nx17-gate-probes.mjs` 输出 `no contract drift`；`node docs/context-budget/nx24-replay-probe.mjs` 退出 0 且拒绝由 6 条降到 2 条，删除的集合恰为 4 个 NX-27 指纹；`pnpm check`、`pnpm test`、`pnpm lint`、`pnpm fixtures:check`、`pnpm eval:offline`、`pnpm eval:estimate` 全部退出 0；文档不再把 NX-27 列为 todo／已知边界 | 1 次 |

其他待办，按依赖排序：

**另有一条口径变化（2026-10-01，NX-32）：NX-19／NX-24／NX-26／NX-30 由「已完成」退回「已知缺口」。** 它们的机制随收缩一起删除，矩阵里原先的 `closed:` 组整组降级为 `known gap … reopened`（当前共 32 行已知缺口）。与下面的待办不同，**这几条不再排期**——按 D-16 的处置规则，只有 `.eval-evidence` 回放出现新拒绝、或实际使用中撞上才重开。

- **NX-18 `..` 族误判 — done（2026-10-02，零付费）（NX-17 期间发现）**：**本次处置**见 [NX-18 一节](#nx-18-目录逃逸的-token-级判定)。`..` 判据从整串正则改成 **token 级路径形状判定**（去引号正文不含空白、按 `[\\/=]` 切分后存在分量恰为 `..`、且正文含分隔符或它在原串里是裸词），保留的四条整串正则因此变成三条。**先把价格算清**：782 次真实调用里含 `..` 的 57 条**只有 1 条被拒**，而那条（`cd src && … ; cat ../package.json`）的根因是**闸门看不见命令内的 `cd`**、不是整串正则——**本项修完它仍然被拒**，继续留在回放探针的 `expected` 里，只订正注记。**唯一放宽**是引号成词且无分隔符的裸 `".."`（语料里那是正则）；裸 `..`、`"../secret"`、`--file=../secret`、`cp ../a b` 与刻意保留的 `--grep=..` 全部照旧拒绝。矩阵已知缺口 **32 → 29 行**，其中第三行是**连带收紧**：`X=..; cat $X/secret` 由 allow 变 deny，理由是 `..` 而非变量间接，孪生行 `Y=/etc; cat $Y/passwd` 仍是 gap，两条分开记。以下为发现时的原文，保留为历史。**原始记录（todo）**：`..` 规则是整串正则，会命中引号内的惰性文本——`echo "see ../docs for details"`、`grep -n ".." src/index.ts`、`git log --grep "../ fixes"` 全部被判 `.. path escape is blocked`。该规则是用户「放宽不得削弱 `..`」条款点名保护的对象，NX-17 因此没有动它。收紧需要把判定从整串正则改为 token 级的路径操作数判定，且必须保持 `echo ../secret`、`cat ../secret`、`cp ../a b` 仍被拒；修改前先补需求/设计决策。
- **NX-23 URL 当请求目标，不分它是数据还是目标 — done（NX-32 顺带闭合，2026-10-01）**：粗粒度出网判据删掉了「整 token 恰为 URL 即拦」那条规则，`git log --grep "https://github.com/x"` 与 `npm install --registry https://registry.npmjs.org` 因此放行，矩阵里两行先读到 `met` 再搬进新契约组 `closed: NX-23 URL as data`。**这不是修好了，是那条规则不存在了**；代价是「非段首的 URL 操作数」这一侧同时张开（`git clone <url>` 不再被拦，登记为 `known gap NX-32 url operand`）。以下为发现时的原文，保留为历史。**原始记录（todo）**：出网规则对「整 token 恰为 URL」的形态**与命令段无关**，于是 `git log --grep "https://github.com/x"`、`npm install --registry https://registry.npmjs.org`、`git remote add origin https://…` 与 `curl https://…` 同判为 `unauthorized outbound request`。这是 NX-17 的 CHANGES 已点名的残留（当时用 `echo`/`printf` 能力判据只修掉了惰性输出那一半）。**属「放宽」方向**，且修它必须引入「哪些位置算 URL 消费位置」这类子命令知识——与仓库「判据取形状与能力，不取出现位置」正面冲突，所以不塞进 NX-19。直接证据是形状判定的不对称：`git log --grep=<url>` 放行而 `git log --grep <url>` 拒绝，同一条语义两种结果。改前先补需求/设计决策。
- **NX-25 here-doc 正文被当命令词 — done（2026-10-02，零付费；NX-24 期间从 NX-24-③ 拆出）**：现行契约见 PLAN D-18 与 R-20。`cat <<'EOF'` 的数据正文跳过，`bash <<'EOF'` 的脚本正文递归检查；缺终止词或超过数量／字节／递归上限拒绝。782 次真实 bash 调用里 5 次用到 `<<`（0.6%），其中 1 条 NX-28 误拒由本项消除；另 1 条 here-doc 调用仍因命令行本身写 `/tmp` 而正确留在 NX-27。

### NX-25 here-doc 正文按消费者分流

| 子步骤 | 行为与状态 | 验收 | 预计提交 |
|---|---|---|---:|
| NX-25-0 | 立项、PLAN 决策与 R-20 契约（**done**，`f04251d`） | `grep -cE '^\| NX-25-' docs/context-budget/TASKS.md` = 4；PLAN 新增 D-18，明确消费者闭集、配对语义、16 份／256 KiB／3 层上限与替代方案；R-20 不再把全部 here-doc 正文列为边界 | 1 次 |
| NX-25-1 | 识别、剥离与 shell 消费者递归（**done**，`c214059`） | `cat`／`node` 数据正文里的 `curl`、`/etc`、`a:\\tb` 放行；`bash`／`sh`／路径前缀 shell 正文里的 `curl`、`rm -rf`、系统路径拒绝；`<<WORD`／`<< WORD`／引号定界符／`<<-`／多份正文与正文后的命令均有回归；矩阵 NX-25 先读到 `met` 再搬组 | 1 次 |
| NX-25-2 | 失败闭合与宽度上限（**done**，`9759b38`） | 缺终止词、超过 16 份、累计正文超过 256 KiB、递归超过 3 层分别以独立理由拒绝；边界值放行；关掉每个守卫时对应反例翻面 | 1 次 |
| NX-25-3 | 回放、全量验证与文档回填（**done**） | `nx24-replay-probe.mjs` 的 NX-28 条目按实测移出拒绝集合且其余集合不漂移；README／PROGRESS／CHANGES／TASKS 与现行边界一致；`pnpm check`、`pnpm test`、`pnpm lint`、`pnpm fixtures:check`、`pnpm eval:offline`、`pnpm eval:estimate` 全绿 | 1 次 |
- **NX-27 Git Bash 的 `/tmp` 与 `node:path` 不一致 — done（2026-10-02，零付费）**：现行契约见 [NX-27 一节](#nx-27-windows-git-bash-的-tmp)、PLAN D-19 与 R-20。Windows 上 `/tmp` 映射到 `os.tmpdir()` 后复用 `resolveInside`；其他平台、其他根与文件工具不放宽。782 次真实调用的拒绝由 6 条降到 2 条，消失的恰为 4 个 NX-27 指纹。
- **NX-28 引号成词的正文以 `<字母>:\` 开头被判为盘符路径 — done（NX-25 连带闭合，2026-10-02）**：盘符判据本身未放宽；`node --input-type=module <<'EOF'` 的正文自 NX-25 起作为非 shell 数据剥离，不再进入路径扫描。回放指纹 `c7475a2f5e` 由 deny 变 allow，已从 `nx24-replay-probe.mjs` 的断言集合删除；其余 6 条拒绝不漂移。
- **NX-29 正则字面量与绝对根路径同形 — todo（NX-24-6 回放逐条定位）**：单引号 payload 里出现未转义的 `'` 时，tokenizer 会像 shell 一样在那里断开引号区间，于是 `assert.match(e.message, /missing/);` 里的 `/missing` 成了一个**独立 token**——而它与「真实读取根目录的 `/missing`」在形状上**完全相同**，没有任何可用判据。这不是闸门漏检：闸门在这里与 shell 一致，模型的命令本身引号就是坏的（`node -e '…x = 'a:b';…'`，bash 靠引号拼接才凑出合法 JS）。782 次调用里 1 条。可能的处置是**给引号坏掉的命令更明确的拒绝理由**（现在是含糊的 `path escapes the workspace`），而不是放宽路径判据——放宽就等于承认 `/missing` 不是路径。
- **NX-31 命令位置被包装命令与进程替换吃掉 — todo（NX-30 期间新发现）**：与本族同一个根因——`executable` 是命令段起点的唯一定义，而被吃掉的命令位就再也不开取网模型。**这一族 TASKS 此前没有登记，是 NX-30 期间实测挖出来的**：① **包装命令**——`env curl example.com`、`nice curl example.com`、`timeout 5 curl example.com`、`command curl example.com`、`find . -name x -exec curl example.com ;` 今日全是 allow（NX-19 的 `-c` 抽取之所以能覆盖 `env bash -c '…'`，是因为那条通道**不以 `executable` 为前提**；换成包装命令直接跟取网工具就漏）；② **进程替换** `<(curl x)`——`(` 不在算子集里，与 NX-30 修的子 shell 同形但走的是重定向那条臂。**方向与 NX-26／NX-30 相同（收紧）**，但机制不同：要新增一份**包装命令的工具知识表**，逐个说清「操作数里哪个才是命令」——`env -i A=1 cmd`（跳过 `-i` 与赋值）、`nice -n 5 cmd`（跳过 `-n N`）、`timeout -k 5 10 cmd`（跳过时长与 `-k N`）、`xargs -n1 cmd`（跳过自己的旗标），与 D-12 记录过的「不采用按工具清单收窄」那条决策正面相邻，须先定边界。矩阵已加两行 `known gap NX-31` 让①的暴露不被静默。语料 0 处（782 次调用里 `exec` 0 次、真实赋值 0 次、前导重定向 0 次），加它买的是必要性不是安全性。**NX-30 的剩余半**（`case … in a)` 臂体、`exec` 与赋值／重定向前缀）留在 [NX-30 一节](#nx-30-子-shell-与分组的命令段起点)里标为未做，不另立条目。
- **NX-16 持久化结构化编程任务状态与可选 compaction — 压缩半已由 NX-34 覆盖（2026-10-06，零付费）；剩余半未排期**：本项的两个前提**都已落地**——NX-08 给出了「旧任务已裁无可裁、当前 task 自己涨过头」是 `context_overflow` 实际成因的证据；NX-34 修订了它点名「实施前必须先改」的 R-03／D-02 契约（R-22 与 [PLAN 的 D-21](PLAN.md)）并实现了压缩。**所以「可选 compaction」这半不再待办**，继续按 `todo` 挂着与事实相反，本轮据此订正。剩余半句「持久化结构化编程任务状态」范围本就含糊，其中一部分已分别由 NX-13（任务变更清单与 diff）与 NX-15（`verification` 证据）落地；它挂靠的路线图 [M8](../INTERNSHIP_ROADMAP.md) 自己写明「不作为求职前置条件」。**本次只订正状态，不开新工作项**；要重开须先由用户给出剩余半句的范围与验收。
- **NX-20 路线图状态段整体陈旧 — done（2026-10-02，零付费）（NX-09 期间发现）**：`docs/INTERNSHIP_ROADMAP.md` 是**带日期的记录**，line 3 已把源码基线评估定为「历史证据保留」，因此不能只改其中一处而让全文自相矛盾。已核实陈旧点至少四处：顶部注记与 line 215 的「真实模型实验额度尚未在本次任务中设定或使用」（已被 NX-08 的约 $4.96 推翻）、line 194 的 M5 出口「旧 57 条回归」（现为 200 条）、line 213/215 的 M7 出口、line 233-239 §6 的「当前可以写…完成 57 条回归及 Windows/Linux × Node 22/24 CI」（且「Linux」与 README 实际使用的「Ubuntu/Windows」不一致）。处置须**按该文件自己的惯例加一条带日期的修订注记**，不静默改写正文历史。按 NX-17 的先例（改前发现的相邻缺陷另立待办，不塞进当前提交），NX-09 只立项、不修。**本次处置（2026-10-02）**：按该文件自己的惯例在页首加了一条带日期的状态修订注记，**正文一字未动**（`git diff --numstat` 为 9 行新增、0 行删除）。上面这段里的行号引用随注记插入而漂移，这正是新注记与 [NX-20 一节](#nx-20-路线图状态段的带日期修订注记) 一律改引**标题与引文**的原因。
- **NX-21 会话锁的陈旧判定与操作者入口 — done（2026-10-02，零付费）（NX-10-5 期间发现）**：**本次处置**见 [NX-21 一节](#nx-21-会话锁的陈旧核验入口与显式移除)。方向定为**只补显式人工入口、不加 pid 存活判定**（PLAN 的持久化一节已写死「不仅凭 PID 自动移除」），形态定为**独立脚本** `pnpm session:lock <sessionId>`——因为 `src/plugins/cli.ts:38` 在建立 REPL **之前**就 `open`，斜杠命令在真正需要它的时刻根本不可达。检视只摆证据，解除要 `--remove --token <检视输出里的 token>`，token 对不上即拒；`open`／`close`／`quarantineTail` 一行未动。以下为发现时的原文，保留为历史。**原始记录（todo）**：`JsonlStore.open` 对任何已存在的 `writer.lock` 一律拒绝（`src/core/event-store.ts:40`），提示语要求「verify stale locks explicitly」，但仓库里**没有任何可脚本化的核验入口**——`quarantineTail` 要先抢同一把锁（`:17-20`），`src/plugins/cli.ts:36-40` 的启动恢复撞上崩溃过的会话直接抛错，也没有 `/recover`；锁体里写了 `{token, pid}`，但 pid 从不被读回用于存活判断。于是崩溃之后唯一的恢复路径是由人手工删掉那把锁，NX-10 的第三幕照实演示了这一步。**本次不修**（`src/` 一行未动，动它等于动既有锁语义）。设计前要先定方向：加 pid 存活判定（须处理 pid 复用与跨平台差异），还是只补一个显式的人工核验入口（CLI 子命令或写清的步骤）。
- **NX-22 文档内锚点失效（登记四处，实际 6 处）— done（2026-10-02，零付费）（NX-11 期间发现）**：**本次处置**见 [NX-22 一节](#nx-22-文档内锚点的逐个校验与口径订正)：新增 `test/docs-links.test.ts` 把全仓锚点做成回归（修前恰好 6 条红、其余 160 余条全过），修掉 6 处并按 `NX-08-REPORT` 的成本表订正三处互相矛盾的数字。以下为发现时的原文，保留为历史。**原始记录（todo，四处）**：NX-11 把「相对链接与锚点目标逐个命中」做成可核对的检查时发现四处**仓库内**锚点指向不存在的标题——文件存在、锚点不存在，点击后停在页首。① `docs/context-budget/TASKS.md` 里两处 `#其他待办按依赖排序`（NX-10 的「已完成」条目里链向 NX-21）：「其他待办，按依赖排序：」在文件中是**正文**而不是标题，所以根本没有这个锚点；修法是把链接指到 NX-21 条目本身，或去掉链接。② `PROGRESS.md` 链 `CHANGES.md#nx-08f-4b-真实模型烟测--done2026-10-01付费约-003--…` 与 `…#nx-08f-4c-重跑烟测--done2026-10-01付费约-004--…`：CHANGES 的标题写的是 `付费约 $0.02` 与 `付费约 $0.03`，与链接里的 `003`／`004` 对不上。**②不只是锚点问题**：同一处 CHANGES 的 f-4b 标题写 `$0.02` 而紧邻正文写「成本：约 **$0.03**」，PROGRESS 的两条分别写 `$0.03`／`$0.04`——三个数字互相矛盾，**修之前要先定哪个是权威口径**（按价格页重算或按 NX-08g 的标注方式处理），属需要判断的那一类。按 NX-17 的先例，NX-11 只发现、不修：它既不属于本项范围，也不该把一条口径判断塞进文档回填的提交。
- **T6 Biome 只读诊断与处置 — done（2026-10-02，零付费）**：**本次处置**见 [T6 一节](#t6-biome-的收窄配置与处置)。诊断把「修到绿」的价格算出来了：Biome 的 `lineWidth` 上限 320 小于仓库最长行 732，**格式化不可满足**；两种 `--write` 各触及 210／211 个文件，且都会打破 `test/estimation.test.ts` 的钉版哈希与 `test/decisions-doc.test.ts` 的三十行锚点。用户据此选定**收窄配置、不设门禁**：新增 `biome.jsonc`（跟随 `.gitignore`、排除**故意写坏的** `test/fixtures/`、有意关闭 formatter 与 organizeImports、只关三条与刻意写法冲突的规则），逐条修掉它抓到的发现，`pnpm lint` 从 545 errors 变成 **0 诊断**。**既不是「移除 Biome」也不是「修到绿」**——`src/core/token-estimator.ts` 一个字节未动，这正是本方向能成立而修绿不能的关键。以下为发现时的原文，保留为历史。**原始记录（todo）**：先诊断告警数量与类别、评估修绿成本，再由用户选择修到绿并设为门禁、或移除 Biome；选定前不修改 Biome、依赖或 CI 门禁。

## 已完成

- **NX-11 整理设计取舍（五节）— done（2026-10-01，零付费）**：M9 的最后一块。新增 [DECISIONS.md](DECISIONS.md)，把「事件与投影分离、协议完整性、可靠编辑、验证时效、未知副作用恢复」五条选择各写成一节：**替代方案及其具体失效 → 代码锚点 → 测试锚点 → 代价**，并在结尾给出五条选择 → 规范出处 → 可跑演示的总表。它定位成 [PLAN](PLAN.md) 的**非规范性说明**（`AGENTS.md` 的文档入口写明 PLAN 是技术取舍与默认参数的唯一维护位置），因此不复述决策编号与数值，README／PLAN／AGENTS 三处入口都写了这一句。每条替代方案标 `【决策时记录】`／`【事后重构】`，30 条里 21 条有同期出处。**锚点可机读**：固定三列表格由新增的 `test/decisions-doc.test.ts` 解析，断言文件存在、行号不越界、说明列的首个 token 落在锚点上下 5 行内、测试名逐字命中，并强制每节各有代码与测试锚点——该测试当场抓出三处人写的漂移。反例实跑证明它有效：行号改成越界值 → 红；改成范围内的 `:19`（说明 token 太远）→ 也红。**只增文档与一个测试，`src/` 一行未动**。子步骤提交：`747e8a8`（立项）、`1f235c1`（骨架与第 1 节）、`ebc8623`（协议完整性）、`316c233`（可靠编辑）、`12a7a88`（验证时效）、`905e315`（未知副作用恢复与总表）、`f19fb3e`（锚点回归与计数订正）、`b98bb83`（三处入口）、本提交（回填）。验收：`pnpm check` 90 文件、`pnpm test` 203/203、`pnpm fixtures:check` 15 项、`pnpm eval:offline` 12/12。[详细证据](CHANGES.md#nx-11-整理设计取舍五节)。
- **NX-10 固定代码修复演示（三幕）— done（2026-10-01，零付费）**：M9 演示件。三条独立入口，全部由预设的脚本化模型驱动，不读 `.env`、不出网、不调用付费 API，**`src/` 一行未动**。① `pnpm demo:fix`：新增带项目规则的 fixture `repair`（两条 `AGENTS.md` 分居根目录与 `src/` 两个作用域），走通项目规则 → 定位 → 部分修复 → 失败检查（退出码 1 且失败点名未修的那条规则）→ 再修复 → 通过并落成验证记录 → `task_changes` 的真实 diff 与 `task_report` 的覆盖/检查记录，最后用工作区之外、模型与 Harness 都看不到用例的独立验收判定。② `pnpm demo:resume`：首段把请求预算压到 4 次，第 4 次请求带回的编辑在派发之前被拦下（无 `tool/start`），恢复后补做；逐条核对 `continuations=1`、无工具被重放、两段 run 的前后关系。③ `pnpm demo:unknown`：子进程执行一条写下真实副作用文件后阻塞的命令，父进程按进程树杀掉它，磁盘上留下真的残局——一条只有 `tool/start` 的调用与一把没人释放的 `writer.lock`；恢复走的是显式删锁之后的生产 `restore`，补出恰好一条 `status:'unknown'` 并挡住自动续跑。注册表新增 `demoIds`，`pnpm fixtures:check` 由 14 项变 15 项。**两条只有真跑才会暴露的坑已修并留在注释里**：适配器必须按「哪几步真的被回答了」推进（按请求次数推进会让被跳过的编辑在恢复时凭空消失），以及判断「已回答」要取最后一条同名结果（取第一条会把补做的步骤判成未回答，无休止重发）。同时立项 NX-21（会话锁的陈旧判定与操作者入口，本次只立项不修）。验收：`pnpm check` 89 文件、`pnpm test` 202/202、`pnpm fixtures:check` 15 项、`pnpm eval:offline` 12/12，三条演示连跑多次均退出 0。九个子步骤提交：`ce7dc6f`（立项）、`92b64ef`（fixture）、`333ab2c`（三态基线）、`89405c8`（第一幕）、`3439388`（第二幕）、`82dc7bd`（第三幕）、`1577b38`（陈旧锁用例）、`a310a34`（README 演示一节与计数）、本提交（回填 + NX-21）。[详细证据](CHANGES.md#nx-10-固定代码修复演示三幕)。
- **NX-09 README 定位、原创增量、架构图与零密钥运行入口 — done（2026-10-01，零付费）**：M9 的入口件。README 从「只有功能小节」补齐为读者面向的介绍：开篇加**定位与范围/非目标**（多 Agent 与托管平台、向量记忆、操作系统级隔离、费用硬上限、任意执行位置的精确恢复五项明确不做，每条可在 PLAN 的 D-01 或路线图 §4.7 找到依据），加**教程基线与本项目的分界**表（分界点 `c5fc9c4`，五行对照，八条 git 命令逐条可复现：教程主线 11 个提交、基线 `.ts` 文件数 0、源文件 22、6 个工具、22 条测试、分界后第一个提交 `43e3829`），「结构」节加一张 Mermaid 架构图（请求路径、事件日志为唯一事实来源且投影由其派生、工具在 `tools/` 9 个与插件 2 个两处注册），「运行」节拆出**零密钥上手路径**（install → check → test → fixtures:check → eval:offline 五条，行尾注释是实测输出；不写墙钟承诺），新增 **「真实模型实验」** 一节链 [NX-08-REPORT](NX-08-REPORT.md) 并按路线图 M9 出口分列教程基线／独立扩展／真实模型结果／模拟回归。同时订正三处陈旧数字（README「当前 190 条测试」→ 200、`tools/` 工具清单 7 → 9、PROGRESS 主分支基线 195/13 → 200/14）。**该节内不含任何提升比例**（`grep -nE '提升|提高|优于|更好|最好|显著|效率|收益|成功率|%'` 输出为空），且不声称 CI 通过——本次没有对应 run，只写本地实测。**只改文档，未动 `src/`**。七个子步骤提交：`f315ab9`（立项）、`74d7995`（定位）、`fc1788f`（分界）、`72e263a`（陈旧数字）、`fcd2b14`（架构图）、`8f08de9`（零密钥路径）、本提交（实验报告 + 回填）。另立项 [NX-20](#nx-20-路线图状态段的带日期修订注记)（路线图状态段整体陈旧）。验收：`pnpm check` 84 文件、`pnpm test` 200/200、`pnpm fixtures:check` 14 项、`pnpm eval:offline` 12/12，四条均零付费。
- **NX-08g 评测报告与结论 — done（2026-10-01，零付费）**：新建 **[NX-08-REPORT.md](NX-08-REPORT.md)**，合并 NX-08d 筛查跑与 NX-08e 对照 A，按路线图 4.5 的「需要报告」清单逐项分列两个批次。含样本量、重复间波动（armA token 极差 1.82×、armB 1.68×，**波动量级不小于效应量级**）、失败案例（编辑失败全是写入保护、真失败 5 次全修复且 4 次挤在第 6 阶段、n=1 的仪器结论被 n=6 否证）、成本（约 $4.96）与不可行项（两批 `infeasible` 均为 0；对照 B、天花板型结论、精确账单列为本轮做不了的）。**引用 NX-08g0 的判据**，把「结局饱和」与「样本量小」作为**两条独立限制**分别陈述，harness 行为与真实模型能力分开写，不写任何提升比例。本步另外从原始事件补算了筛查跑的工具级统计（编辑失败率 2/17 = 11.8%、真失败 0 次），并把探针口径明确为「命令中含 `node -e` 的 bash 调用」，据此订正 armA 20 → 21、合计 95 → 96。[详细证据](CHANGES.md#nx-08g-评测报告与结论)。
- **NX-08e 对照 A：全历史 vs 现有裁剪 — done（2026-10-01，付费约 $4.8～9.6）**：1 条十四阶段序列 × 3 次重复 × 2 臂 = **6 次运行**，模型 `deepseek/deepseek-v4-flash`，两臂差异只有输入目标（1,000,000 / 65,536）。**处理 3/3 生效**：armB 首次裁剪落在第 8/6/6 阶段、受处理阶段 7/9/9（上一轮 6 阶段批次是 3 次里 1 次完全不触发）；第 14 阶段峰值均值 armA 150,228 vs armB 56,690，**差 2.65 倍**。用量 armA 19,861,006 token / 261 请求、armB 10,838,050 token / 247 请求——**armB 少 45.4% 的 token，但请求只差 5.4%、墙钟反而略长**，即裁剪省的是上下文规模而非步数或时间。508 条 usage **全部来自 provider**、估算回退 0 次。**6 次全部 `accepted=true`：结局饱和，本批回答不了「裁剪是否损害成功」**——不是样本量问题，而是二值结局在两臂都取满值，须与「只有 1 条 fixture 序列」分开写。[详细证据](CHANGES.md#nx-08e-对照-a全历史-vs-现有裁剪实测)。
- **NX-08e2-4（重启）把序列扩到十四阶段并按新规模重预注册上限 — done**：对照 A 的首次实测把 e2-3 基于 n=1 的「6 阶段足够」否证（3 次 armB 只有 2 次真正裁剪）。`pipeline` 先扩到 10 阶段、再扩到 14 阶段，每步沿用既有模式（新模块 + 公开检查 + SPEC 一节）；10 阶段诊断跑实测第 6 个阶段首次裁剪、后 5 个阶段受处理（64 请求 / 2,639,688 token、accepted=true），并据此得出「**越过阈值的绝对阶段号大致固定，与总阶段数无关**」——加阶段只增加越界之后受处理的阶段数（≈ 总数 − 5），**买的是「处理真的生效」而不是统计功效**。14 阶段诊断同批实测（132 请求 / 6,379,862 token / 566 秒、`accepted=true`）确认第 5 个阶段越界、后 10 个阶段受处理。上限重算为每臂 **1,400 请求 / 40,000,000 token**、`batchCaps` **{18, 3_200, 88_000_000}**：请求取理论上界（3 × 14 × 32 = 1344 → 1400），token 取「3 × 实测单条 × 2 倍余量」（3 × 2 × 6,379,862 → 40,000,000）。**这条 token 值先按外推写过一版并被实测推翻**——外推 3,884,608、实测 6,379,862，高 64%，因为 token 由每阶段请求数驱动而非阶段数线性外推；按外推定的 24,000,000 会让 S4 踩在硬中止闸门上跑。[详细证据](CHANGES.md#nx-08e2-4重启把序列扩到十四阶段并按新规模重预注册上限)。提交 `2c7f2f0`／`2373c22`／`ddb24dd`。
- **NX-08e2-6 按实测重预注册 `phaseCaps` 与单次 run 预算 — done**：`armA`/`armB` 由「各 72 次（12 任务 × 2 臂 × 3 次）」改为**各 3 次（1 条六阶段序列 × 3 次重复）**，`batchCaps` 由 156 次改为 **18 次（请求 1,600 / token 38,000,000）**——「一次运行」的含义从「一个单任务」变成「整条序列」。请求上限取理论上界（3 × 6 × 32 = 576→600），token 上限取实测两倍余量（3 × 2 × 2,188,159→15,000,000）。**这两组数字随后被 NX-08e2-4（重启）按十四阶段的规模改写为每臂 1,400 / 24,000,000**，见上条。同时**明确 `armA`/`armB` 就是对照 A 的两条臂**（全历史 / 现有裁剪），差异压缩到输入目标一个参数（`armPolicy`，窗口不高于 armB 目标时直接失败）；对照 B 因此不再有对应阶段，其上限留待 NX-08f 前单独预注册。两项待办（NX-18／NX-19）不受影响。[详细证据](CHANGES.md#nx-08e2-6-按实测重预注册-phasecaps-与单次-run-预算)。
- **NX-08e2-2 真实适配器入口按阶段参数化 — done**：`--phase`（默认 `screening`）与 `--plan-only`（不落盘、不出网、无需密钥）；默认清单改为按阶段注册表取，**修掉 NX-08e1-1 遗留的「不带 `--tasks` 时计划 13 项对 12 次上限」缺陷**；`--tasks` 跨阶段取任务直接报错点名；参数与计划判据抽成 `scripts/eval-cli.ts` 的纯函数以便离线验收；新增 `batchPhases`，`batchCaps` 改为只归约预注册的三个对照阶段，诊断阶段 `phaseCaps.sequence` 单独预注册为 runs 1 / requests 192 / tokens 12,000,000；`pnpm eval:sequence` 入口。[详细证据](CHANGES.md#nx-08e2-2-真实适配器入口按阶段参数化)。
- **NX-08e2-1 逐阶段投影观测进入 `RunOutcome.tasks` — done**：`RunTaskDetail` 增加该阶段最后一次与最大估算输入、投影次数、首次裁剪的投影序号、被移除任务 id 并集、未发出投影数与 usage 来源分列；纯函数 `summarizeStage` 只读事件、不改生产状态，`session-runtime` 的 D-08 语义未被污染。[详细证据](CHANGES.md#nx-08e2-1-逐阶段投影观测进入-runoutcometasks)。提交 `6978f63`。
- **NX-08e1-1 新增多阶段依赖 fixture 并让注册表区分筛查批次 — done**：`pipeline` 是第一个声明 `TASKS/*.md` 的真实 fixture——六阶段在同一会话内按序下发，后阶段复用前阶段写下的模块（公开检查按阶段累积，06 反向解析自己 05 的渲染格式）；注册表拆成 `screeningIds`（12 个单任务，冻结）与 `sequenceIds`，`eval:offline` 改用前者。提交 `2c61a58`；[详细证据](CHANGES.md#nx-08e1-1-新增多阶段依赖-fixture-pipeline-并区分筛查批次)。
- **NX-08e1-2 离线覆盖多阶段驱动路径 — done**：补齐 e0-2 声明未覆盖的三条——6 阶段各自的 `taskId` 与 `counters` 逐字段求和、基础设施失败中止后续阶段且第三阶段正文一次未下发、筛查上限与 `screeningIds` 同步。提交 `ed95858`；[详细证据](CHANGES.md#nx-08e1-2-离线覆盖多阶段驱动路径)。
- **NX-08e1-3 fixture 契约与基线回填 — done**：PLAN 记录 fixture 契约与阶段数依据，TASKS/PROGRESS 同步计数与下一步；同时记下模拟适配器流量下序列峰值仅 13,614、不足以判断阶段数是否够这一负面事实。本批三个提交一次性推送，[CI 36693778212](https://github.com/BeforeLanding/mini-DSH/actions/runs/36693778212) 在 tip `c554bab` 上四组 success、attempt=1——**只有 tip 的 run，没有逐提交证据**。[详细证据](CHANGES.md#nx-08e1-3-fixture-契约与基线回填)。
- **NX-08e0-3 离线量化裁剪触发所需的旧任务规模 — done**：诊断探针 `docs/context-budget/nx08e-prune-probe.mjs` 给出实测换算——固定开销 1,909 token，每阶段 2,000／8,000／32,000 token 分别在**第 31／8／2 个阶段**触发裁剪，触发后进入「每新增一个阶段就丢掉最旧的一个」的滚动状态。据此，与现有 fixture 真实峰值（17,220／27,147）同量级的阶段约需 3～4 个才能越过 65,536。不调真实模型。[详细证据](CHANGES.md#nx-08e0-3-离线量化裁剪触发所需的旧任务规模)。
- **NX-08e0-2 评测驱动支持同一会话内的任务序列 — done**：`readTaskSequence` 支持 `TASKS/*.md` 布局（按文件名排序）并与 `TASK.md` 互斥，`TASKS/` 无 `.md` 时报错而不静默退回单任务；`runFixtureTask` 按 `fixture.tasks` 顺序在同一 session 内 `send`，`RunOutcome` 增加 `tasks` 逐阶段明细、`counters` 改为各阶段之和、`status` 取最后一个阶段，非 `BudgetStop` 的基础设施失败中止后续阶段；`task` 字段由 `tasks` 取代。提交 `18a50cc`，[CI 36690199979](https://github.com/BeforeLanding/mini-DSH/actions/runs/36690199979) 在该 SHA 上四组 success、attempt=1；[详细证据](CHANGES.md#nx-08e0-2-评测驱动支持同一会话内的任务序列)。
- **NX-08e0-1 修正对照触发条件与需求（文档）— done**：把 NX-08e 前置从「规模问题」改为「会话组成 + 规模」，逐条给出 `context-runtime.ts:29,68-70`、`session-runtime.ts:157`、`eval-fixture.ts:42-50` 的依据；更正 27,147 的来源标注并与之 17,220 分列；CHANGES 三处加带日期的修正注记、原始数值保留；REQUIREMENTS 新增 R-21。提交 `a46d1fc`；[详细证据](CHANGES.md#nx-08e0-1-修正对照触发条件与需求文档)。
- **NX-17-3 NX-17 设计决策与文档回填 — done**：设计决策（形状判据、能力判据、明确不采用的网络工具清单方案）与未放宽清单写入 CHANGES，新增 R-20 固化命令策略契约，README 说明策略范围与已知缺口，另附可复跑闸门矩阵 `docs/context-budget/nx17-gate-probes.mjs`（诊断脚本，非 CI 门禁）；[详细证据](CHANGES.md#nx-17-沙箱命令闸门误判修复筛查跑发现)。
- **NX-17-2 出网规则改用能力判据 — done**：`echo`／`printf` 参数里的 URL 不再判出网，本段接管道时仍拦截，`||` 不计作管道；`curl`／`wget` 操作数、`git clone <url>` 照旧拒绝。提交 `c4a02ae`；[详细证据](CHANGES.md#nx-17-沙箱命令闸门误判修复筛查跑发现)。
- **NX-17-1 命令分词与路径形状修复 — done**：双引号按 shell 语义识别 `\"`（事故命令由 49 token 变为 6 token，注释不再暴露为独立 token）；纯分隔符串与「首个分量含空白」的双斜杠 token 不再当路径操作数，单个 `/`、系统路径、`//etc`、`//home/…`、UNC 与 `..` 全部照旧拒绝。提交 `5322291`；[详细证据](CHANGES.md#nx-17-沙箱命令闸门误判修复筛查跑发现)。
- **NX-08d 筛查跑（12 任务 × 1，首次真实模型调用）— done**：`deepseek/deepseek-v4-flash`（服务端回显 `deepseek-flash`）跑完 12 个 fixture，**原始分子/分母 12/12**，无拒绝、无不可行、无基础设施失败，因此无可报告的失败案例；81 请求 / 412,176 token（20.3% 与 5.2% 的整批上限），81/81 usage 来自 provider，成本约 $0.15；12 次全部 `completed` 且未触发任何裁剪或预算停止（最大估算输入 17,220）。[详细证据](CHANGES.md#nx-08d-筛查跑12-任务--1首次真实模型调用)。
- **NX-08d0-3 真实适配器评测入口与逐 run 证据落盘 — done**：`pnpm eval:screening` 接入真实 DeepSeek 适配器，含协议探测（请求 `deepseek-v4-flash` 时服务端回显 `model=deepseek-flash`）、模型名与窗口显式化、逐 run 事件日志与 `runs.jsonl` 落盘、逐 run 成本打印；烟测 `merge` 两次均 completed 且通过验收（5 请求 / 24,677 token，9 请求 / 119,689 token）；[详细证据](CHANGES.md#nx-08d0-3-真实适配器评测入口与逐-run-证据落盘)。
- **NX-08d0-2 评测 run 结论分类与显式成功率口径 — done**：`RunOutcome` 增 `acceptance` 与 `infeasible`，`summarize` 输出 `rate { numerator, denominator, excludedInfeasible, excludedErrored }`，三类结果分别进入正确口径；[详细证据](CHANGES.md#nx-08d0-2-评测-run-结论分类与显式成功率口径)。
- **NX-08d0-1 评测预算接入上下文目标与模型窗口能力 — done**：修复评测路径上输入目标 65,536 与 1,000,000 窗口从未生效（投影不裁剪、`context_overflow` 不触发）的问题，新增 `evalPolicy` 与适配器 `capabilities` 透传；[详细证据](CHANGES.md#nx-08d0-1-评测预算接入上下文目标与模型窗口能力)。
- **NX-08c 输入估算误差实验 — done**：40 个样本（中文、英文、代码、schema 各 10）对照 DeepSeek 官方离线 tokenizer，四类均有相对误差分布与低估幅度；结论标注估算器 SHA-256 与核验日期 2026-09-30。自然语言一致高估（中文 +28%、英文 +40%），结构化载荷 4/40 低估、最深 −22.5%，超过 10% 的容量余量；[详细证据](CHANGES.md#nx-08c-输入估算误差实验)。
- **NX-08b 评测运行器与整批上限强制 — done**：`scripts/eval-runner.ts` 按阶段串行执行并核算 runs/requests/tokens 累计值，触顶中止阶段且不记作任务失败，已开始的 run 不被中途终止；`scripts/eval-fixture.ts` 提供适配器注入的 fixture 驱动，`pnpm eval:offline` 用模拟模型跑完筛查阶段全部 12 个任务；单次预算与整批上限的分工已写入 [PLAN](PLAN.md#nx-08-评测批次上限预注册)；[详细证据](CHANGES.md#nx-08b-评测运行器与整批上限强制)。
- **NX-08a 评测批次上限与事件导出契约 — done**：`context/projection` 带可选 `requestId` 并与随后 `model/start` 同号，未发出的请求因此可辨；`requestTrace` 增 `projectionLink`、`unsentProjections`，并补齐 run 终值 `counters`（含主动与审批时间）；[详细证据](CHANGES.md#nx-08a-评测导出契约与投影归属)。
- **OPS-01 停止文档提交触发生产部署 — done**：提交 [2ac85bd](https://github.com/BeforeLanding/mini-DSH/commit/2ac85bd1bcd69b85ed0329847cf3791a87472bd4)、纯文档探针 `92507d4`、[CI 36662206000](https://github.com/BeforeLanding/mini-DSH/actions/runs/36662206000)；[详细证据](CHANGES.md#ops-01-停止文档提交触发生产部署)。
- **OPS-02 CI push 路径过滤 — done**：提交 [263d439](https://github.com/BeforeLanding/mini-DSH/commit/263d439efd064ba27870dd8b2e6d95c11e581430)、[CI 36662938984](https://github.com/BeforeLanding/mini-DSH/actions/runs/36662938984)、纯文档提交 `ef46988` 为 0 个 run/check；[详细证据](CHANGES.md#ops-02-ci-push-路径过滤)。
- **OPS-03 文档当前状态化 — done**：PROGRESS 归档提交 `ef46988`；TASKS/CHANGES 证据迁移为本步提交；[详细证据](CHANGES.md#ops-03-文档当前状态化)。
- **OPS-04 修订提交粒度规则 — done**：以独立回退与可观察行为差异为判据，按能力类别分组 fixture；[详细证据](CHANGES.md#ops-04-修订提交粒度规则)。
- **OPS-05 版本标签与发布锚点 — done**：定义 `vMAJOR.MINOR.PATCH`、CI 前置、不可移动标签、Release 与回滚映射；[详细证据](CHANGES.md#ops-05-版本标签与发布锚点)。
- **NX-04 文档当前/历史状态清理与 F1–F3 回归接入 CI — done**：文档歧义由 OPS-03 处理；F1 回归见 `test/context.test.ts` 的投影输出额度重算用例（`mode === 'exact'` 保留旧任务并发 100 输出额度），F2 见 `test/deadline.test.ts` 的终态 sync 跨 deadline、有界收尾与错误路径独立上界用例，F3 见 `test/store.test.ts` 的崩溃重放投影合并用例；三者随 `pnpm test` 进入四组合 CI。详见 [CHANGES](CHANGES.md#f1-输出额度与历史裁剪联动)。
- **NX-06 请求 trace 与编程结果报告 — done**：提交 [08158b9](https://github.com/BeforeLanding/mini-DSH/commit/08158b9)、[CI 36661121345](https://github.com/BeforeLanding/mini-DSH/actions/runs/36661121345)；[详细证据](CHANGES.md#nx-06-请求-trace-与编程结果报告)。
- **NX-05b 将编程任务集扩展到 12 项 — done**：提交 [53e5aba](https://github.com/BeforeLanding/mini-DSH/commit/53e5aba)、[CI 36657576782](https://github.com/BeforeLanding/mini-DSH/actions/runs/36657576782)；[详细证据](CHANGES.md#nx-05b-将编程任务集扩展到-12-项)。
- **NX-15 编程验证记录与交付报告 — done**：提交 [87360a1](https://github.com/BeforeLanding/mini-DSH/commit/87360a1)、[CI 36653379987](https://github.com/BeforeLanding/mini-DSH/actions/runs/36653379987)；[详细证据](CHANGES.md#nx-15-编程验证记录与交付报告)。
- **CD-02 修复服务器 GitHub 下载失败 — done**：提交 [c9f452c](https://github.com/BeforeLanding/mini-DSH/commit/c9f452c)、[Deploy ECS 36574173979](https://github.com/BeforeLanding/mini-DSH/actions/runs/36574173979)；[详细证据](CHANGES.md#cd-02-修复服务器-github-下载失败)。
- **CD-01 阿里云 CLI 发布 — done**：提交 [a632121](https://github.com/BeforeLanding/mini-DSH/commit/a632121)、[Deploy ECS 36550955877](https://github.com/BeforeLanding/mini-DSH/actions/runs/36550955877)；[详细证据](CHANGES.md#cd-01-阿里云-cli-发布)。
- **NX-14 结构化命令执行结果 — done**：提交 [557f27f](https://github.com/BeforeLanding/mini-DSH/commit/557f27f)、[CI 36651228195](https://github.com/BeforeLanding/mini-DSH/actions/runs/36651228195)；[详细证据](CHANGES.md#nx-14-结构化命令执行结果)。
- **NX-13 可靠编辑、冲突与变更交付 — done**：提交 [4c9501c](https://github.com/BeforeLanding/mini-DSH/commit/4c9501c)、[CI 36545691239](https://github.com/BeforeLanding/mini-DSH/actions/runs/36545691239)；[详细证据](CHANGES.md#nx-13-可靠编辑冲突与变更交付)。
- **NX-12 coding profile 与仓库上下文 — done**：提交 `c5dd04b`～`20e8e3b` 及最终集成证据；[详细证据](CHANGES.md#nx-12-coding-profile-与仓库上下文)。
- **NX-12 Windows 短路径 junction 修复 — done**：[详细证据](CHANGES.md#nx-12-ci-修复windows-短路径-junction)。
- **NX-05a 三个编程 fixture 与独立验收 — done**：[详细证据](CHANGES.md#nx-05a-三个编程-fixture-与独立验收)。
- **F1 输出额度与历史裁剪联动 — done**：[详细证据](CHANGES.md#f1-输出额度与历史裁剪联动)。
- **F2 最终持久化 deadline 与提交不确定性 — done**：[详细证据](CHANGES.md#f2-最终持久化-deadline-与提交不确定性)。
- **F3 崩溃恢复的投影观测一致性 — done**：[详细证据](CHANGES.md#f3-崩溃恢复的投影观测一致性)。
- **CB-00 文档基线 — done**：[详细证据](CHANGES.md#cb-00-文档基线)。
- **CB-17 恢复开发基线 — done**：[详细证据](CHANGES.md#cb-17-恢复开发基线)。
- **CB-15 TypeScript 工具链与迁移 — done**：[CI 36504218629](https://github.com/BeforeLanding/mini-DSH/actions/runs/36504218629)；[详细证据](CHANGES.md#cb-15-typescript-工具链与迁移)。
- **CB-01 配置与预算契约 — done**：[详细证据](CHANGES.md#cb-01-配置与预算契约)。
- **CB-02 执行状态与事件 — done**：[详细证据](CHANGES.md#cb-02-执行状态与事件)。
- **CB-11 JSONL 事件存储 — done**：[详细证据](CHANGES.md#cb-11-jsonl-事件存储)。
- **CB-03 模型 usage 与输出限制 — done**：[详细证据](CHANGES.md#cb-03-模型-usage-与输出限制)。
- **CB-12 Session 重建与未知执行识别 — done**：[详细证据](CHANGES.md#cb-12-session-重建与未知执行识别)。
- **CB-04 请求 token 估算 — done**：[详细证据](CHANGES.md#cb-04-请求-token-估算)。
- **CB-05 上下文裁剪与输出投影 — done**：[详细证据](CHANGES.md#cb-05-上下文裁剪与输出投影)。
- **CB-06 步数与工具调用调度 — done**：[详细证据](CHANGES.md#cb-06-步数与工具调用调度)。
- **CB-07 Deadline 与用户取消 — done**：[详细证据](CHANGES.md#cb-07-deadline-与用户取消)。
- **CB-08 累计 token 预算接入 — done**：[详细证据](CHANGES.md#cb-08-累计-token-预算接入)。
- **CB-13 预算停止后的 `/continue` — done**：[详细证据](CHANGES.md#cb-13-预算停止后的-continue)。
- **CB-09 CLI 与用户文档 — done**：[详细证据](CHANGES.md#cb-09-cli-与用户文档)。
- **CB-10 集成验收与交接 — done**：[CI 36508829785](https://github.com/BeforeLanding/mini-DSH/actions/runs/36508829785)；[详细证据](CHANGES.md#cb-10-集成验收与交接)。
- **CB-18 实习导向评估与后续规划 — done（评估）**：[CI 36514313704](https://github.com/BeforeLanding/mini-DSH/actions/runs/36514313704)；[详细证据](CHANGES.md#cb-18-实习导向评估与后续规划)。
- **CB-19 按 mini coding agent harness 定位修订路线 — done（文档）**：[详细证据](CHANGES.md#cb-19-按-mini-coding-agent-harness-定位修订路线)。
- **NX-07 有界代码读取、搜索与大结果回读 — done**：提交 [6c03300](https://github.com/BeforeLanding/mini-DSH/commit/6c03300)、[CI 36538591870](https://github.com/BeforeLanding/mini-DSH/actions/runs/36538591870)；[详细证据](CHANGES.md#nx-07-有界代码读取搜索与大结果回读)。
