# 第四阶段合入审查

## 审查基线

`main@e404543` 到 `improve/verified-execution-phase3@44a82a2` 共 20 个提交，68 个文件。第四阶段从 `44a82a2` 延伸。历史 SWE-bench 运行器及数据继续引用 `b4b7c43`。

| 检查 | 审查结论 |
| --- | --- |
| 模型生命周期、预算与记录兼容 | 主模型和摘要共用单次尝试的派发边界。重试重新准入，共享组冷却占预留。准备、记录派发以及前置拒绝分别持久化。日志先于外部请求的窗口保留未知语义。新 `model/start.tracksDispatch` 字段可选，旧记录仍按旧语义解释，不声称收到供应商回执。 |
| 编排验收与恢复 | 验证在以整合候选 Git tree 为输入的隔离检出中运行。已绑定通过的证据与候选版本关联。两项历史偶发失败在固定重复矩阵 18/18 通过，失败诊断保留，根因未知。 |
| 默认值、CLI 和包 | 二、三阶段没有改 `src/index.ts`、`plugins.config.ts`、`package.json` 或锁文件。默认配置结构稳定。Windows 宿主 Bash 的解析、模型重试准入及候选树验证刻意改变了相应场景的行为。 |
| 生产、实验与数据 | `src/` 负责运行时和工具，SWE 产物回收、绕不开的证据缺口与前瞻研究留在 `scripts/swebench/` 和文档；生产没有启用新的自动停止判据。基线 diff 中的 Windows 用户目录命中来自 `runner` 测试造例；公开历史样例是去标识的统计投影。 |
| 平台和 CI | 第三阶段交付代码已通过 Ubuntu/Windows × Node 22/24、Linux isolation、Ubuntu package install 六个必需 job。Windows 默认 PATH 本地 771 例中 741 通过、30 个平台条件跳过。 [第三阶段 CI](https://github.com/BeforeLanding/mini-DSH/actions/runs/49062200207) |

## 合入条件与已知限制

- 二、三阶段基线在限定范围审查中未发现须单独修复的运行时阻塞。第四阶段合入前须验证新增静态资产随 tarball 安装、默认导出无载荷正文、本机及分支 CI 通过，并清理过时展示说明。
- 崩溃边界无法证明供应商是否收到了请求。历史日志也无法反推遗漏的版本证据或预算停止瞬间的工作区。保留原始评分，18 条有留存修改的 baseline 记录为候选证据。
- 固定外部 runner 已通过本机 Linux 进程验证。Docker 评分仍为未执行。前瞻实验为零模型离线验证，真实模型收益与新停止策略继续留待有明确研究需求时验证。
- 第四阶段审查后的正式交付使用 `main` 为 base，保留阶段二至四的 30 个提交。合入和发布分别以 PR 与 main 上的 CI 为据。 [发布页](https://github.com/BeforeLanding/mini-DSH/releases/tag/v0.4.0)
