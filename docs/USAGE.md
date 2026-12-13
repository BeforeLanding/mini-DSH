# 使用指南

[返回项目介绍](../README.md) · [文档索引](README.md)

本文补充日常 CLI 命令、预算与恢复、配置来源、日志检查和本地安装。首次使用见 [运行](../README.md#运行)。下文仓库命令均从仓库根目录执行，命令行示例使用 PowerShell。

## CLI 命令

直接输入自然语言开始任务；以斜杠开头的命令用于管理会话：

- 查看能力：`/tools` 列出工具，`/models` 列出模型，`/model provider/model` 切换模型。
- 查看结果：`/changes [fileOffset]` 查看文件工具变更；`/diff [fileOffset] [byteOffset]` 查看 diff；`/report [fileOffset] [verificationOffset] [byteOffset]` 查看检查证据。按输出中的续读提示翻页。
- 查看过程：`/trace [requestOffset] [byteOffset]` 查看请求摘要，`/history` 查看原始事件，`/prompt` 查看系统提示。
- 管理预算：`/budget` 查看当前额度与用量，`/budget {"maxModelRequests":8}` 修改配置；`/continue` 尝试继续已停止任务。
- 管理上下文：`/compact` 请求压缩当前任务历史，可能调用真实模型；`/reset` 清除可见历史，保留 session ID 和原始 JSONL，并在下次组装时刷新冻结快照。
- 运行或审批期间按 Esc 取消；`/exit` 退出。

默认写文件、编辑文件和执行 Bash 都会询问 `Allow this? [Y/n]`，空回车或 `y` / `yes` 同意。审批等待不计入主动执行时间，另有审批超时。`MINI_DSH_AUTO_APPROVE=1` 可为受信任环境启用自动批准。

`/changes` 和 `/diff` 只覆盖文件工具记录的修改，Bash 或外部程序修改须结合 Git 检查。`/report` 区分检查通过、失败、过期和未知；它的 `acceptance` 始终为 `not_asserted`，命令退出 0 与任务结束均不自动证明任务验收。

## 预算与继续任务

默认每段运行最多 64 次模型请求、128 次工具调用、10 分钟主动执行时间和累计 2M token，输入目标 65,536 token。用 `MINI_DSH_BUDGET` JSON 或 CLI `/budget` 调整；当前有效配置和停止原因以 `/budget` 为准。token 估算不构成供应商计费硬上限。

预算停止后可用 `/continue` 开始同一任务的新一段运行，保留已有事件与任务累计用量。已完成工具不会重新执行；已完成任务不能继续，`context_overflow` 需先调整上下文配置。工具结果为 `unknown` 时须人工核验副作用，自动续跑会拒绝。

### 长单任务的可选组件

以下预算键默认关闭，可写进 `MINI_DSH_BUDGET` 或 `/budget` 打开。它们为 SWE 类“一个任务、很多步”的长轨迹设计，只在 [SWE-bench 实验](SWE-BENCH-RESULTS.md) 中与真实模型一起验证过；日常 CLI 是否受益未测。

- `observationWindow` / `observationStep`：当前任务只保留最近 N 条工具结果正文，更早的换成带事件号的短桩，可用 `read_history` 回读；原始事件不变。遮蔽会改写前缀，缓存命中率会下降。
- `budgetNotices`：累计 token 越过 50% / 75% / 90% 时各写一条 `[harness budget]` 提示；宿主确认工作区尚无改动时，从 35% 起改为提醒先动手修改。
- `completionChecks`：模型想结束时，若工作区无改动、留有临时脚本、有改动但尚未复核，或最后一次编辑后没跑过命令，各提醒一次（`[harness check:…]`）。需要工作区是 git 仓库。

例如：`MINI_DSH_BUDGET={"observationWindow":6,"budgetNotices":true,"completionChecks":true}`。提示以 user/message 事件落盘，可从日志复算。

## 保存与恢复会话

默认会话日志位于用户主目录 `.mini-dsh/sessions/<session-id>/events.jsonl`，工具结果位于工作区 `.mini-dsh/tool-results`。启动时会打印 session ID；可分别用 `MINI_DSH_SESSION_DIR` 与 `MINI_DSH_WORKSPACE` 指定存储位置和工作区。

退出后可在相同工作区恢复已有会话。PowerShell：

```powershell
$env:MINI_DSH_SESSION_ID = '<启动时打印的 session-id>'
node dist/src/index.js
# 结束后取消本终端的恢复设置，下次即可创建新会话
Remove-Item Env:MINI_DSH_SESSION_ID
```

bash 中变量只作用于这一条命令，结束后无需取消：

```bash
MINI_DSH_SESSION_ID='<启动时打印的 session-id>' node dist/src/index.js
```

恢复重建事件状态，不恢复文件系统快照，也不重跑未知工具。若崩溃留下写锁，先用 `pnpm session:lock <session-id>` 查看锁体、进程探针和日志尾部；只有人工确认旧进程与副作用后，才使用输出提示的 token 显式解除。不要直接删除日志或凭 PID 自动解锁。

## 工作区、密钥与 MCP

`.env` 只从启动时的当前目录读取，已有环境变量优先；安装包不带 `.env`。从仓库启动时，可在 `.env` 填写 `DEEPSEEK_API_KEY`，并用 `MINI_DSH_WORKSPACE` 指向其他项目的绝对路径。`MINI_DSH_PROJECT_DIRECTORY` 只选择初始规则上下文，不改变文件/Bash 工作目录。

当前内置 DeepSeek 模型适配器；模型名用 `MINI_DSH_MODEL` 配置，示例文件选择 `deepseek/deepseek-v4-flash`。`DEEPSEEK_THINKING` 原样作为请求的 `thinking.type` 发送，取 `enabled`（默认）或 `disabled`；关闭后模型不返回推理内容，CLI 也不显示 `[Thinking]` 段。模型列表以 `/models` 为准；更换 provider 需要接入适配器。

MCP 默认不加载 server。用户配置位于 `~/.mini-dsh/mcp.json`，可用 `--mcp-config <path>` 或 `MINI_DSH_MCP_CONFIG` 指定；不自动加载工作区中的 `mcp.json`。`MINI_DSH_MCP=0` 可禁用。stdio server 使用收紧的环境继承与独立临时 HOME，仍能访问当前用户可读的文件；显式配置表示信任该进程。


## 只读检查会话日志

已有 `events.jsonl` 可在无 API key、无模型请求时查看。`inspect` 不恢复会话、不获取写锁，也不执行日志里的命令或工具；路径可以位于含空格的目录。PowerShell：

```powershell
$log = Join-Path $env:USERPROFILE '.mini-dsh\sessions\<session-id>\events.jsonl'
node dist/src/index.js inspect $log
node dist/src/index.js inspect $log --json
node dist/src/index.js inspect $log --trace
```

bash：

```bash
log="$HOME/.mini-dsh/sessions/<session-id>/events.jsonl"
node dist/src/index.js inspect "$log"
node dist/src/index.js inspect "$log" --json
node dist/src/index.js inspect "$log" --trace
```

- 文本默认列出会话和最近一次 run 的状态、请求/重试/派发前拒绝、工具结果、provider token 与缓存、缺 usage、摘要及 `read_history` 次数、frozen 快照来源。
- `--trace` 只附带最近 40 条所选事件的序号、类型、工具名或终止原因；不显示提示正文和工具输出。
- `--json` 返回版本为 `2` 的结构化数据，含 `integrity.complete`、`integrity.warnings` 与最近运行错误的安全摘要 `errors`，与 `--trace` 可组合。
- 退出码：`0` 表示读到的 JSONL 全部通过校验；`2` 表示只能确认损坏/截断前的部分证据；`1` 表示参数或文件读取失败。
- `0` 不表示任务成功：没有 `run/finish` 时最近 run 为 `unrecorded_end`，生产日志也没有独立产物验收。派发后缺 usage 计入未知请求数；provider 输入 token 已包含缓存命中，不重复相加，也不估算历史费用。旧日志反映当时的模型和代码，不代表当前配置。

## Trace Viewer

构建后，在仓库运行以下命令。已安装含该功能的 tarball 时，将 `node dist/src/index.js` 改为 `mini-dsh`。

```sh
pnpm trace:demo
node dist/src/index.js trace path/to/events.jsonl --out report.html
node dist/src/index.js trace path/to/events.jsonl --out report.json
```

`pnpm trace:demo` 是仓库内的零模型费用演示。安装含该功能的 tarball 后可以运行 `mini-dsh demo trace`。两种入口都打印 HTML、源事件、补丁和独立验收记录的位置。HTML 可直接在本机浏览器离线打开，也可导入格式对应的投影 JSON；原始 JSONL 由 CLI 读取。输出地址须为新文件。默认只导出结构化允许字段并使用别名。`--private` 额外包含路径和命令预览，仅在本机有明确需要时使用。请在公开前检查导出物。

从时间线判读结果时，先看日志完整性，再区分工具计划、实际调用和结果。模型请求的未知用量与当前补丁的过期检查应按未知和历史证据处理。Viewer 只做观察，续跑通过原会话的 CLI 命令执行。 [架构与边界](ARCHITECTURE.md#只读轨迹投影) · [历史样本](samples/TRACE-SAMPLES.md)

## 检查生效配置

```shell
node dist/src/index.js --show-config
```

该命令不需要 API key、不请求模型、不创建 CLI 会话；只读装配同一 Harness，输出新会话的模型、布局、工具预览、预算与配置来源，不打印密钥、环境变量全集或项目规则正文。非法配置直接报错。设置了 `MINI_DSH_SESSION_ID` 时会拒绝查询，避免把新会话配置当作恢复会话的配置；恢复后用 `/budget` 查看有效预算。

## 生产配置与 v2.1 对照

生产入口 [src/index.ts](../src/index.ts) 调用共用的 [createHarness](../src/app/create-harness.ts)；评测入口也调用它；没有另复制一套 Harness。日常默认：

| 项 | 默认值 |
| --- | --- |
| profile | `coding` |
| 运行时钟 | `frozen` |
| 项目规则 | `live` |
| 工具结果预览 | 16 KiB |
| 输入目标 | 65,536 token |
| 主动压缩比例 | 0.8 |
| 溢出兜底 | 1 次 |
| 每段累计 token 上限 | 2M |
| `read_history` | 启用 |

- `MINI_DSH_CONTEXT_LAYOUT=live|frozen` 是旧版兼容入口；显式设置时同时控制运行时钟和项目上下文在系统提示里的文本是否固定。未设置时，项目上下文 `live`、运行时钟 `frozen`。它**不是**完整 Full 配置。
- `MINI_DSH_RUNTIME_TIME_MODE=live|frozen` 只控制运行时钟，优先于旧版布局对时钟的设置；默认 `frozen`。新会话有效值及来源可用 `--show-config` 核对。
- `MINI_DSH_TOOL_PREVIEW_BYTES` 控制有界工具结果进入模型历史的预览大小，默认 16,384 字节；超长结果可用 `read_tool_result` 回读。必须是正安全整数。
- `MINI_DSH_BUDGET` 沿用 CLI 的 JSON 预算配置，可调整输入目标、主动压缩、调用/工具/token/时间上限；`/budget` 查看当前会话的有效预算。溢出兜底与主动压缩是两条路径，关闭或推迟主动压缩不会自动关闭兜底。
- `MINI_DSH_PROFILE`、`MINI_DSH_WORKSPACE`、`MINI_DSH_PROJECT_DIRECTORY` 沿用既有配置；项目目录只决定初始规则上下文，不更改文件/Bash 工作区。

项目规则以 SHA-256 版本跟踪。同会话规则变化时提示 `Context version changed`，事件只记录摘要和前一版本摘要，不把规则正文或变化伪装成用户请求。实时规则布局显示当前版本；显式冻结布局仍用保存的规则快照，并提示用 `/reset` 或新会话刷新。

**frozen 会话与恢复：** `Time:` 和初始项目规则在该会话首次组装系统提示时取样，写入会话 JSONL；同一会话的后续轮次以及重启后用 `MINI_DSH_SESSION_ID` 恢复时复用原快照。同进程创建新的 sessionId 会重新取样；CLI 的 `/reset` 会清除可见历史，并在下次组装时重新取样。旧会话若没有保存快照、但已有模型请求，恢复时会明确提示：原始时间与规则无法还原，缺失部分按**当前**环境取样并标记为 `legacy-current`，不代表恢复了原快照。会话日志因此可能包含规则正文，应按工作区数据保护。

会话内 `AGENTS.md` 或项目配置变化不会自动修改 frozen 系统提示；`project_context` 工具读的是**当前磁盘内容**，可能与**本会话提示快照**不同。要让新规则进入系统提示，使用 `/reset`（丢弃可见历史）或启动新会话；仅恢复同一会话不会刷新。默认 live 在下一次组装时读取当前内容。没有全局热更新。新版本 frozen 日志增加两条快照事件，后续事件序号会变化；旧实验记录与严格回放规则未改，跨版本逐事件比较可能分歧。

v2.1 的 Full/Baseline 是冻结开发协议里的两条实验臂，不是生产默认；完整配置、冻结代码与变更边界见 [NX-45 开发协议](context-budget/NX-45-DEVELOPMENT.md)。

## 可选只读委派与扩展分支

调用 `delegate_tasks` 时，每个子任务提供一个独立问题和少量入口锚点。将父 Agent 在当前任务中已用 `read_file` 读取的相对路径放入 `contextRefs`。子 Agent 从这些入口出发，用 `glob`、`grep`、`read_file` 找到并引用相关文件。父 Agent 核对影响决策的发现，并负责修改与运行检查。

主 Agent 默认是单 Agent。设置 `MINI_DSH_DELEGATION=read-only` 后，主 Agent 获得 `delegate_tasks`：至多 4 个只读子任务（`analyst`、`test_designer`、`reviewer`），并发 2，子 Agent 只有读类工具，不执行命令、不写文件、不再委派；结果由父会话落盘并带内容哈希，`reviewer` 的结论只对固定的候选文件版本有效。主 Agent 与全部子 Agent 共用一个任务组预算（`MINI_DSH_TASK_GROUP_BUDGET`，JSON），写前日志在根会话里，崩溃后已落盘的委派结果被复用，未完成的子任务不会重跑。`MINI_DSH_TEAM_DIR` 指定子会话目录，`MINI_DSH_TEAM_LIMITS` 调整并发与上限；用 `inspect <根日志> --tree` 查看子任务结局，`pnpm demo:team` 离线演示。token 估算不构成供应商计费硬上限。

项目记忆及其专属配置/命令不在 main 提供（原所在分支 `feat/memory-team-eval-v2` 已于 2026-11-23 删除）。关闭委派（默认）时，工具清单与 v0.2.0 相同。含委派事件的会话日志请用同一版本恢复。

## 多 Agent 编排

`orchestrate` 子命令自 v0.3.0 起提供（源码与 Release tarball 均可），支持计划文件或只读 planner、同波次并行、FIFO 审批、冲突处置、两级停止与崩溃恢复。

```text
mini-dsh orchestrate run (--task "<text>" | --task-file <path>) [--plan <plan.json>]
                         [--mode auto|single|parallel] [--max-workers 1..4] [--root-budget <json>]
                         [--verify <cmd>]... [--prepare <cmd>]
                         [--approve-writes auto|ask] [--approve-bash ask|auto] [--allow-dirty]
mini-dsh orchestrate resume <rootId> [--accept-unknown-usage] [--retry <subtaskId>]... [--skip <subtaskId>]...
                         [--plan <plan.json>] [--approve-writes auto|ask] [--approve-bash ask|auto]
mini-dsh orchestrate inspect <rootId|log-path> [--json]
mini-dsh orchestrate list
mini-dsh orchestrate cleanup <rootId>
```

- 省略 `--plan` 时，只读 planner 在基线快照 worktree 中读仓库并提出计划；计划必须通过宿主校验（DAG、同波次写集两两不相交、保护路径、验收命令形状）才会执行。planner 连续两次输出无效计划时任务失败，可改用 `--plan`。
- `--mode auto`（默认）在存在 ≥2 个同波次子任务时并行，否则逐个执行；`single` 强制逐个执行；`parallel` 在计划无法并行时拒绝。同时运行的 worker 不超过 `--max-workers`；后一波次以当前整合 head 为基线。
- 每次 attempt 独占 worktree、分支与会话目录；宿主按计划顺序 cherry-pick。整合冲突时在交互终端询问 `rerun-serially` / `skip-subtask` / `abort`：跳过使根任务最多 `partial`，中止以 `cancelled` 收尾并保留现场，串行重跑在整合 head 上新建 attempt。非交互运行遇到冲突会停在 `needs_human`。
- 审批按 D8：worktree 内文件写入默认自动批准，Bash 默认询问，经单一 FIFO 队列逐条显示；`--approve-writes ask` 可逐条询问写入，`--approve-bash auto` 仅建议在评测的隔离 runner 中使用。
- 全部波次完成后，在整合 worktree 运行已整合子任务的验收命令与 `--verify`；证据绑定最终 tree SHA。全部子任务整合且通过为 `completed`，部分整合且通过为 `partial`。
- 编排日志与 worktree 位于 `~/.mini-dsh/orchestrations/<rootId>/`；`MINI_DSH_ORCHESTRATION_DIR` 指定根目录，`MINI_DSH_ROOT_BUDGET` JSON 覆盖根预算（键与默认值见 [DEVELOPMENT.md](superagent/DEVELOPMENT.md) §7.1）。`inspect` 只读显示计划来源、波次、attempt、审批统计、整合冲突与验收证据。
- `--prepare` 在每个 worker worktree 内运行一次（如依赖安装）。需要干净工作树；`--allow-dirty` 继续执行，但未提交改动不在基线内。宿主不在用户工作树提交，交付物是 `mini-dsh/<root8>/integration` 分支。`MINI_DSH_MODEL` 与 `MINI_DSH_WORKSPACE` 沿用既有含义。

### 停止与恢复（M3）

- 运行中第一次 Ctrl-C 停止派发：已在跑的 attempt 继续到自然结束，未启动的记 `skipped`，随后照常整合已完成部分并验收，根任务为 `completed`/`partial`。第二次 Ctrl-C 中止运行中的 run，attempt 记 `cancelled`，不整合，根任务 `cancelled`。wall 截止走同一条“停止运行中”路径。
- 进程崩溃后用 `orchestrate resume <rootId>` 继续同一日志：已完成的 worker run 直接采用（不重跑、不增加模型请求），未完成的记 `interrupted`；Bash 已开始或工具结果未知时生成 `unknown_side_effects` 人工请求。用 `--retry <subtaskId>` 重跑该子任务（新 epoch、新 worktree），或用 `--skip <subtaskId>` 放弃并保持未整合。
- 崩溃时在途的 provider 调用按 `unknown(cause=crash)` 计入预留额；`resume` 会要求先用 `--accept-unknown-usage` 明确确认，否则停在 `needs_human`。取消产生的未知用量不阻断。429 在根组内共享 `max(retryAfterMs, 2s)` 冷却，被拒绝的预留释放而不计费。
- 整合中途崩溃会先回到 `integration/started` 的基线并重放已记录的 applied，再继续；验收证据按 `(head, tree, command)` 复用，只补跑缺失命令。日志尾部半行仍须先显式隔离（`OrchestrationStore.quarantineTail`），`resume` 不会自动改写日志。
- `resume` 使用日志中持久化的预算、并发、验收与 prepare 命令；新的 `MINI_DSH_ROOT_BUDGET` 不会重新解释旧根任务。

## 本地打包与安装

项目**仅通过 GitHub Release 分发，不发布到 npm**，`private: true` 保留以防误发。已发布版本可从 [Releases](https://github.com/BeforeLanding/mini-DSH/releases) 下载 tarball 与 `SHA256SUMS`，核对后跳过下面的 `pnpm pack`，把下载的文件作为 tarball 安装。下面从当前仓库生成 tarball，在仓库外的临时目录安装；已在 Windows 的含空格路径验证 `mini-dsh.cmd`。依赖首次安装可能需要访问包注册表；`--help`、`--version`、`--show-config`、`demo` 与 `inspect` 不需要 API key，也不会请求模型。PowerShell：

```powershell
$packRoot = Join-Path $env:TEMP ("mini-dsh-local-" + [guid]::NewGuid().ToString('N'))
$installRoot = Join-Path $packRoot 'consumer space'
$workspace = Join-Path $packRoot 'sample project'
New-Item -ItemType Directory -Path $packRoot, $installRoot, $workspace | Out-Null
pnpm pack --pack-destination $packRoot
$tarball = (Get-ChildItem (Join-Path $packRoot '*.tgz')).FullName
pnpm --dir $installRoot add --ignore-scripts $tarball
$miniDsh = Join-Path $installRoot 'node_modules\.bin\mini-dsh.cmd'
Set-Location $workspace
& $miniDsh --help
& $miniDsh --version
& $miniDsh --show-config
& $miniDsh demo fix
& $miniDsh demo trace
```

bash（Linux/macOS，或 Windows 的 Git Bash）：

```bash
packRoot=$(mktemp -d)
installRoot="$packRoot/consumer space"
workspace="$packRoot/sample project"
mkdir -p "$installRoot" "$workspace"
pnpm pack --pack-destination "$packRoot"
tarball=$(find "$packRoot" -name '*.tgz' -print -quit)
pnpm --dir "$installRoot" add --ignore-scripts "$tarball"
miniDsh="$installRoot/node_modules/.bin/mini-dsh"
cd "$workspace"
"$miniDsh" --help
"$miniDsh" --version
"$miniDsh" --show-config
"$miniDsh" demo fix
"$miniDsh" demo trace
```

本地安装验收覆盖 Windows 含空格路径；CI 的 `package-install` job（ubuntu-latest、Node 22）也在仓库外路径完成同一套 `--help`/`--version`/`--show-config`/`demo`/`inspect` 检查。macOS 安装未验证。
