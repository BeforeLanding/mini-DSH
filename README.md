# mini-DSH

[![CI](https://github.com/BeforeLanding/mini-DSH/actions/workflows/ci.yml/badge.svg)](https://github.com/BeforeLanding/mini-DSH/actions/workflows/ci.yml)

**一个能在中断后继续执行、按请求控制预算、核对补丁测试结果的本地 Coding Agent。** 基于 TypeScript、Cordis 和 DeepSeek。

[免安装回放](#免安装回放) · [个人贡献](#个人贡献) · [本地运行](#运行) · [评测结果](#评测) · [架构](#架构) · [使用指南](docs/USAGE.md)

## 免安装回放

**HTTP 测试通过了，队列客户端却还在用错误的超时值。** Agent 刚要读取共享函数，第 5 次模型请求就耗尽了预算。恢复会话时，哪些操作已经执行？修完共享函数后，刚才的绿灯还算数吗？

[下载源码 ZIP](https://github.com/BeforeLanding/mini-DSH/archive/refs/heads/main.zip)，解压后双击 [`demo/index.html`](demo/index.html) 即可回放。无需安装依赖或配置密钥。也可在 [GitHub Pages 部署后打开网页版](https://beforelanding.github.io/mini-DSH/#timeout/1)。[部署说明](docs/DEMO-PAGES.md)

![回放第一步，HTTP 局部修复通过回归测试，但双客户端契约测试和独立验收均失败](docs/images/replay.png)

点击时间线或按 **← / →**，从局部修复走到独立验收。恢复后，Agent 执行了上轮跳过的读取，**已执行工具重复运行 0 次**。它撤去 HTTP 临时改动，只修改共享函数，两个客户端最终通过 **14 项独立断言**。

这个[演示任务](src/app/portfolio-demo.ts)使用预设模型响应，实际运行 Git、工具和测试。浏览器只回放精选步骤。顶部还可以切换到三份[真实模型历史记录](docs/samples/TRACE-SAMPLES.md)，分别查看 Astropy 的空提交、Matplotlib 的测试盲区和 scikit-learn 的后续 Token 消耗。

## 个人贡献

我从 [mini-dsh 教程](https://github.com/huangjunsen0406/mini-dsh) 的 [`c5fc9c4`](https://github.com/BeforeLanding/mini-DSH/tree/c5fc9c4) 出发，沿用了 JavaScript CLI、Cordis 插件、单 Agent 循环、内存会话及基础文件与 Shell 工具。从 [`43e3829`](https://github.com/BeforeLanding/mini-DSH/commit/43e3829) 开始，我将项目迁移到 TypeScript，重点解决长任务中断、成本失控和验证结果过期的问题。[来源说明](NOTICE)

| 我做的扩展 | 设计取舍 | 实现与验证 |
| --- | --- | --- |
| 跨进程恢复 | 用追加式 JSONL 保存事件，重建会话。计划未执行、已执行、结果未知分别处理，未知副作用交给用户核查。 | [事件存储](src/core/event-store.ts) · [恢复逻辑](src/core/session-runtime.ts) · [恢复测试](test/compaction-recovery.test.ts) |
| 预算与上下文 | 每次主请求、重试和摘要都检查剩余额度。压缩发给模型的上下文，保留原始事件供回读。 | [请求派发](src/core/model-dispatch.ts) · [上下文压缩](src/core/compaction-runtime.ts) · [重试测试](test/model-retry.test.ts) |
| 版本化验证 | 将测试绑定到声明的文件版本。后续编辑可能让原有结果过期，报告单独标明是否仍适用。 | [实现](src/core/task-verification.ts) · [测试](test/task-verification.test.ts) |
| 多 Agent 编排 | 为每个 worker 分配 Git worktree，检查写入范围，按序整合并在独立检出中复验。默认使用单 Agent。 | [编排器](src/orchestration/orchestrator.ts) · [复验测试](test/orchestration-verifier.test.ts) |
| 评测与观测 | 对照三组运行的停止原因、补丁与评分。为本地会话生成只读 Trace Viewer，区分真实用量、估算值与缺失记录。 | [评测复算](scripts/swebench/recompute-history.ts) · [报告生成](src/app/trace-report.ts) · [测试](test/trace-report.test.ts) |

### 两项可复现的优化

| 固定离线场景 | 优化前 | 优化后 |
| --- | ---: | ---: |
| 1,024 组工具调用，构建摘要时读取事件属性的次数 | 2,133,569 | 25,070 |
| 32 条检查反复引用两个文件，单次交付报告打开文件的次数 | 67 | 2 |

运行 `pnpm bench:components` 可核对操作次数和输出一致性。报告只在一次查询内复用文件指纹，下次查询重新读盘。这些数字衡量组件工作量，无法直接推算端到端耗时或模型解题率。[基准方案与原始数据](docs/COMPONENT-OPTIMIZATION.md)

## 运行

需要 Node.js 22+、pnpm 11.22.0、Git 和 Bash。Windows 可使用 Git for Windows 提供的 Bash。

### 离线演示

```sh
git clone https://github.com/BeforeLanding/mini-DSH.git
cd mini-DSH
pnpm install --frozen-lockfile
pnpm trace:demo
```

首次安装依赖可能需要联网。演示在临时 Git 仓库执行，无需密钥。打开终端打印的 `trace.html` 查看完整示例，用 `patch.diff` 核对补丁，用 `evidence.json` 查看独立验收。[五分钟演示](docs/RECRUITER_WALKTHROUGH.md)

### 接入 DeepSeek

若没有 `.env`，将 `.env.example` 复制为 `.env`，填入 `DEEPSEEK_API_KEY` 后运行 `pnpm start`。真实请求按供应商计费。也可使用 [v0.4.0 Release](https://github.com/BeforeLanding/mini-DSH/releases/tag/v0.4.0) 的 CLI 安装包与 SHA-256 校验文件。[安装、预算和会话恢复](docs/USAGE.md)

## Trace Viewer

```sh
mini-dsh trace path/to/events.jsonl --out report.html
mini-dsh trace path/to/events.jsonl --out report.json
```

源码用户可先执行 `pnpm build`，再用 `node dist/src/index.js` 替换 `mini-dsh`。输出须为新路径。HTML 可以离线打开，也可导入公开样本 JSON。Viewer 只读取投影，不执行工具或恢复任务。[界面与数据说明](docs/TRACE-VIEWER.md)

<details>
<summary>查看完整会话时间线</summary>

![本地 Trace Viewer 的执行时间线、用量与事件详情](docs/images/trace-viewer.png)

</details>

## 架构

![从 CLI、Agent Loop、模型派发、预算与工具到事件恢复和报告的执行链路](docs/images/architecture.svg)

[createHarness](src/app/create-harness.ts) 负责装配 CLI、演示和评测环境。[Agent Loop](src/core/agent-loop-runtime.ts) 协调模型与工具。可选的只读委派、并行编排和长任务组件需显式开启。[架构说明](docs/ARCHITECTURE.md) · [设计取舍](docs/context-budget/DECISIONS.md) · [五个工程案例](docs/HARNESS-CASES.md)

## 评测

历史实验使用 `deepseek/deepseek-flash` 在 90 道 SWE-bench Verified 留出题上完成 270 次运行。下表按当时各组实际送评的补丁统计，成本按冻结的历史价格估算。

| 实验组 | 官方通过 | 正常完成且通过 | 预算停止且通过 | 空补丁 | 请求 | 估算成本 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| mini-DSH full | 74/90 | 49 | 25 | 3 | 2,915 | $3.640 |
| mini-DSH minimal | 61/90 | 30 | 31 | 24 | 1,737 | $1.647 |
| mini-SWE-agent 2.4.6 | 57/90 | 56 | 1 | 29 | 1,477 | $1.396 |

**补丁如何回收会影响成绩。** full 相对外部基线独自通过的 18 题中，17 题的基线提交为空。mini-DSH 终止后导出工作区，外部基线读取原生提交。基线 29 条空补丁中有 18 条在停止后仍留存受 Git 跟踪的修改。统一回收后的官方重评分尚未完成。

full 的估算成本约为外部基线的 2.6 倍，提示词和多个组件一起改变，未做逐项消融。这组结果不能单独归因于某个组件，也不代表默认 CLI 的表现。[实验设置、限制与离线复算](docs/SWE-BENCH-RESULTS.md) · [真实轨迹分析](docs/PROGRESS-EVIDENCE.md) · [独立候选评分原型](docs/PROSPECTIVE-SHADOW.md)

## 使用边界

- 默认工作区是当前目录。写入、编辑和 Bash 默认需要审批。路径与命令检查在应用层生效，普通 Bash 仍能访问当前用户有权限的文件。
- 会话恢复只重建事件状态。请用 Git 或备份恢复磁盘内容。请求派发记录无法证明供应商已经接收，Token 估算也不能保证账单上限。
- 原始日志可能包含敏感内容。默认导出只保留允许的结构字段和会话内别名，`--private` 还包含路径与命令预览。公开前请人工审查。

本地验证使用 `pnpm check`、`pnpm lint` 和 `pnpm test`。CI 覆盖 Windows / Ubuntu 与 Node.js 22 / 24，另有 Linux 隔离和仓库外安装检查。macOS 安装尚未验证。

[文档索引](docs/README.md) · [当前进展](PROGRESS.md) · [开发规则](AGENTS.md) · [MIT 许可证](LICENSE)
