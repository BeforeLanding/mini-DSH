# Trace Viewer 设计与证据

Viewer 从一个会话 JSONL 生成可双击打开的 HTML。选择事件查看详情，按类别或异常筛选，搜索工具与结构化字段，按序号定位，或从结果跳回调用。Context & budget 画累计已记录用量及单次输入投影，并显示声明过的上限。Changes & checks 把变更、记录的版本与检查结果关联。Recovery 保留派发、拒绝、续跑和未知工具结果。存在会话级委派或共享组事件时，可以单独检查；根编排 JSONL 的工作树、波次和 DAG 仍使用 `mini-dsh orchestrate inspect`。

## 设计依据

- LangSmith 把执行经过和某次运行的详细证据放在不同层次，并支持缩小过滤范围。这里保留按 run 分辨的会话时间线，使续跑之间的关系可见。 [LangSmith Trace](https://docs.langchain.com/langsmith/view-traces)
- Langfuse 的时间线和事件树让长轨迹保持可定位。这里使用确有记录的事件序号、分类和成对链接，避免从间隔猜测没有写入的调用起止关系。 [Langfuse Trace View](https://langfuse.com/changelog/2025-03-19-new-trace-view)
- OpenAI Agents SDK 将模型、工具和移交建成独立跨度，并提供敏感数据配置。这里默认通过字段白名单导出结构、用量和有限枚举，运行时日志保留原有契约。 [Agents SDK Tracing](https://openai.github.io/openai-agents-python/tracing/)
- Phoenix 的 span 详情和评测视角启发了分开的变更验收页。这里的文件版本和值来自日志，原始官方标签只存在于历史样例中。 [Phoenix Trace](https://arize.com/blog/add-observability-to-your-open-agent-spec-agents-with-arize-phoenix/)
- Jaeger 采用时间关系和详情面板联动。这里用事件标记和序号跳转，把有记录的、导出的和未观测到的证据分开表达。 [Jaeger Trace View](https://www.jaegertracing.io/docs/2.dev/features/)

独立前端加服务可支持跨会话索引，代价是额外进程和数据接口。静态前端直接读原始 JSONL 会让浏览器接触未筛选内容。选择 Node 侧版本化投影和单文件 HTML，沿用部署、打包和事件解析器，浏览器只消费投影，无服务进程或新增依赖。

## 证据边界

- 导出只读输入，输出路径须全新。确认为损坏或截断的输入只展示有效前缀，并返回 CLI 退出码 2。输入上限为 16 MiB 和 10,000 条原始记录。浏览器导入 v1 投影，导入上限为 32 MiB。
- 默认使用会话内别名。任务提示、模型正文与推理、工具正文、文件内容和私有目录未纳入投影。`--private` 加入受限长度的记录路径和命令，适合就地诊断。新生成的 HTML 嵌入投影并限制脚本执行，不发起网络请求。运行输出可能包含导出目标的本地路径。
- `model/dispatch` 证明本地边界有记录。供应商实际接收仍可能未知。旧日志缺少边界时显示兼容标签。用量来源是 JSONL 的 `source`，脚本演示数据由模拟模型生成。部分请求缺用量或缓存字段时，统计只覆盖已记录部分，费用缺少定价证据时保持不可用。
- 文件指纹采用会话内版本别名。退出 0 的检查只覆盖记录的文件和版本；后续带账本的编辑会被视为可能使证据过期，Viewer 无法确认日志外的变更。演示的实际补丁由 `git diff` 保存在独立文件中。日志中没有独立记录的审批、失败原因和工作区变化保留为缺失。

源码入口见 [投影与渲染](../src/app/trace-report.ts)、[界面](../src/app/trace-viewer/viewer.js)、[回归测试](../test/trace-report.test.ts) 和 [历史样例](samples/TRACE-SAMPLES.md)。
