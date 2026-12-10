# 多 Agent 编排需求（Super Agent 方向）

- **状态：** M0—M4 的离线部分已完成；M0—M4 已经由 PR #26—#30 依次合入 main（2026-11-08），随 v0.3.0 发布。M4 的真实模型第一批已于 2026-11-08 执行，结论见 [RESULTS-20261108.md](RESULTS-20261108.md)；第二批已决定不执行（2026-11-23）。本文件只记录目标、范围与验收，领域契约以 [DEVELOPMENT.md](DEVELOPMENT.md) 为唯一来源。
- **基线：** `main@91de468`（v0.2.0）；开发时依次在 `feat/orchestration-m0`—`m4` 分支上，现已合入 main。
- **日期：** 2026-11-08。

## 目标

在 mini-DSH 上实现"同一根任务内、宿主驱动的多写入者闭环"：规划 → 校验 → 在独立 git worktree 中并行执行 → 宿主提交与写集检查 → 确定性整合 → 整合后复验 → 报告。方案 A（只读委派）已按 M0 移植回 main，默认关闭；MVP 的新增能力是 [DEVELOPMENT.md](DEVELOPMENT.md) §2.4 的方案 B 最小形态。

可观察增量按里程碑划分：

| 里程碑 | 可观察增量 |
| --- | --- |
| M0 | `MINI_DSH_DELEGATION=read-only` 时只读子 Agent 并发委派、共用任务组预算、崩溃后不重跑；默认关闭时行为与 v0.2.0 一致 |
| M1 | `orchestrate run --plan` 在 worktree 中由一个 worker 完成子任务，宿主提交、整合、验收并输出报告；`orchestrate inspect` 可查看事件与账目 |
| M2 | 两个 worker 并行；计划校验拒绝同波次写集相交；冲突产生人工请求；planner 可替代计划文件 |
| M3 | 崩溃后 `resume` 采用已完成结果、不重跑、未知用量需人工确认；两级 Ctrl-C |
| M4 | 三个离线演示；四臂对照执行器离线装配与零付费校验；获授权后的小批次付费结果 |

## 范围与非目标

范围、裁剪顺序与延后能力见 [DEVELOPMENT.md](DEVELOPMENT.md) §2.5、§2.6、§13。不可裁剪的底线：写前日志、根账本、attempt 不自动重跑、写集检查、整合后复验、用户工作树不被修改。

## 协作加固验收

协作加固的恢复验收见 [DEVELOPMENT §8.4](DEVELOPMENT.md#84-崩溃窗口)。恢复须保留已记账提交的身份，拒绝不一致的整合链，并保留原日志和 worktree 供排查。

下游派工须引用其基线可验证的实际应用版本。批准冲突重跑后，进程在新 attempt 落盘前中断时，普通 `resume` 应补派一次。重跑已登记后，恢复使用既有记录。显式跳过和 attempt 上限在恢复中仍生效。

## 审批策略（D8，已确认 2026-11-06）

仅 `orchestrate` 模式：

1. worktree 内的文件工具写入默认自动批准；
2. Bash 仍默认需要人工批准，经单一 FIFO 队列逐条提示；
3. `--approve-writes ask` 恢复逐条审批；
4. 单 Agent CLI 的审批行为完全不变。

## 验收

每个里程碑的验收项与关键失败用例见 [DEVELOPMENT.md](DEVELOPMENT.md) §13；当前状态与证据见 [TASKS.md](TASKS.md) 与 [CHANGES.md](CHANGES.md)。离线测试只证明机制，不证明模型能力；未获单独授权的付费评测不执行。
