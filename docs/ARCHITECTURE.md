# 架构

mini-DSH 是用 TypeScript ESM 编写、基于 Cordis 插件的编程 Agent Harness。核心在边界上可替换：CLI、模型 provider、工具和 MCP server 都是插件或适配器。

## 事件溯源会话

- `src/core/event-store.ts` 把每条事件追加到 `events.jsonl`，并在契约要求持久化时等待磁盘写入完成。
- `src/core/contracts.ts` 定义事件联合类型；`src/core/event-validation.ts` 在运行时校验 payload。
- `src/core/session-runtime.ts` 重建可见状态、派生消息，并为每次 run 封存一条终止事件 `run/finish`。
- 每条已记录的 `tool_call` 都会得到结果，包括 `skipped`、`unknown` 或已取消。恢复时绝不重新执行结果未知的工具。

## 请求投影与压缩

- `src/core/context-runtime.ts` 按任务分组历史，保护当前任务，只在投影放不下时移除已完成的旧任务。
- `src/core/compaction-plan.ts` 在当前任务内规划一段连续影子区间；原始事件永不删除。
- `src/core/compaction-runtime.ts` 向模型请求结构化摘要，将其持久化，并插入一个由代码生成的、带有覆盖事件区间的框架事件。`read_history` 支持按事件号有界回读。
- 三个阈值都有明确名称：硬性输入上限、压力触发线（压缩预算的 0.8）和压缩后目标（0.65）。若压力压缩没有达到目标，或输入几乎没减少，本次 run 会抑制后续压力尝试并记录 `context/pressure-suppressed`；溢出兜底仍然可用。

## 模型、重试与预算

- `src/models/deepseek.ts` 是 provider 适配器。它把失败归类为有界的 `ProviderError` 类型，绝不在错误中保存响应正文或响应头。
- 主模型及自动/手动摘要在每次尝试前计算请求数、输入和可用输出额度。`src/core/run-budget-runtime.ts` 负责准入、可中断的请求超时、主动时间和审批。`src/core/model-dispatch.ts` 共用派发与持久化边界，主循环和摘要分别解读业务结果。
- `src/core/model-error.ts` 与 `run/error` 事件保留安全失败原因。收到 provider usage 时原样记录来源。已越过派发边界但缺 usage 的本地尝试保留不确定估算，组账本用保守预留。两者都无法给出供应商真实用量。
- `src/core/token-calibration.ts` 只根据 provider usage 观察估算误差，并让可选的校准层保持保守（乘数 ≥ 1）。

| 生命周期 | 可重放证据 | 恢复判定 |
| --- | --- | --- |
| 规划/准入 | 主请求可有 `context/projection`，重试链接记录下一次 ID | 没有开始事件时无派发依据 |
| 本地意图 | 新格式 `model/start` 含请求用途和派发追踪标记 | 没有 `model/dispatch` 时可补记未派发 |
| 组预留与冷却 | 委派、planner、worker 复用同一模型路径，再由共享账本预留 | 仅有预留时可释放，已有组派发事件时需保守处理 |
| 派发边界 | `model/dispatch` 持久化后，适配器才可被调用 | 事件存在仍可能没有网络请求。无结果时只能按未知 |
| 确定未发 | `model/rejected` 可由本地取消、显式拒绝或恢复的意图产生 | 撤销本地次数，无用量；恢复不派发 |
| 响应、失败或取消 | `model/fragment`、`model/usage`、`model/end` 与 `run/finish` | 部分流不 HTTP 重放；只有 usage 时保留该值并补结束。旧日志无派发标记时按旧契约保守推断 |

旧行为在投影时计算一次输出额度，摘要有独立请求等待，历史 `model/start` 同时表示意图与可能发送。当前设计只把共同的准入和落盘边界放在共享路径。磁盘和供应商无法原子提交，已落盘派发标记后仍有不可判定窗口。 [回归与取舍](HARNESS-CASES.md)

## 工具与审批

宿主编排验收与单 Agent 声明文件检查有不同契约。编排为每条命令独立检出候选 Git 树；跟踪内容、index 或 HEAD 漂移使证据失效。未跟踪的生成物可在同一条命令内使用；跨步骤依赖应合成一条验收命令。恢复在未结束任务的实际工作树再次校验后才复用带绑定的记录。旧记录可读。该检查不能覆盖命令内部修改后复原、Git filter 的工作树表示差异或写出临时目录和共享元数据。单 Agent 验证仍按用户声明的文件范围绑定内容版本。 [整合验证器](../src/orchestration/verifier.ts) · [单 Agent 验证](../src/core/task-verification.ts)

