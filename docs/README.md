# 文档索引

## 先读这些

- [README](../README.md) — 项目用途、任务体验、快速开始与能力边界。
- [免安装交互回放](DEMO-PAGES.md) — 浏览器直接打开四个案例、分享步骤和发布 GitHub Pages。
- [RECRUITER_WALKTHROUGH](RECRUITER_WALKTHROUGH.md) — 30 秒到 10 分钟的演示路线、源码入口与关键取舍。
- [ARCHITECTURE](ARCHITECTURE.md) — 事件溯源、请求投影、压缩、工具、MCP 与隔离。
- [DECISIONS](context-budget/DECISIONS.md) — 五条核心选择的替代方案、代码锚点与测试锚点。
- [CASES](CASES.md) — 重试边界、命令尾部与成本口径三个工程案例。
- [HARNESS-CASES](HARNESS-CASES.md) — 逐尝试预算、崩溃一致性、补丁回收、验证边界和长尾 Token 五个案例。
- [USAGE](USAGE.md) — CLI 命令、预算与恢复、日志检查、Trace Viewer 及本地安装。

## 验收与证据

- [TRACE-VIEWER](TRACE-VIEWER.md) — 本地渲染架构、格式、信息来源与隐私边界。
- [TRACE-SAMPLES](samples/TRACE-SAMPLES.md) — 三份可导入 Viewer 的历史脱敏轨迹，含评分、来源和未知字段。

- [DELIVERY-20261030](DELIVERY-20261030.md) — 2026-10-30 发布候选的离线检查、CI 与安装验收。当前状态见 PROGRESS。
- [SWE-BENCH-RESULTS](SWE-BENCH-RESULTS.md) — SWE-bench Verified 三臂对照：90 道未参与调参的题上的结果、配对检验、成本与限制。
- [SWE-SHADOW-STOP](context-budget/SWE-SHADOW-STOP.md) — 已曝光轨迹的三种离线停止规则、反例和适用边界。
- [PROGRESS-EVIDENCE](PROGRESS-EVIDENCE.md) — 180 条真实轨迹的执行长尾、验证证据缺口与前缀决策。
- [PROSPECTIVE-SHADOW](PROSPECTIVE-SHADOW.md) — 真实 Git 候选 A/B 捕获、独立评分与预注册草案。
- [SWE-EXTERNAL-STAGE3](SWE-EXTERNAL-STAGE3.md) — 冻结外部执行器接入统一快照的薄补丁与验证层级。
- [EVALUATION](EVALUATION.md) — 证据分级、合成样例、校验和与成本口径；不把机制证据当能力分数。
- [RESULTS](RESULTS.md) — 两条合成轨迹及其离线复算。
- [COMPONENT-OPTIMIZATION](COMPONENT-OPTIMIZATION.md) — 三项组件的离线前后对照与复跑命令。

## 开发档案

以下是开发过程中的计划、逐项改动与实验记录，按原日期保留，不代表当前计划；了解项目不需要阅读。

<details>
<summary>展开过程文档</summary>

- [PROGRESS](../PROGRESS.md) — 当前状态、阻塞与下一步。
- [context-budget 目录说明](context-budget/README.md) — 工作文档、冻结协议文档、历史报告与诊断探针的分类。
- [context-budget/PLAN](context-budget/PLAN.md) — 规范设计决策与参数。
- [context-budget/TASKS](context-budget/TASKS.md) — 当前任务与验收证据。
- [context-budget/CHANGES](context-budget/CHANGES.md) — 每次改动的命令与结果。
- [EVALUATION-SWEBENCH](EVALUATION-SWEBENCH.md) — 主分支旧版预注册协议与实现边界；三臂运行器与完整过程在 SWE 实验分支。
- [context-budget/NX-51-TIMING-DIAGNOSIS](context-budget/NX-51-TIMING-DIAGNOSIS.md) — NX-50 的离线耗时分解与摘要后裁剪修复。
- [context-budget/NX-51-PRUNE-AB](context-budget/NX-51-PRUNE-AB.md) — 24 条裁剪开关协议与预注册读数。
- [context-budget/NX-51-PRUNE-RESULT](context-budget/NX-51-PRUNE-RESULT.md) — 已执行 24/24；摘要缩减假设未获支持。
- [context-budget/NX-51-COMPONENT-ABLATION](context-budget/NX-51-COMPONENT-ABLATION.md) — 历史逐项消融协议；对应开发批已经执行。
- [context-budget/COMPONENT-LOO-PAID-RESULT](context-budget/COMPONENT-LOO-PAID-RESULT.md) — 已完成开发批的描述性结果与限制；三项归因均 inconclusive。
- 只读委派（`delegation.mode=read-only`，默认关闭）已移植到 main；项目记忆原在 `feat/memory-team-eval-v2`，决定不合入 main，该分支已于 2026-11-23 删除，不属于 main 的可选功能或交付待办。

</details>
