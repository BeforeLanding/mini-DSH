# SWE-bench Verified 三臂对照结果

历史实验在 90 道此前未用于调参的 SWE-bench Verified 题上运行三臂。按当时各 runner 的交付机制，full、minimal、mini-SWE-agent 分别通过 74、61、57 题。三臂使用同一模型标识、镜像与名义额度，实际准入及补丁回收方式有差异。full 运行估价是 mini-SWE-agent 的约 2.6 倍。此为历史实验配置的结果。

本页是摘要。SWE 运行器、manifest 生成与完整过程记录在实验分支 [improve/swe-harness-advantage-20261031@b4b7c43](https://github.com/BeforeLanding/mini-DSH/blob/b4b7c43/docs/context-budget/SWE-FULL-HARNESS.md)；原始事件与评分输出只在本地保存，未随仓库公开。

## 设置

- **数据集与评分**：SWE-bench Verified，官方评分；镜像按 Docker Hub digest 固定。
- **模型**：三臂都用 `deepseek/deepseek-flash`。
- **上限**：每条 episode $0.50、416,666 名义 token，请求、工具与时间上限三臂相同。
- **命令环境**：三臂共用 `testbed-v1`，显式激活题目自带的 testbed 环境。
- **三臂**：
  - `full`：mini-DSH，打开观测遮蔽、紧凑命令结果、预算提示、收尾检查与复核，压缩预算 24,576，并追加一段 SWE 工作流系统提示。组件说明见 [使用指南](USAGE.md#长单任务的可选组件)。
  - `minimal`：同一源码，按 2026-10 的候选装配运行，不开上述组件。
  - `baseline`：未修改的 mini-SWE-agent 2.4.6。

## 题目划分

调参与最终测试用不重叠的题：

1. 开发 5 题与旧正式批 50 题：用于诊断和第一轮组件。
2. 留出 50 题：第一轮组件的首次测试；之后改作第二轮调参的开发集。
3. 一个 100 题批次在第 30 条中断，已跑过的 10 题此后排除。
4. **最终测试**：剩余 90 题，此前 105 道曝光题与中断批的 10 题都不在内。一次授权、270/270 执行、0 基础设施失败。

## 最终测试（90 题）

| 臂 | 解决 | Wilson 95% | 完成 / 预算停止 | 空补丁 | 请求 | 输入/请求 | 缓存命中 | 估价 |
|---|---:|---|---|---:|---:|---:|---:|---:|
| full | **74/90（82%）** | 73.1–88.8% | 54 / 36 | 3 | 2,915 | 10,380 | 79% | $3.640 |
| minimal | 61/90（68%） | 57.6–76.5% | 31 / 59 | 24 | 1,737 | 16,342 | 93% | $1.647 |
| baseline（mini-SWE-agent） | 57/90（63%） | 53.0–72.6% | 60 / 30 | 29 | 1,477 | 15,142 | 93% | $1.396 |

配对比较，90 题全部计入分母，精确 McNemar 检验：

| 比较 | 都解 | 仅前者 | 仅后者 | 都未解 | 差 | p |
|---|---:|---:|---:|---:|---:|---|
| full vs baseline | 56 | 18 | 1 | 15 | +19 点 | 7.6×10⁻⁵ |
| full vs minimal | 60 | 14 | 1 | 15 | +14 点 | 9.8×10⁻⁴ |
| minimal vs baseline | 51 | 10 | 6 | 23 | +4 点 | 0.454 |

超限敏感性：baseline 有 30 条越过名义 token 上限（它的 watchdog 在步与步之间检查），其中 1 条解决，限额内解决 56；full 有 1 条越限 1.83%，未解决；minimal 0 条。

## 结束原因与回收取证

| 臂（各 90） | 正常完成且官方通过 | 预算停止且官方通过 | 原始评分中的空补丁 |
| --- | ---: | ---: | ---: |
| baseline | 56 | 1 | 29 |
| minimal | 30 | 31 | 24 |
| full | 49 | 25 | 3 |

- 历史 mini-DSH 两臂在 Agent 停止后从工作区导出。外部 baseline 的 watchdog 从落盘轨迹轮询额度，超限可发 SIGTERM。它的预测来自原生提交文件，缺文件会在当次评分中变为空。这是两个不同的交付终点。 [内部导出](https://github.com/BeforeLanding/mini-DSH/blob/645e3cb/scripts/swebench/run.ts#L301-L321) · [外部 watchdog 与预测读取](https://github.com/BeforeLanding/mini-DSH/blob/645e3cb/scripts/swebench/external-run.ts#L197-L271)
- 29 个 baseline 空补丁均超名义上限、记录 SIGTERM 且无原生预测。按冻结的 `workspaceExport.patchBase`，其中 18 个停止后仍有 tracked 修改。8 个 patch base 与数据集 commit 不同。留存工作区与轨迹不在根目录冻结哈希中。观察代表现存的停止后副本，无法还原首次触线的文件状态。
- `astropy__astropy-13236` 的 baseline 停止后 tracked diff 与 minimal、full 的官方通过补丁逐字节相同，baseline 原始官方评分仍未通过。其余候选未重评分。统一回收候选和重评分列均为未知，不能把 18 条计入通过数。
- full 对 baseline 独赢 18 题，其中 17 条 baseline 空补丁；对同源 minimal 独赢 14 题，其中 12 条 minimal 空补丁。双方补丁都非空是事后条件。端到端通过数与空交付率可作描述，不能从该子集或匹配 p 值识别模型修复能力、回收或组件的独立效果。

## 脱敏证据复算

构建后从仓库执行 `node dist/scripts/swebench/recompute-history.js`。脚本校验各臂 90 个唯一匹配 ID，并复算 Wilson 95% 区间、全分母配对 McNemar、停止原因交叉计数、估算成本与缓存覆盖。公开材料含报告与冻结文件标识、臂与模型配置、停止和计数字段，缺失值为 `null`。未包含提示、响应、补丁或测试正文。 [逐题受限数据](samples/swebench-history-20261101.json) · [复算源码](../scripts/swebench/recompute-history.ts)

首次阶段二资源核查时 Windows Docker Desktop daemon 和 Ubuntu WSL Docker integration 均不可用，镜像 digest 是否完整缓存无法确认。历史离线批次每份非空补丁含聚合开销约 33–38 秒，估算依赖旧机器和镜像。此次没有启动服务、下载镜像、重评分或调用付费模型。

## 此前的留出批（50 题，第一轮组件）

full 32/50、minimal 30/50、baseline 27/50；full vs baseline 的不一致对 8:3，p=0.227，**不显著**。第二轮改动正是在这 50 题上调出来的，所以它们只作开发集，不与最终测试合并计算。

## 限制

- **成本**：full 估价为 baseline 的 2.6 倍（每解决一题约 $0.049 vs $0.024），请求数约 2 倍；遮蔽与频繁压缩改写前缀，缓存命中从 93% 降到 79%。
- **归因**：full 同时打开多项组件并追加了 SWE 专用的工作流提示；没有做逐项消融，不能把差距归给某一个组件。第一轮与第二轮在不同题集上测得，两次的差也不能当作第二轮改动的贡献。
- **范围**：单一模型、单一基准、90 题。结论只覆盖这一设置；组件对日常 CLI 任务是否有益没有测过，因此在 main 上默认关闭。
- **历史预算检查**：full 那 1 条越限疑为压缩摘要请求在累计检查之前发出。此批历史数据保留原计数，当前实现已按尝试检查主请求及摘要请求预算。 [实现与回归](HARNESS-CASES.md)
- **可复现性**：历史三臂运行器见冻结实验分支。仓库中的受限证据可离线重算原评分统计；新的双口径快照协议需用对应 runner 验证后再做真实对跑。