- `src/core/tool-runtime.ts` 在工具主体运行前，让每个工具都经过同一个集中授权钩子。
- `src/core/tool-authorization.ts` 只信任声明效果与注册表一致的内置工具。未知或外部工具一律询问；审批绑定到工具调用、参数摘要、工作区和策略版本。
- 文件工具在审批前后都做真实路径和软链检查。Bash 使用显式构造的子进程环境和一个独立的临时 HOME。这是应用层策略，不是操作系统隔离。
- Windows Bash 工具、worktree 准备和整合验收共用 Git Bash 解析器；Linux 保留各自原解释器。明确注入的 Docker/WSL runner 保留其执行环境。 [宿主解析](../src/core/host-shell.ts)

## 可选只读委派

- `src/core/agent-capabilities.ts` 与 `ToolRuntime.setCapabilities` 固定只读角色的工具集，装配后不可扩大；子 Agent 有独立 Harness，不挂载 Bash、MCP 与结果文件。
- `src/core/task-group-budget.ts` 的任务组协调器把根与子 Agent 的模型请求、工具调用与 token 记在同一本账上：预留先写日志，派发后未知用量会阻止继续派发；`run guard` 让组的 wall deadline 打断挂起的工具与审批。
- `src/core/delegation-runtime.ts` 校验批次、并发 2、结果有界且带哈希；`delegation-recovery.ts` 在崩溃后复核已落盘结果，不重放子任务。默认关闭，不改变默认工具清单。

## MCP

- MCP 默认关闭且为空（`src/app/mcp-config.ts`）。它只加载用户级配置或显式路径，密钥只接受 `${ENV_NAME}` 引用，绝不自动加载工作区配置。
- MCP 工具以 `serverName` 命名空间区分，按未知效果工具处理，并通过同一个 `ToolRuntime` 注册。连接失败、超时和断连都局限在该 server 内。
- stdio server 通过 [mcp-stdio-launcher.ts](../src/app/mcp-stdio-launcher.ts) 启动：SDK 拉起薄启动器，启动器复用 Bash 的 `childEnvironment` 白名单构造实际 server 环境并代理 stdio。真实 HOME、provider 密钥、代理、SSH agent 变量与 `NODE_OPTIONS` 不会自动传给 server；需要的凭据只能通过配置中的环境变量引用按名显式转交，值不进入 argv。HOME 相关变量与 `NODE_OPTIONS` 禁止显式覆盖；启动器自身的 `NODE_OPTIONS` 也置空。SDK 继续负责 MCP 协议与连接，显式配置 server 仍是信任决定，环境收窄不提供文件系统隔离。

## 隔离与证据

- `scripts/eval-v2-isolation.ts` 在同一接口后提供两个后端：Windows 上的 WSL→bwrap，以及 Linux 原生 bwrap。预检会验证命名空间、无网络接口、工作区可写、主机路径被隐藏以及后代进程终止。
- 必需的 CI 隔离 job 会安装 bubblewrap、准备固定版本的 Node 运行时，并在任何必需的测试被跳过时失败。
- `scripts/recompute-report.ts` 校验 `SHA256SUMS`，从 `events.jsonl` 重建 `report.json`，并与 `docs/RESULTS.md` 比较。合成样例与能力主张相互独立。

## 只读轨迹投影

[`trace-report.ts`](../src/app/trace-report.ts) 将会话 JSONL 派生为可离线打开的 HTML 或结构化 JSON。原始会话仍供 `inspect` 和恢复逻辑读取。浏览器消费投影文件，不加载执行 Harness、模型适配器或工具。默认投影仅允许审核过的结构字段并使用局部别名；显式私有导出可以带有限的文件路径和命令预览。阅读轨迹时，将缺失或未能证明的状态保留为未知；当文件版本变化时，检查成功只能作为原候选的历史证据。 [使用与复现](USAGE.md#trace-viewer)

## 安装后的 CLI

`mini-dsh` 提供 `--help`、`--version`、`--show-config`、`inspect`、`trace` 和离线的 `demo [fix|trace]`。需要模型密钥的场合包括真实交互、使用真实模型的编排与续跑。
