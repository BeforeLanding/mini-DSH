# 多 Agent 编排改动与证据

## v0.3.2 发布验收（2026-12-11）

步骤 1–4 的基线为 `9aafec3`，加上 Windows 离线对照诊断与临时路径修复 `42f5584`。`v0.3.2` 已于 2026-12-11 发布，远程标签指向 `main` 的发布提交 `cd5964d9338641b80804cff4fedfbeb8d26bfcf2`。[GitHub Release 与变更说明](https://github.com/BeforeLanding/mini-DSH/releases/tag/v0.3.2)

- 发布提交的六项必需 CI 检查全部通过，包括 Ubuntu 和 Windows 上的 Node 22/24 回归、Ubuntu 隔离测试和仓库外安装。可选 SWE-bench PoC 按配置跳过。[发布 CI](https://github.com/BeforeLanding/mini-DSH/actions/runs/48760835972)
- Windows、Node 26.13.1、pnpm 11.22.0 下，`pnpm check` 检查 278 个 JavaScript 文件，`pnpm lint` 检查 310 个文件。完整离线测试共 730 项，700 通过、0 失败、30 跳过（平台条件）。
- `eval-orchestrate --offline-controls` 五项工程对照全部通过，`--validate-only` 校验原协议的 16 次运行计划。两条命令的真实模型请求数均为 0。
- `eval-orchestration-report --evidence-root <batch-01> --public-sample docs/samples/orchestration-four-arm-20261108.json` 复算通过。S、D、R、R-serial 交付数为 2/4、2/4、4/4、4/4。D 组父会话日志完整 4/4、发起 0/4。发布后复核确认冻结目录 1,340 个文件的 SHA-256 与发布前逐一一致，仓库内公开样本和历史重评分夹具与 `v0.3.2` 标签无差异。真实模型请求与付费均为 0。
- `pnpm pack` 产出 186 个文件的运行时包。用 `pnpm add --offline --ignore-scripts <tarball>` 安装到仓库外的含空格目录，验证版本、帮助、配置、离线 demo、会话 inspect 与编排 list/inspect。

从公开 Release 重新下载两个附件，计算所得 SHA-256 与本地发布产物一致，下载 tarball 的摘要也与下载清单中的条目一致。

| 附件 | SHA-256 |
| --- | --- |
| [beforelanding-mini-dsh-0.3.2.tgz](https://github.com/BeforeLanding/mini-DSH/releases/download/v0.3.2/beforelanding-mini-dsh-0.3.2.tgz) | `bcbf11167a12385ff4ed5709b43e5881c9548a6a500b0643bb5e112cd33b56b4` |
| [SHA256SUMS](https://github.com/BeforeLanding/mini-DSH/releases/download/v0.3.2/SHA256SUMS) | `fb761b7da92f65c5ec8d1065dd7d3ba7b3dae772be24ff5d82a909638f2a6a8f` |

## 协作加固：离线对照失败诊断（2026-12-11）

步骤 4 的 Windows CI 在离线对照进程非零退出时只显示命令和退出码。测试现在把子进程的 JSON 报告与标准错误带进断言，保留退出码和全部逐项验收。Windows 的 `pnpm check`、`pnpm lint` 和 Node 22、26 离线对照测试通过。[原 CI 记录](https://github.com/BeforeLanding/mini-DSH/actions/runs/48757506570)

复现定位到误导性摘要反例的嵌套工作树。Windows 的 38 字符临时目录可触发 Git 的 `fatal: '$GIT_DIR' too big`。缩短协议的临时根前缀及各用例目录名，JSON 中的协议版本、用例 ID 和结果契约都保持一致。修复后在 Windows、Node 22 和 57 字符临时目录下运行 `node --test --test-reporter=tap dist/test/orchestration-controls.test.js`，五项对照通过。

## 协作加固：离线误导性摘要（2026-12-11）

复用 `parallel-composite` 的参考解、反例和独立隐藏验收器。两次运行收到相同的去重误导摘要，分别对照真实应用提交、消费者基线和基线文件。两次公开检查均通过，隐藏验收接受参考解，只在错误实现的 `st-3` 给出断言失败。Git Bash 的 `pnpm check`、`pnpm lint` 和离线对照、夹具、历史报告共 19 项定向测试通过。用 `eval-orchestration-report` 复算 batch-01，四臂判决及 D 组零发起结果一致，冻结目录 1,340 个文件的 SHA-256 一致。仓库内公开样本及历史重评分夹具的 Git diff 为空。真实模型请求 0。

最终 Git Bash `pnpm test` 通过，700 项通过、30 项按平台条件跳过、0 项失败。新版离线 CLI 覆盖五项工程对照。

## 协作加固：离线最小修复（2026-12-11）

最小 fixture 的 D 组模型可见委派工具，直接修改目标文件且零发起。R 组固定计划保持一波次、一个 attempt。外部检查拒绝初始实现、接受两组修复。Git Bash 的 `pnpm check`、`pnpm lint`、离线对照与计划校验共 8 项定向测试通过，真实模型请求 0。

## 协作加固：离线多源调查（2026-12-11）

同一任务的 S、D 组都从两份配置得出完整答案。S 的父会话直接读取两份配置，D 的父会话只读入口，通过实跑 `delegate_tasks` 收到两份带核验哈希的独立子结果。外部判定拒绝少一个来源的答案。测试夹具只忽略宿主的 `.mini-dsh/` 产物，并验证 Git 工作树。Git Bash 的 `pnpm check`、`pnpm lint`、离线对照与委派共 5 项定向测试通过，真实模型请求 0。

## 协作加固：离线 Git 冲突恢复（2026-12-11）

脚本用不相交写集制造真实文件/目录冲突，并在批准重跑后注入崩溃。普通 `resume` 以已应用提交为基线补派一次，重复恢复复用结果。公开验收和宿主对备用条目的隐藏断言均通过。Git Bash 的 `pnpm check`、`pnpm lint`、编排离线对照、端到端与停止语义共 21 项定向测试通过。真实模型请求 0。

## 协作加固：离线协议与写集重叠（2026-12-11）

新增 `--offline-controls` 与 `orchestration-offline-controls-v1`。同一注册文件在显式依赖下分为两波，独立同波次的计划由编排拒绝，未启动 attempt。Git Bash 的 `pnpm check`、`pnpm lint` 以及 `orchestration-controls.test.ts`、`eval-orchestrate.test.ts` 共 6 项定向测试通过，真实模型请求 0。

## 协作加固：委派入口指引（2026-12-11）

工具描述、父 Agent 指引和子 Agent 派工统一说明入口锚点和独立调查方式。离线脚本的父 Agent 只读取 `entry.ts`，子 Agent 依次使用 `glob`、`grep` 和 `read_file` 找到 `detail.ts`，宿主核验后发布该文件的证据。针对委派、权限和 reviewer 的 10 项定向测试通过，其中包含默认关闭委派时的固定工具 schema 哈希。

Git Bash 环境的 `pnpm check`、`pnpm lint` 和 `pnpm test` 通过，699 项通过、30 项按平台条件跳过。真实模型请求 0。

## 协作加固：只读委派结果解析（2026-12-11）

`parseChildFindings` 在原始字节与 token 校验后接受裸 JSON 或单个 LF/CRLF 围栏。多块、围栏外的说明及块内额外围栏拒绝。脚本模型的同一批次含无效格式、有效 CRLF 围栏与哈希不匹配三种结果，只有有效结果通过。Git Bash 环境的 `pnpm check`、`pnpm lint` 和 `pnpm test` 通过，699 项通过、30 项按平台条件跳过。真实模型请求 0。

## 协作加固：历史委派观测（2026-12-11）

父会话日志在现有 JSONL 校验和流式读取路径中聚合。报告按计划运行数和完整证据数给出覆盖率，并保留部分证据的已确认计数。使用 `node dist/scripts/eval-orchestration-report.js --evidence-root <batch-01> --public-sample docs/samples/orchestration-four-arm-20261108.json` 复算两次，结果相同。D 组四个父会话均有完整证据，0 次发起、0 次启动、0 次建批。四臂判决分别为 S 2/4、D 2/4、R 4/4、R-serial 4/4。冻结目录 1,340 个文件的路径及 SHA-256 在复算前后相同。离线夹具覆盖跳过、建批前错误、未知结果、缺终态、半行、父会话歧义和成功的子结果。

Git Bash 环境的 `pnpm check`、`pnpm lint` 和 `pnpm test` 通过，697 项通过、30 项按平台条件跳过。真实模型请求 0。

## 协作加固：编排判定与波次（2026-12-11）

`orchestrate inspect` 由既有日志折叠态显示判定理由、波次、启动和会话计数。`orchestration-e2e.test.ts` 核对两波次的文本及 CLI JSON 输出，`orchestration-recovery.test.ts` 核对尚未启动的计划。Git Bash 环境的 `pnpm check`、`pnpm lint`、`pnpm test` 通过，696 项通过、30 项按平台条件跳过。真实模型请求 0。

## 协作加固：冲突重跑（2026-12-10）

恢复兑现已落盘的 `rerun-serially` 决策，并从整合候选中排除被拒的旧 attempt。即时与恢复派工携带冲突路径、原提交、审批请求和经核验的候选提交。`test/orchestration-e2e.test.ts` 在落盘决策、登记新 attempt 和写入新结果后依次注入崩溃，核验无 `--retry` 的恢复只生成并执行一个重跑 attempt，最终仅整合重跑结果。另测即时重跑与显式 `--skip`。Git Bash 环境的 `pnpm check`、`pnpm lint` 和 `pnpm test` 通过，696 项通过、30 项按平台条件跳过。文档检查 9 项通过，`node dist/scripts/eval-orchestrate.js --validate-only` 通过，真实模型请求 0。

## 协作加固：跨波次交接（2026-12-10）

下游派工前验证整合周期的 head/tree、祖先关系及每条应用记录。旧重放日志通过真实首父链解析 SHA，无法确认的交接暂停于 `needs_human`。任务消息集中渲染版本、依赖、读提示和命令，系统提示提供规则。离线验收见 `test/orchestration-e2e.test.ts` 与 `test/orchestration-worker.test.ts`。Git Bash 环境的 `pnpm check`、`pnpm lint` 和 `pnpm test` 通过，694 项通过、30 项按平台条件跳过。真实模型请求 0。

## 协作加固：Worker 报告有效性（2026-12-10）

`attempt/finished.reportValid` 由宿主落盘，inspect 从折叠态显示 `valid`、`invalid` 或 `unknown`。`test/orchestration-recovery.test.ts` 验证有效空摘要、无效模型报告及恢复采纳。Git Bash 环境的 `pnpm check`、`pnpm lint`、`pnpm test` 通过，692 项通过，30 项按平台条件跳过。真实模型请求 0。

## 协作加固：整合恢复（2026-12-10）

`recovery.ts` 先从对象库验证周期基线及应用链，并保留每个已记账 SHA。发现异常时保留 worktree 和未关闭日志。`test/orchestration-recovery.test.ts` 覆盖第二次 cherry-pick 未记账、已恢复 HEAD 后再次崩溃，以及异常合并提交被拒。Git Bash 环境执行 `pnpm check`、`pnpm lint`、`pnpm test`，构建及语法检查通过，lint 无诊断，691 项通过、30 项按平台条件跳过。真实模型请求 0。

## ET-2b 编排夹具的反例产物与 weakRejected（2026-11-11）

新增 `test/fixtures/orchestration/parallel-composite/weak/`（先去重再列名的 `report.mjs`，取自 batch-01 `01-parallel-composite_S_1`，import 路径改为本夹具布局）与 `single-repair/weak/`（`discount === 1` 被当成无折扣的 `cart.mjs`）。`materializeWeakFixture` 把反例覆盖在参考态上；`validateOrchestrationFixture` 新增 `weakRejected`（反例未通过且至少有一个任务以非 null 退出码失败，即验收器真的跑出读数）与 `weakFailedTasks`；`validateOfflineBatch` 在 `weakRejected` 为假时使矩阵校验失败，因此 `--validate-only` 会拒绝。

验收：`test/orchestration-fixtures.test.ts` 新增 3 项——两份反例都被拒绝，且复合夹具仅 `st-3` 失败、single-repair 仅 `st-1` 失败；反例都能通过工作区内的公开冒烟检查（只有隐藏验收器能区分）；`validateOfflineBatch` 要求每个夹具 `weakRejected`。`test/eval-orchestrate.test.ts` 的离线校验断言同步加入 `weakRejected`。`pnpm check`（syntax ok: 267 files）、`pnpm lint`（299 files、无诊断）、`node --test dist/test/*.test.js`：689 项，659 pass、0 fail、30 平台条件 skipped；`--validate-only`：passed=true、providerRequests=0，两个夹具 weakRejected=true。真实模型请求 0。

## ET-2a 必要规格条款登记与四臂可见性检查（2026-11-11）

`scripts/orchestration-fixtures.ts`：每个夹具登记 `requiredClauses`（`id`、逐字 `text`、对应隐藏断言说明）；新增 `checkClauseVisibility(spec)`，检查 `assembleRunMatrix` 装配出的每个 RunSpec——条款须逐字出现在该臂可见材料（S/D 为 `goal`；R/R-serial 为 `goal` 加计划 objective），且出现在 `goal` 中。`validateRunMatrix` 调用它，所以 `--validate-only`、`--plan-only` 与测试都会执行。`parallel-composite` 的 `goal` 新增一句：names 须为每位输入人员保留一个规范化姓名（重复 id 也保留），只有 count 去重（登记条款 `report-names-keep-duplicates`，对应 `verify/report.mjs` 第 3 组用例）；`single-repair` 登记 `cart-follow-project-rules`。文档（ET-2c）：DEVELOPMENT §14.3、RESULTS-20261108、DECISIONS（ET-2）与夹具 README 写明三点——补齐只影响此后批次；batch-01 manifest 仍冻结在 `23358c9`，S/D 旧结果不重写；R 的结论限定为“给定计划下的编排执行”；并写明自动检查只证明已登记条款到位、不证明隐藏验收没有未公开要求（条款与断言的对应靠人工审核）。

验收：`test/orchestration-fixtures.test.ts` 新增 3 项——全部 16 个 RunSpec 通过检查；从 goal 删去该句后四臂检查全部失败且 `validateRunMatrix` 报错；仅计划 objective 含该句时检查报“missing from the goal”。`pnpm check`（syntax ok: 267 files）、`pnpm lint`（299 files、无诊断）、`node --test dist/test/*.test.js`：686 项，656 pass、0 fail、30 平台条件 skipped；`node dist/scripts/eval-orchestrate.js --validate-only`：passed=true、providerRequests=0、16 runs。真实模型请求 0。证据写在本文件而非 context-budget/CHANGES.md，避免与 ET-1 分支在同一位置冲突。

## M4-⑤-5 第一批付费执行（2026-11-08）

用户授权的命令（逐字）：

```text
MINI_DSH_V2_RUNTIME='D:\Agent\tmp\nx42-runtime\unpack' node dist/scripts/eval-orchestrate.js --execute --manifest D:/Agent/outputs/orchestration-four-arm-20261108/manifest.json --evidence-root D:/Agent/outputs/orchestration-four-arm-20261108/batch-01 --max-usd 28.17
```

**读数**

```text
manifest 提交 23358c9（干净工作树）；探测回显 deepseek-flash；isolation=wsl-bwrap
stopReason=completed; executedRuns=16/16; provider calls=201（含探测）; spentPeakUsd=0.3690（上界）
隐藏验收：S 2/4、D 2/4、R 4/4、R-serial 4/4；编排臂冲突 0、人工请求 0；D 的 delegate_tasks 调用 0
```

**解读与限制：** 见 [RESULTS-20261108.md](RESULTS-20261108.md)。S/D 只在 `parallel-composite` 的 `st-3` 上失败，原因是隐藏验收器要求的约定只写在固定计划里；S/D 的提示缓存命中 2–3%，编排臂 73–91%，配置不同。这些是本批次设计的不对称，不是编排的收益。机器可读摘要 `docs/samples/orchestration-four-arm-20261108.json` 记录了 manifest 与原始报告的 SHA-256；原始证据留在本机，未提交。

**文档同步与护栏：** README、PROGRESS、讲解提纲与 REQUIREMENTS 改为“第一批已执行、不能说明编排更好”，并指向结果页。`test/progress-sync.test.ts` 新增护栏：存在 `docs/superagent/RESULTS-*.md` 时，用户文档不得再写四臂批次“未执行 / 尚无结果”，也不得再写“模型评测只有 SWE-bench 一项”。先证红：同一规则对改动前的文档命中 9 行（README 2、PROGRESS 1、讲解提纲 5、REQUIREMENTS 1），改动后为 0。展示面（README、讲解提纲）按 `display-policy` 规则不写美元金额，费用只在结果页与 PROGRESS。

```text
pnpm check                     # syntax ok: 267 files
pnpm test                      # tests 683 / pass 653 / fail 0 / 30 platform-skipped
pnpm lint                      # 299 files, no fixes applied
```

## M4-⑤-4 付费批次文档（2026-11-08）

- DECISIONS 新增 M4-⑤：固定计划、四臂同额预算与两项置 0 的理由、在途预留守卫、不提供 `decide`、复刻而非抽取隔离 preflight、先演练后授权。
- DEVELOPMENT §14.4 填入第一批的实际数值：每 run 上限 $1.7597，批次上限 $28.1742（峰值价，最坏情况，不是预计花费）。
- manifest 必须在本提交之后冻结：`--execute` 要求 HEAD 等于 manifest 记录的 commit。

## M4-⑤-3 `--execute` 闸门、协议探测与停批规则（2026-11-08）

**改动**

- `pnpm eval:orchestrate --execute --manifest FILE --evidence-root DIR --max-usd N`：唯一会付费的模式。模型只取自冻结 manifest（传 `--model` 或 `MINI_DSH_EVAL_MODEL` 即拒绝）；`--max-usd` 只接受十进制正数。
- 闸门全部在创建证据目录、发出任何请求之前完成：manifest 协议、价格、矩阵 digest、执行顺序与金额上限按当前代码重算后逐项一致；工作树干净且 HEAD 等于冻结 commit；`--max-usd` 不低于“探测 + 一个 run”的预留、不高于冻结的批次上限；`DEEPSEEK_API_KEY` 与 `MINI_DSH_V2_RUNTIME` 存在且隔离 preflight 通过；证据目录尚不存在。
- 协议探测与 eval-v2-run 同形：直连 `max_tokens 16` 校验服务端回显等于 manifest 的 `echoedModel`，流式一次校验 provider usage；失败写 `probe-error.json` 与 `stopReason=protocol_probe_failed` 的报告，不跑任何 run。探测预留整额计入已花费，批次守卫只拿剩余额度。
- 适配器与 eval-v2-run 同形（显式模型列表与 1M 窗口）；thinking 取适配器缺省，与生产 CLI 相同。真实依赖只在 CLI 中装配，测试全部注入脚本依赖。

**验证（本步实际输出）**

```text
node --test dist/test/eval-orchestrate*.test.js   # tests 21 / pass 21 / fail 0
#   每个闸门拒绝时证据目录不存在、探测与模型调用均为 0；探测回显不符即停批且无 run；
#   探测通过后第一个 run 出现未知用量即停批，报告 executedRuns=1、observedModel 已记录
pnpm check                     # syntax ok: 267 files
pnpm test                      # tests 682 / pass 652 / fail 0 / 30 platform-skipped
pnpm lint                      # 298 files, no fixes applied
```

本步没有发出任何真实请求；付费执行仍需用户对该次批次授权。

## M4-⑤-2 四臂执行器、并发安全金额守卫、按工作区的隔离与 `--rehearse`（2026-11-08）

代码在 `570bcd5`；该提交漏带本条证据，由后续文档提交补上（不 amend 已推送提交）。

**改动**

- `scripts/eval-orchestrate-arms.ts`：
  - 金额守卫与 `createSmokeAmountGuard` 同一预留口径（满 1M 上下文输入 + 满输出），另计**在途预留**——R 的两个 worker 并发请求时不会合计越过上限；缺 provider usage 后全部拒发。
  - 逐 run 计量在适配器层统一数请求、provider token、工具调用与 Bash 次数、峰值价 USD，四臂同一口径。
  - 按命令 cwd 向上找到所属 git 工作区（`.git` 目录或 worktree 的 `.git` 文件），各建一个隔离 runner——编排只接受一个共享 runner，而 bwrap runner 绑定单一工作区。
  - S/D 走 `createHarness` + 单 Agent（D 加只读委派与同额任务组预算）；R/R-serial 走 `orchestrate()` 固定计划、`maxWorkers` 2/1、`plannerShare = 0`、`fixReserveTokens = 0`，写入与 Bash 自动批准，不提供 `decide`（冲突即停为需人工，计入该臂）。结论一律由隐藏验收器给出。
  - 批次按 manifest 顺序串行；金额无法预留、未知用量、基础设施错误立即停批。
- `scripts/eval-orchestrate-run.ts`：隔离 preflight（与 eval-v2-run 同检查；不改 eval-v2-run，它在 eval-v2 的冻结清单里）、批次报告（逐 (任务, 重复) 配对 + 按臂汇总，不做显著性判断）、证据目录一次一用、`--rehearse`。
- `pnpm eval:orchestrate --rehearse [--evidence-root DIR]`：脚本模型写参考解并经隔离 runner 跑冒烟检查；给出 `MINI_DSH_V2_RUNTIME` 时用 WSL bwrap，否则在报告中标明 Bash 未隔离。

**验证（本步实际输出）**

```text
MINI_DSH_V2_RUNTIME='D:\Agent\tmp\nx42-runtime\unpack' node dist/scripts/eval-orchestrate.js --rehearse --evidence-root D:/Agent/tmp/orch-rehearse-01
# passed=true; providerRequests=0; scriptedRequests=72; isolation=wsl-bwrap; stopReason=completed; executedRuns=16
# 隐藏验收 S 4/4、D 4/4、R 4/4、R-serial 4/4；会话中 24 次 Bash 全部 isError=false，抽查为沙箱内 exit 0
node --test dist/test/eval-orchestrate*.test.js   # pass 17 / fail 0
pnpm check                     # syntax ok: 266 files
pnpm test                      # tests 678 / pass 648 / fail 0 / 30 platform-skipped
pnpm lint                      # 297 files, no fixes applied
```

演练证明的是管线（工作区、git/worktree、隔离、守卫、证据与报告），不是模型能力；脚本模型的 usage 是合成值，只用于驱动守卫。

## 修复：root/start 拒绝 `fixReserveTokens = 0`（2026-11-08）

**现象：** `resolveRootBudget` 有意允许 `fixReserveTokens` 为 0（`src/orchestration/orchestrator.ts`），但 `root/start` 事件校验（`src/orchestration/validation.ts`）要求它 ≥ 1。于是 `--root-budget '{"fixReserveTokens":0}'` 通过入口校验，根却在写第一条事件时失败（`budget.fixReserveTokens must be an integer >= 1`）。在为付费批次装配 R 臂时发现。

**改动：** 校验与 `resolveRootBudget` 对齐，`fixReserveTokens` 下限为 0，其余预算键仍为 1；新增回归测试，同时钉住 -1 与 `maxTotalTokens = 0` 仍被拒绝。

**验证（本步实际输出）**

```text
修复前  node --test dist/test/orchestration-store.test.js        # pass 4 / fail 1（新增用例）
修复后  node --test dist/test/orchestration-*.test.js            # tests 70 / pass 70 / fail 0
```

## M4-⑤-1 批次 manifest、金额上限与 `--plan-only`（2026-11-08）

**改动**

- 新增 `scripts/eval-orchestrate-batch.ts`：价格快照（2026-11-08 从官方价格页核对，峰值与 2026-10-27 快照相同：缓存命中输入 $0.006、未命中输入 $0.30、输出 $1.20 / 百万 token；非峰值为一半，上限一律按峰值）、与 `developmentReserveUsd` 同式的批次上限、按 (任务, 重复) 成块且偶数重复反转臂序的执行顺序、可移植的矩阵 digest、`wx` 不覆盖的 manifest。
- `pnpm eval:orchestrate --plan-only [--manifest-out FILE]`：打印矩阵、预算、模型、价格与上限；给出 `--manifest-out` 时冻结 manifest，工作树不干净即拒绝。只接受预注册的 `deepseek/deepseek-flash`。`--execute` 仍被拒绝。

**验证（本步实际输出）**

```text
node dist/scripts/eval-orchestrate.js --plan-only
# providerRequests=0; runs=16; perRunUsd=1.7597; batchUsd=28.1742
# 每 run = 1M × $1.20 × 1.2 + (1M × $0.30 + 16,384 × $1.20)/1M；批次另加 16,384 × $1.20/1M 的探测预留
node dist/scripts/eval-orchestrate.js --validate-only   # passed=true; providerRequests=0; runs=16
pnpm check                     # syntax ok: 263 files
pnpm test                      # tests 671 / pass 641 / fail 0 / 30 platform-skipped
pnpm lint                      # 294 files, no fixes applied
```

## v0.3.1 发布（2026-11-23）

**改动**

- `package.json` 0.3.0 → 0.3.1；README、PROGRESS 与 RECRUITER_WALKTHROUGH 的 Release 链接改为 v0.3.1。
- 安装包相对 v0.3.0 的行为差异只有 `f92fa77`：编排根任务的 `root/start` 校验允许 `budget.fixReserveTokens` 为 0，与 `resolveRootBudget` 一致，其余预算字段仍至少为 1。v0.3.0 之后的评测脚本（ET-1～ET-3、M4-⑤ 付费批次闸门、`pnpm eval:regrade`、`pnpm eval:report-orchestration`）不进入 tarball。

**验证（本步实际输出）**

```text
# 先证红（版本已改为 0.3.1、文档未改）
node --test dist/test/progress-sync.test.js   # 1 fail：Release 链接 3 处仍为 v0.3.0（README 1、PROGRESS 2）
# 改文档后（main 0bff45e 上另跑一遍完整回归）
pnpm check                     # syntax ok: 274 files
pnpm lint                      # 306 files, no fixes applied
pnpm test                      # tests 719 / pass 689 / fail 0 / 30 platform-skipped
# 按 CI 步骤：pnpm pack → 仓库外含空格目录 pnpm add --ignore-scripts
mini-dsh --version             # 0.3.1
mini-dsh --help                # 含 orchestrate run
mini-dsh orchestrate list      # no orchestrations
mini-dsh demo fix              # demo result: PASS
tarball                        # 184 files；dist/src/orchestration/ 34 个；无 test/docs/.env/samples
pnpm audit --prod（安装后）    # No known vulnerabilities found
```

**未包含**

- npm 发布；真实模型四臂付费批次（仍需对该次批次单独授权）。

## v0.3.0 发布（2026-11-08）

**改动**

- `package.json` 0.2.0 → 0.3.0；README、PROGRESS、USAGE、RECRUITER_WALKTHROUGH 与 REQUIREMENTS 的 Release 链接与编排状态改为 v0.3.0。
- CI 仓库外安装 job：安装后的 `--help` 须含 `mini-dsh orchestrate run`，`orchestrate list` 无状态时须输出 `no orchestrations`。
- `test/progress-sync.test.ts`：新增“尚未发版”护栏，并把编排行的识别扩到 `orchestrate` 与里程碑区间。

**验证（本步实际输出）**

```text
# 先证红（版本已改为 0.3.0、文档未改）
node --test dist/test/progress-sync.test.js   # 2 fail：Release 链接 4 处仍为 v0.2.0；“尚未发版”护栏命中 8 行
# 改文档后
node --test dist/test/progress-sync.test.js dist/test/docs-links.test.js   # tests 6 / pass 6 / fail 0
pnpm check                     # syntax ok: 261 files
pnpm test                      # tests 665 / pass 635 / fail 0 / 30 platform-skipped
pnpm lint                      # 292 files, no fixes applied
# 按 CI 步骤：pnpm pack → 仓库外含空格目录 pnpm add --ignore-scripts
mini-dsh --version             # 0.3.0
mini-dsh orchestrate list      # no orchestrations
mini-dsh demo fix              # demo result: PASS
tarball                        # 184 files；dist/src/orchestration/ 34 个；无 test/docs/.env/samples
pnpm audit --prod（安装后）    # No known vulnerabilities found
```

**未包含**

- npm 发布；真实模型四臂付费批次（仍需对该次批次单独授权）。

## 合入 main 与文档同步（2026-11-08）

**改动**

- 分支链按里程碑合入 main：#25（开发文档）、#26（M0）、#27（M1）、#28（M2）、#29（M3）、#30（M4，含本条），均为 merge commit。
- README、PROGRESS、USAGE、RECRUITER_WALKTHROUGH 与 REQUIREMENTS 从“开发分支、待合并”改为“已在 main、尚未发版（v0.2.0 不含）”。
- `test/progress-sync.test.ts` 新增文档漂移护栏：`src/app/orchestrate-cli.ts` 存在时，五份用户文档中提到编排的行不得再写未合入 main。

**验证（本步实际输出）**

```text
# 先证红：只加护栏、未改文档时
node --test dist/test/progress-sync.test.js   # 1 fail：11 行命中（README 4、PROGRESS 2、USAGE 1、RECRUITER_WALKTHROUGH 3、REQUIREMENTS 1）
# 改文档后
node --test dist/test/progress-sync.test.js dist/test/docs-links.test.js   # tests 5 / pass 5 / fail 0
pnpm check                     # syntax ok: 261 files
pnpm test                      # tests 664 / pass 634 / fail 0 / 30 platform-skipped
pnpm lint                      # 292 files, no fixes applied
```

**未包含**

- 新版本 Release；真实模型四臂付费批次（仍需对该次批次单独授权）。

## M1 修复：worktree 清理在 8.3 短路径下失效（2026-11-08）

**现象：** PR CI 的 Windows 作业失败两项。runner 的临时目录是 8.3 短名（`C:\Users\RUNNER~1\…`），`git worktree list` 报告长路径（`C:\Users\runneradmin\…`）；`WorktreeManager.cleanup()` 按字符串前缀比对，没有一个 worktree 被认作本根任务的，`git branch -D` 因分支仍被 worktree 占用而失败。本机用户名没有短名，所以本地一直没暴露。

**改动**

- `src/orchestration/worktrees.ts`：`cleanup()` 比对前把编排目录与 git 报告的路径都经 `fs.realpath` 规范化（不存在时退回 `path.resolve`）。
- `test/orchestration-git.test.ts`：仓库根与 worktree 列表的期望值改为与 `fs.realpath` 比较，而不是与可能为短名的临时路径比较。

**验证（本步实际输出）**

```text
# 把 TMP/TEMP 指向 8.3 别名 %LOCALAPPDATA%\Temp\LONGDI~1 复现
修复前  node --test dist/test/orchestration-git.test.js   # pass 1 / fail 2（与 CI 相同的两项）
修复后  node --test dist/test/orchestration*.test.js      # tests 28 / pass 28 / fail 0
修复后  node --test dist/test/*.test.js（短名 TEMP）       # tests 617 / pass 587 / fail 0 / 30 platform-skipped
pnpm lint                                                # 276 files, no fixes applied
```

## M4-④ 里程碑收尾与文档（2026-11-08）

**改动**

- README 新增“多 Agent 编排（开发分支，待评审合并）”与三个离线演示入口；评测与已知边界补充编排的离线装配与“付费批次未执行”。
- REQUIREMENTS、TASKS、PROGRESS、DECISIONS 同步 M4 离线完成状态；main 尚未合并的边界保持显式。
- `test/fixtures/orchestration/README.md` 记录两套验收（冒烟检查 vs 隐藏验收器）的分工。

**验证（本步实际输出）**

```text
pnpm check                     # syntax ok: 261 files
pnpm test                      # tests 663 / pass 633 / fail 0 / 30 platform-skipped
pnpm lint                      # 292 files, no warnings
pnpm demo:orchestrate-single   # PASS；scripted requests=3；planner requests=1；隐藏验收 1/1
pnpm demo:orchestrate-parallel # PASS；scripted requests=7；planner requests=1；隐藏验收 3/3
pnpm demo:orchestrate-crash    # PASS；scripted requests=6
pnpm eval:orchestrate --validate-only
# mode=validate-only; providerRequests=0; runs=16; passed=true; 初始态全部拒收、参考态全部通过; paidBatch.executed=false
```

**未包含**

- 真实模型四臂批次、费用上限与结果（需对该次批次单独授权）；D′ 与冲突/负对照任务集的预注册。
- 30 项 platform-skipped 仍由 CI 的 Linux isolation 作业覆盖，不声称本机通过。

## M4-③ 离线评测执行器（2026-11-08）

**改动**

- 新增 `scripts/eval-orchestrate.ts` 与 `pnpm eval:orchestrate`：四臂矩阵装配（S / D / R / R-serial）、公平性机械校验、`--validate-only` 的夹具正反例与零 provider 请求校验。
- `--execute` 被显式拒绝：本步未接线真实模型批次；付费批次需按 §14.4 单独授权，结果另成证据提交。
- D′（关闭治理）与 §14.3 的“冲突型/负对照”任务类别列为未装配，输出中带原因，不默认视为已覆盖。

**验证**

```text
pnpm typecheck                 # 通过
pnpm build                     # 通过
pnpm lint                      # 292 files, no warnings
node --test dist/test/eval-orchestrate.test.js
# tests 5 / pass 5 / fail 0
pnpm eval:orchestrate --validate-only
# mode=validate-only; providerRequests=0; runs=16; task 2; 初始态全部拒收、参考态全部通过
```

**测试覆盖**

- 矩阵 = 2 个夹具 × 4 臂 × 2 次重复 = 16；同一任务的预算/验收器/目标逐字一致；R 与 R-serial 只差 `maxWorkers` 且共享计划；S/D 不接收编排计划，D 的 delegation 为 read-only。
- 篡改预算、worker 数或删掉一整臂都会使 `validateRunMatrix` 失败。
- `--validate-only` 运行隐藏验收器的正反例（初始拒收、参考通过），provider 请求为 0，付费批次标记为未执行。
- `--execute`、无参数与未知参数均被拒绝；环境变量模型名可进入装配清单。
- 哨兵适配器一旦被调用就抛错并计数，防止离线装配悄悄接入 provider。

**未包含**

- 真实模型批次与费用上限（需单独授权）；S/D 的执行适配器接线；D′ 与冲突/负对照任务集（随授权批次预注册）。

## M4-② 单/并行演示（2026-11-08）

**改动**

- 新增 `scripts/demo-orchestrate.ts` 与 `demo:orchestrate-single`、`demo:orchestrate-parallel`：脚本模型 + 真实 git，不配置 provider、不发起付费请求。
- `single`：只读 planner 判定 `single`，一个 worker 完成 repair；报告打印 planner 请求/用量。
- `parallel`：planner 生成两波次计划；第一波两个 worker 的区间重叠，第二波 `st-3` 在整合 head 上读取前两个包的真实实现；报告打印两次整合与三条验收命令。
- 两个演示最后都在整合 worktree 上运行隐藏验收器，且断言用户工作树 HEAD/状态不变。

**验证**

```text
pnpm typecheck                 # 通过
pnpm build                     # 通过
pnpm lint                      # 290 files, no warnings
pnpm demo:orchestrate-single   # PASS；scripted requests=3；planner requests=1；用户工作树不变
pnpm demo:orchestrate-parallel # PASS；scripted requests=7；planner requests=1；两波次整合；用户工作树不变
```

**测试覆盖**

- `single`：`plan.source=model`、`mode=single`、一个 attempt、整合 applied=st-1、验收 exit 0、隐藏验收 1/1。
- `parallel`：`waves=[[st-1,st-2],[st-3]]`、波次一区间重叠、三次 applied、`st-3` worktree 可见依赖实现、隐藏验收 3/3、验收三条均 exit 0。
- 两个演示均断言用户工作树 `HEAD` 与 `status --porcelain` 不变。

**未包含**

- 真实模型版本（需单独授权后再录制）；冲突演示（M3 的崩溃演示与 e2e 已覆盖冲突处置）。

## M4-① 组合夹具与验收器（2026-11-08）

**改动**

- 新增 `test/fixtures/orchestration/`：`parallel-composite`（normalize + dedupe 并行，report 依赖前两者进入第二波次）与 `single-repair`（复用 repair 的单根因任务）。
- 组合夹具的材料化、计划生成、隐藏验收器执行与正反例校验集中在 `scripts/orchestration-fixtures.ts`；`report` 的参考解与隐藏验收器为本步新增。
- 两套验收的分工与理由见 [DECISIONS.md](DECISIONS.md) 的 M4-①：计划验收命令只跑工作区内冒烟检查，隐藏验收器在整合结果上独立运行并作为最终结论。

**验证**

```text
pnpm typecheck                 # 通过
pnpm build                     # 通过
pnpm lint                      # 289 files, no warnings
node --test dist/test/orchestration-fixtures.test.js
# tests 4 / pass 4 / fail 0
```

**测试覆盖**

- 两份夹具的初始态均被隐藏验收器拒绝，参考态全部通过。
- `parallel-composite` 计划分层为 `[[st-1, st-2], [st-3]]`、判定 `parallel`；隐藏验收器位于工作区之外，工作区不含 `report` 的实现。
- `single-repair` 判定 `single`，保留项目规则与公开检查，初始态隐藏验收失败。
- 所有计划验收命令均为工作区内相对路径（宿主在整合 worktree 中运行）。

**未包含**

- 演示脚本与评测执行器（M4-②/③）；真实模型批次需要单独授权（M4 付费边界）。

## M3-⑤ 崩溃演示（2026-11-07）

**改动**

- 新增 `scripts/demo-orchestrate-crash.ts` 与 `pnpm demo:orchestrate-crash`：临时 git 仓库 + 脚本模型，不配置 provider、不发起付费请求。
- 演示序列：两个并行子任务中 st-1 完成、st-2 先执行 Bash 后停在未返回的 provider 调用；`after-worker-run` 注入崩溃。随后不带确认的 `resume` 因崩溃未知用量停在 `needs_human`；带 `--accept-unknown-usage` 后采用 st-1、为 st-2 生成 `unknown_side_effects`；带 `--retry st-2` 完成第二 epoch、整合与验收。
- 断言：崩溃前无 `root/finish`；st-1 采用时 provider 调用数不增加；最终 `completed`；用户工作树 HEAD/状态不变。

**验证**

```text
pnpm typecheck                 # 通过
pnpm check                     # syntax ok: 256 files
pnpm lint                      # 287 files, no warnings
pnpm demo:orchestrate-crash    # PASS；scripted provider requests=6；user worktree unchanged
pnpm test                      # tests 654 / pass 624 / fail 0 / 30 platform-skipped
```

**未包含**

- 演示只覆盖一个指定的崩溃点；§8.4 其余窗口由 `test/orchestration-recovery.test.ts` 覆盖。演示使用脚本模型与合成 usage，不代表模型能力或真实账单。

## M3-③ attempt 与整合恢复（2026-11-07）

**改动**

- 新增 `src/orchestration/faults.ts`：命名检查点抛出 `SimulatedCrash`，只在测试/演示注入；`integrator.applyAttempt` 与 `verifier` 接受故障钩子，可分别制造“cherry-pick 成功但未记 applied”与“验收已跑但未记证据”的窗口。
- 新增 `src/orchestration/recovery.ts`：
  - 只读解析 worker 会话的已确认前缀，判断 run 是否 completed、是否有 `status=unknown` 的工具结果或已开始未收尾的 Bash。
  - `recoverOpenIntegration`：中止残留 cherry-pick，回到 `integration/started` 记录的基线，按 `applied` 重放，再写 `integration/finished`。
  - `reconcileAttempts`：completed run 优先用带 trailer 的提交采用；否则从 worktree 收集提交；不可采用时记 `interrupted`；未知副作用生成 `unknown_side_effects` 人工请求，无未知副作用且未达上限时自动重试。已有人工决定（retry/abandon）优先，不重复询问。
  - `resolvePendingHumans` 把 `resume --retry/--skip` 映射为 `human/resolved`；`blockingUnknownUsage` 区分崩溃/无 usage 与取消。
- `resumeOrchestrate`：打开既有编排日志与账本；补做未记录的计划；未知用量未确认时停在 `needs_human`；恢复整合与 attempt 后从当前波次继续；只在同一 head/tree 上缺少证据时运行验收命令；已有 `root/finish` 时直接返回。
- CLI 增加 `orchestrate resume <rootId> [--accept-unknown-usage] [--retry]... [--skip]... [--plan] [审批选项]`；两级 Ctrl-C 同样适用；输出 pending 请求与建议命令。`root/start` 持久化 `verifyCommands`/`prepareCommand` 供恢复使用。
- 编排器在崩溃注入时 `markCrashed()` 再 abort 兄弟 worker；被中止的 sibling 记 `interrupted + unknownSideEffects`，日志关闭前等待全部 worker 收尾。

**验证**

```text
pnpm typecheck                 # 通过
pnpm build                     # 通过
node --test dist/test/orchestration-recovery.test.js dist/test/orchestration-e2e.test.js
# recovery 7 / pass 7；e2e 13 / pass 13（含 resume 参数解析）
```

**测试覆盖**

- `after-worker-run` 崩溃：resume 采用 completed run 的 worktree 改动，provider 调用数不变，只有一个 attempt/worktree，整合与验收完成。
- `after-cherry-pick` / `after-integration-started`：从记录基线重置并关闭旧整合，已成功 attempt 在新周期重新应用。
- `after-attempt-planned`：resume 原地启动既有 planned attempt，不新建 attempt/worktree。
- `after-verify-command`：无证据时重跑验收命令，只记录一条 exit 0 证据。
- 两个 worker 中一个崩溃、一个在途：在途调用记 `unknown(cause=crash)`；未确认时 `needs_human`；确认后中断 sibling 产生人工请求；`--retry st-2` 完成根任务，采用 st-1 不增加 provider 调用。
- 编排日志尾部半行：`resume` 明确拒绝且不改写日志，需按既有规则显式隔离。

**未包含**

- 真实进程崩溃（测试用故障注入模拟）；已开始的 Bash 在仓库外的影响仍需人工核实。
- 价格表与费用上限；`maxUsd` 仍只做配置校验。

## M3-④ 账本恢复与 429 冷却（2026-11-07）

**改动**

- `group/usage-unknown` 的 `cause` 进入根组状态：`cancel` 不中止组、不阻断后续派发；`crash`/`no_usage` 保持 M0 的保守规则。`acceptUnknownUsage()` 在人工确认后允许继续，未知量仍按预留额计入总量。
- `openJournal` 恢复时把 `reserved` 释放、`dispatched` 记为 `unknown(cause=crash)`；恢复流程可据此要求确认。
- 429：根组记录共享冷却 `max(retryAfterMs, 2s)`，下一次派发在准入后等待；被 429 明确拒绝的预留释放而不计费，Loop 的退避重试得以继续。编排器的进程内崩溃注入在 abort 兄弟 worker 前调用 `markCrashed()`，使被中止的在途调用按 crash 记账。
- `snapshot()` 增加 `blockingUnknown`、`acceptedUnknown`、`cooldownUntil`；`stopReason`/`#check` 只对未被确认的 blocking unknown 报错。

**验证**

```text
pnpm typecheck                 # 通过
pnpm build                     # 通过
node --test dist/test/orchestration-ledger.test.js dist/test/task-group-budget.test.js
# tests 16 / pass 16 / fail 0
```

**测试覆盖**

- `cancel` 未知后仍可预留；`crash` 未知拒绝继续，`acceptUnknownUsage()` 后恢复；折叠日志保留各自 cause。
- 429 释放预留（`requests=0`），冷却为 `max(retryAfterMs, 2s)`，下一次派发等待 2000 ms 后成功结算。

**未包含**

- 持久化冷却截止时间（进程内共享即可）；429 之外的 provider 错误仍按 M0 的未知规则处理。

## M3-② 两级停止语义（2026-11-07）

**改动**

- 新增 `StopController`：第一次 `dispatchSignal` 只写 `control/stop(dispatch)`，不再启动新 attempt；第二次 `signal` 或 wall 截止写 `control/stop(running)`、中止运行中 run，并在整合前退出。
- 编排器按日志而不是本地结果收集本波次的成功 attempt，使停止派发后仍能整合已完成部分并运行验收；停止运行中不打开整合、不复用旧验收证据。
- CLI `orchestrate run` 注册 SIGINT：第一次提示并停止派发，第二次中止运行中；退出时移除监听。
- `root/start` 增加可选的 `verifyCommands` 与 `prepareCommand`，为 M3-③ 的 `resume` 重建命令上下文。
- 并发池改为等待全部 worker 收尾后再抛出失败，崩溃时兄弟 worker 先收到中止，避免编排日志关闭后继续写入。

**验证**

```text
pnpm typecheck                 # 通过
pnpm build                     # 通过
node --test dist/test/orchestration-stop.test.js dist/test/orchestration-e2e.test.js
# stop tests 3 / pass 3；既有 e2e 13 项保持通过
```

**测试覆盖**

- 两子任务同波次、`maxWorkers=1`：第一次 Ctrl-C 在 st-1 运行时触发，st-1 完成并整合、st-2 记 `skipped`，验收 exit 0，根任务 `partial`，用户工作树不变。
- 第二次 Ctrl-C：st-1 记 `cancelled`，无整合、无验收，`control/stop(running)` 落盘，根任务 `cancelled` 并写 `root/finish`。
- 可控时钟越过 wall 截止：看门狗写 `control/stop(running)`、中止运行中 attempt，根任务 `cancelled`。

**未包含**

- 崩溃后的恢复与 `resume`（M3-③）；恢复窗口的失败注入。

## M3-① 状态折叠的迟到/过期/重复规则（2026-11-07）

**改动**

- `attempt/finished` 新增可选 `unknownSideEffects`：仅在 `interrupted` 结局上允许为真，表示会话中出现过 `status=unknown` 的工具结果或已开始但未收尾的 Bash。状态折叠把它保留到 `AttemptState`。
- `group/usage-unknown` 新增可选 `cause`（`crash`/`cancel`/`no_usage`），折叠后写入 `LedgerReservation.cause`；旧日志缺省按 `no_usage`。会话日志与编排日志的校验同时接受该可选字段。
- `attempt/late` 新增可选 `epoch`：只接受已终结 attempt，且 epoch 必须与对应 attempt 一致；迟到结果仍只记录、不改变状态或账本（I10）。

**验证**

```text
pnpm typecheck                 # 通过
pnpm build                     # 通过
node --test dist/test/orchestration-state.test.js dist/test/orchestration-ledger.test.js dist/test/task-group-budget.test.js
# tests 21 / pass 21 / fail 0
```

**测试覆盖**

- 中断 attempt 的 `unknownSideEffects` 与未知预留的 `cause=crash` 在折叠后仍可读；同 epoch 的迟到结果被接受且不改变状态，错误 epoch 被拒绝。

## M2-⑤ 多 attempt 整合与冲突处置（2026-11-07）

**改动**

- 冲突不再立即终止整合：`integration/conflict` 只记录冲突并把根任务置为 `needs_human`，整合周期保持开启；人工决定后继续应用同波次剩余 attempt，最后写 `integration/finished`。状态折叠允许带冲突记录的整合完成，并在 `human/resolved` 且无其他未决请求时恢复根状态。
- 编排器新增 `decide` 钩子与 `conflictOptions`：`rerun-serially` 以当前整合 head 为基线创建 epoch+1 的新 attempt（新 worktree/会话，受 `maxAttemptsPerSubtask` 限制），`skip-subtask` 保持该子任务未整合，`abort` 写 `control/stop` 并以 `cancelled` 收尾。无决定或无效决定时停在 `needs_human`，不写 `root/finish`。
- 最终验收只运行已整合子任务的验收命令与根级 `--verify`；被跳过的子任务不参与。根状态：全部子任务整合且验收通过为 `completed`；至少一个整合且验收通过为 `partial`；验收失败为 `failed`。
- CLI 在交互终端询问冲突处置；非交互运行保留 `needs_human` 现场并提示 `resume` 属 M3。`inspect` 显示每个波次的整合、applied/conflicts、计划来源与审批统计。

**验证**

```text
pnpm typecheck                 # 通过
pnpm build                     # 通过
node --test dist/test/orchestration-e2e.test.js dist/test/orchestration-worker.test.js
# tests 24 / pass 24 / fail 0（含既有 M1/M2-④ 用例）
```

**测试覆盖**

- 真实 git 的文件/目录冲突（`blocked` 文件与 `blocked/x.txt`；按写集定义两者不相交）：并行两个 worker 都成功，第二波次 cherry-pick 冲突并写 `human/requested(conflict)`；选择 `skip-subtask` 后整合完成、验收 exit 0、根任务 `partial`，用户工作树不变。
- 选择 `abort`：根任务 `cancelled`、`control/stop` 落盘、整合保持 `started` 供检查、没有验收证据。
- 无决定：根任务 `needs_human`、请求保持 pending、无 `root/finish`。
- 选择 `rerun-serially`：新建 epoch=2 的 attempt，baseCommit 等于当前整合 head；该重跑因目标路径不可写以 `no_changes` 结束，根任务仍为 `partial`（重跑失败不会伪造成整合）。
- `conflictOptions` 在 attempt 上限处移除串行重跑；`inspect` 文本可渲染多波次整合。

**未包含**

- 整合修复 attempt（核心扩展）；`resume` 与崩溃窗口（M3）。串行重跑在重跑仍失败时不会再次询问，根任务最多 `partial`/`failed`。

## M2-④ 并行波次调度（2026-11-07）

**改动**

- 重写 `src/orchestration/orchestrator.ts`：计划文件或只读 planner 二选一；按 `plan/decision` 的波次执行，`parallel` 模式用并发池（上限 `maxWorkers`），`single` 模式逐个执行；每个 attempt 独立 worktree/分支/会话；依赖子任务的 commit、changedFiles 与摘要进入 worker 的 `task.assign`；波次 attempt 以当前整合 head 为基线。
- `src/orchestration/integrator.ts` 拆出 `openIntegration`/`applyAttempt`/`finishIntegration`；`WorktreeManager.ensureIntegration` 跨波次复用同一整合分支（首次从基线创建，之后从既有 head 继续）。`git.ts` 增加 `worktreeCheckout`。
- 状态折叠保留 `integrations[]` 历史：每个波次一个整合周期，`completed` 判定使用全部周期的 applied 并集；最终验收只绑定最后一个周期的 tree。
- 波次预算 = `min(worker 上限, 根余额 ÷ 本波次待启动 attempt 数)`；依赖未整合的子任务写 `planned → finished(skipped)`，不启动 worker。
- `TaskGroupPolicy` 新增 `maxInFlightRequests`（0 = 不限制，保持会话委派既有行为）；根组设置为 `maxWorkers + 1`，准入时统计 `reserved` 与 `dispatched`，避免并发 dispatch 同时越界。
- CLI：`--plan` 改为可选，省略时由 planner 生成；审批提示标注 attempt 与写集。
- 冲突仍按 M1 行为停在 `needs_human`；三选一处置在 M2-⑤。

**验证**

```text
pnpm typecheck                 # 通过
pnpm build                     # 通过
node --test dist/test/orchestration-e2e.test.js dist/test/orchestration-ledger.test.js \
  dist/test/orchestration-state.test.js dist/test/orchestration-git.test.js
# pass：既有 14 项 + 并行/单模式/planner 端到端 3 项，全部通过
```

**测试覆盖**

- 三子任务组合计划（真实 git + 脚本模型）：两波次 `[[st-1, st-2], [st-3]]`；第一波两个 attempt 的 started/finished 时间区间重叠；第二波 worker 的 worktree 中能看到依赖产物；两次整合共应用 3 个 attempt；验收命令只在最终 tree 上运行一次且 exit 0；用户工作树 HEAD/内容/状态不变。
- `single` 模式按声明顺序逐个执行，区间不重叠。
- 省略 `--plan` 时 planner 会话被记录为 `plan.source=model` 且日志可被 `inspectSession` 完整读取。
- 根账本在途上限：`reserved` 与 `dispatched` 都占名额，结清后释放。
- 既有 M1 单 attempt、无改动、写集越界、预算停止、脏工作树、状态折叠与 git 测试全部保持通过。

**未包含**

- 冲突三选一（`rerun-serially`/`skip-subtask`/`abort`）与 `partial` 终态（M2-⑤）；`resume`（M3）；整合修复 attempt（核心扩展）。

## M2-③ 审批 FIFO 队列（2026-11-07）

**改动**

- 新增 `src/orchestration/approval-broker.ts`：单一 FIFO 队列、一次只显示一条；`write_file`/`edit_file` 按 `writes` 策略自动批准，Bash 按 `bash` 策略询问，未知工具一律询问；每条请求从**显示时**开始计时；`cancelAttempt` 立即拒绝该 attempt 的队列请求并中止正在显示的请求；`close` 拒绝全部剩余请求。
- 新增审计事件 `approval/requested`（requestId、attemptId、tool、summaryHash、writeSet）与 `approval/resolved`（allowed、source: auto/user/timeout/cancelled）；只追加、不参与恢复，审计写入失败不影响工具收到的决定。
- 编排器接入 broker：M1 单 attempt 路径改为统一走队列；worker 的 `approvalTimeoutMs = perRequestTimeoutMs × (maxWorkers + 1)`，避免在队列中等待时先触发 worker 自身的审批超时。
- `inspect` 增加审批统计（total/pending/auto/user/timeout/cancelled/denied）。

**验证**

```text
pnpm typecheck                 # 通过
pnpm build                     # 通过
node --test dist/test/orchestration-approval.test.js dist/test/orchestration-e2e.test.js
# tests 11 / pass 11 / fail 0
```

**测试覆盖**

- 三个并发 Bash 审批的显示顺序严格为 FIFO，峰值并发为 1；每个决定都对应一条审计。
- D8 策略：写入自动批准且不提示；Bash 提示；`writes: ask` 时编辑需人工且被拒绝时返回 false；未知工具默认询问。
- 显示超时（20 ms）返回 false 且审计来源为 `timeout`；取消 attempt 使活动与排队请求都返回 false；关闭通道把剩余请求标为 `cancelled`。
- M1 端到端行为不变：写入自动批准的审计事件进入编排日志，状态折叠与 `inspect` 正常。

**未包含**

- 终端显示（CLI 接线在 M2-④）；审批等待计入主动执行时间的口径仍由现有 run 预算维持。

## M2-② 只读 planner（2026-11-07）

**改动**

- `src/core/agent-capabilities.ts` 新增 `planner` 角色：与 `analyst` 同档位，使用 `READ_ONLY_TOOLS`，不注册 Bash、写工具、MCP 或委派。
- 新增 `src/orchestration/planner.ts`：在基线快照 worktree 上装配只读 Harness，会话目录为 `sessions/planner/<sessionId>`；计划 JSON 从最后一个代码块或整段文本解析，结构错误时在同一会话追加一次纠正消息；连续两次无效抛出带校验错误的异常。
- planner 的 `parentTaskGroup` 接入根账本；预算由调用方按 `plannerShare` 分配（编排器接线见 M2-④）。

**验证**

```text
pnpm typecheck                 # 通过
pnpm build                     # 通过
node --test dist/test/orchestration-planner.test.js dist/test/agent-capabilities.test.js
# tests 7 / pass 7 / fail 0
```

**测试覆盖**

- `planner` 与 `analyst`/`test_designer`/`reviewer` 一样只注册读工具，能力清单角色为 `planner`。
- 脚本模型首次返回非计划、第二次返回合法计划：计划被接受；会话日志由 `inspectSession` 完整读取，meta 记录 `rootId` 与 `planner: true`。
- 连续两次无效：以 `invalid plan twice` 失败；解析器接受围栏与裸 JSON，并拒绝错误版本。

**未包含**

- 编排入口在缺少 `--plan` 时调用 planner、`plannerShare` 的实际预算分配与 CLI 文案（M2-④）。

## M2-① 计划校验与判定（2026-11-07）

**改动**

- 新增 `src/orchestration/plan.ts`：计划结构校验（复用 `planInputError`）、写集重复与保护路径（`.git/`、`.mini-dsh/`、可配置项）、Kahn 拓扑分层与环检测、同波次写集两两相交检查（文件精确、目录前缀、Windows 大小写）、验收命令经 `SandboxRuntime.inspectCommand` 形状检查、`single`/`parallel` 判定与理由。
- 跨波次写集允许重叠：后一波次的 attempt 以整合 head 为基线，能看到前一波次的已整合结果。

**验证**

```text
pnpm typecheck                 # 通过
pnpm build                     # 通过
node --test dist/test/orchestration-plan.test.js
# tests 7 / pass 7 / fail 0
```

**测试覆盖**

- 三子任务 DAG 分层为 `[[st-1, st-2], [st-3]]` 并判定 `parallel`；依赖深度而非声明顺序决定波次。
- 环、同波次文件/目录前缀相交、重复写集条目、保护路径均被拒绝；跨波次重叠允许。
- 验收命令形状拒绝（注入闸门与真实 `SandboxRuntime`）；`auto`/`single`/`parallel` 判定与强制并行拒绝。
- `maxSubtasks` 与结构错误有界。

**未包含**

- planner、审批队列、波次调度与冲突处置（M2-②—⑤）。

## M1-④ 单 attempt 编排闭环与 CLI（2026-11-07）

**改动**

- 新增 `src/orchestration/worker.ts`：worker Harness 装配（独立 root/worktree/会话、`parentTaskGroup`、只读之外唯一的可写角色、无委派工具、显式 `autoApprove: false`）、`task.assign` 渲染、有界 worker 报告解析（8 KiB 正文 / 2 KiB 摘要）。
- 新增 `src/orchestration/integrator.ts`：写集覆盖判断（文件精确匹配、目录前缀、Windows 大小写）、宿主提交与 attempt trailer、worker 自行提交时软回基线后重新提交、按计划顺序 cherry-pick 与冲突中止。
- 新增 `src/orchestration/verifier.ts`：在整合 worktree 运行验收命令，日志落内容寻址制品，事件绑定整合 head/tree。
- 新增 `src/orchestration/orchestrator.ts`：根预算解析与 `TaskGroupBudgetCoordinator` 接入、单 attempt 调度、失败分类、整合、复验、报告与 `root/finish`。
- 新增 `src/orchestration/inspect.ts` 与 `src/app/orchestrate-cli.ts`；`src/index.ts` 增加 `orchestrate` 子命令（run/inspect/list/cleanup）；更新 `--help`。
- D8 落地为编排入口的审批函数：文件写入默认自动、Bash 默认询问，`--approve-writes ask` / `--approve-bash auto` 可调；单 Agent CLI 未改。

**验证**

```text
pnpm typecheck                 # 通过
pnpm build                     # 通过
node --test dist/test/orchestration-e2e.test.js dist/test/orchestration-worker.test.js dist/test/orchestration-integrator.test.js
# tests 11 / pass 11 / fail 0
```

**测试覆盖**

- 离线端到端（脚本模型 + 真实 git）：worker 在 worktree 写入、宿主提交（带 trailer）、cherry-pick 整合、验收 exit 0、`root/finish(completed)`；用户工作树 HEAD/内容/状态不变；worker 会话日志由现有 `inspectSession` 完整读取（`integrity.complete`）。
- `no_changes`、写集越界、根预算在第二次 provider 请求前停止、脏工作树在创建任何编排状态前拒绝。
- worker 报告无效/超长/`needs_input`；写集文件与目录前缀；CLI 参数接受与拒绝。
- worker 绕过提示自行提交时，宿主软回基线并生成单一带 trailer 提交。

**未包含**

- 并行波次、planner、审批队列、冲突处置（M2）；`resume`、崩溃窗口与 unknown 用量确认（M3）；演示与评测（M4）。
- `plannerShare`、`fixReserveTokens`、`maxInFlightRequests` 已进入配置与契约，但 M1 尚未执行对应准入逻辑（随 planner/修复/并发上限在 M2/M4 落地）。

## M1-③ git 与 worktree 管理（2026-11-07）

**改动**

- 新增 `src/orchestration/git.ts`：有界 git 调用（超时、输出上限、错误形状）；仓库根、HEAD/tree、porcelain 状态、worktree 增删与列举、暂存、按基线列出改动、宿主提交（`-c` 临时身份、`--no-verify`、attempt trailer）、按 trailer 查提交、cherry-pick 与冲突状态/中止、分支列举与命名空间内删除。
- 新增 `src/orchestration/worktrees.ts`：目录布局、`mini-dsh/<root8>/<subtask>-<epoch>` 与整合分支命名、脏工作树拒绝/`--allow-dirty`、base 快照、attempt/整合 worktree、prepare 命令（10 分钟默认超时）、只清理本根任务 worktree 与命名空间分支。
- cherry-pick 与宿主提交使用同一临时身份：临时 HOME 下没有用户 `user.email`，否则整合提交会失败。

**验证**

```text
pnpm typecheck                 # 通过
pnpm build                     # 通过
node --test dist/test/orchestration-git.test.js
# tests 3 / pass 3 / fail 0
```

**测试覆盖**

- 仓库识别、tree SHA、干净/脏状态与 `--allow-dirty`。
- base 快照 detached；attempt worktree 与分支；重复分支拒绝；暂存后按基线列出改动；宿主提交与 trailer 查询。
- cherry-pick 成功、冲突检测与中止回到整合 head；清理后 worktree/分支消失，用户工作树内容与状态不变。
- prepare 在 worktree 内运行；失败命令带 stderr 阻止该 attempt。

**未包含**

- worker 执行、宿主整合编排与 CLI（M1-④）；冲突的人工处置与串行重跑（M2）。

## M1-② 编排存储、状态折叠与根账本日志（2026-11-07）

**改动**

- 新增 `src/orchestration/contracts.ts`：根任务、计划、attempt、整合、验收、人工请求与 `group/*` 预算事件的日志信封。
- 新增 `src/orchestration/validation.ts`：事件信封/负载运行时校验、计划结构校验、日志解码；未知类型与未知版本拒绝。
- 新增 `src/orchestration/store.ts`：`OrchestrationStore`（`writer.lock`、逐条 fsync、`seq` 严格递增、尾部半行拒绝与 `quarantineTail`）。
- 新增 `src/orchestration/state.ts`：`foldOrchestration` 纯函数、合法迁移检查、根任务终态约束、按来源统计的账目。
- 新增 `src/orchestration/group-journal.ts`：`OrchestrationGroupJournal` 把 M0 协调器的 `group/*` 事件写入编排日志。
- 新增 `docs/superagent/{REQUIREMENTS,DECISIONS,TASKS,CHANGES}.md`，记录 D8 审批策略与本里程碑实现决策。

**验证**

```text
pnpm typecheck                 # 通过
pnpm build                     # 通过
node --test dist/test/orchestration-store.test.js dist/test/orchestration-state.test.js dist/test/orchestration-ledger.test.js
# tests 14 / pass 14 / fail 0
```

**测试覆盖**

- 存储：落盘与重开续号、第二个写入者被拒、非法负载不落盘且不封存、并发追加序号唯一、半行拒绝与显式隔离。
- 状态：完整单 attempt 生命周期、非法迁移、迟到结果、`group/*` 账目与来源统计、`completed`/`partial` 终态约束、混合根任务与未知事件。
- 账本：预留-派发-结算写入编排日志、重开时释放未派发预留并把已派发转未知、并发准入不超额、注入时钟的 wall 截止。

**未包含**

- 审批队列（M2）；未来日志版本的只读兼容（M3）；git/worktree 与 worker 执行（M1-③/④）。
