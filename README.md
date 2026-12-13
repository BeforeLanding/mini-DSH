# mini-DSH

[![CI](https://github.com/BeforeLanding/mini-DSH/actions/workflows/ci.yml/badge.svg)](https://github.com/BeforeLanding/mini-DSH/actions/workflows/ci.yml)

mini-DSH 是面向本地代码仓库的 **Coding Agent Harness**。它用 TypeScript、Cordis 和 DeepSeek 把模型请求、文件编辑、检查和预算停止写成事件。任务中断后可恢复会话，审计时可以定位请求状态、消耗和当前补丁对应的验证证据。

![mini-DSH Trace Viewer 实际运行截图，显示超时配置任务的请求时间线、估算用量和选中事件详情](docs/images/trace-viewer.png)

[五分钟演示](docs/RECRUITER_WALKTHROUGH.md) · [使用指南](docs/USAGE.md) · [工程案例](docs/HARNESS-CASES.md) · [文档索引](docs/README.md)

## 运行

需要 Node.js 22 或更高版本、pnpm 11.22.0 和 Bash。Windows 使用 Git for Windows 提供的 Bash。

### 离线演示

```sh
git clone --branch improve/portfolio-delivery-phase4 https://github.com/BeforeLanding/mini-DSH.git
cd mini-DSH
pnpm install --frozen-lockfile
pnpm trace:demo
```

从终端输出打开 HTML。演示使用预设的模型响应和真实的 Harness、Git 与检查命令，可离线复现。首次安装依赖可能访问包注册表，演示无需 API key。

### 接入 DeepSeek

将 `.env.example` 复制为 `.env`（已有则保留），填入 `DEEPSEEK_API_KEY` 后运行 `pnpm start`。默认工作区为当前目录，写文件、编辑和执行 Bash 默认需要审批，真实模型调用按供应商计费。

已发布版本为 [v0.3.2](https://github.com/BeforeLanding/mini-DSH/releases/tag/v0.3.2)。Trace Viewer 目前从含该实现的源码检出运行。Release tarball 安装、配置和会话命令见[使用指南](docs/USAGE.md)。

## Trace Viewer

```sh
node dist/src/index.js trace path/to/events.jsonl --out report.html
node dist/src/index.js trace path/to/events.jsonl --out report.json
```

输出文件须为新路径。HTML 可直接在浏览器离线打开，浏览器可导入已导出的投影 JSON。默认导出使用结构字段允许列表及会话内别名。`--private` 会额外包含文件路径和命令预览，仅适合本机查看。原始会话可能包含敏感材料，公开前仍需人工审查导出物。Viewer 只读取文件，不执行工具、不恢复会话，也不发送模型请求。终端速查可用 `inspect --trace`。 [界面设计与证据边界](docs/TRACE-VIEWER.md) · [三份可导入的历史样本](docs/samples/TRACE-SAMPLES.md)

## 架构

![mini-DSH 架构，包含 CLI、Agent Loop、模型派发、上下文和预算、工具及验证、事件日志与恢复、编排和 Trace Viewer](docs/images/architecture.svg)

| 能力 | 实现入口与行为 |
| --- | --- |
| 装配与执行 | [createHarness](src/app/create-harness.ts) 供 CLI、离线演示和评测装配。[Agent Loop](src/core/agent-loop-runtime.ts) 协调模型与工具。 |
| 逐次派发 | [model-dispatch](src/core/model-dispatch.ts) 在每次尝试前检查余额。主请求、重试和摘要采用相同的请求次数与单次超时约束。 |
| 事件与恢复 | [event-store](src/core/event-store.ts) 追加原始 JSONL，[session-runtime](src/core/session-runtime.ts) 重建会话。明确拒绝、未派发和可能已派发但用量未知的处理不同。未知工具副作用需要核查。 |
| 上下文与验证 | [compaction-runtime](src/core/compaction-runtime.ts) 压缩模型请求投影，原始事件仍可回读。[task-verification](src/core/task-verification.ts) 将检查绑定候选文件版本，修改后旧记录会标为过期。 |
| 可选多 Agent | [orchestrator](src/orchestration/orchestrator.ts) 为各 worker 使用独立 Git worktree。宿主检查写集、按序整合并复验，显式启用。 |

默认 CLI 以单 Agent 为主。只读委派、显式编排及[长单任务组件](docs/USAGE.md#长单任务的可选组件)按需启用。逐次预算和恢复取舍见[架构说明](docs/ARCHITECTURE.md)及[设计取舍](docs/context-budget/DECISIONS.md)。

## 评测

历史实验用 `deepseek/deepseek-flash` 在 90 道 SWE-bench Verified 留出题上完成 270 次运行。下表沿用当时官方评分及各臂当时送评的补丁，估算成本按冻结的历史价格复算。

| 历史实验臂 | 官方通过 | 正常完成且通过 | 预算停止且通过 | 空补丁 | 请求 | 估算成本 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| mini-DSH full | 74/90 | 49 | 25 | 3 | 2,915 | $3.640 |
| mini-DSH minimal | 61/90 | 30 | 31 | 24 | 1,737 | $1.647 |
| mini-SWE-agent 2.4.6 | 57/90 | 56 | 1 | 29 | 1,477 | $1.396 |

full 的组件组合与提示都属于实验配置，约为外部基线估算成本的 2.6 倍。这批没有逐项消融。mini-DSH 两臂在停止后导出工作区，外部基线读取原生提交。29 条外部空补丁中有 18 条终止后仍留存 tracked 修改，评分沿用原结果。Astropy 的一份留存 diff 与其他两臂通过的补丁逐字节相同。留存文件无法复原预算首次触线的状态，统一回收候选还缺官方重评分。 [原始口径、限制与离线复算](docs/SWE-BENCH-RESULTS.md)

Matplotlib 的已有测试两次通过，最终因修错层级而未通过官方评分。scikit-learn 的已通过补丁内容出现后，仍产生了 343,013 token 的历史后缀。严格影子规则在 180 条已曝光开发轨迹上提出 0 次停止建议，保留为验证缺口诊断。实际省量与误停风险尚未测定。 [真实轨迹分析](docs/PROGRESS-EVIDENCE.md) · [独立候选评分原型](docs/PROSPECTIVE-SHADOW.md)

## 边界与来源

- 路径与命令闸门工作在应用层。普通 Bash 仍可触达当前用户有权访问的文件。恢复重建事件状态，磁盘内容由 Git 或文件备份管理。Token 估算用于调度，实际计费以供应商账单为准。
- 自 [mini-dsh 教程](https://github.com/huangjunsen0406/mini-dsh) 的 `c5fc9c4` 继承 JavaScript CLI、Cordis、基础文件/Shell 工具与单 Agent 交互。自 `43e3829` 起扩展 TypeScript、可审计恢复、预算与压缩、版本化验证、编排、评测与观测。事件投影借鉴事件溯源，工具消息沿用供应商协议，实验使用公开 SWE-bench Verified 和 mini-SWE-agent。 [来源说明](NOTICE)
- `pnpm check`、`pnpm lint` 和 `pnpm test` 可本地验证。CI 覆盖 Windows / Ubuntu 与 Node.js 22 / 24，另有 Linux 隔离及仓库外安装检查。macOS 安装尚未验证。 [当前进展](PROGRESS.md) · [开发规则](AGENTS.md) · [MIT 许可证](LICENSE)
