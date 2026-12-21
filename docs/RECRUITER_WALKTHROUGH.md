# mini-DSH 面试演示

[README](../README.md) · [架构](ARCHITECTURE.md) · [使用指南](USAGE.md) · [工程案例](HARNESS-CASES.md)

## 从浏览器开始

双击 [demo/index.html](../demo/index.html)，点击“自动播放”或用方向键查看五步回放。先让观众判断通过 HTTP 检查后能否交付，再看队列失败、预算暂停、恢复和复验。顶部可切换到真实历史案例。浏览器只展示精选事件，下面的本地命令会重新执行脚本任务。[步骤链接与部署](DEMO-PAGES.md)

## 同一个任务贯穿演示

为 HTTP 和队列客户端统一超时配置。缺失值和空字符串使用默认 30，显式的 0 必须保留。离线脚本使用预设模型响应，实际执行仓库修改、Git 与测试。独立验收器由宿主在工作区外运行。

```sh
pnpm trace:demo
```

安装 v0.4.0 后也可运行 `mini-dsh demo trace`。事先运行一次，保留终端打印的 `trace.html`、`evidence.json`、`patch.diff` 和原始 `events.jsonl`。将 `trace.html` 在浏览器本地打开。现场运行遇到终端或浏览器问题时，用准备好的 HTML 和检查记录继续。同一演示的 README 截图也可离线展示。所有演示无需模型密钥。

| 时间 | 怎么讲和怎么操作 | 可以打开的依据 |
| --- | --- | --- |
| 30 秒 · GitHub | “本地 Coding Agent 卡在中途时，如何知道做过什么、如何继续，以及哪个版本真正通过了测试？”打开 README 首屏，指出同一任务的两次 run 和恢复事件。 | [README](../README.md) |
| 90 秒 · 项目介绍 | 先交代 TypeScript、Cordis 与追加式日志。展示 HTTP 窄检查绿、双客户端契约红、第一次预算停止。完成恢复后重新运行双客户端检查，并比对最终补丁及宿主独立验收。 | `trace.html` · `evidence.json` |
| 3 分钟 · 技术演示 | 展开第一次 run，核对请求耗尽和被跳过的工具计划。筛到第二次 run，查看持久会话中的同一任务、恢复后执行一次的延后读取和新的检查。在终端找到最终补丁路径。 | [请求派发](../src/core/model-dispatch.ts) · [恢复](../src/core/session-runtime.ts) |
| 5 分钟 · 完整演示 | 前两分钟看第一个局部修复及停止。后两分钟看恢复后修改共享 helper、撤去局部 workaround、重新公开验证。最后一分钟打开独立验收和最终 diff，说明公开检查绿仍然只覆盖相应规格。 | [版本化验证](../src/core/task-verification.ts) · [Matplotlib 等历史案例](samples/TRACE-SAMPLES.md) |
| 10 分钟 · 深入讨论 | 加讲本地派发与供应商接收之间的崩溃窗口、未知用量保留和恢复策略。再用 Astropy 说明回收口径，用 scikit-learn 对照过早和过晚停止。收尾说明影子策略仍然是离线诊断。 | [崩溃窄窗与补丁回收](HARNESS-CASES.md) · [独立候选评分](PROSPECTIVE-SHADOW.md) |

## 现场判读顺序

1. 在第一次 run 找到局部修复后的两个公开检查结果。先讲哪些输入和调用点受到检查，指出外部验收失败。
2. 查找预算停止与跳过的读取。把准备执行、实际启动和收到结果分别读出来。
3. 展开第二次 run。说明重新打开持久日志时沿用的任务状态，以及恢复时延期读取的处理。旧检查与当前候选版本分别查看。
4. 用 `patch.diff` 确认共享 helper 的最终改动，用 `evidence.json` 确认外部验收。独立验收证明这次夹具交付满足已定义的合同。

备用终端命令如下。把第二行的路径换成演示打印的真实路径。

```sh
pnpm demo:fix
node dist/src/index.js inspect path/to/events.jsonl --trace
```

## 追问入口

- **为何重试也要检查预算？** 前次失败可能已派发并消耗额度。重试重新构建剩余输出上限。看 [逐次预算与恢复案例](HARNESS-CASES.md)。
- **能承诺 exactly-once 吗？** 本地日志写入与外部接收存在不可消除的时间窗。明确拒绝与持久派发后未知采用不同处理。看 [模型、重试与预算](ARCHITECTURE.md#模型重试与预算)。
- **为什么已有测试通过仍会交付错误？** 测试结论只适用于候选和覆盖到的需求。真实 Matplotlib 案例中，调用点 workaround 未修共享路径。看 [验证证据分析](PROGRESS-EVIDENCE.md)。
- **为何等价补丁可能得到不同的官方结果？** watchdog 后从工作区导出与读取原生提交落在不同产物边界。看 [历史评分与回收](SWE-BENCH-RESULTS.md#结束原因与回收取证)。
- **怎么避免修好后继续浪费？** 真实长尾说明存在机会。在线能用的证据必须出现在决策时点，同时绑定候选版本，并能覆盖需求。看 [前缀回放结果](PROGRESS-EVIDENCE.md)。
