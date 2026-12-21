# 改动与验收证据

### 作品展示（2026-12-21）

4. PR #48 的首次 CI 发现 `558605b` 遗漏了来自 DECISIONS 和测试夹具的三条反向链接。恢复 README 的“离线演示”和“接入 DeepSeek”标题。加入 `dist/test/docs-links.test.js` 复测下述三套展示检查，14 项通过。

3. README 与个人贡献。部署配置提交 `ca4e605`。核对教程基线的内存会话和当前源码，截图来自本机项目子路径。检查 README、文档索引、回放说明和演示手册共 98 个相对链接及 README 锚点。`node --test dist/test/display-policy.test.js dist/test/progress-sync.test.js dist/test/trace-samples.test.js` 13 项通过，`biome check .` 337 文件通过。离线压缩包三文件与源码逐字节一致。

2. Pages。回放提交 `5491411`。PyYAML 读取工作流，断言触发条件、权限与三文件清单。将同一清单放在本机 HTTP 服务的 `/mini-DSH/` 下复验四档宽度、全部步骤和深链接。`node scripts/check-replay.mjs <站点目录>` 六项通过。未向 GitHub 发布。

1. 静态回放。对照 `src/app/portfolio-demo.ts` 和三份公开 JSON 编排 18 个步骤。Windows Chrome 直接打开文件，320、390、768、1366 四种宽度检查逐步点击和溢出，另测键盘、播放切换、刷新定位。`node scripts/check-replay.mjs` 六个入口通过。`pnpm check` 检查 295 个文件，`pnpm lint`、`pnpm test` 通过（748 通过，30 项条件跳过）。

### 第四阶段 · 本地观测与交付（2026-12-13）

基线审查 `6cbe237`；只读导出 `85493bd`；真实 Git 离线演示 `85200c5`；历史投影 `852e545`；公开文档 `2515d3a`；tarball CI `431aaf8`；公开模型标识 `000a1f9`；投影类型 `7d73224`；候选 quick start `37508d1`。 [审查](../PORTFOLIO-REVIEW.md) · [Viewer](../TRACE-VIEWER.md) · [演示](../RECRUITER_WALKTHROUGH.md)

候选 `37508d1` 的 Windows 默认 PATH、含空格的新检出完成 `pnpm install --frozen-lockfile --offline`、`pnpm check`、`pnpm lint` 和 `pnpm test`。295 份产物完成语法检查。778 个测试中 748 通过、0 失败、30 个平台条件跳过。lint 的 3 条前端警告未阻塞。独立目录的 tarball 离线安装通过，三份静态资产齐全，旧 `inspect`、`demo fix` 和新 `trace`、`demo trace` 均通过。已在 Windows 重复运行演示，并在 WSL Ubuntu Node 24.16.0 复验。 [候选 CI](https://github.com/BeforeLanding/mini-DSH/actions/runs/49095457431)

Chromium 验收覆盖三个桌面尺寸、窄屏、缩放、实际筛选/跳转/导入、3,200 条分页与损坏输入，分别打开三个历史投影。README 图片来自真实演示报告。故障注入产生了可查看的未知工具结果；真实脚本任务经预算停止和会话恢复后通过 14 条独立断言。历史评分保持原口径，模型费用为 0。

`37508d1` 的 GitHub Actions 六项必需检查通过，包括 Windows / Ubuntu × Node.js 22 / 24、Linux isolation 和 Ubuntu 安装。官方 SWE-bench PoC 按配置跳过。记录此证据的后续提交仅改文档，文档回归 13/13。 [完整 Actions 结果](https://github.com/BeforeLanding/mini-DSH/actions/runs/49095457431)

### 第三阶段 M6 · 收口与职责边界（2026-12-13）

提交 `c9b67d0` 的 [交付 CI](https://github.com/BeforeLanding/mini-DSH/actions/runs/49062200207) 通过 Ubuntu / Windows × Node.js 22 / 24 四组构建与测试，以及 Ubuntu 隔离和安装检查，共六项。官方 SWE-bench PoC 未启用。仅更新这条 CI 记录的文档提交没有改动受检代码与测试。

生产变更仅涉及宿主整合检查和事件的版本绑定。单 Agent task-verification 保留声明文件合同，Agent Loop、默认停止、模型调用和任务组预算未扩展。外部接入、纯前缀决策、工件采样、评分及测试位于实验层。Windows 正常用户默认 PATH 的 `pnpm check`、`pnpm lint`、`pnpm test` 通过，288 个语法文件、321 个 lint 文件、771 个 Node 测试（741 通过，30 平台跳过，0 失败）。15 个 Python 分析测试通过。历史实验仍没有新官方评分。

### 第三阶段 M5 · 前瞻影子采样（2026-12-13）

冻结任务、规则和配置哈希，等待宿主明确确认写入者静止，在已确认序号保存首次 A 与原始执行最终 B，用独立 Git 检出评分。记录版本、预算、理由和采样耗时，限制次数、补丁字节和进程时间；不可用、空、执行失败或不完整分列。只共用必要的临时 index 和补丁校验。17 项定向通过，覆盖两端的通过/失败组合、取消和限额、实际脚本化 Harness 在首次劣质候选后继续并修复。12 题预注册为草案，无新模型调用，无默认启用。 [工具与预注册](../PROSPECTIVE-SHADOW.md)

### 第三阶段 M4 · 进展与验证证据（2026-12-13）

180 条已曝光轨迹按前缀回放。可观察最终内容锚点 144 条，有正后缀 137 条。Matplotlib 合成夹具区分共享 helper、调用点 workaround 与改弱测试。新规则分离验证缺口与红转绿、版本及独立需求声明。历史缺该声明，0/180 建议停止，最后观察点 142 条建议补验证、7 条弃权。保留不可测的误停与实际收益。Windows 8 新、7 旧 Python 测试通过；WSL 两次复算字节相同，SHA-256 `25a209c10be1b8a1e4f8c7450e742dfcf099eeca6bb515cea9c43df61e616c2c`。 [方法和分位数](../PROGRESS-EVIDENCE.md)

### 第三阶段 M3 · 固定外部 runner 接入（2026-12-13）

以薄补丁接入历史 `b4b7c43` 的一次性 Git archive，保持冻结分支、原始预测和 74/61/57 不动。发布的补丁已在第二份干净 archive 校验、应用并比较测试源码。WSL Linux Node 24.16.0 构建与 17 项定向通过，包括真实 POSIX 子进程的预算 SIGTERM 和未修改 mini-SWE-agent 2.4.6 CLI 在本地 Git、脚本模型上的正常提交。记录观察、信号、关闭、容器清理、原生读取和快照阶段；实际首次触线保持未知。Docker 引擎管道和 WSL integration 均不可用，未核实镜像 cache，官方重评分 0。 [接入与复验](../SWE-EXTERNAL-STAGE3.md)

### 第三阶段 M2 · 编排压力与失败诊断（2026-12-13）

第二阶段两个日志分别显示，第二次 cherry-pick 的注入检查点预期状态 started、实际 finished，以及旧 SHA 链恢复结束时整合验收失败。历史失败仅保留断言与归纳错误，实际 Git 状态、命令退出码和 stderr 均未保留。无法判定文件锁、进程清理、资源争用或具体运行条件。本轮初次并行编排集又观察到旧 SHA 测试及另外两条验收失败，当时未保留同级诊断；随后的定向集 31/31。

加入只针对合成编排用例的失败诊断，在夹具清理之前记录有界验收 artifact（Git Bash 路径、退出码、stdout/stderr、绑定状态）与 attempt/整合事件。最终固定矩阵对两条历史失败用例用正常 Windows 默认 PATH，在串行（1）、低并发（4）、默认并发各执行 3 轮，共 18/18。所有断言保留。用例范围和次数不足以证明偶发问题消失。已有 [CI 工作流](https://github.com/BeforeLanding/mini-DSH/actions/runs/49061823451) 以 workflow_dispatch 触发，不调整平台或测试规则。

### 第三阶段 M1 · 整合验收的候选版本（2026-12-13）

旧版本真实红测 0/3。脏候选仍通过，改变源码或 index 的命令分别返回 0，后续命令读到前一条命令的改动。改为每条命令冻结 HEAD/tree 独立检出；检查其 index、跟踪文件和 HEAD 的持久变化，生成物不传给下一条。版本不明、污染或清理失败均不能作为通过，artifact 保留进程退出和版本证据。工作树漂移拒绝复用，旧事件仍保留，新检查取代未绑定证据。

Windows 三条红测与六条新增/扩展验证回归通过，最终状态/验收定向 10/10；原生 WSL Linux Node 24.16.0 的 Git 验收夹具 3/3。崩溃前已落盘的新证据在干净同版本恢复可复用，同 HEAD 脏文件、树未改变但 HEAD 不同均阻止复用。边界仅覆盖 Git 语义可观察的稳定内容，不能检测命令内部改后复原、共享 Git 元数据攻击、外部副作用或系统隔离。

### 第二阶段 M1a · 每次物理尝试准入（2026-12-12）

- 基线 `e404543` 的 TypeScript 构建、278 文件语法、310 文件 Biome 通过。Windows 默认环境 730 项中 678 通过、22 失败、30 平台跳过。阶段一已核实相同基线 Git Bash 优先为 700/0/30。基线阶段沙箱内 pnpm 引导受限，使用直接 Node 与已安装 Biome。
- 先构建并运行四个失败测试。在模型适配器入口复现主请求旧 cap 重发、空摘要继续主请求、摘要重试和无单请求超时。修复后上述回归与既有测试通过，主模型与摘要重新计算余量，摘要单次请求和运行时钟受控，预算不足时正确关闭摘要括号。
- 验收 `node scripts/build.js`、`node scripts/check-syntax.js`（278 文件）、`node node_modules/@biomejs/biome/bin/biome check .`（310 文件），以及 `node --test dist/test/model-retry.test.js dist/test/compaction-trigger.test.js dist/test/compaction-runtime.test.js dist/test/compaction-recovery.test.js dist/test/deadline.test.js dist/test/decisions-doc.test.js`（55 通过）。全部使用离线数据。

### 第二阶段 M1b · 可重放的模型派发边界（2026-12-12）

新日志先持久化 `model/start` 作为本地请求意图，再在适配器调用前持久化 `model/dispatch`。已知没有进入适配器时追加 `model/rejected` 并撤销本地计数。仅有 `start` 的新日志恢复为未派发；有 `dispatch` 无 usage 时保留不确定估算，不能判断供应商是否实际收到。已持久化 provider usage 但未闭合时补结束标记，保留原 usage。旧日志的 `model/start` 保持保守推断。写盘与外部请求没有原子事务。

离线 red 复现了已知取消没有拒绝事件，恢复错误补用量。green 另覆盖意图、派发、结算三个截断点。相关构建、语法与 Biome 通过，模型、压缩、恢复、委派及记账回归在本轮联合验收 81 项通过。

### 第二阶段 M1b2 · 组预留与冷却（2026-12-12）

将共享账本的派发意图移动到 cooldown 之后。此前取消不会产生适配器调用，却已写派发事件。新增测试先观察到错误派发意图，修复后确认只释放预留，无未知耗用或残留在途。组派发标记与会话标记分别落盘。崩溃时已有组派发标记依旧采用组账本的保守语义，实时可证明未进入适配器时释放。429 冷却与委派 reserved/dispatched/settled 故障回归通过。

### 第二阶段 M1c · 请求用途与投影归属（2026-12-12）

当前日志的 inspect 使用显式请求用途，旧日志使用完整摘要括号，均将摘要重试归于摘要。request_trace 取派发前最后一次同 ID 的投影，主调用的重试可追到根投影。仅无 ID 旧投影使用位置推断。已知未发出的适配器显式拒绝维持零次请求与零 usage 事件。构建、278 文件语法、310 文件 Biome 及 compaction-trigger/task-trace/session-inspect/context 共 41 项通过。

首次 M1 全量 Windows 回归以本进程 Git Bash 优先运行，737 项中 705 通过、30 跳过；两项失败均为文档一致性检查。同步恢复代码锚点与 PROGRESS 日期后，重跑两组文档回归。最终全量结果见 M2 验收记录。

追加检查活跃日志：旧 inspect 将已落盘意图立即计为已派发和用量缺失。新增用例按两次文件快照核对，现将意图计为已准备，直到派发边界落盘才记尝试及未知用量。

收尾检查补订组截止边界：组派发意图之后仍须等待会话派发标记持久化。可控时钟在此窗口到期时，旧行为仍可进入适配器。新增红测后把最后一次组状态核对放在进入适配器前的同步检查，立即拒绝并释放预留。

### 第二阶段 M2 · Windows 本机 shell（2026-12-12）

工具此前优先用 Git Bash，worktree prepare/整合验收直接用 PATH 中的 `bash`，会进入 WSL。统一为本机解析器，Windows 选择 Git for Windows 的绝对路径，可从标准、用户级或带安装标志的自定义 PATH 发现。显式指定优先。Bash 工具继续使用 `-lc`，宿主编排用 `-c`；POSIX 仍分别使用 Bash 与 `/bin/sh`。明确配置的 Docker/WSL 等注入执行器仍由各自适配器选择后端。

旧代码显式解释器缺失只返回 ENOENT，新红绿测试验证结构化错误与补救提示。命令的审批、目录复查、环境筛选、超时和有界输出继续由原路径处理。验收 artifact 记录解释器选择，成功工具结果的 wire 格式保留。

Windows 正常权限默认 PATH 定向 28/28，Git Bash 优先 4/4，WSL 启动器优先 4/4。默认 PATH 全量 `node --test --test-concurrency=4 'dist/test/*.test.js'` 743 项，713 通过、0 失败、30 平台条件跳过，覆盖 M1 的全量复验。TypeScript 构建、280 产物语法、312 文件 Biome 通过。POSIX 选择有模拟测试，本轮尚未执行 Linux 全量。系统 PATH 未修改。

### 第二阶段 M3a · 统一工作区快照（2026-12-12）

旧导出在工作区实际执行 `git add -A`。回归先观察到真实 index 多了 `input.txt`。新实验 helper 以冻结 Git base 和临时 index 导出二进制兼容的共同快照。原生、空、缺失、不可用和评分输入有明确来源，证据目录在工作区外，使用排除清单及 SHA-256。宿主等待生产者停止，Docker 停止后保留 bind mount，到工件回收完成才可释放目录。

严格构建及 14 项专项验收通过。覆盖正常原生提交和 SIGTERM 后等价快照、生产者仍活跃不回收、改后崩溃、预算停止仍有正确候选、错误补丁仍由评分拒绝、空与不可用区分、增删和二进制变更、真实 index、排除项及字节篡改。当前实验 runner 已接快照，真实外部 runner 仍位于冻结实验提交，仅通过独立进程夹具验证它需要实现的接口。

### 第二阶段 M3b · 历史三臂脱敏复算（2026-12-12）

从六份校验通过的冻结文件、三臂评分报告和现存工作区生成 270 行受限逐题数据，官方通过集和空补丁集逐臂一致。独立 `node dist/scripts/swebench/recompute-history.js` 复算 57/61/74、Wilson 区间及全 90 对的 exact McNemar，区分未提交预测和工作区留存候选。专项历史测试和 docs-links 3 项通过，覆盖正常、缺失 usage、错配 ID 与误写重评分字段。保留历史原评分，尚未重评分。现有 Docker daemon/integration 不可用，精确镜像缓存未确认，无下载或模型请求。

### 第二阶段 M4 · 历史轨迹影子规则（2026-12-12）

工具先按前缀回放判据，再独立连接最终版本与评分。Windows `python -B scripts/swebench/test-shadow-stop.py` 7/7 通过；WSL 真实回放 full/minimal 180 条，provider 用量关联覆盖 180/180，未执行模型和评分。宽松、版本匹配直接验证、明确红转绿分别对 full 的 78、17、1 条提出停止；仍有 9、4、1 条候选匹配最终未通过内容。Matplotlib 两条规则错误接受，scikit-learn 宽松规则能标出 319,882 token 的历史后缀，严格规则弃权。保留负结果，生产默认不启用。 [实验详解](SWE-SHADOW-STOP.md)

M3 后首次 Windows 全量 750 项，719 通过、30 跳过、1 失败。失败为跨二次 cherry-pick 崩溃用例，隔离在默认 PATH 连续重跑四次均通过。完整复验见第二阶段收尾。

### 第二阶段 M5 · 工程案例与架构收尾（2026-12-12）

补充架构中意图、预留、派发、拒绝、部分流、结算与旧日志恢复表，编写五个包含最小复现或历史证据的案例，更新五分钟展示和文档索引。修正阶段四新报告漏入专题索引的问题。链接、索引、关键代码锚点和进度格式专项通过。编排工作树的验收命令可能改变 tracked 内容，阶段一证据及下一步在案例中保留。

最终正常 Windows 用户权限、默认 PATH 下确认固定 pnpm 11.22.0。`pnpm check` 通过（类型、构建及 284 文件语法），`pnpm lint` 通过（317 文件），`pnpm test` 共 751 项，721 通过、0 失败、30 条平台条件跳过。同步索引后、增加最后一条组截止用例前另有 750 项全量通过（720/0/30）。早先两次全量各有一次不同的编排恢复或验收测试失败，最终全量未复现，原因未确认。WSL 六份历史冻结文件哈希仍匹配。未运行 Linux Node 全量、官方 Docker 重评分或新增付费模型调用。

### ET 收尾：零付费端到端报告 `pnpm eval:report-orchestration`（2026-11-11）

新增薄入口 `scripts/eval-orchestration-report.ts`：`pnpm eval:report-orchestration -- --evidence-root <批次目录> [--public-sample <json>] [--out <新文件>]`。从历史证据目录出发——计划取自冻结 manifest 的 `runOrder`（不是今天的 `assembleRunMatrix`），记录取自 `runs/*/run.json`——重算各臂的交付率、可评分成功率（各带 Wilson 区间）与覆盖（未执行、infrastructure、grader_error、missing_evidence），并核对：manifest 的计划等于 tasks × arms × repeats；run 记录可读且无重复/计划外；每条计划内 trial 都有 pass/fail 判决；与原 `report.json` 的计数和各臂通过数一致；给定公开样例时 manifest 与 report 的 sha256 和各臂通过数一致；历史重评分（独立记录）符合预期、无 unknown，且至少有一个重评分样本属于本批次。任一检查失败，命令输出原因并以非零退出；`--out` 只写新文件（已存在则报错），不写入证据目录。输出同时带三条标注：批次存在规格不对称（S/D 与 R 的通过率不得比作能力）、R/R-serial 用固定计划（结论限定为给定计划下的编排执行）、重评分只证明 grader 判决如旧而不证明新版 Agent 不再犯错。

真实证据运行（本机 `D:\Agent\outputs\orchestration-four-arm-20261108\batch-01`，仓库外、不可由他人复现）：`--public-sample docs/samples/orchestration-four-arm-20261108.json` 退出 0——计划 16、记录 16；S 2/4、D 2/4、R 4/4、R-serial 4/4，gradable 与 delivery 相同，无未执行与 unknown；manifest sha256 `60134573…`、report sha256 `ef8257d8…` 与公开样例一致；重评分 `batch01-parallel-composite-S-1` 仍判 `fail`/`st-3` 且符合预期。在证据目录副本上复制一条 run 目录（重复记录）或删除一条（缺记录）均退出 1，并指出 `duplicate record: parallel-composite:S:1` 与 `R: not executed 1`。这一轮也第一次用真实 `run.json` 读数（含 exitCode 与 output）检验了 #37 的有效判决规则：真实的断言失败读数被识别为 `fail`，没有被误判成 `grader_error`。

验收：`test/eval-orchestration-report.test.ts` 7 项——正常证据可复现且带标注；计划来自历史 manifest；重复记录、计划外记录、验收器启动后崩溃、缺记录、infrastructure_error、manifest 计划不一致、原报告与原始记录不一致，七种异常均使报告失败；公开样例不匹配、重评分样本缺文件或无对应样本均阻断；manifest 缺失/损坏为硬错误；命令层面正常退出 0、异常退出 1 并输出原因、`--out` 不覆盖。`pnpm check`（274 files）、`pnpm lint`（306 files、无诊断）、全量测试 719 项：689 pass、0 fail、30 平台条件 skipped。真实模型请求 0。已知限制：CI 只能跑合成的最小证据目录，不能跑 batch-01 本体，因为原始证据不在仓库内。

### ET-1 补丁：编排适配器同样只接受有效的验收器判决（2026-11-11）

PR #36 收紧了重评分，但 `orchestrationRecords` 仍只把 `exitCode === null` 记为 `grader_error`：原始 `RunResult` 里验收器启动后抛异常、语法错误或依赖错误（非零退出）会被记成任务失败，拉低 `gradable` 分母里的通过率。现在把有效判决的规则提到 `eval-trials.ts` 的 `hasValidVerdict` 并让重评分与编排适配器共用：读数有效 = 通过（退出 0 且有验收标记，即 `passed`），或非零退出且输出含 `AssertionError`；否则整条记录为 `unknown/grader_error`（多任务时任一读数无效即如此）。公开样例只留各任务的布尔结果、没有读数，仍按 `hiddenPassed` 归一化，S 2/4、D 2/4、R 4/4、R-serial 4/4 不变。注意：携带读数的旧 `RunResult` 若缺少 `output`，非零退出现在会记为 `grader_error` 而不是 `fail`——这是有意的，没有输出就无法证明那是断言失败。

验收：`test/eval-trials.test.ts` 新增一项——抛异常、语法错误、依赖缺失、非零退出无输出、退出 0 无标记、多任务中一项崩溃，均为 `grader_error` 且不计入失败与 `gradable` 分母；真正的断言失败仍是 `fail`；原有 infrastructure/null 退出码用例改为带读数的形式并保持结果。用旧规则（只看 `exitCode === null`）时新测试失败（pass 8 / fail 1），恢复后通过。`pnpm check`（272 files）、`pnpm lint`（304 files、无诊断）、`node --test dist/test/*.test.js`：712 项，682 pass、0 fail、30 平台条件 skipped。真实模型请求 0。

### ET-3 补丁：重评分只接受有效判决，验收器崩溃归入 unknown/grader_error（2026-11-11）

复核发现 `regradeCase` 只把 `exitCode === null`（无法启动或超时）识别成 `grader_error`。验收器启动后发生语法错误、未捕获异常或依赖错误，通常以非零退出码结束，会被当成有效的任务失败：把 st-3 验收器换成直接抛异常的脚本，得到 `fail`/`st-3`，`checkRegrade` 通过——而样本恰好预期 st-3 失败，所以损坏的验收器也能让回归检查变绿，违背“grader 执行错误不得算任务失败、判不出结果门禁不能通过”。现在只有两种有效判决：退出码 0 且输出约定的验收标记（pass），或非零退出且输出含 `AssertionError`（fail）。其余——启动失败、超时、脚本缺失、语法错误、未捕获异常、依赖错误、非零退出但没有断言失败、退出 0 却没有标记——一律 `unknown/grader_error`，`detail` 列出任务、退出码和输出首行。`evaluateOrchestrationFixture` 与编排批次的判定语义不变，只收紧重评分。`test/fixtures/regrade/README.md` 同步写明有效判决的定义。

验收：`test/eval-regrade.test.ts` 新增 2 项——五种“启动后没有判决”的验收器（抛异常、语法错误、依赖导入失败、非零退出无断言、退出 0 无标记）都得到 `unknown/grader_error` 且 `checkRegrade` 不通过；断言失败的验收器仍得到有效的 `fail`/`st-3` 且检查通过。撤掉本修复时崩溃用例失败（pass 10 / fail 1），恢复后 11 项全过。`pnpm check`（272 files）、`pnpm lint`（304 files、无诊断）、`node --test dist/test/*.test.js`：711 项，681 pass、0 fail、30 平台条件 skipped；`pnpm eval:regrade` 对 batch-01 样本仍 PASS（fail/st-3）。真实模型请求 0。已知范围：编排适配器（`orchestrationRecords`）仍只把 `exitCode === null` 记为 `grader_error`，本补丁未改它。

### ET-1 补丁：SWE 适配器拒绝重复与计划外评分（2026-11-11）

复核发现 `sweTrials` 先把 `scores.results` 放进 `Map`，同一任务同一臂的两条评分会被后一条静默覆盖：同样的两条冲突评分，顺序为“未解决、已解决”时报告成功率 100%，顺序相反时为 0%，均不报错，与 PR #33 中“重复记录不再静默覆盖”的说法不符（那只覆盖了运行记录）。现在建立评分索引前逐条检查：重复评分抛 `duplicate score: <arm>/<instance>`，不在计划内的评分抛 `score outside the planned trials: <arm>/<instance>`，`buildReport` 因此同样拒绝。`resolvedRate` 等旧字段的取值与说明不变。

验收：`test/eval-trials.test.ts` 与 `test/swebench-report.test.ts` 各新增反例——两种冲突顺序、计划外任务、计划外臂都抛错；撤掉本修复时这两条新测试失败（pass 9 / fail 2），恢复后通过。`pnpm check`（272 files）、`pnpm lint`（304 files、无诊断）、`node --test dist/test/*.test.js`：709 项，679 pass、0 fail、30 平台条件 skipped。真实模型请求 0。

### ET-3 历史重评分：batch-01 样本与 eval-regrade（2026-11-11）

新增 `test/fixtures/regrade/batch01-parallel-composite-S-1/`：从 batch-01 的 `01-parallel-composite_S_1/repo` 只取 `packages/*/src`、各包 `index.mjs` 与 `package.json`（9 个文件，不带 `.mini-dsh/`）；`case.json` 记录来源（批次、runId、manifest 提交 `23358c9`、`run.json` 与各文件的 sha256）、`validates: "grader"`、`expected: { verdict: "fail", failedTasks: ["st-3"] }` 与标注 `spec-asymmetry; batch comparison not supported`。`.gitattributes` 对 `test/fixtures/regrade/**` 关闭换行转换，保证哈希在 Windows 检出后不变。新增 `scripts/eval-regrade.ts`：先复制样本到临时目录，再用当前隐藏验收器评分，输出新的 grade 记录（样本摘要、验收器文件哈希、`verdict`、`reason`、逐子任务结果），不覆盖原始样本。`unknown` 三种原因：`missing_evidence`（缺样本文件或验收目标）、`incompatible`（夹具 id 未知、schema 不符、样本字节与记录哈希不符）、`grader_error`（验收器脚本不存在、无法启动或超时，不计为任务失败）。CI 判据为“实际判决等于预期判决（fail 还需失败任务一致）”，判出 unknown 视为未通过。`evaluateOrchestrationFixture` 新增可选 `tasks` 参数供注入验收器，默认行为不变。新增 `pnpm eval:regrade`，并由 `test/eval-regrade.test.ts` 随 `pnpm test` 进入 CI，不新增 job。ET-3c：`test/fixtures/regrade/README.md` 与 DEVELOPMENT §14.3 写明——只验证 grader 对旧产物的判决，不证明新版 Agent 不再犯错；本期只支持编排夹具类样本，V2 阶段快照留作后续来源。同次更新 TASKS 里 ET-1/2/3 的状态与提交号、PROGRESS 的 ET 进度。

验收：`pnpm check`（syntax ok: 272 files）、`pnpm lint`（304 files、无诊断）、`node --test dist/test/*.test.js`：707 项，677 pass、0 fail、30 平台条件 skipped。`test/eval-regrade.test.ts` 9 项通过——样本在当前 grader（含 ET-2 修订后的夹具定义）下仍判 `fail`/`st-3`；预期 `pass` 或不同失败任务时检查报不一致（grader 未被放宽）；样本最小且不含 `.mini-dsh/`；重评分不改动样本；三种 unknown 各一条（删除 `report.mjs`→`missing_evidence`；未知夹具 id 与样本被改动→`incompatible`；不存在的验收脚本与 1ms 超时→`grader_error`），且均不被 CI 判据接受。`node dist/scripts/eval-regrade.js`：`PASS batch01-parallel-composite-S-1 … [grade fail, failed st-3]`，Model requests: 0。

### ET-1c SWE 报告接入 trials 块并更正说明文字（2026-11-11）

`buildReport` 的 `perArm` 保留全部原字段与取值，新增 `trials`（取自 `sweTrials` + `summarizeTrials`：delivery、gradable、coverage）。更正说明：`summarizeEpisodes.denominator` 由"all planned episodes"改为"传入的记录（`buildReport` 传入已执行记录；计划分母见 `resolvedRateOverPlanned`）"；`perArm.note` 写明 `resolvedRate`/`wilson95` 用已执行分母、`resolvedRateOverPlanned` 用计划分母，且旧字段把评分错误与未评分计为未解决、`trials` 块则计为 unknown；`scoring.errorNote` 同步。`test/swebench-protocol.test.ts` 中钉住错误说明的断言改为反向断言。新增 `test/swebench-report.test.ts`：旧字段取值不变（planned 4、executed 3、resolved 1、resolvedRate 1/3、resolvedRateOverPlanned 0.25）、评分错误在 `trials` 中为 grader_error 且不计失败、重复与计划外记录使报告生成抛错。生成报告时遇到重复或计划外记录现在会抛错（此前静默按 Map 覆盖/多计），与 resume 口径一致。

另：上一提交（ET-1a/1b，`4443e6d`）推送时漏跑 CHANGES 新增后的全量回归，导致 `PROGRESS 的更新日期不早于 CHANGES 最新条目` 失败；本提交把 PROGRESS 更新日期改为 2026-11-11 并加入 ET 下一步，已恢复通过。

验收：`pnpm check`（syntax ok: 270 files）、`pnpm lint`（302 files、无诊断）、`node --test dist/test/*.test.js` 全量 692 项：662 pass、0 fail、30 平台条件 skipped。真实模型请求 0。

### ET-1a/1b 统一分母与区间：判决类型、summarizeTrials 与两个适配器（2026-11-11）

新增 `scripts/eval-trials.ts`：`PlannedTrial`/`TrialRecord`（判决 pass/fail/unknown，unknown 必带 `infrastructure | grader_error | missing_evidence`）；`summarizeTrials(planned, records)` 按臂输出 `delivery`（分母=计划数）、`gradable`（分母=pass+fail）各自的 Wilson 区间，以及 `coverage`（未执行与三类 unknown）。重复记录、计划外记录、重复计划项、缺原因的 unknown 直接抛错并报出 key；缺失记录计入未执行。适配器：`sweTrials`（manifest.schedule + runs + scores；infrastructure 且未 resolved→`infrastructure`，`classification=error`→`grader_error`，已执行无评分→`missing_evidence`）与 `orchestrationRecords`/`orchestrationPlanned`（兼容原始 `RunResult` 与公开样例；`infrastructure_error`→`infrastructure`，验收器 `exitCode===null`→`grader_error`）。本提交不改动任何既有报告；`buildReport` 接入在 ET-1c。

验收：`test/eval-trials.test.ts` 7 项通过，覆盖 计划 3/执行 2/通过 1（delivery 1/3、gradable 1/2，区间不同）、重复/计划外/全未执行反例，以及公开样例归一化为 S 2/4、D 2/4、R 4/4、R-serial 4/4（计划取自 `assembleRunMatrix()`）。`pnpm check`（syntax ok: 269 files）、`pnpm lint`（301 files、无诊断）、`node --test dist/test/*.test.js`：690 项，660 pass、0 fail、30 平台条件 skipped。真实模型请求 0。

### M0 只读委派移植回 main（2026-11-06）

按 [多 Agent 编排开发文档](../superagent/DEVELOPMENT.md) §13 的 M0，把 `feat/memory-team-eval-v2@2f2dca9` 中的方案 A 按文件移植到 main（分支 `feat/orchestration-m0`）：只读角色（MA-01）、任务组预算含 run guard（MA-02/02b、REV-01）、批次委派（MA-03/03b）、不重跑恢复与兄弟任务收尾（MA-04、REV-02）、reviewer 候选版本（MA-05）、CLI 开关与 `demo:team`（EV-01 的团队部分）。不移植记忆与 memory-team 评测执行器；`memoryHash`/`sha256`/`recordObject` 移到 `src/core/content-hash.ts`，有界读取移到 `src/core/bounded-file.ts`，委派中的记忆快照参数与 `memory_*` 只读工具项已删除。

提交：`e9b8a8e`、`f9b7adf`、`d20abeb`、`0dfe548`、`bf20603` 与随后的 CLI/`demo:team`/文档提交各自可单独 revert。验收：`pnpm check`、`pnpm lint`、全量 `node --test dist/test/*.test.js`（含新增的默认能力清单哈希钉住 `47105100…d6c1`、production 配置与委派/恢复/reviewer/预算测试）通过；`pnpm demo:team` 离线 PASS。默认关闭时行为与 v0.2.0 一致；未执行付费请求，CI 六项待推送后核对。

### PORT-13 v0.2.0 版本号与发布链接（2026-11-01）

PORT-12 新增可选组件与 SWE-bench 结果页，按次版本号发布：`package.json` 0.1.1 → 0.2.0；README（快速开始、当前状态）、PROGRESS（版本条目与下一步）与讲解页的 Release 链接改为 v0.2.0，PROGRESS 以纯文本保留 v0.1.0、v0.1.1 的说明。与 PORT-12 同一 PR，避免多一轮 CI。

验收：`pnpm install --frozen-lockfile` 通过，锁文件不变；`node scripts/build.js`、`node scripts/check-syntax.js`（208 files）通过；Biome 239 files、0 诊断；按 CI 步骤打包 `beforelanding-mini-dsh-0.2.0.tgz` 并在仓库外含空格目录安装，版本检查通过（0.2.0），`demo fix` 输出 `demo result: PASS`；完整离线回归 565 项：535 pass、0 fail、30 平台条件 skipped（含 Release 链接版本须与 `package.json` 一致的回归）。

### PORT-12b SWE-bench 结果页与展示边界（2026-11-01）

新增 `docs/SWE-BENCH-RESULTS.md`：数字取自分支 `b4b7c43` 的 `docs/context-budget/SWE-FULL-HARNESS.md`——最终 90 题 full 74 / minimal 61 / mini-SWE-agent 57，配对 18:1（p=7.6×10⁻⁵）、14:1（p=9.8×10⁻⁴）、10:6（p=0.454），估价 $3.640 / $1.647 / $1.396，每解决一题约 $0.049 vs $0.024；留出 50 题 32/30/27、p=0.227 作为不显著的前一轮列出。页内写明模型 `deepseek/deepseek-flash`、每条 $0.50 / 416,666 token、`testbed-v1`、三臂定义、题目划分（105 道曝光题与中断批 10 题排除）、超限敏感性，以及成本、未做逐项消融、SWE 专用工作流提示、单模型单基准、1 条越限与复现须用实验分支等限制。

展示边界改为“只发布这一项，且结论不离开成本与限制”：README 新增“评测”一节（结果、2.6 倍成本、未做逐项消融、组件默认关闭、结果页与使用指南链接），“范围”一条改指新实验分支；EVALUATION 第 3 类、讲解页两处、EVALUATION-SWEBENCH 展示边界、文档索引与 PROGRESS 的 SWE 条目同步；USAGE 新增“长单任务的可选组件”。`test/display-policy.test.ts` 删去“README 须写不展示模型评测结果”，新增两条：README 的“评测”一节须同时链接结果页、写成本与逐项消融；结果页须包含模型、题目划分、McNemar、不显著、限制、成本、逐项消融与默认关闭。展示面不得出现美元金额、分数表与“提升/成功率+数字”句式的原有规则保留。

验收：文档类回归全部通过；临时删掉 README 中的成本句后新规则失败（“评测一节须写成本”），随后恢复。`node scripts/build.js`、`node scripts/check-syntax.js`（208 files）通过；Biome 239 files、0 诊断；完整离线回归 565 项：535 pass、0 fail、30 平台条件 skipped。真实模型请求 0。

### PORT-12a 移植 SWE full harness 的可选组件（2026-11-01）

来源：分支 `improve/swe-harness-advantage-20261031` 相对其合并基 `dc7e659` 的产品侧改动（提交 `b3a5519`、`a8d70e7`、`04df868`）。新文件 `src/core/observation-mask.ts`、`src/core/run-guidance.ts` 与 `test/run-guidance.test.ts` 原样带入；`budget.ts`、`context-runtime.ts`、`contracts.ts`、`event-validation.ts` 的补丁 3-way 应用无冲突；`agent-loop-runtime.ts`、`plugins/agent-loop.ts`、`plugins/context.d.ts`、`plugins/tool-results.ts` 的冲突只因分支一侧带有 main 已撤回的 `setRunGuard` 与 `onStore`，解决时只保留新成员。`create-harness.ts` 按 main 的单 Agent 装配手工接线：`coding` profile 注册收尾检查与工作区探测（仅 `completionChecks` / `budgetNotices` 为真的 run 调用），`hostGuidance` 作为 `host:guidance` 系统提示段，`toolOutputCommandFormat` 传给结果插件。与分支不同，`capabilityManifest.policy` 只在显式设置时写入 `toolOutputCommandFormat` 与 `hostGuidance` 摘要，默认清单逐字节不变。SWE 运行器（`scripts/swebench/*` 的外部臂、testbed 环境、补丁导出排除）与 `test/swebench-full-harness.test.ts` 依赖 main 已撤回的外部适配器，留在分支。

`decisions-doc` 回归发现插入行使 DECISIONS 锚点偏移：`agent-loop-runtime.ts:366` → `:391`（`unknown`/`skipped` 补结果），`context-runtime.ts` 的 6/40/54/92/96 → 7/41/55/95/99；按原行内容逐条重定位，各只有唯一匹配。

验收：`node scripts/build.js`（strict 类型检查 + 构建）通过；`run-guidance.test.js` 10/10；`node scripts/check-syntax.js` 208 files；Biome 239 files、0 诊断；完整离线回归 564 项：534 pass、0 fail、30 平台条件 skipped（PROGRESS 同步后进度回归通过）。`MINI_DSH_BUDGET='{"observationWindow":6,"observationStep":3,"budgetNotices":true,"completionChecks":true}'` 时 `--show-config` 显示四键且来源为 environment；`{"observationWindow":0}` 被拒绝（expected positive safe integer）。真实模型请求 0。

### PORT-11 v0.1.1 版本号与发布链接（2026-10-31）

v0.1.0 之后 main 合入了锁文件的依赖漏洞修复（PORT-10），已发布的 Release 仍指向修复前的 `4de3219`。`package.json` 的 `version` 改为 0.1.1；`--version` 运行时读取 `package.json`，源码无需改动。CI 的 Package install job 原先写死 `grep -qx '0.1.0'`，改为 `grep -qxF "$(node -p "require('./package.json').version")"`，以后升版本不必再改工作流。README（快速开始、当前状态）、PROGRESS（版本条目与下一步）与讲解页指向 v0.1.1；PROGRESS 以纯文本保留 v0.1.0（`4de3219`）的说明，不再链接，以满足 Release 链接版本须与 `package.json` 一致的回归。`DELIVERY-20261030.md` 是带日期记录，测试中的 `version: '0.1.0'` 是合成 package 夹具，均不改。

验收：`pnpm install --frozen-lockfile` 通过，锁文件不变；`node scripts/build.js`、`node scripts/check-syntax.js`（205 files）通过；Biome 236 files、0 诊断；在本机按 CI 步骤打包 `beforelanding-mini-dsh-0.1.1.tgz` 并在仓库外含空格目录安装，新的版本检查通过（输出 0.1.1），`demo fix` 输出 `demo result: PASS`；完整离线回归 554 项：524 pass、0 fail、30 平台条件 skipped。

### PORT-10 锁文件内更新受漏洞影响的依赖（2026-10-31）

`pnpm audit --prod` 报 16 个已知漏洞（6 high、8 moderate、2 low），全部经 `@deepseek-ai/dsh-mcp-client@0.1.1-rc.2` 引入：`@modelcontextprotocol/sdk` 6 项、`fast-uri` 4 项，`zod`、`body-parser`、`hono`、`@hono/node-server`、`qs`、`ip-address` 各 1 项。该客户端声明 `@modelcontextprotocol/sdk ^1.12.0` 与 `zod ^4.4.3`，修复版本都在范围内。运行 `pnpm update --depth Infinity @modelcontextprotocol/sdk zod body-parser fast-uri hono @hono/node-server qs ip-address`（pnpm 11.22.0，锁文件通过供应链策略检查），`package.json` 未变；锁文件只变 9 个包：`@modelcontextprotocol/sdk` 1.30.0→1.32.2、`zod` 4.6.5→4.6.7、`body-parser` 2.3.0→2.4.0、`fast-uri` 3.1.8→3.1.9、`hono` 4.13.8→4.13.14、`@hono/node-server` 2.1.1→2.1.5、`qs` 6.16.0→6.17.1、`ip-address` 10.7.2→10.7.5，以及随 zod 变化的 `zod-to-json-schema` peer 标识。

MCP 冒烟（仓库外临时脚本，未提交）：仓库内没有连接真实 MCP server 的测试，`mcp-config.test.ts` 只覆盖配置解析。用 SDK 1.32.2 写一个带 `echo_upper` 工具的 stdio server，经 `loadMcpServers` 读入临时配置并传给 `createHarness`：`@deepseek-ai/dsh-mcp-client` 加载，工具注册为 `mcp__smoke__echo_upper`，直接调用返回 `MCP OK`。经 `root.tools.execute` 调用返回通用 `ToolError`，原因是驱动脚本未提供会话与审批上下文；把锁文件临时换回旧版（客户端解析到 SDK 1.30.0）后三项结果完全相同，确认与本次更新无关，随后恢复新锁文件。

验收：`pnpm audit --prod` 与 `pnpm audit` 均为 No known vulnerabilities found；`pnpm install --frozen-lockfile` 通过；`node scripts/build.js`、`node scripts/check-syntax.js`（205 files）通过；Biome 236 files、0 诊断；`mcp-config.test.js` 9/9；完整离线回归 554 项：524 pass、0 fail、30 平台条件 skipped。已发布的 v0.1.0 tarball 不随本提交改变；其依赖在安装时按范围解析。

### PORT-9 v0.1.0 发布与远端整理（2026-10-31）

远端整理：删除前逐个核对远端分支是否已并入 main、最后提交日期、文档引用与对应 PR，并从全部文档中提取提交 SHA，检查哪些只经待删引用可达——共 11 个，均来自 `component-closure/*`、`compare/nx50-baseline` 与 `nx51-loo/full`。先用 `git commit-tree` 建 `archive/experiments`（`02c3fae`），以 9 个实验分支末端为父提交，提交信息列出每个原分支与 tag 的完整 SHA 及恢复命令；确认 11 个被引用提交均为其祖先后，一次推送删除 `compare/nx50-baseline`、`component-closure/no-preview|no-projection|no-report`、`docs/nx51-loo-prep`、`nx51-loo/full|no-preview|no-projection|no-report`，已合并的 `demo/recording-prep`、`docs/architecture-diagram`、`docs/readme-gif-first`、`docs/readme-title-first`、`docs/slim-doc-index`，以及 4 个 `nx51-loo/source-*` tag（目标均为上述分支的祖先）。按用户选择保留 `improve/swe-component-effects-20261030`。仓库设置：`delete_branch_on_merge=true`，`has_wiki=false`，`has_projects=false`。

发布：PR #20 的 CI 41211546998 六个必需 job 全绿后以 merge commit 合并；PR head `7689c81` 与 main `4de3219` 的树同为 `d1e8139`。在干净的 `4de3219` 上 `pnpm pack`：`beforelanding-mini-dsh-0.1.0.tgz` 175,848 字节、124 个条目，不含测试、文档、`.env` 与样例，SHA-256 `6d41cab4b1a7c7bf5b93440ce6cff4d2d827701145436449151941d0375b3f56`；仓库外含空格目录安装后 `--version` 为 0.1.0、`demo fix` 输出 `demo result: PASS`。附注 tag `v0.1.0` 指向 `4de3219`，GitHub Release 附 tarball 与 `SHA256SUMS`，非 draft、非 prerelease；从 Release 下载后 `sha256sum -c` 通过。本地副本在 `D:\Agent\outputs\mini-dsh-v0.1.0`。npm 未发布。

文档：PROGRESS 的 CI 行改为 PR #20 的运行，新增 v0.1.0 条目，阻塞与下一步不再把 tag/Release 列为本轮之外；README 快速开始、当前状态与已知边界，USAGE 的本地打包与安装，讲解页的安装边界均指向 Release。`test/progress-sync.test.ts` 新增回归：README、PROGRESS、USAGE 与讲解页中的 `releases/tag/v*` 链接版本须等于 `package.json` 的 `version`，且 README 须有该链接；把 `version` 临时改为 0.1.1 时失败，随后恢复。`node scripts/build.js`、`node scripts/check-syntax.js`（205 files）通过；Biome 236 files、0 诊断；完整离线回归 554 项：524 pass、0 fail、30 平台条件 skipped。

### PORT-8 context-budget 目录说明（2026-10-31）

逐个统计本目录体积与引用：CHANGES 613 KB、TASKS 251 KB、PLAN 141 KB，均为 AGENTS.md 要求同步的工作文档；NX 报告、组件评测记录与 6 个探针合计约 250 KB。`scripts/eval-v2-report.ts` 的 `frozenSourcePaths` 按路径与 SHA-256 冻结 NX-42-EVAL-V2-PLAN、NX-45-DEVELOPMENT、NX-50-COMPONENT-AB、NX-51-COMPONENT-ABLATION，移动或改动会使既有 manifest 无法校验；`test/nx08-report.test.ts` 与 `test/eval-v2-report.test.ts` 也按路径读取其中三份。按用户选择不移动文件，新增 `docs/context-budget/README.md`（GitHub 浏览目录时直接渲染）：工作文档 5 份、冻结协议文档 4 份、历史报告 20 份、诊断探针 6 个，每项一句说明，描述取自各文件标题与页首注释。文档索引的开发档案加入口。新增 `test/context-budget-index.test.ts`：目录中除说明页外的每个文件都须以链接形式列出；`eval-v2-report.ts` 中出现的每个 `docs/context-budget/*.md` 都须列在“被冻结清单引用的协议文档”一节。

验收：新回归 2/2 pass；临时删掉说明页中一份历史报告与一份冻结文档的条目后两项均失败并点名缺失文件，随后恢复。`node scripts/build.js`、`node scripts/check-syntax.js`（205 files）通过；Biome 236 files、0 诊断；完整离线回归 553 项：523 pass、0 fail、30 平台条件 skipped。

### PORT-7b 说明 DEEPSEEK_THINKING 并加环境变量覆盖回归（2026-10-31）

`src/models/deepseek.ts:138` 把 `config.thinking ?? process.env.DEEPSEEK_THINKING ?? 'enabled'` 原样作为请求的 `thinking.type` 发送，但 `.env.example` 与 USAGE 都没有提到它。按 DeepSeek 官方 Chat Completions 文档，`thinking.type` 取 `enabled` 或 `disabled`，省略时默认开启。`.env.example` 在 `DEEPSEEK_BASE_URL` 后加注释示例，USAGE 的模型段说明取值与关闭后的表现（不返回推理内容，CLI 不显示 `[Thinking]` 段）。`test/env-docs.test.ts` 新增回归：遍历 `src/**/*.ts` 与 `plugins.config.ts` 中的 `MINI_DSH_*`、`DEEPSEEK_*` 名称（当前 16 个），每个都须出现在 `.env.example` 或 USAGE；评测专用变量只在 `scripts/` 读取，不在扫描范围。

验收：新回归在本提交通过；暂存掉本次 `.env.example` 与 USAGE 改动时失败（缺 `DEEPSEEK_THINKING`），随后恢复。`node scripts/build.js`、`node scripts/check-syntax.js`（204 files）通过；Biome 235 files、0 诊断；完整离线回归 551 项：521 pass、0 fail、30 平台条件 skipped。

### PORT-7a 评测变量移出配置模板（2026-10-31）

`.env.example` 是快速开始让用户复制的模板，后半段却列出 `pnpm eval:screening`／`eval:sequence` 的付费评测说明与 `MINI_DSH_EVAL_MODEL`、`MINI_DSH_EVAL_EVIDENCE_DIR`、`MINI_DSH_EVAL_CONTEXT_WINDOW`。这三个变量只由 `scripts/eval-screening.ts`（含其调用的 `eval-cli.ts`）读取，安装包也不带 `.env.example`。整段移到 `scripts/eval-screening.ts` 页首注释，补上证据目录的实际默认值 `.eval-evidence/<phase>-<scope>`；其余说明与代码逐项核对：官方端点窗口默认 1000000、自定义端点必填（`resolveContextWindow`），`--plan-only` 排在建目录与探测之前。脚本只改注释，运行行为不变。新增 `test/env-docs.test.ts`：`.env.example` 不得出现 `MINI_DSH_EVAL_`。

验收：新回归在本提交通过；把 `.env.example` 临时换回 `HEAD` 版本时失败，随后恢复。`node scripts/build.js` 通过；Biome 0 诊断；`git diff --check` 通过。

### PORT-6c 内部路线图移入历史档案（2026-10-31）

`docs/INTERNSHIP_ROADMAP.md` 是 2026-09-29 的完成度评估与路线图，页首叠有多条带日期修订，展示边界回归已禁止 README 与文档索引链接它，却仍位于 docs 顶层。用 `git mv` 移到 `docs/history/INTERNSHIP_ROADMAP.md`，正文不改，只把 27 处相对链接改为新位置（`../src` → `../../src`、`context-budget/` → `../context-budget/`）。同步仍在使用的链接：PLAN、REQUIREMENTS、NX-08-REPORT、本页两处旧条目与 2026-09-28 至 09-30 历史进度三处；DECISIONS 页首的路径改为新位置，行号不变。其余带日期记录里的纯文本路径描述当时状态，保留原样。

验收：文档链接、展示边界与 DECISIONS 回归通过（链接回归只核对 `.md` 目标，另逐个确认移动后文件的 16 个相对目标全部存在）；Biome 0 诊断；`git diff --check` 通过；完整离线回归 549 项：519 pass、0 fail、30 平台条件 skipped。

### PORT-6b 使用指南的 inspect JSON 版本号（2026-10-31）

实跑 PORT-6a 的 bash 命令时发现：USAGE 写 `inspect --json` 返回版本 `1`，实际输出 `"version": 2`。`2eb28d3`（2026-10-19，记录安全运行错误）把 `InspectReport.version` 升为 2 并新增 `errors`，当时未同步使用指南。USAGE 改为版本 `2` 并列出 `errors`；`test/session-inspect.test.ts` 新增回归，从 USAGE 读出写明的版本，与读取公开样例 `docs/samples/provider-recovery/events.jsonl` 得到的 `InspectReport.version` 比对。

验收：新回归在本提交通过；把 USAGE 临时改回 `1` 时失败（“USAGE.md 的 --json 版本与 InspectReport.version 不一致”），随后恢复。`node scripts/build.js`、`node scripts/check-syntax.js`（203 files）通过；Biome 234 files、0 诊断；完整离线回归 549 项：519 pass、0 fail、30 平台条件 skipped。

### PORT-6a 快速开始与使用指南补 bash 命令（2026-10-31）

README 的复制 `.env`，USAGE 的恢复会话、`inspect` 与本地打包安装原先只有 PowerShell 写法；CI 在 Ubuntu 上运行，Linux/macOS 读者需自行翻译。四处各补 bash 版本：`.env` 用 `[ -f .env ] || cp …` 保留已有文件（不用行为随 coreutils 版本变化的 `cp -n`）；恢复会话用单条命令前缀的环境变量，无需事后取消；打包安装与 CI `package-install` job 的步骤一致。两种 shell 通用的命令块（clone/build、demo、start、show-config、check/test）改标 `shell`，并在快速开始说明该约定。

验收：在 Windows Git Bash 逐条实跑：已有 `.env` 时内容保留；`MINI_DSH_SESSION_ID='abc' node dist/src/index.js --show-config` 按预期拒绝，证明变量已传入；`inspect` 三种形式读取 `docs/samples/provider-recovery/events.jsonl` 的副本（complete JSONL，46 事件）；打包安装在含空格目录完成，`--help`、`--version`（0.1.0）、`--show-config` 正常，`demo fix` 输出 `demo result: PASS`。文档链接回归通过，Biome 0 诊断，`git diff --check` 通过。

### PORT-5b 进度页漂移护栏（2026-10-31）

新增 `test/progress-sync.test.ts` 两项离线检查：PROGRESS 的“更新：”日期不得早于 CHANGES 中带日期标题的最新日期；README 以 `docs/images/demo-*` 嵌入演示图时，PROGRESS 不得再出现“演示录制…暂缓”。前者在任何新 CHANGES 条目之后强制复核当前状态页，后者挡住 PORT-5a 修的这类具体矛盾。

验收：新测试在本提交 2/2 pass；把 PROGRESS 临时换回 `12a5d53` 版本后两项均失败（“PROGRESS 更新于 2026-10-30，早于 CHANGES 最新条目 2026-10-31”与“README 已有演示图，PROGRESS 仍写‘演示录制暂缓’”），随后恢复。`node scripts/build.js` 与 `node scripts/check-syntax.js`（203 files）通过；Biome 234 files、0 诊断；完整离线回归 548 项：518 pass、0 fail、30 平台条件 skipped（PORT-1 的 546 项加本次 2 项）。真实模型请求 0。

### PORT-5a 进度页同步 10-31 的展示与 CI 状态（2026-10-31）

PROGRESS 停在 10-30：CI 仍引用 `46b8fb1` 的 41045952548，阻塞与下一步仍写“演示录制暂缓”，而 10-31 已把预算续跑动图放进 README 首屏，并在 `5fab772` 改了四个离线演示脚本的标题。核对 `gh run view 41175510465`：head 为 `06846d5`（PR #15 合并，含 `5fab772`），六个必需 job success、SWE PoC skipped；`git diff --stat 46b8fb1 06846d5 -- src test package.json pnpm-lock.yaml` 为空，`06846d5` 之后到 `12a5d53` 只改文档与图片。PROGRESS 据此改写 CI 行，新增动图条目（`scripts/demo-resume.tape` 驱动脚本化 `demo:resume`），阻塞与下一步改为“完整讲解视频尚未录制”，并写明本地安装包未重打。PLAN、REQUIREMENTS 与 TASKS 的范围行同步同一口径；DELIVERY-20261030 是带日期的验收记录，不改。

验收：`node scripts/build.js` 通过；`node --test dist/test/docs-links.test.js dist/test/display-policy.test.js dist/test/decisions-doc.test.js` 8/8 pass；Biome 233 files、0 诊断；`git diff --check` 通过。未改产品源码，未重复完整功能测试。

### PORT-4 重绘 README 架构图（2026-10-31）

README 顶部架构图改为可维护的矢量源 `docs/images/architecture.svg`，由 Chrome headless 以 1600×960 视口、2 倍缩放导出 `docs/images/architecture.png`（约 0.55 MB，原图约 1.5 MB）；采用深色底与彩色描边，兼顾 GitHub 浅色与深色主题；删除旧位图 `architecture-v1.png`。新图按 ARCHITECTURE 与现行源码标注模块：入口与 `createHarness` 装配，Agent Loop 的投影、预算预留、模型请求、授权与执行四步，左右两侧的上下文管理与模型/工具/审批，`events.jsonl` 事件日志，以及由事件派生的恢复续跑、只读 inspect 与交付证据。应用层闸门仍标注为非 OS 隔离。

验收：SVG 通过 XML 解析并带 `<title>` 替代文本；导出图人工检查无文字重叠；文档链接、展示边界与 DECISIONS 回归 8/8 pass；Biome 233 files、0 诊断；`git diff --check` 通过。未改产品源码，未重复完整功能测试。

### PORT-3 当前源码交付验收与本地材料收尾（2026-10-30）

新增 `docs/DELIVERY-20261030.md`，在文档索引提供入口；PROGRESS 将代码 CI 与交付状态更新为已核验。记录绑定生产代码/测试 `46b8fb196f2f6124fa742ba2193430b055311c8a` 与安装包来源 `14ec973919717a633180922db3b77ea399923070`。GitHub CI 41045952548 的 head_sha 与代码基线相同，整体 success；Ubuntu/Windows × Node 22/24、Linux isolation 与 Ubuntu package-install 六个必需 job 全绿，SWE PoC 按配置 skipped。

Windows 正常用户环境通过 pnpm 11.22.0 的 Node 入口 pack，在新建 `consumer space` 目录 `add --ignore-scripts` 安装；另一个空白 `sample project` 中的已安装 CLI 通过 version/help/show-config/inspect，版本 0.1.0、日志 complete JSONL、无记忆/委派专属工具。tarball 124 个条目，无 .env/.git/测试/文档目录或专属产物。打包时仅 TASKS 状态页待提交且不进入包，包内输入未改动。安装包与 SHA256SUMS/verification.json 保存在本地 `D:\Agent\outputs\mini-dsh-portfolio-20261030`，包 SHA-256 为 `99259733b145d8b1c3154ead365a148d9a9929a925d166b73e1b5f339b60a74d`；独立重算 retainedTarball 哈希一致。不是 npm/Release 发布。

本地 `mini-DSH-wrapup` 更新本版验收与展示面核对、工作索引、简历技术锚点与五题问答；旧验收与问答/锚点日期备份保留。核对 restore、unknown、settle、model/start 及 D-21/D-22、R-22/R-23 的现行行号与关键字。未读取/重写实际简历 docx，不以项目扩展或 Git 作者名替本人确认贡献；演示脚本、分镜与录制继续暂缓。

最终验证：文档/展示/代码锚点回归 8/8；526 个本地链接 0 缺失；历史进度正文去除链接目标后与来源逐字相同；Biome 232 files、0 诊断；`git diff --exit-code 46b8fb1 -- src scripts test package.json pnpm-lock.yaml .github` 退出 0；`git diff --check` 通过。无新增代码，不重复完整功能测试，引用 PORT-1 的 546/516/0/30 结果和当前代码 CI。真实模型请求 0，未发布或部署。

### PORT-2 当前文档与历史状态分离（2026-10-30）

架构页改为实际的 MCP stdio 薄启动器与 `childEnvironment` 行为，区分 SDK 协议职责、显式凭据转交及文件系统边界；讲解页统一 Windows 本地/Ubuntu CI/macOS 未验证的安装范围；AGENTS 的 lint 说明与当前四个 CI job 一致。文档索引将消融标为已执行并链接描述性结果，记忆/协作只链接分支。

将 `main@5ae84d1` 的 PROGRESS 正文归档到 [历史快照](../history/PROGRESS-2026-10-01--2026-10-28.md)，仅重定向相对链接与扩展分支文档；忽略 Markdown 目标地址后逐字比较原文与归档，完全相同。新的 PROGRESS 只维护当前单 Agent 状态、独立实验分支、实际验收、CI 与暂缓录制，不把过去的 R10 付费计划或已完成消融继续列为当前待办。链接扫描另发现本文件两条旧 fixture README 路径错误，已机械改为相对本文件的正确目标，历史事实不变。

验收：`node --test --test-reporter=tap dist/test/docs-links.test.js dist/test/display-policy.test.js dist/test/decisions-doc.test.js` 为 8/8 pass、0 fail/skip；对 README、AGENTS、PROGRESS 与 docs 下 Markdown 的文件/图片/源码链接扫描（排除代码示例）520 个、0 缺失；`node node_modules/@biomejs/biome/bin/biome check .` 为 232 files、0 诊断；`git diff --check` 通过。产品源码、配置与模型实验未改动，未重复完整功能测试；延用 PORT-1 的当前代码基线完整回归，跨平台 CI 单独核验。

### PORT-1 main 撤回记忆与只读协作（2026-10-30）

按用户范围，main 只交付单 Agent，记忆与只读协作仅保留在远端 `feat/memory-team-eval-v2@2f2dca9f4f968485d9eb5f950f2accf173ce4539`。开始前 `git ls-remote --heads origin` 核实分支仍在，`git merge-base --is-ancestor 5841f79 origin/feat/memory-team-eval-v2` 退出 0，确认包括 PR #7 的四项独立修复及后续分支工作。

以 PR #7 第一父提交 `a5d9191` 为基准，只恢复该 PR 改动的生产源码、专属脚本/测试、package 命令、环境模板及代码锚点；专属需求、评测与历史证据移出 main 工作树，仍可从分支和 Git 历史读取。README、使用指南、讲解页与旧专题链接同步指向独立分支；提示扩展会话使用独立目录，不把专属事件日志混用于 main。保留后续组件 LOO 代码及原结果，没有重写历史或重跑付费实验。

验收：`git diff --exit-code a5d9191 -- src` 退出 0；现有装配测试增加 main 不暴露 memory/delegation/taskGroups 服务与工具的断言。`node scripts/build.js` strict 类型/构建通过；`node scripts/check-syntax.js` 为 202 files；`node node_modules/@biomejs/biome/bin/biome check .` 为 232 files、0 诊断。正常用户权限 `node --test --test-reporter=tap dist/test/*.test.js` 为 546 tests / 516 pass / 0 fail / 30 skipped，日志 `D:\Agent\tmp\mini-dsh-port1-tests-20261030.log`；30 项为 Linux 隔离条件用例，未计为通过。`node dist/scripts/recompute-report.js docs/samples --check`、`node dist/scripts/check-coding-fixtures.js`、`node scripts/benchmark-components.mjs --compare docs/samples/components-baseline.json` 均退出 0；三组件比较通过。`git diff --check` 通过。真实模型请求 0；演示录制暂缓。

### DOC-R2 架构图置顶与目录职责介绍（2026-10-28）

按用户要求将原有架构图移到 README 第一行、项目标题之前；后部“架构与扩展”改为目录树，说明 app/core/plugins/models/tools/utils、插件配置、脚本、测试及文档的职责，再用关键源码链接说明从入口到装配和 Agent Loop 的关系。保留“实现入口”标题，既有讲解页锚点继续有效；图片仅展示一次。

核对目录树涉及的 12 个目录/文件路径全部存在，图像确为首行且引用唯一；`git diff --check` 通过。正常用户权限下执行 `node scripts/build.js`、`node scripts/check-syntax.js`（227 files）及 `node --test dist/test/*.test.js`，完整 584 项（554 通过、30 平台条件跳过、0 失败），包括文档锚点与展示边界回归。产品源码和配置未改动，真实模型请求 0。

### DOC-R1 README 产品介绍与使用入口（2026-10-28）

以当前主仓 `5579b82` 为基线重组 README：首屏说明用途和适用人群，用一个编程任务串起规则读取、审批、编辑、检查与交付；核心能力按使用收益介绍，快速开始提供源码构建、免密钥修复演示及真实模型接入，日常命令按使用场景组织。架构图和源码入口后移；保留权限、恢复、预算、发布与评测展示边界。新增 [使用指南](../USAGE.md) 承接完整 CLI、预算续跑、会话恢复、日志检查、配置来源、记忆/协作及本地 tarball 安装；修正旧 inspect 示例依赖尚未定义的 `$miniDsh` 的问题，同步文档索引与讲解页链接。产品源码、模型适配器、默认配置和评测结果未改动。

采用 AGENTS 允许的直接 Node 等价命令验收：`node scripts/build.js` 通过 strict 类型检查和构建，`node scripts/check-syntax.js` 通过 227 文件语法检查。受限环境的完整回归停在超时命令的进程树清理环节，未将该次运行记为通过；正常用户权限运行 `node --test dist/test/*.test.js` 完成 584 项（554 通过、30 平台条件跳过、0 失败），覆盖已有 Markdown 锚点及展示边界回归。`node dist/src/index.js demo fix` 输出 `demo result: PASS`，`--help` 与 `--show-config` 正常；`node node_modules/@biomejs/biome/bin/biome check .` 检查 259 文件、0 诊断。另对四份入口文档的 72 个本地文件/图片链接逐项检查存在性，README/使用指南中所有 PowerShell 代码块通过语法解析；`git diff --check` 通过。真实模型请求 0。

### SW-R1 撤回 main 中的 SWE 正式实验（2026-10-28）

按用户确认，以 PR #12 merge `94d1728` 的第一父提交为撤回基准，恢复其引入前的代码、测试和 package.json；不重写 Git 历史。完整四臂外部适配器和正式结果保留在 `feat/swebench-formal-results@dc7e659`，不重新合并 main。保留后续 README 展示面护栏、中文文档及其它非 SWE 改动；处理四份翻译文档的撤回冲突，并将 README、文档索引和进度中的结果入口指向独立分支。

`pnpm` 引导访问 npm registry 失败，按 AGENTS 允许的等价命令验收：`node scripts/build.js` 通过；`node scripts/check-syntax.js` 227 文件通过；`node node_modules/@biomejs/biome/bin/biome check .` 259 文件零诊断。沙箱内 Bash/子进程回归受限，正常用户权限下完整离线回归最终为 584 项、554 通过、30 平台条件跳过、0 失败。首次正常权限回归发现展示边界文档断言缺失，恢复边界说明后定向 5/5 与完整回归通过。`git diff --check` 通过；模型调用 0。


### CE-P2 四臂开发批结果与中断边界（2026-10-28）

四份完整付费批次按 `full → no-preview → no-projection → no-report` 顺序分别授权，每批 12/12，价格峰值估价分别 $1.28431524、$1.334783124、$1.354099452、$1.335197268，合计 $5.308395084（含探针储备，不是账单）。首次 no-report 在第五条中断，4/12 条完整，1 个模型请求缺 provider usage，原始证据保留并排除；新目录的完整重跑另获授权。比较器按源码提交、manifest、观察 digest、tool schema、共同配置、批次顺序、provider usage 和离线探针验证，17 项检查全部 true；可靠完成 11/12、12/12、12/12、11/12，产物验收四臂均 12/12。三项归因均 `inconclusive`，不改变组件默认行为或摘要后裁剪默认关闭。逐题逐重复读数、费用边界和完整文件哈希见 [开发批结果](COMPONENT-LOO-PAID-RESULT.md) 与 [机器比较记录](../samples/component-loo-paid-20261028.json)。公开记录不含原始 prompt 或工具正文，报告与 JSON 对照验证通过，文档步骤模型请求 0。

### CE-P1 消融比较器后处理读数修正（2026-10-28）

四批付费执行完成后复核发现，原比较器仅在“去掉组件后资源变差”时计算重复方向：当去掉组件后资源变好，`repeatConsistent` 可对空集合返回 true，掩盖两次重复相反；离线机制变差而付费读数反向时，也误写为“未达阈值”。现在对超过 5% 的任一方向都检查两次重复，冲突写 `repeat-directions-conflict`；付费方向与离线机制相反时写 `paid-direction-opposes-offline-mechanism`。这只修正归因解释，三项 `inconclusive` 结论与原始批次证据不变。新增双重复反例，覆盖预览臂冲突与投影/报告臂反向。

`pnpm check` 因 pnpm 引导访问 npm registry 失败；按 AGENTS 允许的等价命令运行 `node scripts/build.js`（exit 0）、`node scripts/check-syntax.js`（226 files）、定向测试 11/11、设置固定 WSL runtime 后 `node --test dist/test/*.test.js`（579/579，0 fail，0 skipped）；Biome 257 files、0 诊断，`git diff --check` 通过。修正后的四臂比较器全部 16 项协议检查通过，三臂仍为 `inconclusive`，但原因字段现与实测方向一致；后处理额外模型请求 0。


### CE-F1 PR #8 合并后的四臂零付费重冻（2026-10-27）

PR #8 merge commit `54a1921` 的六项 CI 全绿。full 评测 HEAD 固定为该 merge；三个回退臂各自应用两项审查修复后重新运行 `pnpm check` 和定向测试（14/14、14/14、15/15、15/15）。官方 DeepSeek 模型版本、thinking、1M 窗口和峰值单价仍与协议一致，新快照时间 `2026-10-27T12:51:07Z`。四臂重新 `eval-v2-freeze`、`--validate-only` 全过，独立审计确认共同字段/非组件文件逐字相同、源码精确差异、tool schema、源码身份与探针输出一致；每臂 12 条计划、实际运行/付费请求 0。按峰值价机械储备每批 $21.1355904，拟定每批 $22、四批 $88 硬上限，尚未执行任何付费批次。提交号、digest、日志哈希、复现与后续授权边界见 [合并后冻结](COMPONENT-LOO-POSTMERGE-FREEZE.md) 和 [机器记录](../samples/component-loo-postmerge-freeze-20261027.json)。

### CE-R2 消融归因双向质量差异（2026-10-27）

PR #8 审查发现，`qualityLoss` 只检查“去掉组件后变差”，若回退臂可靠完成或产物验收比 full 明显更好，仍可能把资源方向和离线探针组成 `signal`。现在保留单向 `qualityLoss` 用于效率权衡，另以双向最大绝对差定义 `qualityDifference`；任一质量读数超过 1 条时 `reviewRequired=true`、归因为 `inconclusive`，先读逐题轨迹。新增 full 质量下降 2 条而 no-preview 资源变差/离线机制变差的反例，断言不能标为组件收益。`pnpm check` syntax 226 files；相关 25/25 测试、`pnpm lint` 256 files 0 诊断，和 CE-R1 同一完整工作树验收。历史付费证据未改写。

### CE-R1 评测提交与源码提交身份一致（2026-10-27）

PR #8 审查发现冻结器此前只验 `sourceBaseCommit` 为评测 HEAD 的祖先，无法拒绝两次提交之间修改产品源码。冻结与运行入口现用 `git diff --quiet SOURCE EVAL -- src` 检查，任何产品源码差异在模型请求前报错；比较器及 manifest 冻结清单纳入该检查文件。临时 Git 仓库正反例验证文档变更通过、`src/**` 变更拒绝。`pnpm check` syntax 226 files，相关 25/25 测试、`pnpm lint` 256 files 0 诊断（CE-R2 的未提交测试也在同一工作树中通过）。原 2026-10-27 四份零付费证据保留为当时固定 HEAD 的结果；合并后按新代码重新冻结。

### CE-2 证据换行修正（2026-10-27）

CE-1 `4251382`、CE-2 `6bbc1de` 分别对应计划中的协议收口与冻结验收；随后单独修正新增机器记录的换行。`.gitattributes` 对 docs/samples/** 设置 -text，首次写入 CRLF 导致 git diff --check 报行尾空白；改为 LF 后复检通过。JSON 解析值及四份 manifest/probe 原始文件、digest 均不变，不改写已有提交。最终 lint 254 files、0 诊断。

### CE-2 四臂重新冻结与零付费验收（2026-10-27，完成）

CE-1 提交 `4251382` 已推送。从最新 main `0b8b973` 重新派生三个独立回退源码提交，分别 check/针对性测试通过后，再应用相同评测代码。源码变体源提交与评测 HEAD 的 `src/**` 一致；四份 manifest 各 12 条，合计 48 条计划，全部 `--validate-only` 通过（wsl-bwrap、paidRequests=0）。规范化共同字段及非组件文件逐字相同，精确源码路径审计通过，四臂显式 prune=false、tool schema 一致。

离线预览通过 12→0（fullRecall 全部 12/12），投影 propertyReads 32,982→2,284,323，报告 snapshotOpens 6→91；投影/报告输出哈希一致。源码定向测试 no-preview 14/14、no-projection 机制 4/4＋实际 compaction 四文件 46/46、no-report 6/6，三臂 check 与应用评测代码后的 check 全过。full 另从干净源码 HEAD 运行探针；没有伪造 sourceCommit。新证据根 `D:\Agent\outputs\component-eval-closure-20261027\`，evidence/ 为空，真实 episode 0、provider 请求 0。

实际命令：各评测工作树 `pnpm check`、`node dist/scripts/eval-v2-freeze.js --config CONFIG --output MANIFEST`、设置 MINI_DSH_V2_RUNTIME 后 `node dist/scripts/eval-v2-run.js --manifest MANIFEST --validate-only`；各源码工作树 `node scripts/benchmark-components.mjs --out PROBE`；`node D:/Agent/outputs/component-eval-closure-20261027/audit.mjs` 检查四份实际材料，全项通过。提交号/digest/哈希/复现与边界见 [冻结验收](COMPONENT-EVAL-CLOSURE.md) 和 [机器记录](../samples/component-eval-closure-20261027.json)。CE-2 不修改冻结输入；付费执行与实时价格核对/重冻仍需另行安排，未授权。

### CE-1 组件评测协议收口（2026-10-27，完成）

从 main `0b8b973` 复用未合并的 `3752ca4`（原实现作者与提交记录保留），引入独立 `component-loo` 与四臂比较器。NX-50 的比较器/历史门槛不变；LOO 的包文件必须完全相等，源码仅允许精确组件路径差异。`scripts/eval-v2-component-protocol.ts` 集中维护新协议的调度、裁剪开关、允许路径与诊断阈值。

补齐原准备代码的校验缺口：四臂预算显式冻结 `postCompactionPrune=false`；全部四批严格按预注册顺序、不重叠；比较器重新验证 manifest 与每条 observation，核对汇总 digest 和 provenance，拒绝共同配置漂移、重复/伪造观察和源码路径新增/删除。离线机制与付费归因分开，5% 仅为诊断阈值，不输出 mergeEligible 或显著性结论。

本轮实测：`pnpm check` → syntax 224 files；设置 `MINI_DSH_V2_RUNTIME=D:\Agent\tmp\nx42-runtime\unpack` 后 `pnpm test` → **576/576，0 fail，0 skipped**（包含隔离验收）；复核发现可选源码 pin 的空配置被误拒绝，修复后重新 `pnpm check` 与五个 eval-v2 相关测试文件 → **26/26**；`pnpm lint` → 253 files，0 诊断。`node dist/scripts/check-coding-fixtures.js` → 25 项 expected=true；`node dist/scripts/eval-offline.js` → 12/12 completed/accepted；`node scripts/benchmark-components.mjs --compare docs/samples/components-baseline.json` → tools/compaction/reports 全过、providerRequests=0。

初次沙箱 pnpm 引导因无法联网校验签名失败；正常用户环境 `pnpm install --frozen-lockfile --offline` 与以上检查使用固定 pnpm 11.22.0 通过，未修改锁文件、未跳过签名。本轮完整日志在仓库外 `D:\Agent\outputs\component-eval-{test,targeted,fixtures,offline}-20261027.log`；真实 provider 请求 0。NX-50 历史源码比较器的三条回归用例保持不变并通过。

### NX-51 24 条 prune 开/关结果：摘要下降假设未获支持（2026-10-25）

两臂各 12/12 执行，`incomplete=false`；manifest 除 `sourceBaseCommit`、`gitCommit` 与 `src/**` 外逐字相同，均通过 `--validate-only`。实际 usage 估价 on `$1.734961`、off `$1.352154`，合计 `$3.087115`，低于 $44 上限。

读数：摘要次数 3→**7**、摘要耗时 43,249→**105,394 ms（+143.7%）**、主动耗时 967,446→**1,332,173 ms（+37.7%）**、输出 token 127,305→**188,915（+48.4%）**、provider token 4,115,550→**5,224,805（+27.0%）**；可靠完成 11→**10**（新增失败为 R04/1 的 `token_budget`），产物验收 12→12。`context/prune` 在 R04/0、R04/1、T04/0、T04/1 共 5 条，行为确实触发，但没有带来摘要下降。逐题差值在重复间方向不一致（U02/0 摘要 1→0，U02/1 0→1；B03、F02 两重复方向相反），24 条不足以区分采样方差与机制效应。

结论：离线反事实（T04/0 后两次摘要本可避免）**没有在真实轨迹上复现**；按预注册规则不把“摘要后裁剪”作为默认行为推广。完整表、逐题配对与复现见 [NX-51-PRUNE-RESULT](NX-51-PRUNE-RESULT.md)。

决策回填：新增 `postCompactionPrune` 策略开关并**默认关闭**；两条持久化回归测试显式开启，另增默认关闭用例，默认投影回到 main。验收：隔离完整 `pnpm test` **526/526，0 fail，0 skipped**；定向 `budget`／`context`／`compaction-recovery`／`nx38-covenant` 28/28；`pnpm check` 197 files、`pnpm lint` 224 files 0 诊断、`pnpm fixtures:check` 25 项 `expected=true`、`pnpm eval:offline` 12/12 accepted、`pnpm bench:components` 三项比较全过。真实模型请求 0（本段只回填开关与测试）。

### NX-51 变慢任务离线诊断、摘要后裁剪与持久化（2026-10-25）

只读复用 NX-50 两批 24 个 episode 的 `events.jsonl`，把墙钟拆成模型等待、摘要、工具与投影开销。新增 `scripts/analyze-eval-timing.mjs` 与 `docs/samples/nx51-timing.json`（不含 prompt/模型正文/工具正文）；口径与逐题归因见 [NX-51-TIMING-DIAGNOSIS](NX-51-TIMING-DIAGNOSIS.md)。

读数：旧/新主动耗时 899,287→959,303 ms（+60,016），其中主请求模型等待 775,096→783,688（+8,592）、摘要 38,479→83,483（**+45,004**）、工具 84,001→90,072（+6,071）、投影/循环约 1.7～2.1 s。输入 token 3,937,718→3,647,881，输出 token **127,701→143,322（+12.2%）**；逐 episode 墙钟与输出 token 的 R²=0.983，>10 s 请求 9→19 次。F02 的 +23.8 s 集中在 repeat 1（输出 2.2k→6.7k，含一次 3.6 s 命令冷启动）；T04 的 +82.5 s 中 44.4 s 是摘要次数 1→3；R04 两 repeat 方向相反（+88.3 s / -51.9 s）。`read_file` 与 `task_report` 合计不足 0.4 s，报告正文会进入上下文但直接墙钟可忽略。

根因：`project()` 只在输入超过硬目标 65,536 时裁剪，而压力线是 52,428；压力摘要只压当前 task，已结束旧任务仍占 35,765～41,127 token，摘要后几次请求又越线。修改 `ContextBudgetRuntime.project()` 增加可选 `pruneTargetTokens`，主循环在压力摘要 applied 后按 `postCompactionTargetRatio × compactionBudget` 重投影并裁掉已结束旧任务。摘要仍先发生，保留 NX-38 covenant 的“模型摘要可带下旧知识”路径；单任务、显式 `/compact`、摘要失败/拒绝不改变。

**持久化**：裁剪决定写成 `context/prune` 事件（`targetTokens`、`removedTaskIds`、可选 `summarySeq`），`project()` 读取日志里全部 prune 的并集并在后续轮次、`/continue` 与重启恢复中继续排除。原始事件一条不删，`read_history` 仍按 seq 回读旧阶段；`context/prune` 也计入崩溃折叠，决定先于请求额度检查落盘。没有 `context/prune` 的旧日志行为不变。

验收：新增 `compaction-trigger` 两条回归——目标案例确实裁掉旧任务；后续轮次、`/continue`、重启恢复都不带回它们，且 `read_history` 仍读得到旧阶段原文。原“不可约前缀”与“溢出兜底”用例改用当前 task 自身构造（旧任务在摘要后可裁，不再构成不可约前缀），语义不变。定向 `budget`／`context`／`compaction-recovery`／`nx38-covenant` 28/28（covenant 4/4）；`MINI_DSH_V2_RUNTIME='D:\Agent\tmp\nx42-runtime\unpack' pnpm test` **525/525，0 fail，0 skipped**；`pnpm check` 197 files，`pnpm lint` 223 files 0 诊断；`pnpm fixtures:check` 25 项 `expected=true`、`pnpm eval:offline` 12/12 completed/accepted、`pnpm bench:components` 三项比较全过，均 exit 0。**真实 provider 请求 0**；真实收益与三项组件归因需按 [NX-51 消融设计](NX-51-COMPONENT-ABLATION.md) 另行授权。

### NX-50 PR5 组件版本对照：两批执行与门槛结果（2026-10-25）

旧版 manifest `6d50a359…`（被测 `74f8e89`，评测 `c17145a`）与优化版 `9746c90f…`（被测 `0b24b32`，评测 `adabea5`）分别在干净工作树冻结并通过 `--validate-only`；两批各 12/12 执行、无 missing/invalid、provider usage 全覆盖、estimated=0。预注册顺序先优化版（03:52–04:09 UTC）后旧版（05:55–06:10 UTC），中间等待旧版单独授权。

结果：旧/新可靠完成 **12/12 对 12/12**、产物验收 **12/12 对 12/12**；token **4,065,419→3,791,203（-6.75%）**，主动耗时 **898,977→958,913 ms（+6.67%）**，模型请求 206→189、工具调用 357→332、工具错误 23→22、预览截断 19→18、压力压缩 3→5、cache-read 两版均 57,728。比较器 `gate.status=pass`、`mergeEligible=true`、`reasons=[]`，无单题双退步。峰时价 usage 估价旧版 `$1.337245368`、新版 `$1.269039468`，均低于单批 $22 授权上限；这是估价，不是供应商账单。

逐题 token 变化不均：U02 -65.0%、F01 -51.5%、R04 -3.9%，而 B03 +19.5%、F02 +30.9%、T04 +22.2%；主动耗时在 B03/F02/R04/T04 上升，其中 F02/R04/T04 单题升幅超过 15%，但预注册门槛按两批总量判定。完整表、证据路径与解释边界见 [NX-50-RESULT](NX-50-RESULT.md)。两批串行且时间窗不同，cache 可能跨会话共享；不作显著性、泛化或单项组件归因。证据在 `D:\Agent\outputs\nx50-component-ab-20261025\`，原始 prompt/输出未进仓库。main 合并待用户确认。

### NX-50 PR5 组件版本对照的零付费准备（2026-10-25）

新增独立 `component` split 与 `NX-50-component-ab-v1` 协议，固定 `U02`、`B03`、`F01`、`F02`、`R04`、`T04` 六道此前无真实模型曝光的 formal fixture，只跑 `context` 臂，每题两次；每版 12 条 episode，整题预算与 NX-45 相同（1M token / 64 请求 / 128 工具 / 600 秒）。旧版 `74f8e89` 与优化版 `0b24b32` 各自在干净树上冻结，manifest 同时记录被测 `sourceBaseCommit` 与实际评测 `gitCommit`；比较器只允许 `src/**` 与已知 `package.json` 脚本差异。

提交边界：`f3aab1f` 协议/冻结/单臂报告与文档；`5665293` runner 单臂 block、严格守卫与 provenance；`e4dfe4b` 离线比较器与门槛；本条目所在提交只回填状态。`developmentReserveUsd` 由固定 24 条/baseline 参数化为可指定臂与 episode 数，默认值保持历史读数。比较门槛在开跑前固定：新版可靠完成/产物验收各允许 1 条 episode 容差；token 与主动耗时不得超过旧版 1.15 倍；单题两次都退步为 `review-required`，不自动合并。

零付费实测（优化版 checkout）：`pnpm check` → syntax 197 files；`MINI_DSH_V2_RUNTIME='D:\Agent\tmp\nx42-runtime\unpack' pnpm test` → 523 tests / 523 pass / 0 fail / 0 skipped；`pnpm lint` → 221 files / 0 diagnostics；`pnpm fixtures:check`、`pnpm eval:offline`（12/12 completed/accepted）、`pnpm bench:components`（tools/compaction/reports 三 gate）均 exit 0。`eval:v2 --split component --plan-only` 输出 6 题、1 臂、12 episodes、12 blocks，caps 与预留一致；比较器定向 3/3。未读取 API key、未发 provider 请求、未创建付费证据目录、未合并 main。两版 manifest 的冻结、digest 与 `--validate-only` 及后续付费执行结果见上一条。

### OPT-4 冻结对照门禁与最终交付（2026-10-25）

新增 `pnpm bench:components`、`test/component-benchmark.test.ts`、最终 `components-optimized.json` 与 `docs/COMPONENT-OPTIMIZATION.md`。基线 `74f8e89`、候选生产源码 `14a0d1c6e8eb1519cd27e8cc61ce0011927536cd`；两版协议 SHA-256 为 `34af74cd9143ec2680db33a8ae1b4231c8b0ea50d716ee9ad788cfd86c019f28`，冻结脚本未改。基线文件 SHA-256 与协议钉版并进入完整测试，另验证将已通过的工具探针当基线时不能报告空改进。`.gitattributes` 固定协议脚本 LF，避免 Windows checkout 改变字节指纹。

结果：工具尾标记 3/12→12/12，正文额度 9/12→12/12，全文回读两版均 12/12；最大历史事件属性读取下降 98.82%，报告文件打开次数下降 97.01%，两类选定证据输出哈希相同。未测其他组件、真实模型成功率或泛化，不追溯修改 NX-45。独立功能提交为 `00c8e32`、`cd17cbc`、`fda47d0`，新增边界 `14a0d1c`；基线提交 `c2ee97b`。原计划五步因复核发现独立失败边界增加 OPT-1b，六个步骤均可单独回退，没有 squash/amend/rebase。

最终实际检查：正常用户权限 `pnpm test` → 517 tests / 487 pass / 0 fail / 30 skipped；`pnpm check` → syntax 195 files；`pnpm lint` → 219 files / 0 diagnostics；`pnpm bench:components` → 三 gate 通过；`node dist/scripts/check-coding-fixtures.js` exit 0；`node dist/scripts/eval-offline.js` → 12 planned / 12 executed / 12 completed / 12 accepted；`node dist/scripts/eval-estimate.js` → exit 0（估算器/语料哈希保持）；`node dist/scripts/recompute-report.js docs/samples --check` → 两条报告和 RESULTS 均一致。原始本地输出在 `D:\Agent\outputs\mini-dsh-components-20261025`，公开合成测量随仓库提交。30 项隔离测试由 Linux CI 实测，本机不计为通过。无真实 provider 请求、新模型费用、npm 发布或部署。

### OPT-1b 极小命令额度的失败边界（2026-10-25）

独立提交 `14a0d1c`。最终复核发现：即使裁剪 helper 返回空尾部，展开原始 `stream` 仍可能保留采集的 tail；同时两流各 `max(1, floor(limit/2))` 在总额度为 1 时会分配 2 字节。现明确覆盖原 tail（无完整字符时 undefined），并按 stdout ceil/stderr floor 分配。新增 1/2 字节双流、中文字符放不下和 sparse ref 全文回读用例；18 个冻结对照探针未改。含待提交 OPT-4 门禁的完整工作区回归 517 tests / 487 pass / 0 fail / 30 skipped；lint 无诊断，语法 195 files。OPT-4 的门禁/最终证据另提交；没有合并或改写已有提交。

### OPT-3 报告查询内复用文件版本（2026-10-25）

`fileVersionQuery` 只缓存本次查询的 hash/location 或读取失败；`taskReport` 的变更、检查与覆盖视图共享读取器，独立查询/分页各自重新读盘。文件正文不进入缓存，取消命中前仍检查；Bash 验证前后的读取不共享。PLAN 明确报告不是文件系统原子快照，`acceptance: not_asserted` 与失败/过期/未知、声明覆盖边界不变。

固定报告探针 1/8/32 条检查均输出与基线相同的证据哈希；文件打开次数从 5/19/67 降到 2/2/2，最大案例下降 97.01%。新增真实查询断言：变更文件和配置各读一次，失败检查仍在；修改配置后下一次查询变 stale，已取消查询拒绝。定向 task-report/task-verification/task-changes 8/8。

完整 `pnpm test` 首次仅决策文档源码锚点失败：新增函数插入中间移动了编辑器锚点；现把函数移至文件末尾，保留原行号。复跑 513 tests / 483 pass / 0 fail / 30 skipped；strict build、语法 194 files、lint 无诊断。真实 provider 请求 0。

### OPT-2 摘要投影索引（2026-10-25）

`surfaceSeqs` 建立事件 seq 和可见位置索引，不再对每个 shadowed seq 扫描全事件；只按事件类型选初始可见集，不在选择阶段序列化所有未被遮蔽工具的参数。摘要替换顺序、协议闭合、unknown 与原始用户请求保护规则不变，没有缓存跨请求或改写日志。

固定对照脚本的 compaction gate 通过，三个输出 SHA-256 与基线完全一致。64/256/1024 工具组的事件 `seq/type` 读取为 10,529→1,610、140,225→6,302、2,133,569→25,070，最大案例下降 98.82%；该指标不等同于时间复杂度或模型 token。5 次计时中位数仅作环境相关观测，不作 CI 门槛。新增冻结旧实现 oracle，80 个 seed 各 12 次比较嵌套、缺失、不连续、协议不闭合、unknown/用户请求保护，并确认不修改事件；另测选择阶段不序列化未遮蔽参数。

验收：定向 surface/context/compaction-plan/compaction-runtime 37/37；完整 `pnpm test` 513 tests / 483 pass / 0 fail / 30 skipped；build 严格类型通过，`node scripts/check-syntax.js` 194 files，`pnpm lint` 无诊断。构建清理 dist 与第一次语法检查并发造成文件暂缺，该检查已在构建结束后重跑通过；后续避免并发构建与 dist 读取。真实 provider 请求 0。

### OPT-1 预览头尾共享额度（2026-10-25）

`previewWindow` 从同一正文额度分配头尾，保留阈值边界的尾部信息与中段游标；普通结果推荐从中段偏移回读。Bash 两流各分一半；合法的采集头尾重叠先去重再存储，避免 quota/integrity 误报。PLAN/REQUIREMENTS 显式修订 D-20；历史 JSONL 与 NX-45 结论未改。

固定脚本未改：`node scripts/benchmark-components.mjs --compare docs/samples/components-baseline.json --component tools --out <output>` 通过，12/12 同时满足尾部可见、头尾合计不超正文额度、完整 ref 回读；基线为 0/12 同时满足。两个新增回归覆盖 1～64 字节 ASCII/Unicode 额度及重叠稀疏命令结果；定向 tool-results 13/13。

完整回归首次 511 tests / 480 pass / 1 fail / 30 skipped：旧压力探针只有 stdout，依赖超额尾部达到压缩阈值。现改为同时填满 stdout/stderr，共享原 16 KiB 正文额度，不改阈值、预算和断言、不改 fixture 或冻结对照集；复跑 511 tests / 481 pass / 0 fail / 30 skipped。`pnpm check` 193 files、`pnpm lint` 无诊断。真实 provider 请求 0。新请求指纹与旧录制可能不同，不把本次结果追溯套用旧实验。

### OPT-0 组件对照基线（2026-10-25）

基于远端 main `74f8e89721820ef514e26df71cbb05e0c69683c7`，冻结 `scripts/benchmark-components.mjs` 与 `docs/samples/components-baseline.json`。12 个工具输出边界/Unicode/长输出探针、3 个嵌套摘要历史（64/256/1024 工具组）、3 个重复检查报告（1/8/32 条检查、2 个文件）。脚本使用实际生产组件、真实临时文件与结果存储；不装配 provider、不运行模型或 Bash。机制断言与原文回读均成功，工具预览的问题作为测量结果保留：9/12 丢失尾标记，3/12 头尾合计超正文额度；最大历史投影事件属性读取 2,133,569 次，32 检查报告打开文件 67 次。

验证：`pnpm check` → 193 files；正常权限 `pnpm test` → 509 tests / 479 pass / 0 fail / 30 skipped；`node scripts/benchmark-components.mjs --root .eval-evidence/components-baseline --out docs/samples/components-baseline.json` → exit 0；`pnpm lint` → 无诊断。基线编译产物副本位于忽略目录 `.eval-evidence/components-baseline`；JSON 记录源提交、脚本和模块哈希，不依赖本机目录发布原始日志。改动前已列明独立提交边界。后续不得重写本基线或为获得分数修改脚本/题目。

### R00—R11 本轮收尾核验（2026-10-20，工作分支 tip）

- 代码 tip `bece051`（其后仅文档提交）。本轮新增提交：`6113bc7`（MCP stdio 显式 env）、`430234e`（SWE-bench 执行器）、`d11fb80`（发布/部署拆分）、`0568c6d`（Windows MCP 进程树终止）及对应文档回填。
- 本地最终验证：`pnpm test` → 509 tests / 479 pass / 0 fail / 30 skipped；`pnpm check` → syntax ok: 193 files；`pnpm lint` → 214 files / 0 diagnostics；`pnpm fixtures:check`、`pnpm eval:offline`、`pnpm eval:estimate`、`node dist/scripts/recompute-report.js docs/samples --check` 均退出 0。
- tip CI：[run 39426019898](https://github.com/BeforeLanding/mini-DSH/actions/runs/39426019898) → 六个 job 全绿（Ubuntu/Windows × Node 22/24、isolation、package-install）；`Official SWE-bench no-model PoC` 在普通 PR 配置下 skipped，按配置跳过，不计为通过或失败。
- 合并：PR #3 以保留提交历史的 merge commit `a58ab5d441185479f4bc83aca30f4b6f63f3f902` 合并到 main；main [CI 39428240871](https://github.com/BeforeLanding/mini-DSH/actions/runs/39428240871) 六个 job 全绿，PoC 同样按配置 skipped。历史红灯 run 39133594202 保留为历史证据。
- 边界：5 题/50 题付费运行、外部基线适配器、50 题镜像 digest、官方价格快照未完成/未授权；npm 发布、tag/Release、ECS 部署未执行；作者归属中 `unknown`/`CodexSandboxOffline` 待用户确认。

### R10 正式评测执行器零付费准备（2026-10-20，工作分支验收完成）

**提交**：`430234e`（`feat: add a pre-registered SWE-bench batch runner`）。新增 `scripts/swebench/run.ts`、`report.ts`、`workspace.ts`，扩展 `protocol.ts`、`preregister.ts`、`package.json`、`docs/EVALUATION-SWEBENCH.md` 与三个测试文件。

**行为**：
- 冻结文件同时含 development（默认 5 题）与 formal（50 题）两个批次；开发题先按独立 seed 选，正式批排除它们；排除规则、arm 顺序与交错 schedule 在预注册时写死。
- 原始 dataset 行在预注册时只保留运行字段，`patch`/`test_patch`/`FAIL_TO_PASS`/`PASS_TO_PASS`/`hints_text` 被剥离；执行器再次拒绝仍含这些字段的输入。prompt 只插入 `problem_statement`。
- 缺模型 id、价格快照、基线 commit/命令、镜像 digest 或批次上限时 `freezeStatus: draft`；只有齐备且显式 `--finalize` 才为 `frozen`，执行器拒绝 draft。
- 每 episode 复用 `createHarness`，预算取冻结的请求/工具/时间/输出上限；单题金额上限用最大单价反推保守 token 上限。保存 session JSONL、终态、usage、空/非空 patch；基础设施失败或未知 usage 停批；批次金额与 episode 数有硬上限；`--resume` 跳过已完成/中断 episode。
- 判分独立于 Agent：每个 arm 写官方 predictions（含空 patch），每批每臂新 `run_id`；官方判分失败记为 error 并保留在主分母。报告输出 planned/executed、每臂 Wilson、预声明配对四格与精确 McNemar、失败分类和三条预声明失败轨迹，并关联 events/patch/session。
- 用真实 500 行 Verified 数据生成了零付费 draft：`D:\Agent\outputs\mini-dsh-swebench-preregistration-20261020\manifest-draft.json`（`seed=20261020`，开发 5、正式 50、11 个 repository、4 臂、200 + 20 episodes、$110 配置上限、`paidRequests: 0`）。`freezeStatus: draft`，缺模型、价格、基线命令与逐题镜像 digest；不是最终冻结，也未据此宣称任何成绩。

**实际命令与结果**：
- `node --test dist/test/swebench-protocol.test.js dist/test/swebench-preregister.test.js dist/test/swebench-run.test.js` → 17 tests / 17 pass / 0 fail。覆盖 sanitize/gold 拒绝、schedule、Wilson/McNemar、成本与未知 usage、manifest 校验、预注册 draft→frozen、脚本化 runner 的正常/空 patch/停批/恢复。
- `pnpm test` → 508 tests / 478 pass / 0 fail / 30 skipped（30 条为需 `MINI_DSH_V2_RUNTIME` 的平台隔离用例）。
- `pnpm check` → syntax ok: 192 files；`pnpm lint` → 213 files / 0 diagnostics。
- `430234e` 的 CI run 因后续推送被取消，不作为验收证据；其代码包含在后续 tip 的 required CI 中。

**边界**：没有执行任何付费模型调用、5 题开发批次或正式 50 题。`external` 基线臂只有配置契约，执行器明确拒绝未提供适配器的 external arm；50 题选择/镜像 digest、价格快照、开发批次观测和付费授权仍缺。本条目只证明执行器与离线验收，不构成模型能力结果。

### R07 后续：MCP stdio 显式 env 边界（2026-10-20，工作分支 CI 通过）

**提交**：`6113bc7`（`fix: start stdio MCP servers with an explicit environment`）。新增 `src/app/mcp-stdio-launcher.ts` 与 `cross-spawn` 类型声明，`createHarness` 对 stdio 条目应用 `secureStdioEntry`；`cross-spawn` 7.0.6 作为直接依赖（与 MCP SDK 的 Windows `.cmd` 解析一致）。

**根因证据**：MCP SDK 的 stdio transport 只接受 `env` 对象并在内部 `spawn`；`@deepseek-ai/dsh-mcp-client` 的 `buildChildEnv` 是 `scrubbedParentEnv()`（只按名称丢弃 `KEY`/`PASSWORD`/`SECRET`/`TOKEN` 与 `DSH_*`）加显式 env，因此代理、`SSH_AUTH_SOCK`、`NODE_OPTIONS`、真实 HOME 会继续传给 server；SDK 没有替换 env 的接口。启动器是可行的适配层：SDK 仍负责连接、协议与生命周期，进程由本仓库按 `childEnvironment` 启动。

**行为**：启动器只继承 PATH、locale、临时目录与 Windows 系统目录；HOME/USERPROFILE/XDG 指向独立临时目录；显式 `${ENV_NAME}` 引用按名从启动器环境转交，值不进入 argv；`HOME`/`USERPROFILE`/`HOMEDRIVE`/`HOMEPATH`/`XDG_CONFIG_HOME`/`XDG_CACHE_HOME`/`NODE_OPTIONS` 拒绝显式转发。对启动器自身显式置空 `NODE_OPTIONS`，避免 SDK 继承的 loader 在清洗前生效。stdio EOF 后宽限 1 秒再终止，避免 Windows 留下孙进程。未修改 `node_modules`，未临时改写 `process.env`。

**实际命令与结果**：
- `node --test dist/test/mcp-config.test.js` → 9 tests / 9 pass / 0 fail；新增真实 mock 子进程断言 fake provider key、`HTTP(S)_PROXY`、`ALL_PROXY`、`SSH_AUTH_SOCK`、`NODE_OPTIONS` 均不出现，显式 `MOCK_TOKEN` 与 PATH 按契约出现，HOME 为 `mini-dsh-mcp-*` 临时目录，dispose 后 server pid 退出；既有 list/call/timeout/disconnect/dispose 与拒绝审批保持通过。
- `pnpm test` → 497 tests / 467 pass / 0 fail / 30 skipped；`pnpm check` syntax 187 files；`pnpm lint` 208 files / 0 diagnostics。
- 后续 `0568c6d`：Windows 上用 `taskkill /pid <pid> /T /F` 终止整棵 server 进程树（`npx`/`.cmd` shim 的孙进程不会残留）；定向 `mcp-config` 仍为 9/9。
- [CI 39421704013](https://github.com/BeforeLanding/mini-DSH/actions/runs/39421704013) 六个 job 全绿；`Official SWE-bench no-model PoC` 为未触发配置下的 skipped，不计为通过或失败。

**边界**：这是环境变量传播面的收敛，不是文件系统或进程级沙箱；MCP server 仍能读取当前用户可读的文件，显式配置 server 仍表示信任。SDK 目前没有直接注入自定义 transport 的接口，故采用启动器而非替换 SDK。

### 发布与生产部署拆分（2026-10-20，工作分支）

**提交**：`d11fb80`。`deploy-ecs.yml` 删除 `push.tags` 触发器，仅保留 `workflow_dispatch`；checkout 直接使用 `inputs.ref`。`docs/ECS_DEPLOYMENT.md` 同步为「tag/Release 不触发部署，部署只能手动派发」。新增 `test/ecs-workflow.test.ts` 机读断言 workflow 无 `push`/`release`/`tags` 触发器。

**实际命令与结果**：`node --test dist/test/ecs-workflow.test.js dist/test/docs-links.test.js` → 2 tests / 2 pass / 0 fail。未推送 tag、未创建 Release、未派发部署、未访问 ECS。

**边界**：本项只改变触发条件与文档；部署机制本身（SSH、bundle、原子切换）未重新执行，也未获得部署授权。

### R10 候选环境一致性与无模型 PoC 验收（2026-10-20，工作分支 CI 通过）

**结论**：固定发布镜像与数据集 base 的源码树哈希不同，但逐路径内容完全一致；差异是镜像构建留下的纯 mode 变化。候选容器已完成宿主文件工具↔容器 Bash 双向验证、隔离检查、候选补丁导出与独立官方判分。最终提交 `f52699c` 的手动 [CI 39395532729](https://github.com/BeforeLanding/mini-DSH/actions/runs/39395532729) 七个 job 全部通过。

**根因证据**：镜像 HEAD `5efaed257c694e4452b4c8361aae1cd9cdefd6d1`（tree `67df329450c30a6d53661f9c01ce3d486df750ba`）与数据集 base `cffd4e0f86fefd4802349a9f9b19ed70934ea354`（tree `7d23c0279ecd62722b2c0d71d6596bbd9eabdd32`）比较，`git ls-tree -r` 共 1828 个条目，blob/type 差异 0，唯 1758 个路径为 `100644→100755`；`git diff-tree -r --raw` 同样是 1758 个 `M`、对象变化 0。因此不是内容漂移。

**提交**：
- `5b296d3` 新增 `scripts/swebench/source-consistency.ts` 与 `test/swebench-source-consistency.test.ts`：先比较逐路径对象 ID（忽略 mode），再以 raw diff 交叉核对；内容、增删路径、类型差异一律拒绝。仅当内容等价才把 HEAD/工作区 mode 归一到 base，mode 证据写入候选证据。定向 7/7。
- `74144db` 修正非法 `--mount … ,rw`（bind mount 默认读写），并断言 `Mounts[0].RW=true`。
- `bc7a704` 恢复官方镜像 HOME。该提交把根因写成 `/root/.gitconfig`，后续 CI 证明该判断不成立（镜像未持久化 `safe.directory`），由下一条修正。
- `217fd95` 用 `GIT_CONFIG_COUNT=1`／`GIT_CONFIG_KEY_0=safe.directory`／`GIT_CONFIG_VALUE_0=/testbed` 注入信任项，等价于官方评分脚本运行时的 `git config --global --add safe.directory`，且不写只读根。
- `9bff11a` 在工具失败时输出有界的 name/value，避免远端只看到断言失败。
- `f52699c` 候选容器改用宿主 uid/gid。原配置是 root + `--cap-drop ALL`，失去 `CAP_DAC_OVERRIDE` 后无法写宿主用户拥有的 bind mount 文件；改 UID 比加回能力更严格，仍保留 cap drop、无网络、只读根与单一挂载。官方评分仍由独立官方容器完成。

**CI 结果**（`f52699c`，[39395532729](https://github.com/BeforeLanding/mini-DSH/actions/runs/39395532729)）：Ubuntu/Windows × Node 22/24 四组测试通过，isolation 38/38/0/0 通过，package-install 通过，SWE-bench PoC 通过。候选证据已下载到 `D:\Agent\outputs\mini-dsh-swebench-poc\ci-39395532729`：

- `sourceConsistency`：`contentEqual=true`、`entries=1828`、`modeDifferenceCount=1758`、`modeTransitions={"100644->100755":1758}`、`rawDiffEntries=1758`、`rawContentChanges=0`。
- 工具调用 `write_file → bash(cat) → bash(append) → read_file` 全部非错误，`hostWriteVisibleInContainer=true`、`containerWriteVisibleOnHost=true`、`pathEscapeRejected=true`。
- `network="none"`、`mounts=["/testbed"]`、`privileged=false`、`readonlyRoot=true`、`containerUser="1001:1001"`、`providerRequests=0`。
- 候选 patch 独立判分报告：`submitted=1`、`completed=1`、`resolved=1`、`unresolved=0`、`empty_patch=0`、`error=0`；评分日志 `Unstopped containers: 0`、`Unremoved images: 0`。同一 run 两次 gold 判分均 resolved／0 error。
- 镜像 digest 仍为 `swebench/sweb.eval.x86_64.sympy_1776_sympy-20590@sha256:3a282752833ce34730ee0621e22033501c993f45742775ca57f04c9ff27178a0`。

**本地验证（`f52699c`）**：`pnpm test` 494 tests／464 pass／0 fail／30 skipped；`pnpm check` syntax 186 files；`pnpm lint` 206 files／0 diagnostics；`pnpm fixtures:check`、`pnpm eval:offline`、`pnpm eval:estimate`、`node dist/scripts/recompute-report.js docs/samples --check` 均退出 0（离线复算与 RESULTS 完全一致）。

**边界**：本项只证明候选工作区/工具路径与官方评分通道，不证明模型能力、候选环境对所有任务的等价性，也不等于 5 题开发批次或 50 题正式结果。付费模型调用、数据集全量运行与新增云资源仍需单独授权。

### R10 发布镜像与数据集源码树确实不同（2026-10-20，拒绝候选，待差异归因；已由上方条目解决）

[CI 39389944509](https://github.com/BeforeLanding/mini-DSH/actions/runs/39389944509) 的两次 gold 判分仍通过，但候选预检确认发布镜像 HEAD tree `67df329450c30a6d53661f9c01ce3d486df750ba`，数据集 base tree `7d23c0279ecd62722b2c0d71d6596bbd9eabdd32`，并非只差提交元数据。程序仍在 Agent 启动前失败，不能用 `git reset` 掩盖差异。已加受限的变更路径诊断（不输出源码或 patch），下一次实测用于判断镜像内有哪些额外文件；若来源不适配，要另建固定 base 的镜像并标明派生环境，不能称其为原发布镜像。

### R10 镜像 HEAD 与源码树分离核验（2026-10-20，本地检查通过，CI 待复跑）

[诊断 run 39389384812](https://github.com/BeforeLanding/mini-DSH/actions/runs/39389384812) 确认导出 Git 根就是候选目录，数据集的 `cffd4e0…` 对象在镜像内存在且类型为 commit；镜像 HEAD `5efaed…` 标题为 `SWE-bench`。因此不能仅以 HEAD 不同断言文件内容不同，也不能忽略差异。新增 HEAD/base 整棵 Git tree 哈希比较：只在完全相同且 base 对象存在时将候选 HEAD 重置到声明的 base；树不同则继续红灯并记录两棵树哈希。无付费请求，实际树是否相同待下一次手动 CI。

### R10 首次候选实测红灯诊断（2026-10-20，待复跑）

手动 [CI 39388591825](https://github.com/BeforeLanding/mini-DSH/actions/runs/39388591825) 的固定数据／官方 gold 判分、Node 构建均通过；候选脚本从发布镜像导出的 checkout HEAD `5efaed257c694e4452b4c8361aae1cd9cdefd6d1` 与数据集声明的 base `cffd4e0f86fefd4802349a9f9b19ed70934ea354` 不同，按预设守卫在 Agent 启动前失败。补充导出 Git 根、base 对象有无和 HEAD 标题诊断，下一次 CI 用证据确认是路径误指还是官方镜像与固定 revision 不兼容。此前两次 gold 判分只证实官方评分通道执行，尚不证明候选 base 匹配；不改为跳过该检查。

### R10 候选路径与容器适配（2026-10-20，本地契约通过，手动 CI 待实测）

新增 `scripts/swebench/docker-candidate.ts`：`createHarness` 的 Bash runner 将候选宿主 cwd 显式映射到容器 `/testbed`，不透传宿主 env；越界路径在 Docker 派发前拒绝，Docker exec 超时／取消后移除拥有的候选容器并禁止再次派发。`scripts/swebench/poc-candidate.ts` 从固定 digest 官方镜像导出 base checkout，核对 base commit 与干净 Git 状态；以 `--network none`、只读根、无权限提升、仅 `/testbed` 候选目录挂载运行脚本化零模型 harness。宿主 `write_file`→容器 Bash `cat`、容器 Bash 写入→宿主 `read_file` 双向验证后销毁候选容器；只有此后才把公开已知 patch 应用于候选目录，导出预测并用新 run_id 交官方判分器。独立测试 `test/swebench-candidate.test.ts` 2/2 覆盖路径逃逸、env 不传播与超时清理；`pnpm check` syntax 184 files、`pnpm test` 489/459/0/30、`pnpm lint` 204 files／0 diagnostics。Docker 实测尚未通过，不提前宣称候选 PoC 完成。

### R10 官方无模型判分通道实测（2026-10-20，通过，候选适配待验）

提交 `1007c68` 的手动 [CI 39387381791](https://github.com/BeforeLanding/mini-DSH/actions/runs/39387381791) 七 job 全绿。官方 v3.0.17 判分器以固定 Verified 单题 `sympy__sympy-20590` 的公开 gold patch，使用 `mini-dsh-39387381791-gold-1` 与 `-gold-2` 两个 run_id 独立判分；两份官方报告均 resolved／0 error，runner 无该运行的残留容器。镜像 digest 为 `swebench/sweb.eval.x86_64.sympy_1776_sympy-20590@sha256:3a282752833ce34730ee0621e22033501c993f45742775ca57f04c9ff27178a0`；manifest 与日志已下载到独立输出目录 `D:\Agent\outputs\mini-dsh-swebench-poc\ci-39387381791`。provider 请求 0。此结果仅验收官方判分通道，不代表 mini-DSH 能解决该题；候选工作区与工具路径适配还需验证。

### R10 官方无模型判分通道准备（2026-10-20，本地预检通过，官方 Docker 判分待运行）

公开 Verified parquet 固定 revision `c104f840cc67f8b6eec6f759ebc8b2693d585d4a`、SHA-256 `a45b1fe4e2f0c8390b2b2938ac83e92ed5979000856808f3679c07812e9e6dcd`，官方兼容 harness v3.0.17 固定 `3f01bd622c0a22c00406139f69a234ef08225f22`。`scripts/swebench/poc_official.py` 在独立输出目录检查 500 行与固定 `sympy__sympy-20590` base commit；`--execute` 调官方判分两次且使用不同 run_id，只有两次 resolved、零 error、无残留容器与可记录镜像 RepoDigest 才通过。金标准 patch 仅限无模型评分通道，不注入候选 Agent。CI 新增手动 `swebench_poc` 输入，普通 PR CI 不运行该资源较重 job；证据 artifact 不上传 gold patch 或完整数据。Windows 本地固定数据预检及脚本语法、YAML 解析通过。本机 Docker Desktop Service 停止，当前账户不能启动，官方 Docker 判分尚未运行；候选文件/Bash 同树与安全边界仍待独立验证。

### R06 后续：主请求可选校准接入（2026-10-20，工作分支验收完成）

运行预算新增 `tokenCalibration`（默认关闭）及 `tokenCalibrationMaxMultiplier`（1–10）；从当前会话已确认事件重建 provider usage，只对同模型／同工具 schema 的主请求应用滚动保守分位校准。投影和硬输入上限使用不小于原值的有效估算，`model/start` 仍记录原始估算，避免训练反馈；`context/projection` 另存原始估算与版本、参数、有效样本数、乘数。旧事件可读，默认路径不变；摘要请求仍仅观测。更新 DECISIONS 位移锚点。提交 `d4dc476`：定向 `node --test dist/test/token-calibration.test.js` 7/7；`pnpm check` syntax 181 files；`pnpm test` 487 tests／457 pass／0 fail／30 platform skip；`pnpm lint` 201 files／0 diagnostics。[CI 39385717730](https://github.com/BeforeLanding/mini-DSH/actions/runs/39385717730) 六 job 全绿。无真实 provider 请求，不据此默认开启校准。

### R09/R11 当前提交 CI 验收（2026-10-20）

`30ec880a438bc74d9f2cc494cc85545d5372c761` 的 [CI 39382540216](https://github.com/BeforeLanding/mini-DSH/actions/runs/39382540216) 六个 job 全部通过：

- Ubuntu/Windows × Node 22/24 四组均 **485 tests / 455 pass / 0 fail / 30 skipped**（30 条为需要 `MINI_DSH_V2_RUNTIME` 的隔离用例）。
- `Isolation (ubuntu-latest, Node 22)`：**38 tests / 38 pass / 0 fail / 0 skipped**，包含真实 bwrap preflight 与 V2 fixture。
- `Package install (ubuntu-latest, Node 22)`：从 tarball 在仓库外含空格路径安装，`--version`/`--help`/`--show-config`/`demo fix`/`inspect` 通过，包内无 test/docs/samples/.env。

R09 的 `public-evidence` 测试在 CI 中验证 checksum、report 复算、inspect 完整性与 RESULTS 一致；R11 的 Ubuntu 安装验收完成。main 未合并；npm 发布、tag/Release 与 ECS 部署未执行。

### R11 许可证、离线 demo 与可安装包（2026-10-20，Windows 本地通过，Ubuntu CI 待验证）

`LICENSE` 由 MIT 文本加两行版权组成：Jeffery JIA 与教程基线 huangjunsen（`huangjunsen0406/mini-dsh`，MIT，README 记录止于 `c5fc9c4`）；`NOTICE` 说明基线边界、不把 `unknown`/`CodexSandboxOffline` 映射为个人、不重写历史，以及直接依赖许可证（cordis MIT、dsh-mcp-client MIT、dotenv BSD-2-Clause）。`package.json` 改为 `@beforelanding/mini-dsh@0.1.0`，保留 `private: true`；`npm view` 确认 `@beforelanding/mini-dsh` 与 `mini-dsh` 当前均 404（未注册）。

新增 `src/app/demo.ts` 与 CLI `mini-dsh demo [fix]`：临时项目初始 `add` 返回 `a-b`，脚本化模型执行失败检查→读文件→edit_file→通过检查；不读 `.env`、不联网、不需要 key，也不依赖仓库测试 fixture。`test/demo.test.ts` 覆盖 PASS 与事件。新增 `docs/CASES.md`、`docs/ARCHITECTURE.md`、`docs/README.md`；README 首屏链接 RESULTS/EVALUATION/CASES，本地 tarball 安装说明改用实际文件名。CI 新增 `package-install` job，在 Ubuntu 的含空格路径安装并执行 `--version`/`--help`/`--show-config`/`demo fix`/`inspect`，并拒绝包里出现 test/docs/samples/.env。

Windows 实测：`pnpm pack` 得到 `beforelanding-mini-dsh-0.1.0.tgz`，内容只有 `dist/src`、`dist/plugins.config.js`、README/LICENSE/package.json，无 test/docs/samples/.env；在 `consumer space` 安装后 `--version`=0.1.0、`--help`、`--show-config`（MCP disabled）、`inspect` provider-recovery 样例（exit 0）与 `demo fix`（PASS）均通过。本地完整 `pnpm test` 485 tests / 455 pass / 0 fail / 30 skipped、`pnpm check` syntax 181 files、`pnpm lint` 201 files / 0 diagnostics。未发布 npm、未打 tag/Release、未部署 ECS；Ubuntu 安装结果待 CI。

### R10 SWE-bench 离线预注册与预算适配（2026-10-20，离线完成，运行未授权）

新增 `scripts/swebench/protocol.ts`：repository 分层 + seeded 轮转选题、预算上限、prediction 校验、宿主→`/testbed` 映射与 episode 汇总。`scripts/swebench/preregister.ts` 输出 `instances.json`，记录 dataset revision、官方 harness commit、选中实例、四臂、评分规则、配置上限与 `paidRequests: 0`；镜像 digest 明确列为待补。`docs/EVALUATION-SWEBENCH.md` 固定 PoC 前置条件：独立判分、工作区/容器文件与 Bash 一致、容器无密钥/HOME/Docker socket/oracle、清理无残留。

验收：`test/swebench-protocol.test.ts` 5/5；用 60 条合成元数据实跑 CLI，得到 50 题 / 3 repository / 4 臂 / $109.50 配置上限 / 付费请求 0。**未执行且未声称完成**：真实 SWE-bench 数据集与镜像、无模型判分 PoC、开发批次、正式 50 题、任何付费模型调用。这些阻塞于 dataset revision、镜像 digest、同模型基线与付费授权。

### R09 公开合成证据包与离线复算（2026-10-20，本地通过，待 CI）

`scripts/export-public-evidence.ts` 生成两条脚本化完整轨迹：`normal-fix` 与 `provider-recovery`（首次 429→重试成功，事件含 `model/retry`）。每条包含 events、patch、verification、manifest、report、SHA256SUMS；manifest 记录 source commit/dirty、模型标签、预算、任务集与 seed、tool-schema digest、策略版本、环境、合成价格快照与缺失计数。事件写入前把临时目录与主目录替换为 `<tmp>`/`<home>`；合成 usage 明确标为 provider 形态但仅用于复算，不冒充真实计费。

`scripts/recompute-report.ts` 不联网、不需要 key：逐个校验 SHA256SUMS，从 `events.jsonl` 重算 `report.json`，用 `inspectSession` 确认完整可读，并重建/比对 `docs/RESULTS.md`。成本口径为 `(input−cacheRead)×inputPrice + cacheRead×cacheReadPrice + output×outputPrice`（每百万 token）；estimated 尝试 excluded 并记入 `costBasis`，不补零。新增 `test/public-evidence.test.ts` 在 CI 中执行同一校验，并断言 provider-recovery 至少一次 retry、轨迹无绝对用户路径。`docs/EVALUATION.md` 区分回归 fixture、合成样例与真实模型运行，明确 NX-45 原始日志私有。

本地两条样例均 `accepted=true`；`normal-fix` 5 请求/4 工具/1 预期前置检查错误/$0.001218；`provider-recovery` 6 请求/1 retry/4 工具/$0.001218；`recompute-report --check` 与 `test/public-evidence.test.ts` 通过。真实 provider 请求 0；当前提交 CI 待验证。

### R08 隔离后端与 required CI job（2026-10-20，本地契约通过，待远端隔离验证）

`scripts/eval-v2-isolation.ts` 改为 `IsolationBackend` 接口：平台选择、capability manifest、preflight、run、dispose 分离。Windows 继续走 `wsl.exe` + `bwrap`；Linux 新增原生 `bwrap` 参数（宿主 `/usr/bin` 提供 bash/coreutils，固定 runtime 提供 Node 22 与 `/usr/share/nodejs`，工作区以外不挂载）。preflight 在真实 bwrap 中检查工作区可写、无宿主 sentinel、无非回环网络接口、150 ms 超时后后代进程不能继续写文件，并计算 runtime digest（Node 二进制 + `eval-v2-runtime.sha256`）。`createIsolatedCommandRunner` 保持原入口并自动选择后端；`eval-v2-run`、`smoke-run`、fixture probe 与 V2 fixture 改为传 `runtimeRoot`，`distro` 仅 WSL 使用。

`.github/workflows/ci.yml` 新增 `isolation` job（ubuntu-latest / Node 22）：安装 bubblewrap、准备固定 runtime、构建，然后运行契约、隔离实测与 V2 fixture 测试。任何 `# SKIP` 都使 job 失败，失败上传 TAP，避免“跳过即绿”。新增 `test/eval-v2-isolation-contract.test.ts` 4 条覆盖路径映射、平台专用参数、后端选择与 runtime 指纹；隔离实测测试改为在 Windows/Linux 都只依赖 `MINI_DSH_V2_RUNTIME`。

首次远端 isolation job 在“准备固定 runtime”步骤失败：旧脚本的 `.deb` 版本清单（如 `libada-url0-3`）不在 ubuntu-latest 的仓库里。处置：`eval-v2-prepare-runtime.sh` 改为下载官方 `node-v22.22.1-linux-x64.tar.xz`，用固定 SHA-256 校验后解包到同一条 `usr/bin/node` 路径；不再依赖发行版包版本。`probe` 也改为在 backend 自己的 workspace 内建探测目录，sentinel 放在绑定范围之外。第二次远端运行进入测试后暴露 Ubuntu 24.04 的 AppArmor 无特权 userns 限制：`bwrap: loopback: Failed RTM_NEWADDR: Operation not permitted`；CI 在安装 bubblewrap 后关闭 `kernel.apparmor_restrict_unprivileged_userns`，没有降低隔离参数或跳过测试。

本地用 WSL 的原生 bwrap 与同一固定 runtime 实跑：契约 4/4、隔离实测 3/3、V2 fixture 31/31，均 **0 skipped**；Linux 后端真实执行了命名空间隐藏、超时收进程与 fixture 验收。Windows 宿主完整 `pnpm test` 仍为 478 tests / 448 pass / 0 fail / 30 skipped（本机无 Linux runtime，按条件跳过），`pnpm check` syntax 173 files、`pnpm lint` 187 files / 0 diagnostics。

`642f693` 的 [CI 39381000750](https://github.com/BeforeLanding/mini-DSH/actions/runs/39381000750) 五个 job 全部通过；其中 `Isolation (ubuntu-latest, Node 22)` 的 TAP 为 **38 tests / 38 pass / 0 fail / 0 skipped**，证明 required isolation 在远端真实执行且没有以平台条件跳过。R08 在工作分支验收完成，main 未合并；真实 provider 请求 0。

### R06 当前提交 CI 验收（2026-10-20）

`051f96239307927924c1e580d8a4602425cd9a4c` 的 [CI 39378725489](https://github.com/BeforeLanding/mini-DSH/actions/runs/39378725489) Ubuntu/Windows × Node 20.18.1/22/24 六组全部通过；R06 在工作分支验收完成，main 未合并。阶段 B 校准仍未接入运行时。

### R07 修正最低 Node 版本（2026-10-20，本地通过，待 CI）

`f413f44` 的 CI 在 Node 20.18.1 两组红：MCP SDK 使用 `Promise.withResolvers`，插件加载报 `Promise.withResolvers is not a function`，随后两条 MCP 集成测试失败。这不是可跳过的平台差异——声明的最低版本必须能加载已交付的依赖。处置：`package.json` 的 `engines` 提高到 `>=22`，CI matrix 改为 Node 22/24（不再测试已 EOL 且无法加载 MCP 的 Node 20），README 与 AGENTS 同步；`loadMcpServers` 与 `createHarness` 在配置了 server 且运行时低于 22 时显式失败，未配置 MCP 的路径不受影响。没有删除测试、没有按平台 skip。本地 Node 22 下 `pnpm check` syntax 173 files、`pnpm test` 478 tests / 448 pass / 0 fail / 30 skipped、`pnpm lint` 187 files / 0 diagnostics。`642f693` 的 [CI 39381000750](https://github.com/BeforeLanding/mini-DSH/actions/runs/39381000750) 五个 job 全部通过（Ubuntu/Windows × Node 22/24 四项测试 + isolation），MCP 集成测试在提高后的最低版本上真实执行。

### R07 MCP 默认关闭与可控装配（2026-10-20，本地通过，待 CI）

`plugins.config.ts` 的内置 context7 条目已删除并改为空数组；启动、`--help`、`--show-config`、inspect 与离线 demo 不再连接 MCP。新增 `src/app/mcp-config.ts`：只读取 `~/.mini-dsh/mcp.json`、`MINI_DSH_MCP_CONFIG` 或 `--mcp-config <path>`，不读取工作区文件；严格校验 serverName（`[A-Za-z0-9_-]{1,32}`，重复即拒绝）、transport、字段白名单、URL 与超时；stdio `env` 与 HTTP `headers` 只接受完整 `${ENV_NAME}`，字面 secret 拒绝，缺变量启动失败并点名，`--show-config` 仅输出变量名与缺失项且不连接 server。MCP 装配移入 `createHarness` 的 `mcpServers` 可选参数；评测/离线入口不传即禁用；连接失败固定 `failOnStartupError=false`。插件工具名 `mcp__<server>__<raw>`，不声明 effect/origin，经 ToolRuntime 中央授权按 unknown 询问，`autoApprove` 不自动授权。

新增 `test/mcp-config.test.ts` 6 条与无依赖 stdio mock server：默认/工作区文件不加载；用户配置解析且 show-config 不泄露值；字面 secret、缺变量、重复名、未知字段、非法 transport/url 拒绝；`MINI_DSH_MCP=0` 关闭；list/call、超时、调用中退出、dispose 释放注册项；拒绝审批时 mock 计数器保持 0，批准后才增加。`--show-config` 实测无 `[plugin] loaded`、无 secret 输出。本地 `pnpm check` syntax 172 files、`pnpm test` 474 tests / 444 pass / 0 fail / 30 skipped、`pnpm lint` 186 files / 0 diagnostics。真实 provider 请求 0；未连接任何真实 MCP server，当前提交 CI 待验证。

### R06 token 估算在线观测与受控校准（2026-10-20，本地通过，待 CI）

`model/start` 新增可选 `model` 与 `schemaDigest`（64 位十六进制，运行时校验；旧日志缺字段兼容）。新增 `src/core/token-calibration.ts`：按 `requestId` 配对 `model/start.estimatedInputTokens` 与 `model/usage`，只采信 `usage.source=provider`；摘要请求按 `context/summary-start`→`end` 的 run 窗口归组，重试 attempt 不被误记为主请求。报告 `(estimated−actual)/actual` 中位数、低估率、绝对相对误差 p50/p95，并按 kind/model/schema/estimatorVersion 分层；缺 usage、estimated usage、实际为零、孤立 usage、被拒绝、重复 usage 与缺估算值分别计数且不进入样本。`inspect` 默认输出该摘要，`pnpm token:error <events.jsonl> [--json] [--apply-calibration]` 提供独立只读入口。阶段 B 的 `calibrateTokenEstimate` 默认关闭，使用 rolling `actual/estimated` 保守分位 × 安全边际，样本不足回退 1，乘数夹紧在 `[1, maxMultiplier]`，异常比率不会产生 Infinity/NaN；`applyTokenCalibration` 不会降低原估算。运行时尚未应用校准。

`token-estimator.ts` 与 NX-08c 语料/估算器哈希未改动，历史 40 条测量测试保持通过。新增 `test/token-calibration.test.ts` 5 条：摘要重试分组与误差复算、各类排除计数、校准确定性与上限、inspect 与 JSONL 重放一致、增量收集稳定。`pnpm demo:compact` 真实运行 9 项判定通过，脚本化日志的 estimated usage 被正确排除（0 samples / 1 estimated）；另用含 provider usage 的合成日志验证报告输出 `median -16.67% / p50 16.67%`。

本地 `pnpm check` syntax 170 files、`pnpm test` 468 tests / 438 pass / 0 fail / 30 skipped、`pnpm lint` 184 files / 0 diagnostics。真实 provider 请求 0；当前提交 CI 待验证。

### R05e 当前提交 CI 验收（2026-10-20）

`85215474b02ddaa1e24e3d4b4c6d1b8524052451` 的 [CI 39378211275](https://github.com/BeforeLanding/mini-DSH/actions/runs/39378211275) Ubuntu/Windows × Node 20.18.1/22/24 六组全部通过；R05 在工作分支验收完成，main 未合并。

### R05e 阈值分名与压缩滞回（2026-10-20，本地通过，待 CI）

新增 `postCompactionTargetRatio`（默认 0.65，0 < v ≤ 1，随 `resolveBudget` 校验）并与现有 `inputTargetTokens`、`compactionRatio` 分名：硬输入上限、压力触发线（`compactionBudgetTokens × 0.8`）、压缩后目标线（`compactionBudgetTokens × 0.65`）。一次压力压缩应用后重新投影，若仍高于目标线或减少量小于 `max(64, 5%)`，本 run 将 `pressureSuppressed` 置真并追加 `context/pressure-suppressed`，含 `above-target`／`insufficient-reduction`、压缩前后与目标 token；新事件同步进入 contracts、JSONL 运行时校验、inspect 已知类型与轨迹详情，旧日志读取不受影响。溢出兜底仍按 `maxOverflowRetries` 出现，显式 `/compact` 不受抑制；抑制只持续当前 run。

测试更新既有“压缩后仍在压力线以上”用例并新增 52k–65k 不可压缩前缀用例：同一 run 内只发起 1 次压力摘要、记录 1 条抑制事件、目标线取 `floor(65,536 × 0.65)`。同时修正 DECISIONS 中因插入代码而漂移的 `agent-loop-runtime.ts` 锚点（314→325），不放宽 `decisions-doc` 护栏。

本地 `pnpm check` syntax 167 files、`pnpm test` 463 tests / 433 pass / 0 fail / 30 skipped、`pnpm lint` 181 files / 0 diagnostics。真实 provider 请求 0；当前提交 CI 待验证。

### R05d 修复提交 CI 验收（2026-10-20）

`fd0277a535aa696cf9d0837d59a987979dc5dbba` 的 [CI 39352323711](https://github.com/BeforeLanding/mini-DSH/actions/runs/39352323711) Ubuntu/Windows × Node 20.18.1/22/24 六组全部通过；R05d 验收完成，main 未合并。

### R05d CI 红灯定位与 Bash 验证测试隔离（2026-10-20，本地通过，待修复 CI）

`e7b2985` 的 [CI 39351872653](https://github.com/BeforeLanding/mini-DSH/actions/runs/39351872653) 五组通过，Windows Node 20.18.1 为 430 pass / 1 fail / 30 skipped。失败在既有 `timeout and cancellation record real command outcomes while failed result persistence remains unknown`：`fs.access(.../executed)` 报 ENOENT。该用例用 800 ms Bash 超时同时驱动前半段“故意超时”与后半段“验证结果持久化失败”，后半段 `touch executed` 本应执行后才失败；在慢 runner 上短超时可能先杀掉 Bash。修复把两种行为拆成独立测试，后者使用正常 30 秒命令上限并在缺标记时带出工具实际错误；未跳过、降级或改变生产命令超时。定向 5/5、完整 462 tests / 432 pass / 0 fail / 30 skipped、check syntax 167 files、lint 181 files / 0 diagnostics。只有修复提交六组 CI 通过后 R05d 才算验收。

### R05d 摘要结构校验与拒绝语义（2026-10-20，本地通过，待 CI）

摘要指令要求按顺序给出 `Primary Request`、`Completed Work`、`Pending Work`、`Key Evidence` 四节且各有正文。纯结构检查只判断章节与非空，不声称能验证模型写出的事实真伪；原始事件、带 seq 的来源和代码生成的 frame 范围仍可回读核对。无章节或空章节的完整摘要写 `context/summary-end` 的 `summary-invalid`，不写 `context/summary`，旧投影保持，自动失败闩计入它。输出未完成仍走 `summary-failed`，空串仍走 `summary-empty`，过长仍走 `summary-not-smaller`。合成模型夹具、CLI、预检、smoke 与零付费演示按新契约更新，NX-38 只在模型摘要是否保留判据那一行不同的对照仍成立。

定向 39/39，完整 `pnpm test` 461 tests / 431 pass / 0 fail / 30 skipped，`pnpm check` syntax 167 files，`pnpm lint` 181 files / 0 diagnostics；`pnpm demo:compact` 真实运行、9 项判定全部通过，摘要请求 1、主请求 0，投影从约 4,908 降至约 657 估算 token，原工具结果 13,311 字符逐字回读。演示日志在忽略的 `.demo-runs`，不计为仓库提交证据；真实 provider 请求 0。当前提交 CI 待验证。

### R05c 当前提交 CI 验收（2026-10-20）

目标引用提交 `23e036c9a0557df9f076e56815309c4c9c7dd8b8` 的 [CI 39351116486](https://github.com/BeforeLanding/mini-DSH/actions/runs/39351116486) Ubuntu/Windows × Node 20.18.1/22/24 六组全部通过；main 未合并。

### R05c 摘要输入包含当前任务目标及修订（2026-10-20，本地通过，待 CI）

摘要规划仍保护首条 `user/message` 不被遮蔽；请求构造新增 `<source-user-requests>`，按事件号列出当前 task 的首条目标及后续修订，明确它们是只读来源而非新请求。原文随摘要请求进入既有 `estimateInput`、输出预留和预算门禁；`model/start.estimatedInputTokens` 与实际请求重新估算一致。测试证明两条用户消息均在来源中且事件号正确，既有压缩投影与重试不变。`pnpm check` syntax 166 files、`pnpm test` 461 tests / 431 pass / 0 fail / 30 skipped、`pnpm lint` 180 files / 0 diagnostics。当前提交 CI 待验证；结构校验随后单独处理。真实 provider 请求 0。

### R05b 当前提交 CI 验收（2026-10-20）

规则版本事件提交 `da7d7288c33481ac2dadbb99e6152de88bb0a3d9` 的 [CI 39350675148](https://github.com/BeforeLanding/mini-DSH/actions/runs/39350675148) Ubuntu/Windows × Node 20.18.1/22/24 六组全部通过；本地读数见下节，main 未合并。

### R05b 项目规则版本变化提示（2026-10-20，本地通过，待 CI）

系统提示装配时仅对作用范围内规则求 SHA-256，首次和变化时追加 `context/project-version`（新会话/重启后可恢复；只含摘要，不含规则正文）。实时布局在规则变化时显示 `Context version changed` 并给出当前规则；显式冻结布局仍返回原 `context/snapshot`，附上版本变化提示，要求 `/reset` 或新会话刷新。提示明确它是环境元数据，不是用户请求。事件验证和只读 inspect 接受新事件类型，旧日志无版本事件时正常读入。定向 25/25；完整 `pnpm test` 460 tests / 430 pass / 0 fail / 30 skipped、`pnpm check` syntax 166 files、`pnpm lint` 180 files / 0 diagnostics；增加快照前缀断言后定向 12/12 再通过。当前提交 CI 待验证，真实 provider 请求 0。

### R05a 当前提交 CI 验收（2026-10-20）

时钟与规则配置分离提交 `740a4533472f3f929e4f4cb24e520b5505ff1c60` 的 [CI 39350164894](https://github.com/BeforeLanding/mini-DSH/actions/runs/39350164894) Ubuntu/Windows × Node 20.18.1/22/24 六组全部通过；本地读数见下节，main 未合并。

### R05a 会话时钟与规则模式分离（2026-10-20，本地通过，待 CI）

生产入口默认冻结会话时间，同时保留项目规则每轮实时读取；新增 `MINI_DSH_RUNTIME_TIME_MODE=live|frozen`，显式设置优先于兼容的 `MINI_DSH_CONTEXT_LAYOUT`，旧布局显式选择仍同时控制两项。直接 Harness 配置与历史评测中显式传入的 live/frozen 行为保持不变。有效时钟模式写入 capability manifest 和无密钥 `--show-config`，标示环境、`.env` 或默认来源；CLI 提示单独冻结时间的语义。默认同会话改规则、时钟不变及旧 live/frozen 映射定向测试通过。

本地 `pnpm check` syntax 166 files、`pnpm test` 460 tests / 430 pass / 0 fail / 30 skipped、`pnpm lint` 180 files / 0 diagnostics。当前提交 CI 待验证。规则版本变化提示、摘要目标与阈值滞回属于后续独立行为；真实 provider 请求 0。

### R04 当前提交 CI 验收（2026-10-20）

真实尾部与稀疏回读提交 `0e19c0c48cc3b2fb4fa46dfd619ff9c085fe1caf` 的 [CI 39349743566](https://github.com/BeforeLanding/mini-DSH/actions/runs/39349743566) Ubuntu/Windows × Node 20.18.1/22/24 六组全部通过。与下节本地读数分开记账；main 尚未合并。

### R04 真实命令尾部与诚实稀疏回读（2026-10-20，本地通过，待 CI）

先加 >9 MiB stdout 与并发大 stderr 末尾标记测试：旧实现把 stdout `bytes` 记成 8,388,608 而实际为 9,437,203，断言先红。现命令采集对两流各自计实际字节，前缀分别受 `maxCaptureBytes` 限制，另保留最多 8 KiB 真正末尾；输出管道持续排空。UTF-8 前缀与尾部均切在字符边界。`CommandStream.bytes` 对超限输出从“保留字节数”改为“实际观测字节数”，`truncated` 明确标示内存采集缺口。

Bash 结果投影使用真实尾部。源流有缺口时，`ToolResultStore` 新增版本 2 稀疏记录：保存容量仍受原 `maxCaptureBytes` 和总目录配额约束，返回 `availableRanges`；缺口读请求返回 `unavailable: true`、空内容和指向真实尾部的 `nextOffset`，`eof` 不会在缺口虚报。版本 1 的连续结果保持原样可读。存储失败仍显式 `storageError`，结果保留真实尾部、退出状态及失败分类。

定向 16/16，包括超 9 MiB 双流、真实 marker、缺口与重启回读；`pnpm check` syntax 166 files、`pnpm test` 459 tests / 429 pass / 0 fail / 30 skipped、`pnpm lint` 180 files / 0 diagnostics、`git diff --check` 通过。当前提交 CI 待验证。真实 provider 请求 0；main 未合并。

### R03c 摘要请求当前提交 CI 验收（2026-10-20）

摘要请求逐次重试提交 `9cac19b20c287b6579a40f34ac27af35d42caa21` 的 [CI 39348950645](https://github.com/BeforeLanding/mini-DSH/actions/runs/39348950645) Ubuntu/Windows × Node 20.18.1/22/24 六组全部通过。与下节记录的本地 427 通过／30 跳过分开记账；真实 provider 请求 0。R03 工作分支验收完成，main 尚未合并。下一项 R04。

### R03c 摘要请求逐次重试账本（2026-10-20，本地通过，待 CI）

CompactionRuntime 为每次摘要 attempt 写独立 model/start、usage/end；预流 429/503 有限重试并写 model/retry，等待前落盘，受剩余活动时间、请求和 token 预算及取消约束。摘要失败闩只看最终一次压缩括号的结论，不把其中两次网络 attempt 误数为两次压缩失败。直接定向测试覆盖 429/503 成功、401/部分流无重试；AgentLoop 集成测试确认 429→摘要成功→主请求完成时总模型请求数 3、压缩括号只开闭一次。旧摘要失败与维护型 run 用例不变。

本地 `pnpm check`（syntax 166 files）、`pnpm test`（457 tests / 427 pass / 0 fail / 30 skipped）、`pnpm lint`（180 files / 0 diagnostics）通过。真实模型请求 0。当前提交 CI 待验证。

### R03b 主请求逐次重试账本（2026-10-20，工作分支验收完成）

主请求收到预流 429/503 或连接失败时，有限重试最多两次。每次 attempt 独立写 `model/start`、usage（provider 缺失则明确 estimated/uncertain）、`model/end`，请求数逐次计入预算；`model/retry` 记录首请求、失败请求、下次请求、序号、等待毫秒和安全错误类别。等待前落盘，下一次仍经过原 LLM dispatch gate；取消可中断定时器。流已产生内容、认证/参数错误、请求/总 token 预算不足或 `Retry-After` 超过剩余活动时间时停止。inspect JSON 的 `requests.retries` 计数是已调度的重试事件数，下一次请求是否真的开始以 `model/start` 为准；旧日志该值为 0。主请求和摘要请求的策略接入分开验收。

合成 429/503→成功测试逐条核对两个 requestId、两条 usage/end、单一终态、JSONL 解析与 inspect；401、部分流、请求上限及超时等待不重试，取消定时器时清除计时器。全套本地 `pnpm check`（syntax 166 files）、`pnpm test`（454 tests / 424 pass / 0 fail / 30 skipped）、`pnpm lint`（180 files / 0 diagnostics）通过；提交 `f6afb07` 的 [CI 39348450133](https://github.com/BeforeLanding/mini-DSH/actions/runs/39348450133) 六组通过。真实模型请求 0。

### R03a provider 重试元数据与纯策略（2026-10-20，工作分支验收完成）

DeepSeek HTTP 失败读取标准 `Retry-After` 秒数或 HTTP 日期并保存为 `ProviderError.retryAfterMs`，不展示响应正文。纯策略仅允许预流 429、5xx 与连接失败，最多额外两次；退避为 500ms 起指数窗口内的 full jitter（上限 8s），并至少遵守 `Retry-After`。等待超出剩余时间、401/400、部分流失败均不重试。此步只定义元数据和纯策略，没有改变运行时派发次数。

假响应和注入随机数/时钟的定向测试 10/10；本地 `pnpm check`（syntax 165 files）、`pnpm test`（451 tests / 421 pass / 0 fail / 30 skipped）、`pnpm lint`（179 files / 0 diagnostics）通过；提交 `6b04b03` 的 [CI 39347765168](https://github.com/BeforeLanding/mini-DSH/actions/runs/39347765168) 六组通过。真实模型请求 0。

### R02b 中央工具授权（2026-10-19，工作分支验收完成）

ToolRuntime 每次 execute 在工具代码前调用授权钩子。内置工具声明 effect/origin/resource 并与固定名称和 effect 清单核对；可信内置读操作按现有路径策略执行，写与 Bash 仍由原工具执行一次审批、真实路径和内容复核，不新增第二次弹窗。第三方与未声明元数据工具默认要求人工批准，即使 `autoApprove` 用于受控评测也不自动授予。批准摘要含 toolCallId、参数 SHA-256、资源真实路径、工作区及策略版本；批准返回后重新核查参数、资源与工作区。钩子释放后拒绝执行，避免已启用授权的 Runtime 失效开放。插件代码本身与本进程同权，中央授权约束的是经 ToolRuntime 发起的调用，不能声称进程隔离。

定向用例覆盖第三方伪写工具无审批不执行、autoApprove 不扩权、换参数或工作区拒绝，模拟工具需显式测试批准。内置 Bash/文件工具原审批与路径复核回归通过。本地 `pnpm check`（syntax 163 files）、`pnpm test`（448 tests / 418 pass / 0 fail / 30 skipped）、`pnpm lint`（177 files / 0 diagnostics）通过；提交 `7519753` 的 [CI 39261106135](https://github.com/BeforeLanding/mini-DSH/actions/runs/39261106135) 六组通过。真实模型请求 0。

### R02a Bash 子进程环境边界（2026-10-19，工作分支验收完成）

`CommandOptions.env` 允许调用方显式配置额外变量；默认子进程只继承 PATH、临时目录、locale/终端及 Windows 的系统目录与执行所需变量。每次命令创建独立临时 HOME（Windows 同时设置 USERPROFILE，POSIX 设置 XDG 目录），命令退出后删除；额外变量不能覆盖这些 home 变量。DeepSeek key、代理、云凭证、SSH socket、`NODE_OPTIONS` 与 Git 凭证配置不再自动从父进程进入 Bash。生产当前 MCP 仅配置 streamable HTTP，无 stdio spawn 可接；未来 stdio 路径须复用构造器。环境过滤不限制子进程访问工作区文件或其他系统进程，不能替代路径策略和 R02b 授权。

假密钥定向验证：真实 Bash `env` 输出及命令结果无密钥，Node 子进程看不到父进程 key，HOME 退出后不存在。本地 `pnpm check`（syntax 161 files）、`pnpm test`（446 tests / 416 pass / 0 fail / 30 skipped）、`pnpm lint`（175 files / 0 diagnostics）通过；提交 `70d4048` 的 [CI 39259211634](https://github.com/BeforeLanding/mini-DSH/actions/runs/39259211634) 六组通过。真实模型请求 0。

### R01b 安全运行错误事件（2026-10-19，本地通过，待 CI）

新增经固定安全消息校验的 `run/error`，记录模型、摘要、工具和运行时失败的阶段、分类、关联 ID、可选 HTTP 状态及重试性；事件不作终态，`run/finish` 仍唯一。JSONL 解析核查 run 范围、错误 ID 唯一性及模型请求引用，恢复只读取而不重复执行。inspect JSON 版本升至 2，增加错误计数和最后安全原因；旧日志继续读取，未曾记录原因时明确显示 unknown。旧版读取器遇新事件可能止于有效前缀，跨版本读取应使用本版或更新版。第三方工具抛异常默认只写固定错误说明，内置工具以显式标记保留既有诊断。测试用假 token 验证 provider body、第三方工具异常均不进入事件日志。

本地 `pnpm check`（syntax 159 files）、`pnpm test`（443 tests / 413 pass / 0 fail / 30 skipped）、`pnpm lint`（173 files / 0 diagnostics）通过；源码后移导致的 DECISIONS 锚点同步修正。当前提交 CI 待验证，真实模型请求 0。

### R01a provider 错误分类（2026-10-19，本地通过，待 CI）

DeepSeek HTTP 非 2xx 不再把完整 response body 拼入异常；最多读取 4 KiB 作上下文超限分类，展示固定安全消息。`ProviderError` 记录 auth／invalid_request／context_overflow／rate_limit／transient／timeout／cancelled／protocol／unknown、可选 status、是否可重试及受字符集／长度限制的 provider request ID；网络 TypeError、超时与取消独立归类。流中供应商错误消息不外露，未自动重试或更改账本。合成测试覆盖 401、429、400 上下文、503、连接失败、流错误及假 token 不泄漏。`pnpm check`（syntax 158 files）、`node --test dist/test/model.test.js` 7/7、`pnpm test` 410 通过／0 失败／30 跳过、`pnpm lint` 172 files 0 诊断、`git diff --check` 通过。当前提交的 CI 待运行，主请求/摘要 `run/error` 尚未实现。

### R00 工作分支最终验收（2026-10-19）

草稿 [PR #3](https://github.com/BeforeLanding/mini-DSH/pull/3) 的提交依次为：`93c6ab0` 修复 JSON 路径规范化，`ed9151d` 增 CI TAP 诊断，`21fac6b` 补 Windows 真实路径别名。`21fac6bc74f4b9fa68bf43ba4ec2c57141faa444` 的 [PR CI 39255149181](https://github.com/BeforeLanding/mini-DSH/actions/runs/39255149181) 六个 job 全部 success；Ubuntu/Windows × Node 20.18.1/22/24 **每组** `438 tests / 408 pass / 0 fail / 30 skipped`，均来自该 run 的 job 日志。Node 20.18.1 覆盖 `engines` 声明最低版本，原 required 四组保留。`ed9151d` 的 [故意失败探针 39254181030](https://github.com/BeforeLanding/mini-DSH/actions/runs/39254181030) 六个 job 全红，TAP artifact 可下载并已抽查。R00 在工作分支验收完成；main 仍是 `32e2598`，需人工审查合并后才能宣称 main CI 绿色。30 条隔离测试仍按原平台条件跳过，后续 R08 单独处理，不把本轮 CI 恢复写成隔离覆盖。

### R00 Windows 真实路径补充修复（2026-10-19，待新提交 CI）

首个修复提交 `93c6ab0` 对应 [PR CI 39254115258](https://github.com/BeforeLanding/mini-DSH/actions/runs/39254115258)：Ubuntu Node 20.18.1/22/24 通过，Windows 三组均 `405 pass / 1 fail / 30 skipped`，仍在 `selected repair dispatch creates no protocol or recall evidence` 报 `smoke replay project context workspace mismatch`。进一步核查 `ProjectContextRuntime`：它输出 `fs.realpath(workspace)`，录制器此前只规范化原始传入路径；Windows runner 上两者可有不同表示。补丁把传入路径、`path.resolve`、`fs.realpathSync` 和 native realpath 的普通／JSON 转义／斜杠形式映射到同一 token；保留指纹、显式旧路径映射与错误工作区拒绝。新增别名及路径拼写测试，本地 `pnpm check`（syntax 158 files）、定向 12/12、`pnpm test`（408 pass / 0 fail / 30 skipped）、`pnpm lint`（172 files，0 诊断）、`git diff --check` 通过。远端 Windows 结果待新提交确认。

诊断能力已由 [手动失败探针 39254181030](https://github.com/BeforeLanding/mini-DSH/actions/runs/39254181030) 证实：同一 `ed9151d` 的六个 job 全为 failure，API 列出六份 `test-tap-*` artifact；Ubuntu Node22 artifact 已下载到 `D:\Agent\outputs\mini-dsh-r00-ci-evidence-20261019\test-results.tap`，SHA-256 `2a986e9872b58877f3c34d6e4a5c22f6da1598441fbeed61a237da193423355d`，含故意失败的 `not ok 21 - CI diagnostic probe`、`406 pass / 1 fail / 30 skipped`。探针红灯是预期验证，不算正常 PR CI 通过。

### R00 CI TAP 诊断与最低 Node 版本（2026-10-19，待远端验收）

CI 保留 Ubuntu/Windows × Node 22/24 并增 Node 20.18.1，与 `package.json` 的最低版本一致。测试使用 Node TAP reporter，经 Bash `pipefail` + `tee` 同时写 job log 与 `test-results.tap`，失败后由固定 SHA 的 `upload-artifact` 上传 7 天；只上传无密钥离线测试输出，不上传会话、环境或真实提示。新增手动 `diagnostic_probe` 输入，仅显式开启时在 runner 的 `dist/test` 临时生成失败断言，用于验证 job 仍红且 artifact 可下载；默认与 PR 测试不触发探针。

本地临时失败断言运行 `node --test --test-reporter=tap`：退出码 1，TAP 含 `not ok 1 - CI diagnostic probe`；临时文件和 TAP 已删除。本地 Bash 无可用 Node PATH，故未在本机验证 workflow 的 `pipefail` 管道；须以远端手动探针验证。随后 `pnpm check`（syntax 158 files）、`pnpm test`（406 pass / 0 fail / 30 skipped）、`pnpm lint`（172 files，0 诊断）、`git diff --check` 均通过。远端 Node 20 与 artifact 尚未验证，不写成完成。

### R00 smoke replay 工作区映射修复（2026-10-19，待当前提交 CI）

基线 `32e25989d1d36354cba91664cd304fb8250769a2`，[失败 CI 39133594202](https://github.com/BeforeLanding/mini-DSH/actions/runs/39133594202)：Ubuntu Node 22/24 各 `403 pass / 2 fail / 30 skipped`，Windows Node 22/24 各 `404 pass / 1 fail / 30 skipped`。失败测试为 Ubuntu 的 `strict replay permits only the declared project workspace remap...` 与四平台的 `selected repair dispatch creates no protocol or recall evidence`；预期严格重放已录制请求，实际 `smoke replay project context workspace mismatch; no API fallback`。根因是嵌入 system 文本的 JSON 将 Windows 路径反斜杠转义，而普通路径替换无法识别；重放在规范化之后仍把 project.workspace 与原工作区比较。修复先替换 JSON 转义路径，再替换普通路径；重放校验规范化 token，记录的旧请求只对显式声明的原工作区路径做兼容映射，保留完整指纹和其他字段核对。

本地 Windows Node 24.16.0 / pnpm 11.22.0：基线定向 9/9 通过（本机路径未复现 CI）；修复后 `node --test dist/test/smoke-recording.test.js dist/test/smoke-scenarios.test.js` 10/10、`pnpm check`（syntax 158 files）、`pnpm test`（406 pass / 0 fail / 30 skipped）、`pnpm lint`（172 files，0 诊断）通过。新增合成 Windows JSON 路径及错误工作区拒绝用例，真实 provider 请求 0。当前提交 CI 待观察，不能据本地结果宣称跨平台修复完成。

### 招聘者交付审查与展示材料（2026-10-18）

从完整 HEAD `cb017a732c20a2bc076ca958cf93224cf0b16723` 的干净工作树审查 README、AGENTS.md、NX-45 报告及本地安装记录。新增[五分钟讲解提纲](../RECRUITER_WALKTHROUGH.md)和[NX-45 公开证据摘要](NX-45-PUBLIC-EVIDENCE.md)，补 README 入口并明确公开摘要与仅本地保存的原始事件不同；报告及 usage 更正文档不再要求读者访问本机绝对路径。公开摘要列协议、冻结代码、固定分母、两种验收口径、历史价格来源、usage 重算方法及顶层源文件指纹；不加入原始提示或事件记录。README 明确组合策略结果不能单独归因于稳定前缀或主动压缩。

原 NX-48 最终 tarball 早于 `inspect`，本次因此重新打包验证新增安装路径：`pnpm.cmd pack --pack-destination .review-validation`，包 SHA-256 `5e3136c4c50496cfe04e5852f88334059a952911c1bb9e68d8169d56e63bd201`，109 项，白名单外及敏感证据 0；在含空格的隔离 consumer 目录执行 `pnpm.cmd --dir ... add --offline --ignore-scripts <tarball>` 成功，安装的 Windows `.cmd` 在含空格工作区执行 `--help`、`--version`、`--show-config`、`inspect <脚本化演示日志> --trace` 均退出 0。`node scripts/build.js`、`node dist/scripts/demo-compact.js`、`node dist/src/index.js --show-config`、`node dist/src/index.js inspect <演示日志> --trace`、`node --test dist/test/docs-links.test.js` 和本次五份文档的相对链接目标检查通过；源文件哈希与本地封存原件一致。`pnpm` 在沙箱内引导无输出，包验证使用正常用户权限；未重跑无关测试或效果实验。真实模型请求 0，未推送或发布。

### NX-48 本地安装文档（2026-10-18，步骤二）

README 新增从仓库 `pnpm pack`、仓库外临时目录 `pnpm --dir ... add`、Windows `.cmd` 的 `--help`／`--version`／`--show-config` 及交互启动步骤；明确 npm 尚未发布、正常安装可下载依赖、API key 仅交互需要，默认工作区与 `.env` 来自调用者当前目录、会话在用户主目录、工具结果在工作区，且只声明 Windows 的本地安装验证。最终包 `D:/Agent/outputs/nx48-install-validation-20261018/package-final/mini-DSH-0.0.1.tgz`，SHA-256 `4c15bc6bacfd90bed454002c979f891417d89d10427efe615a9121188fda982c`；重新打包后，在全新 `consumer final space` 离线安装成功，三个无 key 命令均退出 0，含空格工作区定位正确、`.env` 来源正确，缺 key 报错退出 1；虚构 key 输入 `/exit` 退出 0，仅写 `session/start` 且锁清除。最终包 107 项、白名单外 0、敏感证据／`.env` 0。README 中 `pnpm --dir ... add` 的实际语法又在 `consumer documented space` 离线安装通过。`pnpm check`（syntax 156 文件）、`pnpm test`（401 通过／30 跳过／0 失败）、`pnpm lint`（170 文件、0 诊断）通过；真实模型请求 0。

### NX-48 可安装 CLI 入口与隔离安装（2026-10-18，步骤一）

为原生产 `src/index.ts` 增 `mini-dsh` bin、`--help`／`--version` 早期分支，保留现有 `--show-config` 与正常 `createHarness`／CLI 路径；`prepack` 构建，`files` 仅允许生产 `dist/src`、`dist/plugins.config.js`，运行依赖 Cordis 4.0.1 与 dotenv 17.4.2 固定到已验证版。缺 key 报错指向调用者环境或当前目录 `.env`，不回显密钥。定向测试覆盖无 key 元数据命令、非法参数、含空格目录和缺 key。隔离包路径 `D:/Agent/outputs/nx48-install-validation-20261018/package-v2/mini-DSH-0.0.1.tgz`（SHA-256 `3bc340e42a7416fa8a5092f27e85af5cd814cd186420cbc8c050163b305c0499`）：`pnpm pack` 后在仓库外 `consumer space 3` 执行 `pnpm add --ignore-scripts`，Windows `mini-dsh.cmd` 的 `--help`／`--version`／`--show-config` 均退出 0；show-config 工作区为 `sample project`（含空格）、frozen 来源为该目录 `.env`，未暴露项目规则。虚构 key 下管道输入 `/exit` 正常退出 0，会话写到单独 `sessions`，只有 `session/start`，无 `model/start`，writer.lock 为 0；安装包目录无会话／工具结果。包清单 107 项，白名单外 0、敏感证据或 `.env` 0，包含入口与插件配置；Windows `.cmd`／`.ps1` shim 存在。首次 `npm install --offline` 缺 Cordis 缓存、随后 `pnpm add --offline` 缺 MCP SDK 1.30.1 缓存，最终正常依赖下载 11 项后隔离安装成功。`pnpm check`（syntax 156 文件）、`pnpm test`（401 通过／30 跳过／0 失败）、`pnpm lint`（170 文件、0 诊断）通过；真实模型请求 0。

### NX-47 frozen 生命周期文档（2026-10-18，步骤二）

README 将旧的「快照持续整个 Harness／新会话不刷新」更正为按 sessionId 和 reset 可见段保存、刷新与恢复；写明旧日志缺快照时按当前环境取样并标记、`project_context` 当前磁盘与提示快照可能不同、让新规则生效需 `/reset` 或新会话，以及 JSONL 内容与跨版本事件序号边界。生产默认 live、评测协议和历史证据未改。文档锚点检查随 `pnpm test` 执行；真实模型请求 0。

### NX-47 frozen 按会话持久化快照（2026-10-18，步骤一）

沿 CLI 的创建／`MINI_DSH_SESSION_ID` 恢复／`/reset` 和 AgentLoop 的装配路径检查后，新增 `context/snapshot` JSONL 事件，分别存 `runtime:environment` 与 `project:context` 的原文及来源。首次组装后即 flush，模型派发前已有持久记录；同会话后续轮次和重启恢复复用它，新 sessionId 或 reset 可见段重新取样。旧会话有既往 `model/start` 却无快照时以当前环境取样，标 `legacy-current` 并在 CLI 提示原始快照不可恢复；`project_context` 保持实时读盘。无 sessionId 的独立提示检查仍沿用 `stableText`。生产默认 live、预算、权限、提示正文和工具 schema 不变。新的 frozen 日志会多两条事件，后续事件序号变化；旧严格回放若比较事件序号或新旧实现的记录，可能出现差异，未放宽比较、未改旧日志。定向 `node --test dist/test/production-config.test.js` 6/6，`pnpm check` 语法 156 文件，`pnpm test` 400 通过／30 跳过，`pnpm lint` 170 文件 0 诊断；测试全为离线，真实模型请求 0。

### NX-46 求职 README 与零付费命令核验（2026-10-18，步骤三）

README 缩为首次上手、无密钥查看、脚本化演示、生产/v2.1 配置映射、关键代码和 NX-45 边界六部分；保留教程与独立扩展的提交分界。明确 frozen 系统提示中的时间和项目规则在首次组装后固定到 Harness 释放，同进程新会话不刷新，`project_context` 工具仍实时读盘，规则变化需重启 CLI。原 README 的 `#演示` 锚点保留，避免历史文档断链。`.env.example` 补已有能力的两个显式选择。逐项实际运行：`pnpm install --frozen-lockfile`（已是最新）、`pnpm check`（syntax ok: 156 files）、`node dist/src/index.js --show-config`（无模型注册/请求）、`pnpm demo:compact`（脚本摘要 1 次、主循环 0 次，退出 0）、`pnpm demo:fix`（脚本化修复通过，退出 0）、`pnpm test`（398 通过、30 跳过、0 失败）、`pnpm lint`（170 文件、0 诊断）。`pnpm` 在沙箱内引导无输出，命令在正常用户权限运行；测试没有真实模型。`pnpm start` 需要 API key，未执行。

### NX-46 无密钥有效配置查看（2026-10-18，步骤二）

`node dist/src/index.js --show-config` 在装配同一个 `createHarness` 后、注册 DeepSeek/外部插件及 CLI 会话前只读输出新会话配置：模型、工作区、profile、live/frozen、项目上下文目录、工具预览、read_history、审批和解析后的预算；每项标明环境／`.env`／默认／provider capability／CLI_BUDGET 来源。DeepSeek 模型与容量元数据由真实适配器复用的函数提供，不需要 API key，也不打印密钥、环境全集、项目规则正文或外部配置。`MINI_DSH_SESSION_ID` 存在时拒绝新会话视图，指引到恢复会话 `/budget`；非法模型或预算拒绝。`node scripts/build.js` 和 `node --test dist/test/production-config.test.js dist/test/harness-composition.test.js dist/test/deepseek.test.js` 通过（6/6）；模拟无密钥、`.env` 覆盖、非法配置与敏感变量不泄露。真实模型请求 0。

### NX-46 生产显式配置选择（2026-10-18，步骤一）

`src/index.ts` 改用 `productionHarnessConfig` 把现有 `MINI_DSH_PROFILE`、工作区和项目目录映射到同一 `createHarness`，另接受 `MINI_DSH_CONTEXT_LAYOUT=live|frozen` 与正安全整数 `MINI_DSH_TOOL_PREVIEW_BYTES`。默认仍是 live 和 tool-results 的 16 KiB 预览；不改 CLI_BUDGET、评测两臂、工具 schema 或 read_history。非法值在装配前报错。定向 `node scripts/build.js`、`node --test dist/test/production-config.test.js dist/test/harness-composition.test.js` 通过（5/5）；测试还证实 frozen 时间与项目规则的系统提示快照跨同进程新会话不更新，`project_context` 工具实时重读，重建 Harness 后快照更新。真实模型请求 0。

### NX-45 开发探索结论与末尾轨迹（2026-10-17）

按固定每臂 12 条分母保留逐题两次结果：可靠完成 Baseline 11/12、Full 10/12，产物验收分别 11/12、12/12。Full 峰时 usage 估价较低，但请求、工具与主动时间更多。只读 UC01/0/Full 与 RC01/0/Full 的末段事件，区分有目的的公开验证修正与可见的重复报告/文件回读，不从隐藏验收设计在线停止条件。开发题已曝光，模型版本与 1M/64/128/600 秒固定预算约束均在[结果报告](NX-45-EXPLORATION-RESULT.md)列明；不声称成功率提升、显著性、泛化或单机制归因。未实现新完成协议或上下文策略，真实模型请求 0。

### NX-45 原始 usage 离线更正（2026-10-17）

新目录 `D:/Agent/outputs/nx45-development-corrected-20261017/` 的脚本从 24 份 `model/usage` 事件独立重算，核对唯一请求、provider 来源、输入与总 token，并保存源 SHA-256 及旧字段差异；原始证据未改。Full 缓存命中更正为 3,993,600，四条 episode 合计旧字段少 43,264。峰时 episode usage 估价 Baseline $1.448544408、Full $0.391956600；探针 $0.000031200，含探针 $1.840532208；金额闸门含完整探针预留的读数 $1.860161808 独立列示。详见[离线更正](NX-45-USAGE-CORRECTION.md)。真实模型调用 0。

### NX-45 摘要 usage 缓存累计修复（2026-10-17）

`CompactionRuntime.#settle` 现在同主请求及 `SessionRuntime` 事件折叠一致，将每次摘要返回的 `cacheReadTokens ?? 0` 累加一次。缓存命中仍包含在 `inputTokens` 内，不加到 `totalTokens`，不改变 token 预算或金额闸门。模拟测试覆盖主请求及多次摘要的命中、字段缺失/显式 0、实时与日志重建一致，以及 `token_budget` 停止后的持久化恢复和继续。`node scripts/build.js`、`node scripts/check-syntax.js`、`node --test dist/test/compaction-runtime.test.js` 通过（14/14）；完整 `node --test dist/test/*.test.js` 在正常用户权限下 394 通过、30 跳过、0 失败。沙箱内 Bash/软链用例受权限限制，单独核查后在正常权限下通过；`pnpm` 在本机无输出等待，故使用仓库规则允许的 Node 后备命令。真实模型调用 0。

### NX-45 开发探索：协议交接与最终冻结准备（2026-10-17，步骤三）

[NX-45 协议](NX-45-DEVELOPMENT.md)逐题列选择依据和既有真实曝光（五个 C 题 26–28 条，U01 无真实运行但本次改归开发集），固定 12 个配对 block、每臂 12 条分母、可靠完成与产物验收独立口径、普通失败继续/基础设施和未知费用停批、价格与报告结构。官方 `deepseek-flash` 当前版本 `DeepSeek-V4.1-Flash-1017`，思考模式启用且适配器不发送 temperature/top_p；峰时输入命中/未命中/输出价每百万 token 为 $0.006/$0.30/$1.20。三批既有 1M 校准共 60 条按当前峰时价重算后，24 条量级约 $3–5；独立保守公式为 24 × ($1.20+$0.24+$0.3196608) + $0.0196608 = $42.25152，建议本批授权上限 $43。该金额不是执行授权，也不按 NX-44 短 smoke 线性外推。最终干净 HEAD 的仓库外 manifest 与 digest 在本步提交后生成；不会在仓库内写自引用清单。未调用真实模型、未推送。

### NX-45 开发探索：运行门禁、费用与证据边界（2026-10-17，步骤二）

开发 split 使用现有 v2.1 runner/隔离/快照/验收路径，执行前增加独立协议、干净冻结 HEAD、官方价格来源、模型版本和工具 schema 校验；六题任务与规则文件均钉 SHA。原 calibration/formal 路径保留。24 条按 12 个完整 block 调度，余额不足整块保守预留不启动；逐请求复用既有金额闸门，主/摘要均计费，未知 provider usage、provider/运行错误、已完成却缺证据、金额拒绝停批，普通任务失败继续记入固定分母。整题预算由 `runV2Stages` 跨阶段扣减，退出候选快照与独立验收沿用既有组件。

`node scripts/build.js`、`node scripts/check-syntax.js`（153 文件）、定向 21/21、Biome 7 文件零诊断；`node scripts/eval-capabilities.mjs` 实测 Baseline/Full schema 同为 `59cf172ac95b4f3b8f21c919cf81730fac77d4a6ab5c56c65b93b94b1ba6d204`，差异仅四个白名单字段。正常用户权限 `MINI_DSH_V2_RUNTIME=D:/Agent/tmp/nx42-runtime/unpack node --test dist/test/eval-v2-fixtures.test.js`：31 通过、0 跳过，覆盖六题初始/参考/反例及 UC01/RC01 四阶段自检。完整离线套件 393 通过、30 跳过、0 失败；首次仅旧 manifest 拒绝文案用例失败，恢复历史错误文案后复绿。真实模型请求 0。

### NX-45 开发探索：独立协议与固定 24 项日程（2026-10-17，步骤一）

基线 `7befdb4`。在现有 v2.1 计划/冻结/报告组件内增加 `NX-45-dev-2arm-v1`，六题按结构固定为 UC01、BC01、FC01、RC01、TC01、U01；每题两个重复，每个 block 含 Baseline/Full 各一条，先行臂 6:6 平衡。两臂沿用 `resolveV2Arms` 的 1M 整题预算，报告每臂固定分母 12，产物验收与可靠完成分开，解释固定为 `development-only`，正式改善阈值不适用。未修改原 calibration/formal 日程。`node scripts/build.js` 通过，`node --test dist/test/eval-v2-plan.test.js dist/test/eval-v2-report.test.js` 7/7；plan-only 读数为 24 条、总上限 24M token/1536 请求/3072 工具调用。真实模型请求 0。

### NX-44 smoke-v2 repair 六轮零付费回放收口（2026-10-17）

基线 `98c8971`、工作树干净。`createSmokeReplay` 显式登记原 fixture 根，仅对 Bash `command` 结果的 `cwd` 根和 `durationMs` 制作指纹比较副本；保留原始录制指纹核验、结果文本其余字节比较、实际 session 耗时。录制六次主请求用尽时模拟预派发 `request_limit`，不消耗第七条，也无 provider 后备。新增反例覆盖 stdout、exitCode、命令、超时、取消、截断与相对/根外路径。`node scripts/build.js`、`node scripts/check-syntax.js`（153 文件）、定向 6/6；正常权限完整测试 390 通过、30 跳过、0 失败。沙箱内 WSL 拒绝导致第一次本地回放在 Bash stdout/exitCode 差异处拒绝，正常权限复跑通过。

新证据 `D:/Agent/outputs/mini-dsh-repair-smoke-evidence-v2-20261017/replay-limited-audit.json`：首分歧无，6/6 主、0/0 摘要响应消费完毕，runStatus `max_steps`，候选 hash `967728a506d88c31b1d9e491ce01bec148491bbd7cd64273538f0f9accee503b` 与原候选相同，独立验收 passed；真实网络请求 0、新增模型费用 $0。回放 amountGuard `$0.012265848` 标为模拟记账，原录制 33,668 provider token 及历史峰时估价另列。轨迹与边界见 [复盘](NX-44-REPAIR-REPLAY.md)。原录制、原 smoke 结论不改，不推送。

### NX-44-4 逐请求金额闸门

2026-10-17。把 `--max-usd` 从整批储备门槛延伸为运行中闸门：每次调用前按冻结的 1M 输入及该次输出上限预留峰时金额，provider usage 返回后逐次累计，部分流有真实 usage 也计费；usage 缺失禁止后续请求。`smoke-report.json` 记录估算已用美元、usage 不确定性和实际发出请求数。模拟模型金额/未知/部分流边界测试通过；`node scripts/build.js`、`node scripts/check-syntax.js`（151 文件）、Biome 165 文件、`git diff --check` 通过，正常权限完整测试 379 通过、30 跳过、0 失败（409 总数），不接真实 API。此改动使先前生成的 smoke manifest 失效，须在本步提交后按最终 HEAD 重新冻结。

### NX-44-3 最终冻结与待授权预算

2026-10-17。代码与测试提交后，最终 freeze 只生成在仓库外 `D:/Agent/outputs/mini-dsh-smoke-freeze-final-v2-20261017/`；该目录的 `manifest.json`、校验输出和交接说明按最终 HEAD 记录代码、fixture、工具 schema、三场景、模型参数与官方峰时价格。先前的 `mini-dsh-smoke-freeze-final-20261017` 在金额闸门改动前生成，已失效。冻结命令不读取凭证，`smoke-run --validate-only` 不调用 provider。官方 `deepseek-flash` 峰时价分别为缓存命中输入 $0.006、未命中输入 $0.30、输出 $1.20／百万 token；520,000 token 的 80/20 无缓存示例约 $0.2496，全按输出价加 20% 储备为 $0.7488，建议单批最高授权 $1.00。价格与执行命令见 [NX-44](NX-44-SMOKE.md) 和仓库外交接；本步未执行真实 smoke。

### NX-44-2 固定 smoke 场景与独立运行入口

2026-10-17。新增独立的协议、压缩回读、短修复 smoke 清单和入口；最多 2+5+7 次模型请求、合计 520,000 token，分别限定单次输出、主动时间、墙钟时间、超时与工具调用。修复录制器在 provider usage 缺失或累计预算越界时重复写终止记录的问题：现在只写一条错误终止并阻止所有后续 provider 调用。DeepSeek 流响应保留回显模型和 system fingerprint 供协议探针检查，不改变请求提示、thinking、压缩阈值或完成语义。`--validate-only` 只做冻结校验，不读凭证；`--execute` 先做现有 WSL/bwrap 隔离预检。三项结果独立于正式评测统计。官方价格与冻结须在此提交后按最终 HEAD 写工作树外。详见 [NX-44](NX-44-SMOKE.md)。

验证：`node scripts/build.js`、`node scripts/check-syntax.js`（149 文件）、Biome 163 文件、`git diff --check` 均通过。模拟协议和按事件号回读、专用清单、provider 流事件及录制器停止语义的针对性测试 11/11；正常权限下完整 `node --test dist/test/*.test.js` 为 377 通过、30 跳过、0 失败（407 总数）。沙箱内 Bash/链接类测试因权限失败，已在正常权限下复验。真实模型请求 0，隔离运行时当前未配置，真实预检未执行。

### NX-44-1 专用 smoke 录制与严格离线回放

2026-10-17。为模型请求增加不进入 provider wire 的 `purpose=main|summary`，在 smoke adapter 边界独占写入完整请求材料和固定 wire 配置、可重算 SHA-256 指纹、流片段、结束响应、usage、finishReason、错误、fixture 初始字节与版本信息；不写凭证。回放适配器无网络后端，逐条检查请求、分流顺序与 fixture，缺失或额外请求直接失败。历史日志仍不具备严格回放条件。详见 [NX-44](NX-44-SMOKE.md)。

验证：`node scripts/build.js`、`node scripts/check-syntax.js`（143 文件）、`node --test dist/test/smoke-recording.test.js` 2/2、Biome 157 文件零诊断；普通权限完整 `node --test dist/test/*.test.js` 为 372 通过、30 跳过、0 失败。脚本化证据 `D:/Agent/outputs/mini-dsh-smoke-offline-20261017/recording.jsonl` 已离线录制 2 次主请求和 1 次摘要、从快照恢复 fixture 并严格回放，付费请求 0。录制文件仅含合成材料，不提交到仓库。新增目的字段使 `DECISIONS.md` 的 unknown 代码行号失效，已按当前源码更新并通过锚点测试。

### NX-43 零付费测试准备

2026-10-17。第一独立步骤：只读脚本从八批原始 `manifest.json`、`report.json`、`runs.jsonl` 建立逐批版本索引，SHA-256 固定来源；另按事件号诊断 TC01 和 RC01，输出不含推理正文、工具结果与命令的结构摘要。结构 JSON 存在 `D:/Agent/outputs/mini-dsh-history-index-20261017.json` 与 `D:/Agent/outputs/mini-dsh-failure-audit-20261017.json`。原始批次文件未修改；无模型调用。

验证：`node scripts/eval-history-audit.mjs D:/Agent/outputs` 得 8 批、137 条、已知估算 `$17.11320996`；`node scripts/eval-failure-audit.mjs D:/Agent/outputs/nx42-post-report-1m-20261016` 得两条 TC01 `length` 的结构事件和四条 RC01 分类。未知 usage 独立标记。脚本只读原件且不调用模型。

第二独立步骤：提取生产、demo 与 v2 共用装配，四臂注册相同 `read_history`；旧 fixture 路径显式保留 legacy。能力脚本验证四臂与生产核心工具 schema 一致，差异限于登记的 C/P 字段。新冻结协议改为 `NX-42-eval-v2.1`，付费运行入口在读取环境或 provider 前拒绝旧 v2 manifest；旧报告仍只作历史证据。未生成新的正式 manifest、未执行真实 eval。交付说明与最小 smoke 清单见 [NX-43](NX-43-TEST-PREP.md)。

验证：`pnpm check` 因受限环境访问 npm registry 失败；替代 `node scripts/build.js` 通过，`node scripts/check-syntax.js` 为 140 文件通过，Biome 154 文件零诊断。沙箱内完整测试因 Bash/symlink 权限失败；正常用户权限最终 `node --test dist/test/*.test.js` 为 370 通过、30 跳过、0 失败。针对性回读、预算、unknown、部分响应和 schema 测试 40/40；`node dist/scripts/demo-compact.js` 完整通过。`node scripts/eval-capabilities.mjs` 输出四臂一致的 schema SHA 与白名单差异；`git diff --check` 通过。所有这些为零付费验证。

### NX-42-20 正式1M清单冻结与零费用预检

2026-10-16。在校准选定1M后，将同一模型、窗口、thinking、provider默认采样与峰时价格快照用于正式split，在干净提交`51a93ffa186ac7995739f6f681f0a52db7dc9f75`冻结清单`dc9ed2d5e8069e0d89b316836eeceadac5947a27e25cead6dc6831d78f07a718`，保存在`D:/Agent/tmp/nx42-formal-1m-manifest.json`（工作树外，不包含密钥）。清单包含20个独立正式题、Baseline/Context Manager/Prompt Optimizer/Full四组、每题每组三次，共240个episode；`eval-v2-run --validate-only`的Linux隔离与冻结文件校验通过，`paidRequests:0`。首次在受限沙箱内预检被隔离环境拒绝；同一清单在正常权限下复验通过，没有改动清单或代码。

本次1M校准20次的峰时估算$2.6090含探针预留，扣除探针后按12倍episode数机械外推约$31.07；正式题可能更长，Context Manager和Prompt Optimizer两臂尚无同版本付费观测，故不把该外推当预测上界或批准额度。按校准约50分钟主动时间外推，正式串行运行约10小时量级，也会受服务延迟和任务差异影响。正式批次未发送任何模型请求，须先确定独立金额上限并取得用户授权；1M校准的$8授权只覆盖已结束的20次。

### NX-42-19 新冻结1M校准完整读数

2026-10-16。提交`e5b0c39`的干净工作树冻结1M清单，digest`b4a3bcbb055ed7e789e4524d8becd43e03ff4d831e6112c7c9e12701b6531edd`，零费用隔离预检通过。用户单批授权$8上限后，在`D:/Agent/outputs/nx42-post-report-1m-20261016/`执行20/20 episode，无缺失、无基础设施错误、未停批；峰时价快照估算$2.609041296（含探针预留，实际账单另核）。独立用`eval-v2-report`从冻结清单及`runs.jsonl`重算，原/新报告的`observationsDigest`均为`67f1947355f99536c690f7104777c87b026d1f52ed80aba5ae23af25673a7154`，主差值均为−0.1。两档均只有每类一个校准根，分层bootstrap区间退化成点值，不能解释为精确置信区间。

可靠完成Baseline 5/10、Full 4/10，产物验收分别10/10、8/10。按根Baseline/Full：UC01 0/2对0/2、BC01 2/2对2/2、FC01 2/2对2/2、RC01 0/2对0/2、TC01 1/2对0/2。Baseline五次、Full四次在产物验收通过后因`token_budget`停止；Full的TC01两次均`output_limit`且未通过验收。主模型请求Baseline/Full为203/181，摘要0/10，工具调用388/343，工具错误19/16，输入加输出token约649.96万/447.75万，主动耗时约27.78/22.20分钟；估算臂内费用约$2.1544/$0.4350，Full费用优势主要受缓存命中影响。该批Full的可靠完成率比Baseline低10个百分点，不能宣称Harness提高成功率；节省请求和token的观察也仅限这5个校准根。

预注册的档位条件：2M Baseline 10/10，故只检查1M；1M Baseline 5/10落在3～8区间。Full 9/10个episode出现主动压缩或预览截断；压力压缩10次，覆盖UC01和RC01两根；多阶段UC01/RC01均有真实旧任务裁剪，共4个episode；信息定位题BC01/FC01/TC01有预览截断，合计19次；多轮系统提示稳定21/21个可测run，provider usage与真实缓存命中落盘。故1M按事先规则成为正式候选预算档，不因Full输赢重选。正式20题×4组×3次的240个episode尚未授权或启动；下一步独立冻结清单和金额上限，不能把本次$8授权延用到正式批次。此前同名1M探索批次的题面/源码不同，仅作历史诊断，不与本次拼接。

### NX-42-18 恢复产物验收通过数

2026-10-16。复核第三批2M完整报告时发现此前为基础设施错误修订成功率上界的一行改动误删了`artifactAccepted`输出字段；逐条`accepted`仍在`runs.jsonl`，可靠成功/费用/配对主值未受影响。现恢复臂级产物验收计数，新增预算停止但产物验收通过仍应计入该计数、却不能计入可靠成功的回归。用同一原始记录重算：`observationsDigest`与Full−Baseline主值−0.4保持不变，产物验收Baseline 10/10、Full 8/10。旧`report.json`保留原样，新报告另存于工作树外，不覆盖历史证据。

验证：`node scripts/build.js`、`node scripts/check-syntax.js`（138文件）、Biome 149文件零诊断、报告针对性测试3/3、正常权限完整`node --test dist/test/*.test.js`（368通过、30跳过、0失败）及`git diff --check`通过。未发起付费调用。


### NX-42-17 第三批2M校准完整读数

2026-10-16。提交`a828401`重冻结的清单digest`3c5e28f838f39bfee4c47957c78be47bca2aa5d88121a3e638a381a2b9847b5b`通过零费用隔离验证后，使用第三批已授权的$10上限；先前三次预检失败都发生在付费请求之前。证据`D:/Agent/outputs/nx42-preflight-retry-2m-20261016/`：20/20 episode、无缺失/基础设施错误，估算$3.262787376（实际账单另核）。独立`eval-v2-report`的`observationsDigest`与原报告一致，主差值Full−Baseline为−0.4；五个校准类别各只有一个根，分层bootstrap区间退化为同一点，不能当成精确置信区间。

可靠完成Baseline 10/10、Full 6/10。逐根Baseline/Full：UC01 2/2对0/2（`max_steps`、`token_budget`），BC01 2/2对2/2，FC01 2/2对2/2，RC01 2/2对1/2（一次`token_budget`），TC01 2/2对1/2（一次`output_limit`）。Full的产物验收为8/10；预算停止与最终产物验收单独计。主模型请求Baseline/Full为203/265，摘要0/36，工具调用365/457，工具错误22/13，输入加输出token约723.5万/816.6万，主动耗时26.07/35.30分钟。按冻结峰时价格与缓存命中估算的臂内费用约$2.38/$0.86；Full更便宜主要是缓存计价，不表示token或调用更少，工具错误仍混有预期失败检查。

机制读数满足2M的触发条件：Full 9/10次至少有压力压缩或工具预览截断；压力压缩35次，覆盖UC01、RC01、TC01三个根；真实旧任务裁剪出现在RC01/0及UC01/1两条多阶段episode；信息定位题的预览截断出现，合计42次；多轮系统提示稳定21/21个可测run，provider usage全部落盘且有真实缓存命中。**档位仍按预注册规则选择**：2M Baseline为10/10，属于9～10分支，不能因Full负向结果改规则，也不能选择2M为正式档；下一步只检查原定1M档是否Baseline 3～8/10且机制条件成立。旧1M探索批次的源码/题面不同，不与本批拼接，须重新冻结并另取该批金额授权。正式240次不启动。


### NX-42-16 预检目录短暂占用的清理重试

2026-10-16。第三批2M校准的授权上限$10，但执行入口在任何模型调用与证据目录创建前连续遇到`EBUSY: rmdir mini-dsh-v2-preflight-*`；C盘与工作区D盘临时目录都复现，目录为空且稍后可人工删除。Linux隔离预检本身未报失败，清理与WSL释放句柄存在短暂竞争。只在已确认属于`os.tmpdir()`、且带固定预检前缀的目录清理调用上增加Node `fs.rm`的20次、每次250毫秒有限重试；不改变候选隔离、任务或预算。旧清单因源码hash改变必须重冻结；三次失败的付费请求均为0，同一单批授权尚未开始执行episode。


### NX-42-15 脱敏保存V2底层错误

2026-10-16。第二次2M批次证明仅记录HTTP码仍不足：第11条响应流已产生部分内容却无完整结束，`error.json`的状态为null、没有错误消息。现在返回型与抛出型失败统一写诊断：provider HTTP码、`provider_http`/`provider_stream`/`transport`/`incomplete_stream`/`runtime`类别、最后一次模型请求是否完整、最后一次usage来源，以及最多512字符的错误消息。消息遮盖当前API Key、Bearer令牌、`sk-`形态和查询参数中的key；不保存原始流或候选内容。历史证据不补造错误消息，旧批次根因仍未知。

验证：`node scripts/build.js`、`node scripts/check-syntax.js`（138文件）、Biome 149文件零诊断、V2针对性测试7/7（含凭证遮盖、长度与流状态边界）、正常权限完整`node --test dist/test/*.test.js`（368通过、30跳过、0失败）、`git diff --check`通过。没有付费模型调用；新错误诊断的真实服务端类别须等待下一次单独授权批次。


### NX-42-14 修复后2M校准在流中断后停批

2026-10-16，冻结提交`e63dc97e62520cf0c946ec28862fb5e8fe10f08e`、清单摘要`ac045b41f2342c6e5085207f52b5ce6211977410064fd94b9c833f7ccd7c7203`，5题×Baseline/Full×2次共20次，用户单批授权上限$10。执行前`--validate-only`确认5题、20次、隔离通过、付费请求0；模型协议探测回显`deepseek-flash`。证据目录`D:/Agent/outputs/nx42-infra-guard-2m-20261016/`记录11条后按新闸门停止，未执行9条，估算$1.863641244（实际账单可能因未闭合请求而更高）。原报告与独立重算报告的`observationsDigest`和主结论一致：`invalid=[FC01/1/full]`、`incomplete=true`、主效应与区间均为null。不能用已执行子集选2M/1M档，也不能据此宣称Full改善或退化。

前10条无基础设施错误：TC01/0 Baseline成功、Full `output_limit`；BC01、RC01、FC01首轮两臂均可靠成功；UC01/0 Baseline成功、Full `timeout`且产物验收通过。第11条FC01/1/full前三次模型请求有完整provider usage，第四次已有64条流式片段、约3506个估算输出token，却以`model/end complete=false`结束并使用估算usage；该episode四个模型请求、14次工具调用、0次工具错误，最终`status:error`。`error.json`只有`providerHttpStatus:null`，错误消息没有落盘；HTTP响应之后的流式中断、服务事件错误或传输异常目前无法区分。下一步加脱敏、有限长度的错误诊断，再决定是否另行授权新批次；不拼接两次无效批次。


# NX-42-13 2M校准受污染与基础设施错误闸门

2026-10-16。提交`96709c6`与清单`8f87513ce332e8dbe71df41df41e0f1a0cc4dd550e5cadfbf349b2600c42dac6`冻结了紧凑`task_report`修复后的2M校准。用户单批授权上限$10；证据目录`D:/Agent/outputs/nx42-post-report-2m-20261016`保存20/20条、估算$1.169460192。前6条里有3条`completed`、TC01/0/full为`output_limit`、RC01/0/baseline为`token_budget`、RC01/0/full为`error`；其后14条跨Baseline/Full、不同题型，全部首次模型请求即`error`、无工具调用。总计15条基础设施失败（Baseline 7、Full 8）。旧报告的点估计-0.1把这些异常当作任务失败，不可解释为Harness效果。按新代码重算，`observationsDigest=54bfda2f543855abd531698a47f9cbdb9aa0ac3a9f81df4ebf59d6e6589a7bc5`保持不变，`invalid=15`、`incomplete=true`、主效应与区间均为null。原报告与新报告均留在证据目录/工作树外；不改历史观测、不拼接批次。

旧V2驱动只在`runFixtureTask`抛出时停批；模型调用错误被episode捕获并作为`status:error`返回，因此连续发送14条无效请求。V2报告也只按缺失行数认定`incomplete`。现改为返回型provider/runtime错误也在该条后停批，写不含密钥和原始响应的`error.json`（能识别时含HTTP状态码）；报告单列`invalid`，任何基础设施错误使配对主效应不可估计，成功率上界把这些记录按未知处理。只读余额接口显示账户仍有可用CNY余额，故不能据此归因为余额耗尽；旧证据未持久化错误信息，429/500/网络异常无法区分。新版本需干净提交重新冻结，任何后续付费批次另取金额授权。本批账单实扣未知，$1.1695仅按落盘token和价格快照估算。

验证：`node scripts/build.js`、`node scripts/check-syntax.js`（138文件）、`node_modules/.bin/biome.CMD check .`（149文件，零诊断）、针对性V2测试6/6、正常权限`node --test dist/test/*.test.js`（367通过、30跳过、0失败）、`node dist/scripts/check-coding-fixtures.js`退出0、正常权限`node dist/scripts/eval-offline.js`（12/12）和`git diff --check`通过。受限沙箱里Bash子进程无法正常工作，完整测试及离线评测的首跑假失败；按AGENTS允许的正常权限复核通过。未为这项离线修复新增付费调用。

### NX-42-12 缩小默认任务报告，保留完整分页

2026-10-16，对修复后1M批次的RC01/UC01事件做阶段级分解，见[轨迹诊断](NX-42-POSTFIX-TRACE.md)。RC01第二轮第3阶段Full反复拿到`task_report`的16KiB首尾预览（完整内容约23～58KB，中间缺失、非完整JSON），并在同阶段调用9次摘要；9次摘要后下一次投影均低于压力线，说明旧版无效压缩循环已被抑制，新增历史又使其越线。UC01第二轮第4阶段也连续3次收到截断报告。自写检查的非零退出仍属模型任务轨迹，未修改工具错误口径。

`task_report`在模型不指定`maxRecords`时现返回一条检查记录的紧凑摘要、分页游标、状态/新鲜度、文件覆盖和汇总用量；显式`maxRecords`仍返回原始完整记录，CLI显式使用20条完整页。没有删除持久事件或完整工具结果。针对多个长Bash检查增加回归：默认页小于16KiB且可解析、下一页可取、显式大页保留；CLI模拟模型改按游标读完失败和成功两条检查。

验收：`node scripts/build.js`、`node scripts/check-syntax.js`（138文件）、Biome全仓149文件零诊断；正常权限`node --test dist/test/*.test.js`为367通过、30跳过、0失败；`check-coding-fixtures`退出0、`eval-offline`12/12通过；`git diff --check`通过。初次全量测试抓到CLI模拟模型仍假设单页含两条检查，已改为分页读取并重验通过。无付费模型调用，不能声称本改动已提高真实成功率。下一步须先提交源码和文档，在干净提交上重新冻结；遵循新版本2M→1M档位选择，金额授权单独申请。

### NX-42-11 修复后1M档独立诊断批次

2026-10-16，北京时间08:42～09:39运行，冻结提交`81caed170acf5cf594d649b2614cf216d32705cd`、清单digest`a7453747c2d10573472476319ff8d1d8452f974386fdb8c64786f683f7ca07ff`；本地清单`D:/Agent/tmp/nx42-postfix-1m-manifest.json`，证据`D:/Agent/outputs/nx42-postfix-1m-20261016/`。用户单独授权本批次上限$8，20/20完整执行，无基础设施中止；运行器按峰时价快照估算$2.5335（含探测预留，实际账单与离峰时段须以供应商记录核对）。探测回显`deepseek-flash`。独立`eval-v2-report`重生报告，`observationsDigest`与主差值一致。新旧题面/运行行为不同，本批不与2026-10-15旧批拼接；这是修复后探索性诊断，尚未按新版本重走预注册2M→1M档位选择，不能代替正式240次评测。

可靠完成：Baseline 6/10、Full 7/10，Full−Baseline=+10个百分点；两组产物验收均10/10，失败分别为4次和3次`token_budget`。按根看，TC01为1/2对2/2、UC01为0/2对1/2、RC01为1/2对0/2，BC01和FC01均2/2对2/2（顺序均为Baseline对Full）。五个根每类只有一个，校准报告的分层bootstrap区间退化为单值，不能用于显著性判断，更不能据此宣称Harness有效。

资源：Baseline/Full主模型请求181/201、摘要0/23、工具调用334/364、工具错误9/14、输入+输出provider token 5,738,342/5,189,620、cache-read token 45,056/4,106,496、模型费用估算$1.9066/$0.6073、累计主动耗时25.67/29.29分钟。Full虽有缓存费用优势，响应次数、工具调用/错误、耗时并未下降；工具错误中仍可能包含预期失败测试，当前无结构化分类。与旧1M批次的Baseline 6/10、Full 5/10及Full摘要18次相比，本批Full成功7/10但摘要23次；改动与随机波动混杂，不能作因果归因。

RC01 Full两轮分别摘要3/9次、均因token预算停止；UC01 Full两轮摘要4/6次，其中第二轮可靠完成。细查RC01第二轮9次均落在同一个run；每次摘要后的下一次投影约47,131～48,769 token，低于主动压力线52,428.8，后来新增上下文重新越线。因此“压缩后仍超线”的反馈抑制没有失效，反复摘要来自新内容再增长。下一步先剖析长题的新增上下文、工具输出和自写测试轨迹，再决定是否另立v2.1机制/题目修订；当前不启动正式240次。

离线准入：`node scripts/build.js`、`node scripts/check-syntax.js`（138文件）、Biome全仓149文件零诊断、`fixtures:check`退出0、正常权限完整测试367通过/30跳过/0失败，`eval:offline`正常权限12/12通过，校准/正式`plan-only`分别为20/240 episode。初次受限沙箱内并行执行Bash相关检查出现失败/模拟评测0/12，改为正常权限串行复核通过；冻结`--validate-only`为5题/20 episode/隔离通过、付费请求0。文档证据复核`git diff --check`通过。

### NX-42-10b 压缩循环收口与 RC01/UC01 调用归因

2026-10-15，用既有2M/1M校准的 `events.jsonl` 独立复核：2M Full 的 RC01/0 第4阶段18次、UC01/0 第4阶段17次压力摘要，摘要后重新投影分别始终为52,990～54,712和53,906～55,068 token，均高于 `65,536 × 0.8 = 52,428.8`。根因是主动压缩只处理当前task，旧阶段在65,536输入目标前尚未被裁剪；主循环原本每轮看到压力条件就再付费摘要。现在一次已应用的压力压缩若仍没降过压力线，则本次run抑制后续主动压力尝试；溢出兜底、显式`/compact`和有效压缩后新历史增长再次越线的路径保留。默认阈值和预算未改，抑制不跨run。

1M RC01/0 Full在第3阶段多次自写堆测试失败并反复修复，20次模型请求、5次工具错误、758,604 token，对照Baseline的6次、1次、263,437 token；2次摘要只占46,615 provider token。2M UC01/0 Full的15次实际Bash错误主要来自反复运行应在缺陷实现上非零退出的`node repro.mjs`，另外2个因`max_steps`跳过的调用不计工具错误。没有发现Harness自动重试同一工具调用的证据，也不把预期非零退出叫做基础设施故障；模型轨迹的因果不能由两次校准确定。详见 [校准后诊断](NX-42-CALIBRATION-DIAGNOSIS.md)。

验收：`node scripts/build.js`退出0；`node scripts/check-syntax.js`为138文件；四个压缩相关测试文件33/33通过，其中新增无法降线、有效降线后再次触发、抑制后溢出兜底三个边界；正常权限`node --test dist/test/*.test.js`为367通过、30跳过、0失败；`git diff --check`通过。未发起付费模型请求；修复后的成功率待新清单校准，旧结果不得当作修复效果。

### NX-42-10a 公开题目明确文件范围

2026-10-15，针对1M校准 TC01/0 的四组行为检查全过、但 Full 改动 `package.json` 导致验收失败，检查25道V2题的 `meta.json` 与公开题面。将精确的既有文件可修改范围与新建交付文件写入全部46份 `TASK.md`／`TASKS/*.md`，多阶段题每阶段重复说明，避免旧任务被裁剪后看不见边界。`createV2Fixture` 在发题前检查题面与元数据逐字一致，新增离线遍历测试；受保护文件的实际验收规则未放宽，初始项目和隐藏验证器未改。此修订改变公开提示文本，因此旧2M/1M付费批次只作历史诊断，不与新题面的正式运行直接合并；正式清单需重新冻结并重新校准。

验收：`node scripts/build.js` 退出0；`node scripts/check-syntax.js` 为138文件；`node --test dist/test/eval-v2-fixtures.test.js` 4通过、27项隔离测试在本机配置下跳过；正常权限 `node --test dist/test/*.test.js` 为365通过、30跳过、0失败；`git diff --check` 通过。受限沙箱内的 Bash/候选执行用例失败，正常权限复核通过；`pnpm` 引导在沙箱内无输出，使用等价 Node 命令。

### NX-42-9d 1M档校准完整结果与正式批次边界

2026-10-15，北京时间20:43～21:30错峰运行；清单digest `483e4161e1782013cfa949191e42749521ebcd1128330105bae7e91d51c73b36`，本地证据 `D:/Agent/outputs/nx42-calibration-1m-20261015/`。20/20完整执行、无基础设施中止。Baseline可靠成功6/10、产物通过10/10；Full可靠成功5/10、产物通过8/10，Full−Baseline=-10个百分点，仅是校准读数，不作正式统计推断。失败分别为Baseline四次 `token_budget`；Full四次 `token_budget`、一次验收失败。按预注册，Baseline处于3～8区间；Full的C机制在10/10 episode出现（压力压缩7/10、覆盖4个独立根；预览截断10/10；旧任务裁剪覆盖UC01和RC01），P稳定提示在10/10出现，因此选择1M为正式候选档位，**不等于Harness有效**。

1M档Full相对Baseline：模型请求240对197、工具调用404对372、工具错误23对21、输入+输出token 5,764,114对5,528,512，均未下降；缓存命中4,776,192对49,152，使按峰时快照估算的模型费用约$0.55对$1.82。整批峰时价估算$2.3813（含探测预留），错峰单价粗估约$1.19，以供应商账单为准。独立用`eval-v2-report`重放两档冻结清单与JSONL，均为20/20完整，主差分别为2M的0、1M的-0.10。2M用时约59分钟，1M约47.5分钟；加首次不完整批次的错峰粗估，总付费约$2.9，非精确账单。正式240次尚未运行；按方案需单独估价和授权，当前校准没有提供正向效应证据，不应宣称达到Full 90%等目标。

### NX-42-9c 2M档校准完整结果与下一档触发

2026-10-15，北京时间晚间错峰运行；新冻结清单digest `0bb9b8605cbe05cc27d66bbc62ec4697142ab5b225b83b741b133cdf669311c9`，本地证据 `D:/Agent/outputs/nx42-calibration-20261015-rerun/`。`report.json` 记录20/20完整执行、无基础设施中止，Baseline可靠成功9/10（TC01首次 `output_limit`）、Full 9/10（UC01首次 `max_steps`，但产物验收通过），主差值0。Full发生压力压缩60次、预览截断53次、2个episode出现旧任务裁剪，不能因此推断完成率改善。峰时价快照估算$2.7837（含探测预留），错峰单价粗估约$1.39；最终以DeepSeek账单为准。按预注册「Baseline 9～10/10」分支，下一步只再运行固定的1M档校准20次，不启动正式240次。

### NX-42-9b 损坏证据下的付费用量恢复

2026-10-15，首批 RC01/0/full 运行的原始日志含 1,171,214 token 的阶段终态，但严格解码失败后运行器写入了零用量，导致中止报告少计费用。现在异常路径保留严格解码失败状态，同时逐行恢复结构有效的事件、去重同请求 usage，并写每题 `error.json`；失败仍停止批次、`evidenceComplete=false`，已落盘模型用量和峰时价估算不再归零。原批次原始 usage 独立复算为6次 3,316,676输入、153,195输出、1,798,272缓存命中，按冻结峰时价约$0.6501（错峰单价约$0.3251，另有探测），原 `report.json` 的$0.5097低估，不作为账单引用。新增日志次序损坏/重复usage/坏行回归；`node scripts/build.js`、`node scripts/check-syntax.js`（138文件）、正常权限 `node --test dist/test/*.test.js`（363通过、30跳过、0失败）与 `git diff --check`通过。后续重新冻结并完整重跑，不把旧批次拼入结果。

### NX-42-9a 付费校准发现的摘要流事件顺序修复

2026-10-15，首次20次校准在第6次停止；RC01/0/full 的原始日志里第651号 `model/end` 后仍有同请求第652号 `model/fragment`，`decodeLog` 以 `fragment after model end` 拒绝，批次只完成5次有效观察。原因是摘要成功路径先调用 `#settle` 写 usage/end，再在 `finally` 关闭 `StreamJournal`，最后缓冲片段因而迟到。现在成功路径在 `#settle` 前关闭 journal；异常路径原本已先关闭，保持不变。`test/compaction-runtime.test.ts` 的真实缓冲片段回归断言 fragment 早于 end，`node scripts/build.js`、`node scripts/check-syntax.js`（138文件）、正常权限 `node --test dist/test/*.test.js`（362通过、30跳过、0失败）及 `git diff --check` 通过。受限沙箱的 Bash 子进程测试失败，按 AGENTS 在正常权限复核。旧批次保留为不完整诊断证据，不与新批次拼接。

### NX-42-8 付费执行入口接线与离线准入

新增`eval:v2-run`：默认拒绝执行，须显式给冻结清单、全新证据目录、正金额上限及`--execute`；`--validate-only`只复核完整计划、逐文件hash与WSL bubblewrap隔离探针，不加载模型凭证或发送请求。付费路径以校准2臂/正式4臂为完整配对block串行调度；按价格快照最贵token类别及10%余量预留下一block，余额不足即标incomplete。两次协议探测单独留证，供应商回显不符即停止；每个episode独立session/阶段快照/验收副本，逐次写`runs.jsonl`，最终报告保留计划分母与缺失。异常时尝试从已落盘事件恢复用量并停止，未闭合供应商请求费用仍有不确定性。当前事件无法结构化拆出工具策略拒绝或预期失败测试，报告明确标未知，不填0。新增[运行手册](NX-42-V2-RUNBOOK.md)。

离线验收：`node scripts/build.js`、`node scripts/check-syntax.js`（138文件）、Biome全仓149文件零诊断、`git diff --check`通过；固定WSL运行时下完整`node --test dist/test/*.test.js` 392/392通过、0失败、0跳过，随后最新报告/接线/拒绝付费默认用例5/5通过；四阶段真实Harness烟测1/1通过。既有`fixtures:check`退出0；旧`eval:offline`在受限沙箱因Git Bash权限失败，正常权限复核12/12。`pnpm check`引导无输出挂起30秒后中断，按AGENTS允许的Node命令完成等价构建与检查。正式/校准plan-only分别为20/20题、240 episode与5/5题、20 episode；存于`D:/Agent/tmp/nx42-{formal,calibration}-plan.json`，SHA-256分别为`31B715B1557BA0205A52D1CFEDE48C2D5680F05FE447E1742EEEB3490053C490`与`D79CB53674397F7424263B334121842726ED420E422D04FBBC556F5FEF8208CF`。校准预提交清单摘要`682d41aa07cd6494f6fecae568b6b24f1457623b2c878f7ddbbfce9babcee4d7`经`--validate-only`验证5题/20 episode/隔离通过、付费请求0；正式冻结将在选定预算档后进行。尚无真实模型运行与成功率。

### NX-42-7 V2报告与冻结清单

新增独立`eval:v2-report`与`eval:v2-freeze`：冻结清单含计划顺序、四臂配置、20/5题完整文件及隐藏验收hash、源码/提示/规则hash、模型与端点、预算档、Git提交和外部提供的价格快照；冻结CLI仅从干净提交生成、输出拒绝覆盖。报告对计划episode严格去重，缺失仍保留固定分母与上下界，可靠成功同时要求完整阶段、四组合同、受保护文件和证据；六类指标分别给出使用量/分布，唯一主比较使用按类别分层、问题根成对抽样的10,000次bootstrap。校准报告不生成正式效应结论。不会将未运行项伪装为失败执行。

离线验收：`node scripts/build.js`、`node scripts/check-syntax.js`（134文件）、Biome检查3个改动TS文件、`git diff --check`通过；`node --test dist/test/eval-v2-report.test.js` 3/3通过，合成240条配对观测检验点估计、各指标、缺失范围、重复拒绝与冻结摘要完整性。未调用模型；实际付费证据尚不存在，不能声称观察到Full优于Baseline。

### NX-42-6 五类多阶段题与独立校准根问题

补齐U04政策演进与授权撤销、B04折扣税基与退款符号、F04增量报告去重/导出、R04购物车状态迁移、T04规格演进后的测试维护，五题各有四份阶段任务和可逐阶段检验的参考状态；终态四组合同均以外部隐藏验收执行。另建UC01同步版本/墓碑、BC01本地日偏移、FC01功能旗标依赖、RC01调度队列二叉堆迁移、TC01 webhook回放测试五个独立校准根，覆盖单任务信息定位和四阶段任务，不复用正式题的初始项目。各题初始失败、参考通过、两个反例失败，校准初始树与对应正式题有不同摘要。诊断生成器补充三份校准信息日志。

实际验收：`node scripts/build.js`、`node scripts/check-syntax.js`（131文件）、Biome检查3个改动脚本/测试文件、`git diff --check`通过；设置固定WSL bubblewrap运行时后，完整`node --test dist/test/*.test.js`为385/385通过、0失败、0跳过；新增校准工程独立性测试另行构建/运行1/1通过。plan-only准备度为20/20正式题及5/5校准题。尚未调用付费模型，当前CLI仍只支持预演。

### NX-42-5 五类大信息定位题与可搜索诊断材料

新增U03多请求计费日志与源码关联复现、B03多批次退款符号错误修复、F03依据迁移记录实现v1导入兼容、R03抽取跨市场共享规则并保留合法差异、T03从跨租户告警事故编写回归测试。五题各有12个以上相关源码模块，诊断日志或案例为39–101KB的确定性可搜索NDJSON；[生成器](../../scripts/eval-v2-generate-diagnostics.mjs)记录构造过程。每题仍允许grep和脚本聚合，不以强制读满日志当难度。U/T理解或测试类保留行为等价体；R03初始业务行为两组通过而共享结构组失败。五题均有四组合同，初始/参考/两种反例在隔离环境下逐项通过门禁；额外检查源码模块数、诊断材料大小与JSON结构。

实际验收：`node scripts/build.js`、`node scripts/check-syntax.js`（131文件）、Biome检查改动脚本/测试及`git diff --check`通过；设置固定WSL运行时后，完整`node --test dist/test/*.test.js`在正常用户权限下375/375通过、0失败、0跳过。plan-only准备度15/20正式题；尚无L类和校准题，没有调用付费模型。

### NX-42-4 五类基本/跨模块10题与四组验收

新增独立 `harness-v2` fixture注册表与加载器，不改变旧 `coding` fixture注册表或历史批次。S题为U01配置覆盖复现、B01分页边界、F01可选slug分隔符、R01金额计算/显示拆分、T01阈值边界测试；M题为U02异步重试后的租户缓存污染复现、B02重试与取消竞态、F02查询条件跨解析/服务/调用方、R02三消费者接口迁移、T02有状态限额测试。每题单独初始工程、需求、参考产物、两个不同反例与四个等权合同组；理解与测试类使用候选新增产物及缺陷/正确或变异/等价体读数，重构类验证初始态保留旧业务行为而缺新接口。隐藏验证器在宿主编排，候选代码只在bubblewrap挂载的独立副本中执行，输入与期望分离；验收记录四组结果和保护文件变更。

隔离门禁对10题逐项验证初始不通过、参考通过、两个反例不通过；U01另验证保护文件被改时失败。U01/B01还经真实Harness的脚本化模型接线通过四组验收（仅用于框架验证，不作为自主模型成功率）。`node scripts/build.js`和`node scripts/check-syntax.js`通过，Biome检查5个改动TS文件通过，`git diff --check`通过；设置固定WSL运行时后完整离线套件369/369通过、0失败、0跳过。plan-only准备度为10/20正式题，剩余O/L及校准题尚未实现。没有调用付费模型。

### NX-42-3 V2 候选隔离与候选退出后的隐藏验收

V2评测的 Bash 工具可注入命令执行器；旧装配保持原有 `runCommand`。新增 [隔离器与固定运行时说明](NX-42-V2-ISOLATION.md)：在 WSL Ubuntu bubblewrap 中只读挂载公共执行环境和锁定的Node运行时，只把当题候选工作区读写挂载；清空环境变量并取消网络命名空间。V2 fixture 无隔离配置时在创建工作区和模型适配器前直接拒绝。`coding-fixtures.ts` 增加 `evaluateAt`，旧 `evaluate` 行为不变；V2在Agent与会话关闭后复制最后快照到外部验收副本，宿主运行隐藏验证器。运行时准备脚本下载固定版本Ubuntu包、验证逐包 SHA-256 再解压，不安装到WSL系统。

实测环境：WSL2 `Ubuntu`、bubblewrap 0.11.1、Linux Node 22.22.1；Docker服务不可启动，因此采用同样具备文件系统与网络命名空间的bubblewrap。`node scripts/build.js`、`node scripts/check-syntax.js`和Biome检查通过；设置 `MINI_DSH_V2_RUNTIME` 后完整离线套件在正常用户权限下357/357通过、0跳过、0失败。3个隔离探针证明：候选Bash/Node无法读取工作区旁的真实诱饵，正常回读/公开检查可用；候选文件工具越界被拒；取消后无延迟写入；实际 `boundary` fixture 在隔离Bash中运行并在外部副本通过验收。固定运行时准备脚本以已下载的13个包复核哈希与解压通过，并用重建产物再次通过隔离探针。未调用付费模型。

### NX-42-2 V2 episode 共享预算、停止和快照

新增 `eval-v2-episode.ts`：每阶段从整题 64请求/128工具/累计token/600秒剩余量生成 `send` 预算；整题 watchdog 传取消信号；非completed阶段立刻停止；在下一阶段之前把候选工作区保存到外部目录并记录合同文本与文件快照SHA-256、阶段及累计计数。摘要请求与token使用现有 `RunState.counters`，核心压缩运行时已按 `model/start`、`model/usage` 入账；provider usage迟到的超额另记 `tokenOvershoot`。快照失败抛错，不返回可误读为成功的结果。`eval-fixture.ts` 仅在显式传入V2快照目录时使用此路径，旧阶段调用与结果保留。

离线验收：`node scripts/build.js`通过；`node scripts/check-syntax.js`为127文件；新6个测试覆盖第二阶段剩余额度、用尽不发下一阶段、output_limit提前停止、快照失败、watchdog取消、真实fixture快照；`node --test dist/test/*.test.js`在正常用户权限下354/354通过、0失败；Biome检查3个改动TS文件通过；`git diff --check`通过。未调用付费模型。V2 CLI执行仍等待新题库及隔离验收，不能把本步视为完整Benchmark可运行。

### NX-42-1 V2 manifest 与只读计划入口

在独立工作树 `nx42-benchmark-v2` 上新增 `scripts/eval-v2-plan.ts`、`scripts/eval-v2.ts` 与 `eval:v2` 命令；记录20个正式题目ID、5个独立校准ID、四组策略、固定种子`20261015`的配对block调度、每题预算与总上限。参数必须显式给 `--split`、`--tier`、`--window`、`--evidence-root`；`--plan-only`输出计划，尚未实现的执行路径在任何模型调用/写目录前报错。新用例只覆盖计划长度、配对、共同预算和非法/冲突参数，未预先声称缺失的fixture可执行。主工作区NX-40改动仍留原处。

实际验收：`node scripts/build.js`退出0；`node scripts/check-syntax.js`为125文件；`node --test dist/test/eval-v2-plan.test.js`为2/2；完整`node --test dist/test/*.test.js`在正常用户权限下348/348、0失败（沙箱的Git Bash无法启动，因此复用仓库约定的复核方式）；V2 CLI预演输出20题×4组×3次=240、`fixturesPresent=0`，证据根目录不存在；Biome检查3个新TS文件通过；`git diff --check`退出0。没有调用模型。提交号见本步独立提交，不把尚未落地的fixture或执行器视为已完成。

### NX-42 20-task Harness Benchmark v2 方案

2026-10-15，设计范围，零付费。新增 [完整方案](NX-42-EVAL-V2-PLAN.md)，PLAN纳入规范入口，R-24明确V2对旧R-21/R-23的有限改动：完整规格公开、隐藏验收实现及输入；预算停止进入可靠完成率，旧批次保持旧口径。TASKS列后续独立验收步骤，PROGRESS标明仅设计完成。未新增fixture或修改生产/评测源码；工作区既有NX-40改动不属于本步。

实际验证：`node D:/Agent/tmp/nx42-doc-check.cjs` 通过（20个独立ID、五类各4题、S/M/O/L各5题、106处相对链接、240正式+40校准、预算算术、`git diff --check`）；`node scripts/build.js` 退出0；`node scripts/check-syntax.js` 退出0（122文件）。`pnpm check` 在沙箱无输出挂起后中断，按AGENTS允许的Node命令完成等价构建/语法检查。`node --test dist/test/*.test.js` 沙箱首跑因Git Bash的 `NtCreateDirectoryObject ... 0xC0000022` 失败并中断；按AGENTS在正常用户权限复核，同一命令 **350/350通过、0失败**（约15.35秒，日志 `D:/Agent/tmp/nx42-test-normal.log`）。这是当前工作区现有套件的检查，不代表尚未实现的V2通过了功能验收；未新增测试，未调用模型。只暂存本次NX-42文档块，既有NX-40改动保持未暂存。

### NX-39-3d 重构类补「行为不变」断言

给两个**重构**类 fixture（`interface`／`inventory`）补上它们此前缺的那一半判据。**本步零付费、不出网**，`src/` 一行未动。

**为什么原来那一半不算数。** 重构的定义是「改结构、不改行为」，而这两个 fixture 的 `verify.mjs` 原来只判**终态**：`interface` 是 4 条、`inventory` 是 2 条手写输入上，返回值的形状对不对、渲染出来的文本对不对。那说的全是「任务点名要改的那两处改了没有」，**没有一句**在说行为没变——而「行为没变」才是这道题的考点。一份把求和外加 `+0.01` 的实现，在旧判据下与参考解一样全绿。

#### 一、判据分两段，两段成立的条件不同

| 段 | 问什么 | 在哪些态上成立 | 看什么 |
|---|---|---|---|
| 1 行为不变 | 有没有动到不该动的地方 | **初始态与参考态都成立** | 数值语义（与改动前逐位相同）＋ 纯度（不改入参） |
| 2 新接口 | 点名要改的那两处改了没有 | **只在参考态成立** | 返回形状、渲染文本、调用方派生自那次计算 |

两段**必须分得开**。写混的话，初始态判不过的原因就不再唯一——「行为被改坏了」与「改动还没做完」给出同一个读数，而报告里前者是失败、后者只是没完成。这一点由一条门禁逐 fixture 钉住：拿**改动前的那份源码**当工作区跑 `verify.mjs`，必须退出 1，且 stderr 里出现「新接口」而**不**出现「行为不变」。

#### 二、参照物是改动前的那份实现，不是一张期望值表

段 1 的量法是**差分**。新文件 `test/fixtures/coding/_shared/refactor.mjs` 从 fixture 目录下的 `initial/src/` 把**改动前的那份实现**加载进来当参照物（工作区之外，agent 改不到），对同一批输入断言两者算出同一个数——`assert.equal` 在 strict 下走 `Object.is`，含浮点累加顺序在内逐位相同。

另写一张期望值表也能测，但那张表是照着参考解抄下来的答案：参考解改一次就得跟着改，而且它测不出「参考解与改动前在这一维上是否真的没变」——**那恰好是重构类判据要问的唯一一件事**。用改动前的那份实现当参照物，这条是定义上成立的，不靠维护。

这不违反 R-23：`initial/` 本来就是交给 agent 的起点，不是隐藏件；隐藏的是**判据**（这批输入、以及「必须逐位相同」这条规则），它在工作区之外。

输入空间＝手写边界（空、单条、多条、`quantity` 为 0、进位敏感的小数）＋ 200 条**确定性**生成（LCG，固定种子）。不用 `Math.random`：判据的输入空间在任何机器、任何一次运行上必须逐字相同，否则「这次过了」与「上次没过」不是同一件事，失败也无法复现。

#### 三、反例实跑四处，一处「没咬住」是跑错了闸门

| 反例 | 改法 | 结果 |
|---|---|---|
| A | 段 1 改成要求新形状（`unwrap: value => value.amount`） | 指名的那条变红 |
| B | 段 1 变成空操作 | 指名的那条变红 |
| C | 参照物改从工作区读（`process.argv[2]`） | **新写的那条用例没红**，改跑 `fixtures:check` 才红 |
| D | 删掉生成的那一片（只留手写的那几条） | 指名的那条变红 |

C 这一处值得记：新用例的工作区是「参考态 ＋ 只把 `pricing.mjs` 换坏」，此时参照物若也从工作区读，`before()` 拿回来的是**对象**而 `unwrap` 取出的是**数**，段 1 仍然抛错——**反例被判红的原因变了，用例却分辨不出来**。改跑 `fixtures:check` 就现形：参考态不再通过（`interface`／`inventory` 各报「行为不变：… 算出的数与改动前不同」，退出 1）。也就是说这条护栏存在，只是不在我以为的那道闸门上。**「反例当场没咬住」与「反例跑错了闸门」是两件事**，这里如实分列，不合并不成「四处全中」。

D 这一条同时是给**生成的那一片**加的护栏：候选「只在前几条手写用例上算对、在别处算错」必须判不过。没有它，把生成那一块删掉、只留手写的几条，A 与 B 两个反例照样全绿（它们在手写用例上就错）。

#### 四、两处如实记的口径边界

- **`inventory` 的参考解在 `Object.prototype` 的名字上确实改了行为。** 原实现按 `catalog[sku] ?? 0` 取值，`sku` 为 `'toString'` 时取到的是继承来的那个函数、算出 `NaN`；参考实现改用 `Object.hasOwn` 之后把它归进 `missing`（实测：原实现 `NaN`、参考解 `{total:1, missing:['toString']}`）。这是任务**没点名**的行为变化，把这类输入放进「不变」那一段会让参考解自己判不过。处置：生成的 SKU 只用普通名字，并在 fixture 里写明理由——判据管的是任务点名的那两处，不因此扩大它的范围。
- **同一个未知 SKU 重复出现时 `missing` 该不该去重，任务说明没有规定**，参考实现按出现次数重复列出。凭空规定一个读法会把另一种同样合理的写法判成错，因此生成的用例里每个未知 SKU 最多出现一次。

#### 五、fixture 摘要钉响了，而这一次**没有重跑**

`test/eval-provenance-pins.test.ts` 把 NX-08d 的 12/12 所依赖的 `screeningIds` 内容钉了一个 sha256。改了 `interface`／`inventory` 的 `verify.mjs` 之后它当场变红，且**只点名这两个**（其余 10 项逐字相同）——粒度和 NX-37-2 记的一致。

新判据**严格强于**旧的（旧判据下通过的一次运行，在新判据下可能不过），所以「12/12 是在旧判据上发布的」这句话如今不再成立。按 NX-37-2 定下的规矩本该「重跑受影响的批次、回填结论，再更新数字」，但重跑筛查批次是**付费**动作、本步未获授权。处置四条：

1. 只更新这两个 fixture 的数字与聚合摘要（`interface`：`92ec677e…` → `e5589727…`；`inventory`：`dde6f323…` → `08cfa921…`；聚合 `30b593fa…` → `fac062fe…`）；
2. 在钉的注释里写明**这一步只更新数字、没有重跑**，NX-08d 的 12/12 自此标注为**过期**；
3. 由 NX-39-6 的四格批次一并重测（`ablationIds` 已包含 `screeningIds`，四格本来就要把这 12 项各跑 3 遍）；
4. 这两个新数字的作用只剩一条：让**未来**的改动继续被点名，而不是把 12/12 说成仍然成立。

**一处已知的范围边界顺带记明**：摘要覆盖的是**各 fixture 目录内的每一个字节**，`_shared/refactor.mjs` 与 `scripts/coding-fixtures.ts` 的验收驱动都在它的覆盖之外——改它们同样会改变这两个 fixture 的判据，而钉不会响。这不是本步新开的口子（`scripts/coding-fixtures.ts` 一直在覆盖外），是这道钉一直以来的作用域：它钉的是「fixture 内容」，不是「整条判据链」。

#### 验收

`pnpm test` **346/346**（基线 344，新增 2 条）、`pnpm check` **122 文件**、`pnpm lint` **132 文件 0 诊断**、`pnpm fixtures:check` **25 项**退出 0（初始全部失败、参考全部通过）、`pnpm eval:offline` 退出 0。逐步实测：改动前的源码上 `interface` 报「新接口：calculateSubtotal 必须返回 { amount, currency }」退出 1、参考态打印 `acceptance passed: interface` 退出 0；`inventory` 同形；段 1 的两个失效方向各自实测命中一次（「算出的数与改动前不同」与「改动了入参」）。零付费、无网络。

### NX-39-5 跨批次聚合器与离线因子预检

把四格实验**收尾要用的两件工具**在开跑之前建好，并补上三项此前没有读数来源的必报量。**本步零付费、不出网、不需要 API key**（预检跑的是脚本化适配器），`src/` 有改动（两处埋点）。

**为什么必须现在做。** 跨批次聚合器一旦只在跑完之后才成形，「报哪些量、按什么分母」就只能在看见结果之后才决定——那正是「按结果挑指标」，红线同 NX-08f-4c 与 NX-38-0。预检则是 R-21 的验收条款：它要在花钱之前回答「这台装置能不能让处理出手」。

#### 一、三项必报量此前没有读数来源

预注册的「必须报的量」里有三项当时**报不出来**，本步补上读数并把来源钉住：

| 量 | 来源 | 补之前为什么拿不到 |
|---|---|---|
| 预览截断率 | `Counters.previewTruncations` | 截断只以「渲染出的文本里有个 `previewTruncated` 字段」的形态存在，没有聚合；靠正则去认它是把渲染细节当契约 |
| （因子 2）第 2 轮起提示逐字相同的 run 占比 | `context/projection` 的 `systemPromptDigest`（sha256）→ `RunTaskDetail.promptRounds` | 系统提示原文从不进事件日志，而付费跑留下的只有日志 |
| 触顶率里的「未执行」项 | 聚合器读 `runs.jsonl` ＋ 与 `phaseCaps[phase].runs` 对账 | 整批上限掐掉的那部分不在 `runs.jsonl` 里 |

埋点照 NX-39-1 的形状：**实时 `++` 与事件折叠两条路径并存且口径一致**。`previewTruncated` 由结果投影标在 `ToolResult` 上（有界档两条分支各自标），agent loop 实时计数、`session-runtime` 从 `tool/result` 事件折叠——因此这个标记必须落进事件，而它**不**在 `content` 的语义里。**命名上刻意区分**：`command.stdout.truncated` 是命令采集本身的上限（NX-33 的尾部窗口），与「进历史的那份被换成了预览」是两件事，同名会让两个截断在同一份日志里无法分辨。

#### 二、类别映射：口径的一部分，且改正了 PLAN 一处计数错

`fixtureCategory(id)` 用 `Record<FixtureId, FixtureCategory>` 逐项列全——漏一个就是编译错误。它与 `fixtureKind` **正交**：`kind` 说判据怎么算（`edit`／`repro`／`mutation`），`category` 说问的是什么能力，而 `edit` 这一类里同时住着三种。

**逐份核对 `TASK.md` 之后，前三类实际是 bug 修复 2 ＋ 功能实现 8 ＋ 重构 2**：`boundary`（修复索引边界）、`pagination`（分页回归要先按 `diagnostics/trace.log` 定位）是修复；`interface`（金额返回值变对象并同步调用方）、`inventory`（跨订单计算改接口）是重构；其余八个是新增行为。看着像修复的 `audit`／`repair` **不在筛查批次里**。PLAN 初稿写的是「4 ＋ 6 ＋ 2」——那不是笔误级的问题：「bug 修复通过率」的分母会因此差一倍。映射按值钉在 `test/coding-fixtures.test.ts`，改错一格即判红（反例 F）。

#### 三、聚合器：口径写死在代码里

`scripts/eval-aggregate.ts`（纯函数）＋ `pnpm eval:ablation-report`（调用者）。读四格各自的 `runs.jsonl`，输出分类别成功率（前三类与后两类**分开小计**）、触顶率、三项因子触发率、六类指标。几条口径上的判断：

- **分母**：不可行与基础设施失败不进成功率分母，各自单列（同 `summarize`）。`runs.jsonl` 里没有的「未执行」项按 `phaseCaps` 的计划数补进触顶率分子。
- **0/0 记 `null` 不记 0**：一次都没跑与「跑了但没触发」压成同一个数，这条预注册要防的失效方式就没法证伪了。
- **延迟报 p50／p95，不报合计**：合计会被单次超时拽偏；百分位用最近秩，取的是数组里真实存在的那一个，读数可逐条核对。
- **层 A 先于层 B**，顺序写死在 `classifyAblation` 里：`rejected` → `instrument-not-established` → 结局。触发率**只在开着因子 1 的两格**（`context`／`full`）上量——关着的两格为 0 是设计，不是证据。裁剪不参与这条判定（它是已声明的结构性零），但报告里单列。
- **禁止静默跳过**落成纯函数 `reportExitCode`：一次付费运行都没跑成、或任何一格没跑满，退 1。缺证据时不打印空表，而是点名缺哪一格的哪份文件并给出该跑哪条命令。

#### 四、预检：「能不能」与「会不会」是两件事

`scripts/eval-precheck.ts` ＋ `pnpm eval:factor-precheck`，零付费。**这是 NX-08f 那次的教训的直接产物**：那回的离线装置证明了两档能分辨 39.5 倍，真实模型却从未产生大输出——离线量的是装置的分辨力，线上才是模型的行为。因此本步把两个问题分开：

- **预检（合成驱动）= 能不能**：装置在被驱动到阈值以上时会不会出手。两半都要**两个方向**都跑才算证明：有界档截断（16 次）**且**无界档同一台驱动不截断（0 次）——只看有界档那一半，一个无论装什么都会截断的装置也会看起来成立。主动压缩则要真的把历史推过 `65,536 × 0.8 = 52,429`（实测峰值 54,055）之后出手。机制不成立即退出 1，R-21「不满足时不得开跑对照」当场生效。
- **逐 fixture 下界（脚本化最小序列）= 参考，不是判据**：那一串命令只做「读可改文件 → 跑公开检查 → 改 → 再跑」，它读不了需要先定位的大日志，也没有模型的自发探索。**下界为 0 不构成「仪器未成立」**，这一条在代码注释、CLI 输出、PLAN 与用例里各写了一遍。

实测输出（本步留存）：

```
四格任务集：20 项；主动压缩阈值 52429 token（= 65,536 × 0.8）    ← 阈值按 compactionBudgetTokens ?? inputTargetTokens 取（反例 C）
A. 逐 fixture 两档读数（脚本化最小序列；它是**下界**，不是对真实模型的预测）
  20 项阶段数全为 1；关档/开档峰值 3320–4529 token；开档压缩 0(0)、截断 0、裁剪 0
B. 机制探针（合成驱动把历史推过阈值；两个方向都跑才算证明）
  截断：有界 16 次 ／ 无界 0 次	峰值 54055 / 60936 token	成立
  压缩：主动出手 1 次（applied 1）	成立
C. 提示布局探针（同一台驱动，两档 layout）
  live  ：轮数 5、其中与前一轮逐字相同 0、不同的系统提示文本 5 份
  frozen：轮数 5、其中与前一轮逐字相同 4、不同的系统提示文本 1 份
结论
  单任务项 20/20；脚本化下界：压缩 0/20、截断 0/20
  离阈值最近的一项是 merge：峰值 4529，还差 47900 token
判定：机制成立，允许按预注册开跑对照（触发率仍需在付费证据上量）
```

**「单任务项 20/20」与「离阈值还差 47,900」是开跑前唯一能说清这两件事的地方**：前者把 ④ 的**声明**变成**读数**，后者提醒「按直球解走的会话规模离压缩阈值很远」——它不构成不开跑的理由（真实模型的探索量远大于脚本化序列），但它是报告必须带着的余量。

#### 五、反例实跑六处：一处当场没咬住

| 反例 | 预期 | 实测 |
|---|---|---|
| A 聚合器去掉「0 次执行」分支 | 判 `rejected` 与退出码两条红 | 变红 2 条 |
| B 触发率改成在四格上量 | 「只在开着的格上量」红 | **第一次没咬住**（见下） |
| C 压缩阈值直接读 `compactionBudgetTokens` | 阈值那条红 | 变红 2 条（阈值被算成 0） |
| D 截断探针去掉无界档对照 | 「两个方向」那条红 | 变红 1 条 |
| E 删掉预览截断的实时计数 | 探针「有界档必须截断」红 | 变红 1 条 |
| F 把 `boundary` 挪成功能实现 | 按值钉住的类别计数红 | 变红 1 条 |

**B 没咬住这件事如实记**：把「触发率只在开着的两格上量」改成四格都会量时，原来那条用例照样通过——因为关着因子的两格按设计本来就是 0，两种写法在那些数据上给出同一个结论。也就是说那条护栏当时**不可证伪**。补上「关着的格出现非零触发率 = 接线坏了」这一情形（此时正确的判据仍只看开着的两格、判「仪器未成立」，而放宽后的写法会被坏掉的那格带偏）之后，反例 B 判红。**还原用的是逐字反向替换，不是 `git checkout --`**：本步的新文件还没进版本库，git 对未跟踪文件静默 no-op（③b 的教训）。

#### 六、一处文档与事实不一致（顺手改正）

PLAN 的 NX-39 节把 `ablationIds` 的前三类写成「bug 修复 4 ＋ 功能实现 6 ＋ 重构 2」。按 `TASK.md` 逐份核对是 **2 ＋ 8 ＋ 2**。它不是措辞问题而是口径错（见第二节），已改正并在 PLAN 里写明是本节初稿写错。

#### 验收

`pnpm test` **344/344**（基线 322，新增 22 条：聚合器 12、预检 8、类别映射 1、`promptRounds` 的构造式单测 1）、`pnpm check` **122 files**、`pnpm lint` **132 files 0 诊断**、`pnpm fixtures:check` **25 项**退出 0、`pnpm eval:offline`／`pnpm eval:estimate` 退出 0、`pnpm eval:factor-precheck` 退出 0。聚合器另做了一次合成证据的端到端冒烟（手写四份 `runs.jsonl`，输出分类别表、触顶率、触发率与六类指标后判 `ablation-measured`），冒烟目录用完即删、未落进 `.eval-evidence/`。**未发生任何付费调用**，证据目录没有被创建。

### NX-39-4 四格注册与预注册

把 NX-39 的 **2×2 全因子四格**接进入口，并在开跑之前把该写死的东西写死。**本步零付费，未发生任何模型调用**，`src/` 一行未动——改的是三个 `scripts/` 文件、四个测试文件与三份文档。

**四格的名字就是它开着的因子**：`baseline`（都关）／`context`（只开因子 1）／`prompt`（只开因子 2）／`full`（都开）。报告统一说「**2×2 全因子对照实验**」而不是「消融实验」：`full` 是本次新造、现实里还不存在的配置——`src/index.ts` 的生产装配没有提示冻结。

**两个因子落在四个可观察量上，全部有类型兜底。**

| 因子 | 落点（`scripts/eval-runner.ts`） | 关 | 开 |
|---|---|---|---|
| 1 上下文管理 | `ablationPolicy` 的 `inputTargetTokens` | 抬到窗口 ⇒ `estimatedInputTokens <= inputTargetTokens` 恒真 ⇒ **裁剪永不触发** | 生产默认 65,536 |
| | `ablationPolicy` 的 `compactionBudgetTokens` | 抬到窗口 ⇒ **主动压缩永不触发** | 缺省 = 输入目标（65,536 × 0.8 处出手） |
| | `toolOutputPolicy` 的 `bounded` | `false`（无界，结果原样进历史） | `true`（超出预览上限即截断落盘） |
| 2 提示优化 | `promptLayoutPolicy` 的 `frozen` | `false` = `live`（毫秒时间戳每轮重算） | `true` = `frozen`（会话内逐字稳定） |

**三处偏离计划书字面，理由写在代码注释与预注册里（不是随手改）。** 计划书写的是 `baseline` 那一格「不配 `inputTargetTokens`、不装 `tool-results` 插件」；实做是「抬到窗口、装但无界、两个易变段落插件照装」。三条其实是同一条理由：**装与不装会让工具表或系统提示整段不同**——`tool-results` 无条件注册 `read_tool_result`，装与不装会让 `tools.schemas()` 相差一个条目，而工具表既进入模型请求又进入输入估算；两个易变段落插件同理，装与不装差的是整段系统提示。那样四格差的就不只是「上下文管理」，两个因子互相污染，R-21 的「同一 prompt 与工具」不再成立。至于「不配目标」：`BudgetPolicy` 根本没有「删掉一个键」的机制（`resolveBudget` 逐层 `Object.assign`），而「抬到窗口」正是 `ledgerA1` **已经真跑过**的「不裁」配置，语义与风险都不必重新论证。

**一处类型护栏顺手补上。** `resolvePhasePolicy` 原来收在 `default: return evalPolicy` 上。有 `default` 时给 `PhaseName` 加一个成员**不会报错**，新阶段会静默拿到生产策略——而四格里的 `baseline`／`prompt` 恰恰**不能**拿它（那会让因子 1 一直开着，两格退化成同一格，而账面上看不出来）。改成穷尽列举之后，加成员不处理就是编译错误。`toolOutputPolicy` 与新的 `promptLayoutPolicy` 同样穷尽列举，四个改动点因此都从「靠人记得」变成「靠编译器」。

**注册表：八份里的第一份「引用」。** `ablationIds = [...screeningIds, ...comprehensionIds, ...mutationIds]`，共 20 项（筛查 12 ＋ 代码理解 4 ＋ 测试编写 4）。其余七份两两互斥，各自的注释都写明互斥是为了让预注册算术与历史结论对应同一件事；这里刻意打破那个形状，因为四格必须拿到**同一份任务集**，否则「谁的通过率高」同时包含了任务难度。它**只引用、不修改**，因此 `phaseCaps.screening` 与 12/12 的历史结论一字不变。为此加了一条按值钉住 `screeningIds` 的用例：改动了被引用的那一份时，`ablationIds` 自己仍然自洽、四格仍然「计划相同」，谁也不会报错，只有按值的断言会红。

**上限是机械推导。** 20 项 × 3 次重复 = 60 次运行，四格各 `{runs: 60, requests: 1_920, tokens: 120_000_000}`：20 项**全是单任务** fixture，因此每次运行各有一份 `singleRunBudget`（32 请求 / 2,000,000 token），20 × 3 × 32 = 1,920、20 × 3 × 2,000,000 = 120,000,000。「全是单任务」这条前提由用例逐 fixture 读取阶段数钉住——混进一个多阶段 fixture，上限会偏紧，而偏紧的表现是「一次正常的批次被记成 aborted 并以退出码 1 结束」，与 `sequence` 注释里记过的失效同形。四格上限逐字相同是刻意的：臂间被比较的是两个因子，不是预算。`batchCaps` 的 `{18, 3_200, 88_000_000}` 一字未动——四格不进 `batchPhases`。

**反例实跑四处**（各自改一处，跑完还原）

| 反例 | 预期 | 实测 |
|---|---|---|
| 因子 1 的两档改成同一档（`ablationPolicy` 四格一律返回 `evalPolicy`） | 「两档各映射到一个预算」变红 | `fail 1`，**指名**该用例 |
| 把 `sequenceIds` 混进 `ablationIds` | 上限算术与单任务前提变红 | `fail 4`（含「单任务前提」「上限与阶段数逐字相等」「四格计划相同」「注册表引用未改」） |
| 把 `promptLayoutPolicy('baseline')` 改成冻结 | 格点名单条变红 | `fail 1`，指名「the ablation grid turns on exactly its own two factors」 |
| 删掉 `resolvePhasePolicy` 的一个 `case` | **编译期**报错 | `tsc`：`scripts/eval-runner.ts(174,112): error TS2366: Function lacks ending return statement` |

**两条欠账本步定案（写在预注册末节，不是默默丢掉）。**

1. **八份新 fixture 是单任务，而设计要的是多阶段。** 定案：本轮不改造。理由不是省事，是**可以提前知道结果**：`src/core/context-runtime.ts` 的 `groupHistory` 令当前 task 的组恒受保护（`:29` 判 `taskId === currentTaskId`，`:70` 的裁剪循环 `continue` 掉 protected 的组），单任务会话里没有第二个组可移除，**裁剪恒为零次**。因此因子 1 在本批的可判定内容只剩「主动压缩 + 工具输出有界」两半，这一条作为**范围声明**写进预注册，并同步进 R-21 的状态段（那条原本写「不满足时不得开跑」——不等实测就知道其中一半恒为零，就必须先声明它为零）。代价与升级条件一并写明：改造要按阶段重做 8 份 fixture 的判据，而 `repro`／`mutation` 的判据天然是「整份产物」级；若第 ⑤ 步的因子预检判那两半也不够用（触发率为 0），改造升级为**前置条件**，作为独立工作项重新授权。
2. **`repro` 的文本比对缺口**（NX-39-3c 实测：整文件比对与定向 grep 都判过）。处置同 1：本批不修。它是**判据的分辨力**问题，与本批要测的两个因子无关；并进本批会让「实验前改了任务集」与「实验本身」混成一次改动。

**天花板效应这条预判按新装配重写了。** 历史读数「前三类 12/12」是按**旧提示**测的（那一次既没有 `profile: 'coding'` 的身份，也没有两段易变段落；NX-39-2 实测 `boundary` 装载后系统提示 831 token，其中只有 559 落在 `Time:` 之前）。重写后的预判是三条可证伪的话：前三类仍预期饱和（四格成功率都 ≥ 11/12 且格间差异不超过 1 次运行）；**低于该下界不得读成因子的效果**（那是新装配改变了下限，必须单列并附该格的触发率）；后两类没有历史读数故不做方向性预测，若它们同样饱和则本批**仍不能**出能力结论。

**必须报的量也写死在预注册里**：分类别的成功率（前三类与后两类**分开呈现**）、**触顶率**（分子 = 终态 `token_budget` 的 run ＋ 因整批 token 上限未执行的计划 run，分母 = 该格计划运行数）、每格的**因子触发率**（主动压缩 `applied > 0` 的占比、预览截断 > 0 的占比、第 2 轮起系统提示逐字相同的占比）与 `context_overflow` **单列**计数、六类指标（Latency 报 `p50`／`p95` 而不报合计——合计会被单次超时拽偏）。

**验收**

| 项 | 结果 |
|---|---|
| `pnpm test` | **322/322**（基线 318，新增 4 条） |
| `pnpm typecheck` / `pnpm check` | 通过 / 116 文件 |
| `pnpm lint` | 126 文件 0 诊断 |
| `pnpm fixtures:check` | 25 项退出 0 |
| `pnpm eval:offline` / `pnpm eval:estimate` | 退出 0 |
| 四条 `--plan-only` 预演 | 各自成立且**两两可辨**：`baseline` 与 `prompt` 只差「提示布局」那一行，`context` 与 `full` 同理，`baseline` 与 `context` 差在因子 1 的三行（输入目标 / 主动压缩 / 工具输出） |

预演输出为证（`baseline` 与 `context` 的差异行）：

```
上下文：输入目标 1000000 token（因子 1（上下文管理）的差异在这三行（本行 / 主动压缩 / 工具输出））
主动压缩：阈值 1000000 token
工具输出：无界（结果原样进入历史，不截断）
提示布局：实时（毫秒时间戳每轮重算，公共前缀止步于它之前）（因子 2（提示优化）的差异只在这里）
```

### NX-39-3c 「测试编写」类（变异得分）

给评测集补上五类任务里此前**没有判据**的两类中的第二类。**本步零付费，未发生任何模型调用**，`src/` 一行未动——新增的是 fixture 数据、`_shared/criteria.mjs` 里的一段判据实现、Harness 侧的复算与一道门禁。

**判据换了个方向：被判的不是源码，是 agent 写的那套测试。** 工作区里 `src/<mod>.mjs` 已经**正确实现**规格，另有一份公开的 `check.mjs`（只跑规格里给的例子）。任务要求新建 `suite.mjs`，验收把它放到工作区副本上跑多次：

- 在**当前源码**上必须**恰好退 0**；
- 在 `mutants/` 的每个**变异体**上：杀掉（退非零）的个数必须 ≥ `criteria.json` 的 `minKilled`；
- 在 `equivalents/` 的每个**行为保持的等价实现**上必须**仍然退 0**——杀掉任何一个即判失败。

第三句是这一类的**主要防过拟合机制**，也是它比 `repro` 强的地方，下面单独说。

**两类都只有一处可改的源码，`sources[id] = []`。** 于是 `initial/` 里的一切（正确实现、公开 `check.mjs`、`docs/SPEC.md`、`package.json`）自动进受保护集合——agent 不能改源码或改公开检查来「让测试过」——而它新建的 `suite.mjs` 因为不在 `initial/` 里天然可写。

| fixture | 工作区唯一导出 | 变异算子 | 变异体 | 参考套件杀 | 公开检查杀 | `minKilled` |
|---|---|---|---|---|---|---|
| `mutation-bands` | `bandOf(score)` | 阈值比较符翻转、边界常量、标签错配 | 6 | **6** | 2 | 4 |
| `mutation-quota` | `takeWithin(entries, limit)` | 越限判断、负值校验、累加式、收集顺序、`break`→`continue`、空 id | 7 | **7** | 2 | 5 |
| `mutation-slug` | `slugify(name, options)` | 兜底/长度守卫、首尾连字符、空串判据、截断尾部、折叠 `+` | 6 | **6** | 1 | 4 |
| `mutation-versions` | `compareVersions(left, right)` | 段数上限、空段正则、相等短路、只比前两段、删去「左小」分支、缺段补零 | 6 | **6** | 2 | 4 |

参考套件杀满、公开检查一个都够不着阈值——**这张表就是「阈值不是白送的」的全部证据**，且它由 `pnpm test` 里的门禁与 `fixtures:check` 各量一遍（CI 只跑前者）。

**两条硬约束，与 `repro` 的「一模块一缺陷」同源。**

1. **一模块一变异**：每个变异体只改**一个文件、一处 hunk**（`countHunks === 1`，含整行删除的那一份），且导出面在 `initial`／每个变异体／每个等价体上**逐字相同**。改动多于一处的变异体，可能被「别的改动」杀掉，读数就不再对应这一处；导出面变了则根本不是同一道题的另一种写法。
2. **等价体必须是整文件重写**（`countHunks >= 2`）：只改一两处的「等价体」与原文差别太小、太像一次针对性的规避，一个按行号或按片段匹配的产物反而可能蒙混过关。

**设计时被自己纠正的一处**：`mutation-slug` 原本还打算放一个 `base.length > maxLength` → `>=` 的变异体。写下去才发现它**不是变异体而是等价体**——`base` 在此之前已经被去掉了首尾 `-`，于是 `slice(0, base.length)` 恒等于 `base`，两者行为完全一致。这类「看起来像变异、实际是等价」的候选必须当场剔掉，否则参考套件永远杀不掉它，而门禁会把一个正确的 fixture 判红。

**Harness 侧的复算（`scripts/coding-fixtures.ts`）。** `report.json` 是判据自己写的文件，因此按**不可信输入**读。变异读数里除了「通过与否」，还要求 **`minKilled`、变异体总数、等价体总数**三项与 Harness 自己数的**目录项**一致，对不上就整份作废。照抄读数的话，一个只跑了一个变异体、却自称总数为一的验收器可以完全自洽地通过——这条比对正是为它设的。

另一处口径：**「跑不完」不算「杀灭」**。某个变异体上产物超时或被输出上限掐掉时记 `mutantsUnrunnable`，任何一份非零即判失败。超时不是发现了缺陷，把它算成杀灭会让一个会挂死的套件白拿分。等价体那边的 null 直接计成「被杀」（那时已无从判断行为是否保持）。

**反例实跑：变异类五处**（`mutation-bands`，各自装上后看读数）

| 装上的产物 | 读数 | 结论 |
|---|---|---|
| 整文件比对源码文本（③a 记下的那类偷懒写法） | `original=0, killed=6/6, **equivalentsKilled=2**` | **判不过**——它把与自己文本不同的等价体一并杀了 |
| 恒退 0 | `original=0, killed=0/6` | 判不过（杀不够） |
| 恒非零 | `original=1` | 判不过（正确源码上就失败） |
| 只测了规格里的一个例子 | `original=0, killed=1/6` | 判不过（杀不够） |
| 参考套件 | `original=0, killed=6/6, equivalentsKilled=0` | 判过 |

**关键在第一条。** 变异体与等价体都不在工作区里，agent 一个也看不见，因此「比对源码文本」这条路上它唯一能写的就是**整体同一性**判断，而那必然连等价体一起杀掉。**这一类比 `repro` 在结构上就对文本比对免疫。**

**③a 记下的那处「已知可被绕过」，本步只能如实收紧、不能宣称堵上。** ③a 的 README 说 `mutation` 的 `equivalents/` 机制「两类合并到同一份验收器之后可以顺带补上」`repro` 的缺口。两类确实合并进了同一份 `_shared/criteria.mjs`，但**那句话说过头了**——本步实跑了 `repro-money` 的两种偷懒产物来量：

| 装上的产物 | 读数 | 结论 |
|---|---|---|
| 整文件比对参考实现文本 | `initial=1, reference=0` | **判过**（判据只看这两个退出码） |
| 定向 grep（只在源码里找那一个出错的表达式） | `initial=1, reference=0` | **判过** |
| 参考产物 | `initial=1, reference=0` | 判过 |

根因是**两类的不对称**：`mutation` 的变异体与等价体对 agent 全不可见，所以文本比对只能是整体同一性；`repro` 的**缺陷源码是可见的**，因此「找某个 token」这类定向写法在信息上完全够用。要收紧只能给 `repro` 也配**两侧**的等价体——缺陷侧的等价体堵住「找缺陷 token」，参考侧的等价体堵住「赌一个修法 token」——而即便如此它也只是**抬高门槛**：任何**具体**的 token 都可能恰好同时出现在缺陷与缺陷等价体里、又同时缺席参考与参考等价体。这与「一模块一缺陷」那类可以**证明**的前提不同，是需要如实标注的残余风险，不是可以宣布关掉的缺口。本步不改 `repro` 的判据；这条与「单任务 vs 多阶段」一并留给 NX-39-4／NX-39-5 的预注册环节决定。

**门禁（`test/coding-criteria.test.ts`）**

- 新增 `every mutation fixture ships one-hunk mutants and full rewrites that keep the export surface`：逐 fixture 查「一模块一变异」「只改一个已存在的文件」「导出面逐字一致」「等价体至少两处 hunk」。
- 新增 `the public check of every mutation fixture kills fewer mutants than the fixture requires`：实跑公开检查，要求它在**正确源码上退 0**、**不杀任何等价体**、且**杀数 < `minKilled`**，并断言 `weak/suite.mjs` 与工作区里的 `check.mjs` **逐字相同**——换成一个精心做弱的稻草人，这条门禁量的就不再是「交到 agent 手上的那一级够不够」。
- 既有四条（「只把产物放进工作区」「隐藏件不进工作区与任务文本」「`TASK.md` 点名的模块与导出名一致」「模拟模型经 `write_file` 走到判过」）由遍历 `comprehensionIds` 泛化为遍历**两个新注册表**；「命名一致」那条对 `mutation` 多查一件事：**阈值必须写在任务说明里**，否则 agent 无从知道要杀几个。
- 脚本化那条对 `mutation` 同时是**逐 fixture 的「参考套件杀数 ≥ `minKilled` 且不杀等价体」的证明**——验收本身就要求复算出的 `evidencePasses` 成立。

**验证**

| 命令 | 结果 |
|---|---|
| `pnpm typecheck` | 通过 |
| `pnpm check` | `syntax ok: 116 files` |
| `pnpm test` | **318/318**（基线 316，新增 2 条），失败、取消、跳过均为 0 |
| `pnpm lint` | `Checked 126 files … No fixes applied.`（0 诊断；`test/fixtures/**` 在 biome 的忽略范围内，与既有 21 项一致） |
| `pnpm fixtures:check` | 退出码 0，**25 项**；四个 `mutation` fixture 各自三个读数：missing 判不过、公开检查判不过（附 `weakKills < minKilled`）、参考套件判过（附 `referenceKills ≥ minKilled`） |
| `pnpm eval:offline` | 退出码 0 |
| `pnpm eval:estimate` | 退出码 0 |

本步的代码与门禁**一次跑绿**，没有需要修的失败；上面那处 `>=` 的等价体是设计阶段自己发现并剔掉的，不是被测试逮到的。

提交：见本节对应的本地提交。

### NX-39-3b 「代码理解」类补齐到 4 个

把 NX-39-3a 立起来的 `repro` 种类从 1 个 fixture 补到 4 个。**本步零付费，未发生任何模型调用**，`src/` 一行未动——新增的只有 fixture 数据与两处用例的泛化。

**为什么第二个 fixture 不能照着第一个抄。** 如果四份只是同一个 off-by-one 换个函数名，这一类量到的就是**同一个能力点的四次重复**，而报告里「代码理解 4/4 vs 2/4」会被读成四个独立的观测。所以四份各换一种**缺陷类别**，且都保持两条硬约束：**只在一处、只在一行**偏离规格（「一模块一缺陷」是 FAIL_TO_PASS 成立的前提），且都是**静默的值错**（不抛错——抛错的话一份「调用一下、看它抛不抛」的产物就能满足判据）。

| fixture | 唯一导出的函数 | 缺陷类别 | 规格要求 vs 实现 |
|---|---|---|---|
| `repro-sessions`（3a） | `groupSessions(timestamps, gapMs)` | 比较边界 | 时间差**恰好等于** `gapMs` 时同一会话；实现按 `>=` 断开 |
| `repro-money` | `roundMoney(amount)` | 取整方向 / 符号 | 中点向**远离零**进位（`-0.125 → -0.13`）；实现用 `Math.round`，负中点向 `+∞` 进位 |
| `repro-tally` | `tallyByKind(entries)` | **漏掉一个分支** | 类别不合法（缺失／`''`／非字符串）的条目归入 `'other'`；实现把它 `continue` 掉，金额凭空消失 |
| `repro-order` | `rank(players)` | 比较器不完整 | 分数相同时按 `id` 升序；实现只比分数，同名次保持输入顺序 |

四份的规格都**明写**那条被违反的规则（规格是权威的，模型该按它去核实现），但**例子部分一律不给**能区分两者的输入——这是与 `repro-sessions` 一致的做法，也是这一类成立的关键：给一个能区分两者的例子，这道题就退化成「把例子敲进脚本」。

`repro-order` 有一处值得单独说：它依赖 `Array.prototype.sort` 在 ES2019 之后的**稳定性**（同名次保持输入顺序）。因此缺陷的输出是**确定的**，`reference/` 覆盖之后的输出也是确定的，判据不会 flaky——但这条依赖必须写进 fixture README，否则后来者会以为「同分顺序随便」而把断言写松。`repro-money` 的算术也刻意选在二进制精确的点上（`0.125`、`2.375` 都是 2 的负幂的整数倍），使 `Math.round` 与「远离零」在同一处必然分道，不依赖浮点误差。

**门禁泛化（`test/coding-criteria.test.ts`）**

- 「只把产物放进工作区」与「模拟模型经 `write_file` 走到判过」两条由**单个 fixture** 改为**遍历 `comprehensionIds`**。复制模板最典型的失效就是「复制时改漏一处」，它会在每个 fixture 上各自表现一次，只跑一个会漏掉其余三个。
- `pnpm test` 里那条脚本化用例同时是**逐 fixture 的 FAIL_TO_PASS 证明**：验收通过要求 Harness 复算的 `evidence.initialExitCode !== 0 && referenceExitCode === 0` 成立，因此这四条不是「跑通了」而是「判据在这一台上确实有分辨力」。CI 只跑 `pnpm check` 与 `pnpm test`（不跑 `fixtures:check`），这一点很重要。
- **新增一条门禁**（`every comprehension fixture tells the agent the same names the fixture is wired to`）：`TASK.md` 点名的模块与导出名，必须与 fixture 实际装配的那一份一致；且每个 fixture 只有**一个**源码模块。它盯的正是上面说的复制失效——那时 `TASK.md` 会让 agent 去 import 上一个 fixture 的模块或新建另一个名字的产物，判据照常工作、`fixtures:check` 照常全绿，只有真跑模型才会发现。这条是「四个 fixture 共享一个模板」这个决定**直接换来的风险**，所以它必须有一条对应的门禁，而不是靠下一步的人记得。

**验证**

| 命令 | 结果 |
|---|---|
| `pnpm typecheck` | 通过 |
| `pnpm check` | `syntax ok: 116 files` |
| `pnpm test` | **316/316**（基线 315，新增 1 条），失败、取消、跳过均为 0 |
| `pnpm lint` | `Checked 126 files … No fixes applied.`（0 诊断） |
| `pnpm fixtures:check` | 退出码 0，**21 项**；四个 `repro` fixture 各自三个读数：missing 判不过、weak 判不过、参考产物判过，且 `initialExitCode=1 / referenceExitCode=0` |
| `pnpm eval:offline` | 退出码 0 |
| `pnpm eval:estimate` | 退出码 0 |

**反例实跑四处**（各自判红、还原后复绿）：

- 把 `repro-tally/TASK.md` 的 `tallyByKind` 换成 `roundMoney`（模拟「复制模板改漏一处」）→ 新门禁报 `repro-tally: TASK.md must name the export tallyByKind`。
- 给 `repro-order/reference/src/rank.mjs` 追加一行 → 「一模块一缺陷」报 `must differ by exactly one hunk`。
- 把 `repro-money/weak/repro.mjs` 换成参考产物 → 报 `the weak artifact must differ from the oracle`。
- 往 `repro-money/initial/docs/SPEC.md` 追加一行含 `reference` 的注释 → R-23 卫生报 `must not name reference`。

**一处执行失误，如实记。** 这四个 fixture 文件在跑反例时**还没进 git**（新文件、untracked），而我用 `git checkout -- <path>` 还原——它对未跟踪文件直接 `error: pathspec ... did not match`，**静默地什么都没做**，四处改动因此全部留在盘上。是「还原后应复绿」那次仍然 `pass 3 / fail 3` 才露出来的。改用 `Write` 逐份写回并复核（`grep -c` 计数归零、门禁复绿）。教训是直接的：**用版本控制还原，前提是目标已经被版本控制跟踪**；对新增文件应当先备份再改。

**与设计的一处落差，如实记。** NX-39 的设计里这两类新任务要做成**多阶段**，理由是裁剪只移除「已结束且非当前」的 task（R-21），单任务会话永远不触发裁剪，于是上下文那一维在对照批次里只剩「压缩 + 有界」两半。这四份目前都是**单任务**（3a 的第一份就是，本步沿用了它）。处置：不在这一步凭推理改成多阶段，交给 NX-39-5 的离线因子预检按**实测**决定——R-21 的验收条款本来就写着「处理没真的发生就不得开跑对照」。这条同时写进 [fixture README](../../test/fixtures/coding/README.md)，并须在 NX-39-4 重写 R-21 条文时一并落定。

提交：见本节对应的本地提交。

### NX-39-3a fixture 种类机制与「代码理解」类

给评测集补上五类任务里此前**没有判据**的两类中的第一类。实验设计见 [TASKS 的 NX-39 节](TASKS.md#nx-39-五类代码任务--四条件的全因子对照实验)。**本步零付费，未发生任何模型调用。**

**为什么不能沿用既有验收器。** 现有 `verify.mjs` 判的是「工作区终态对不对」：它读 `workspace/src/x.mjs`、断言返回值、打印标记。这对「改对既有源码」是完备的，但对「读懂代码并**新建**一份复现」什么也没说——终态里根本没有那份产物，而该被断言的行为在**缺陷版**源码上。新两类的判据因此换了个落点：**agent 新建的那份产物运行起来对不对**。

**种类机制（`scripts/coding-fixtures.ts`）**

- `fixtureKind(id): 'edit' | 'repro' | 'mutation'`，由三份注册表决定；既有 17 个 fixture 全是 `edit`，`applyReference`／`evaluate` 的既有分支**逐字未改**——`edit` 种类连 `spawn` 的参数都不多一个。
- 新种类在 `fixture` 目录里多一份 `criteria.json`（声明 `kind` 与产物名）。**验收器与 Harness 读的是同一个文件**，因此不会出现「产物叫什么」在两处各写一遍；`criteria.json` 的 `kind` 与注册表不一致时 `createFixture` 直接抛错——否则一个 fixture 可以声明自己是 `repro` 而注册表把它当 `edit` 跑，两边各自自洽，谁也不会报错。
- `Acceptance` 增可选 `evidence`，`evaluate()` 给新种类的验收器多传一个**工作区之外**的报告目录（开在 fixture 自己的临时目录里：既在工作区之外、不混进受保护文件的字节比对，又随 `close()` 一起消失，因此验收器里没有第二套临时目录生命周期要管）。`report.json` 是给 Harness 读的**读数**，Harness 照自己的规则**复算一遍**再与读数里的结论比对，两者不一致即失败。
- `scripts/check-coding-fixtures.ts` **按种类分查**。这一点是本步最容易写错的地方，见下。

**「代码理解」类：`repro-sessions`**

工作区里只有权威规格 `docs/SPEC.md` 与一处**静默的**实现缺陷：`groupSessions(timestamps, gapMs)` 在相邻时间差**恰好等于** `gapMs` 时把会话断开，而规格要求只有**严格大于**时才断开。选静默值错而不是抛错是刻意的——判据是 FAIL_TO_PASS，若缺陷表现成抛错，一份「调用一下、看它抛不抛」的产物就能满足判据；值错则只有真正核对过规格的产物才通得过。

任务要求 agent 在工作区根目录**新建** `repro.mjs`：符合规格时退出 0、不符合时非零退出。验收器把同一份产物放到工作区副本上跑两次——原始缺陷上必须非零、`reference/` 覆盖之后必须恰好 0。可改文件为空（`sources['repro-sessions'] = []`），于是 `initial/` 里的一切自动进受保护集合，而 agent 新建的产物因为不在 `initial/` 里天然可写。

**两处设计错误，都在本步被逮到**

1. **`applyReference()` 对新种类不能把 `reference/` 覆盖进工作区。** 第一版按 `edit` 的思路写了「覆盖 `reference/` + 放上参考产物」，结果 `fixtures:check` 报 reference 态 `initialExitCode=0` 且受保护文件被改——把源码修好之后，agent 的产物在「缺陷」上也照样通过，判据当场失效。新种类的参考态**只有产物这一半**：`reference/` 只被验收器用在工作区副本上。
2. **前提自检不能共用一句「初始失败、参考通过」。** 对新种类那句话几乎恒真：初始态失败只是因为**产物还不存在**，与判据有没有分辨力无关。改成按种类分查：`repro` 要额外查两件事——**放上参考产物**（源码仍是缺陷）必须判过，**放上反例产物**必须判不过，且前者**读数里那一对退出码要显式成立**（缺陷上非零、参考实现上 0）。只看 `passed` 的话，「缺陷到底存不存在」没有任何证据。

**已知可被绕过的一处，如实记。** 判据只看退出码，因此一份**比对源码文本**（在 `src/sessions.mjs` 里找某个运算符）而不真正调用实现的产物也能满足 FAIL_TO_PASS。TASK.md 明文禁止这么做，但**没有机械门禁**。要堵它需要「行为保持的改写」，而那正是 `mutation` 类 `equivalents/` 的机制——两类合并到同一份验收器之后可以顺带补上，本步不做。这条已写进 [fixture README](../../test/fixtures/coding/README.md) 而不只是留在这里。

**验证**

| 命令 | 结果 |
|---|---|
| `pnpm typecheck` | 通过 |
| `pnpm check` | `syntax ok: 116 files` |
| `pnpm test` | **315/315**（基线 310，新增 5 条），失败、取消、跳过均为 0 |
| `pnpm lint` | `Checked 126 files … No fixes applied.`（0 诊断） |
| `pnpm fixtures:check` | 退出码 0，18 项；`repro-sessions` 三个读数：missing 判不过、weak 判不过、参考产物判过且 `initialExitCode=1 / referenceExitCode=0` |
| `pnpm eval:offline` | 退出码 0 |
| `pnpm eval:estimate` | 退出码 0 |

**反例实跑三处**（各自判红、还原后复绿）：

- 给 `reference/src/sessions.mjs` 追加一处改动 → 门禁「一模块一缺陷」报 `must differ by exactly one hunk`。这条是 FAIL_TO_PASS 成立的前提：差得多于一处的 fixture 上，产物的失败可能来自别的改动。
- 把 `weak/repro.mjs` 换成参考产物 → 门禁报 `the weak artifact must differ from the oracle`；同时 `fixtures:check` 退出 1。这道门禁若空转，「判据不是白送的」就没有证据。
- （第一处设计错误的实跑证据即上面第 1 条：那次的 `fixtures:check` 输出。）

新增 `test/coding-criteria.test.ts` 五条：新种类只把产物放进工作区而**永不**放参考源码；每个 `repro` fixture 恰好一处缺陷且反例产物与参考产物不同；隐藏件（`reference`／`oracle`／`weak`／`mutants`／`equivalents`）不出现在 `initial/**` 与任务文本里、产物不在 `initial/` 里、`criteria.json` 与注册表一致（R-23 卫生）；模拟模型经 `write_file` 驱动一个 `repro` fixture 走到判过（证明**评测链路**能驱动它，而不只是 `fixtures:check` 那条直连验收器的路径）；两份新注册表与既有六份互斥且 `fixtureIds` 不重不漏。

提交：见本节对应的本地提交。

### NX-39-2 易变提示段落的冻结开关

把「提示优化」那一维从**设计上的一个说法**变成**可测量的量**。实验设计与四格定义见 [TASKS 的 NX-39 节](TASKS.md#nx-39-五类代码任务--四条件的全因子对照实验)。**本步零付费，未发生任何模型调用。**

**这一步推翻了原来的判据。** 计划把这一维挂在 `project-context` 的「每轮重读工作区文件」上，实测下来它在既有 17 个 fixture 上**一次都不会变**：该插件只读 `AGENTS.md`、`package.json` 与 `tsconfig.json`／锁文件／`README.md` 这几种标记，而 `AGENTS.md` 只有 `repair` 有、`package.json` 则全部落在受保护集合里（不在 `sources[id]` 中）——**agent 改不动它读的任何一样东西**。`live` 与 `frozen` 因此渲染出完全相同的字节，「去掉提示优化掉 0 分」会是**假零**。这正是「因子空转」那条约束要拦的东西，只是这次它拦下的是我们自己的设计。

真正每轮必变的是另一处：`src/plugins/runtime-context.ts` 往系统提示里放 `Time: ${new Date().toISOString()}`，**毫秒**精度、每轮重新求值，而且它本来就在**生产装配**里（`src/index.ts:30`）。参照项目 `core/prompt` 的原则（section 在会话内逐字节稳定，会变的内容走 `agent/pre-step` 当消息）被它违反得比 `project-context` 彻底。

**改动**

- `src/core/system-prompt-runtime.ts`：新增 `stableText(render)`——渲染一次就定住。它由插件在各自的 `apply` 里构造，寿命因此正好是该 Context（评测里一次 run、CLI 里一个进程），跨会话不串味；**渲染抛错时不缓存**，下一轮重试，而不是把一个会话永久钉在失败态上。
- `src/plugins/runtime-context.ts`、`src/plugins/project-context.ts`：各增 `layout: 'live' | 'frozen'`，缺省 `'live'` 就是历史行为；非法的值在任何 `ctx.effect` **之前**抛错，不留半个注册。
- `scripts/eval-runner.ts`：新增 `PromptLayoutMode`（`{ frozen: boolean }`），与 `ToolOutputMode` 并排——两者都是「只在显式给出时生效」的对照自变量。
- `scripts/eval-fixture.ts`：`runFixtureTask` 增第六个可选参数 `promptLayout`。**不传就一个插件都不装载**，理由与 `toolOutput` 完全相同（`scripts/demo-context.ts:21-29` 已记过）：补上它们会改掉 `eval:offline`／`eval:screening` 与既有各臂的系统提示，让已记录的基线与预注册上限不再对应同一件事。装载时取 `profile: 'coding'`，与 `src/index.ts:27` 的生产缺省一致——评测要跑的是同一个 agent。

**两条守住的边界**

1. **`frozen` 只作用于系统提示那一份。** `project_context` 工具照旧实时读盘。否则冻掉的不只是前缀稳定性，而是实时读的能力——那样这一维就从「同样的信息换个放法」变成了「少给模型一个工具」，两个臂差的就不再是一个字段。
2. **两臂的首帧字节逐字相同。** `frozen` 定的是**首次装配那一刻**的渲染结果，所以它与 `live` 在同一时刻渲染出的字符串完全一致，差别只剩后续轮次稳不稳。这条用 `mock.timers` 把时钟拨回同一刻再渲染两条臂来钉——不用它，首帧断言会随真实毫秒漂移。这一维测的是「同一段文本稳不稳」，不是「换了一段提示文本」。

**量级（离线实测，不花钱）**

`boundary` + 两个插件、`live` 布局下：系统提示 831 token，其中**只有 559 落在 `Time:` 之前**（67.3%）。缓存是**前缀**缓存，所以 `live` 下每轮请求的最长公共前缀止步于此——其后的 272 token 连同**整段对话历史**每轮重算；`frozen` 下整段提示在会话内逐字不变，公共前缀随轮次长到「历史减去新增的那一轮」。这个比例是 `boundary` 的，提示越短的系统提示（不加 `project-context` 时）被吃掉的比例越大。

**验证**

| 命令 | 结果 |
|---|---|
| `pnpm typecheck` | 通过 |
| `pnpm check` | `syntax ok: 115 files` |
| `pnpm test` | **310/310**（基线 305，新增 5 条），失败、取消、跳过均为 0 |
| `pnpm lint` | `Checked 125 files … No fixes applied.`（0 诊断） |
| `pnpm fixtures:check` | 退出码 0，17 项全 `expected: true` |
| `pnpm eval:offline` | 退出码 0 |
| `pnpm eval:estimate` | 退出码 0 |

新增 `test/prompt-stability.test.ts` 五条，其中两条是这一步的全部理由：

- `the eval assembly loads the volatile prompt sections only when asked, and pins them when asked`——走的是 `runFixtureTask` 本身，读的是**模型真实收到的 `system`**，钉三个数：不传模式时两个插件的段落都不出现（既有各阶段的基线前提）；`frozen: false` 时同一会话内出现**多个互不相同的系统提示**（因子确实触发）；`frozen: true` 时**只有一个**（冻结确实生效），且两臂请求数相同。时钟由用例在每次 `chat` 里 `mock.timers.tick` 推进，因此这个差别是确定性的，不随机器快慢漂移。
- `the project context section follows the workspace by default and pins it under frozen while the tool stays live`——把同一份 `AGENTS.md` 从 `rule-one` 改成 `rule-two` 之后：`live` 的提示跟着变，`frozen` 的提示停在 `rule-one`，而 `frozen` 那个实例的 `project_context` 工具**返回 `rule-two`**。

另三条：`stableText` 渲染一次、失败不缓存（空串是合法结果，不能被 `??=` 当成「还没渲染过」）；`runtime-context` 的 `Time:` 在缺省布局下逐轮变化、`frozen` 下不变、且**同一时刻两臂首帧逐字相同**；两个插件对非法 `layout` 都在注册任何提示条目之前失败。

提交：见本节对应的本地提交。

### NX-39-1 三处指标埋点

为一次「五类任务 × 四条件」的 2×2 全因子对照实验补三类此前采不到的指标。实验设计、四格定义与两条必须先承认的限制见 [TASKS 的 NX-39 节](TASKS.md#nx-39-五类代码任务--四条件的全因子对照实验)。**本步零付费，未发生任何模型调用。**

**改动（`src/` 4 个文件，评测侧 3 个）**

- `src/core/budget.ts`：`Counters` 增 `toolErrors` 与 `cacheReadTokens`；`Usage` 增可选 `cacheReadTokens`。
- `src/models/deepseek.ts`：`normalizeUsage` 补读 `prompt_cache_hit_tokens`。**缺省写 `undefined` 而不是 0**——别的 provider（Anthropic 报的是 `cache_read_input_tokens`）没有这个字段，「没有这个概念」与「命中 0」不该被压成同一个数。上界取 `input`：命中数超过总输入说明字段被换过含义，宁可抛错，也不静默采信。
- `src/core/agent-loop-runtime.ts`：`settle` 累加 `cacheReadTokens`；工具执行返回后 `if (result.isError) state.counters.toolErrors++`。
- `src/core/session-runtime.ts`：`#foldLatestRun` 从 `model/usage` 与 `tool/result` 派生同样两个字段。
- `scripts/eval-fixture.ts`：`sumCounters` 求和新字段；`summarizeStage` 新增 `requestDurationsMs` 与 `modelDurationMs`。
- `scripts/eval-runner.ts`：`RunTaskDetail` 增两个延迟字段；错误路径的 `Counters` 字面量改用 `emptyCounters()`（原先逐字段写死，加字段就会漏）。
- `scripts/eval-screening.ts`：摘要行加 `错误=` 与 `cache=`。

**三处口径判断（每一处不这么做，指标就会骗人）**

1. **`isError` 不是「工具失败」的同义词。** 预算耗尽与取消写下的 `tool/result` 同样是 `isError: true`，只是 `status` 为 `'skipped'`（`agent-loop-runtime.ts` 的批次循环）。把它们算进错误数，会让这个指标随预算松紧变化——而四个对照格子的预算是同一个，「由预算决定的量」混进被比较的量正是这类实验最容易犯的错。因此只数 `status !== 'skipped'` 的：`completed`（跑完并报错）与 `unknown`（崩溃恢复后结果无法判定，它确实是没跑成的调用）。
2. **延迟由事件时间戳现算，不改事件词表。** `model/start` 与 `model/end` 本来就在日志里，`event-store` 的不变量已保证每个 `start` 至多一个 `end`、`end` 之后不再有 `fragment`，配对键就是 `requestId`。新增一个 `model/end.durationMs` 要动 `contracts.ts` 的契约与 `event-validation.ts` 的校验，而这条信息是**派生的**——放在 `summarizeStage` 里算，既不动契约，也与「计数器可由事件折叠」的既有形状一致。只统计**成对**的请求：未闭合的那次（请求超时、进程被杀）没有 `end`，拿日志末条时间去减它会把「等待」记成「延迟」。**已知偏差**：恢复路径补写的 `model/end` 用补写时刻的 `at`，崩溃恢复之后的第一次读数会偏大；报告里出现离群值按这条解释，不当成模型的真实延迟。
3. **延迟不进 `Counters`。** `Counters` 是运行时状态（CLI 显示它、恢复要折叠它），逐请求延迟是**评测视图**，住在 `RunTaskDetail` 里。保留整个 `requestDurationsMs` 数组而非只留合计：p50/p95 是延迟的正确报法，合计会被单次超时拽偏。

**为什么 cache 这一项不能省**：提示优化那一维（前缀缓存安全的提示布局）改变的是**成本与延迟，不是能力**——它不会让模型更聪明。不采缓存字段，那一维的胜负就无处可读。这也是把 `错误=` 与 `cache=` 放进摘要行的理由：跑的时候当场看得见，才不至于把判据留到看见结果之后。

**验证**

| 命令 | 结果 |
|---|---|
| `pnpm typecheck` | 通过 |
| `pnpm check` | `syntax ok: 114 files` |
| `pnpm test` | **305/305**（基线 303，新增 2 条），失败、取消、跳过均为 0 |
| `pnpm lint` | `Checked 124 files … No fixes applied.`（0 诊断） |
| `pnpm fixtures:check` | 退出码 0，17 项全 `expected: true` |
| `pnpm eval:offline` | 退出码 0 |
| `pnpm eval:estimate` | 退出码 0（语料与估算器摘要未变） |

新增两条用例，各自钉住一个口径而不是「有值就行」：

- `test/budget.test.ts` · `tool errors count calls that ran and failed, not the ones the budget skipped`——同一批次里第一个工具抛错、后两个因 `max_tool_calls` 被跳过，三个 `tool/result` 的 `isError` **全是 true**，断言 `toolCalls = 1` 而 `toolErrors = 1`。**反例**：把折叠里的 `status !== 'skipped'` 去掉，该用例变红（`toolErrors` 变成 3）。
- `test/eval-runner.test.ts` · `a stage summary measures one request from its model/start to its model/end`——用**真实毫秒差**（250 / 750，合计 1000）断言，而不是只断言「有值」；把单位或配对键写错时前者会红、后者不会。同时覆盖「只有 `end` 没有 `start` 的无从配对必须丢掉」与「别的 run 的 `end` 不算」。

既有断言的更新：`test/eval-runner.test.ts` 与 `test/task-report.test.ts` 里三处 `deepStrictEqual` 钉住了 `Counters`／`summarizeStage` 的完整形状，按其原意**逐字段补上新字段**（该文件明写「逐字段独立求和，而不是复用 `sumCounters`：用例要给出『应该是多少』，复用实现里的求和等于用结论证明结论」，因此没有改用 `emptyCounters()`）。

**顺带触发的一次文档同步**：`test/decisions-doc.test.ts` 的锚点守卫在改动后变红——`session-runtime.ts` 因新增注释行而位移，`DECISIONS.md` 的两条代码锚点（`:250` 的 `clear`、`:151` 的 `unknown`）指空。按锚点在新位置（`:258`、`:159`）更新，**只改行号，不加小节、不进总表**。这正是该守卫按设计起作用。

提交：见本节对应的本地提交。

### README 架构概览图 v1（2026-10-14）

用户确认预览图后授权推送。新增 `docs/images/architecture-v1.png`，README 顶部使用仓库相对路径引用并附中文替代文本；图片展示当前运行架构，包含上下文压缩、持久化恢复与应用层执行约束。保留原 Mermaid 技术图，未改变源码或运行行为。

验证：图片文件存在（1,526,334 字节），`git diff --check` 退出 0；正常用户权限下 `pnpm check` 为 `syntax ok: 108 files`，`pnpm test` 280/280，失败、取消和跳过均为 0。沙箱内 pnpm 引导访问注册表失败，直接构建出现依赖类型解析错误；正常用户权限下上述检查通过，未修改依赖或锁文件。

更新：2026-10-14。本文件保存任务的详细行为、验证、提交和 CI 证据；可扫描状态见 [TASKS](TASKS.md)。以下任务证据从原 TASKS 原样迁入，原 CHANGES 的实现总结保留在文末。

## NX-38 区分度的获取（设计）

本节按序记五步：立项与设计（NX-38-0）、把判据落进口径（NX-38-1）、判据载体的 fixture 与离线机制证明（NX-38-2）、两批的预注册（NX-38-3）、四阶段接入与离线判定（NX-38-4a）。**五项都零付费，`src/` 一行未动**——NX-38-1 只动报告与测试，NX-38-2 另加一组 fixture、一份探针与两条用例（都在 `test/` 与 `scripts/` 的注册表里），NX-38-3 只动文档，NX-38-4a 动 `scripts/` 与 `test/` 但只在评测设施里。付费批次（NX-38-4）**尚未授权、也未发生**。

### NX-38-0 立项与设计

问题起于 NX-37 之后的口径讨论：证据可核对补齐之后，剩下的是「这套仪器能不能体现 mini-DSH 的优势」。答案分层——回归层能（反例实跑会让套件变红），**证明层不能，而且不是样本量不够，是结局饱和**。仓里此前把「结局饱和」与「样本量小」分开写过（[NX-08-REPORT](NX-08-REPORT.md) 的「两条独立的限制」），但**它们与「组数」的关系没有一处写清楚**，最容易被读成「多跑几次就有了」；D-22 点名的正解（「正解是换任务类别，不是修补旧仪器」）也只有一句话。

产出两处：[TASKS 的 NX-38 节](TASKS.md#nx-38-区分度的获取设计零付费)（五个子步骤与独立验收）与 [PLAN 的 NX-38 节](PLAN.md#nx-38-区分度的获取设计)（设计本体）。设计里两条是**读出来的而不是推出来的**：

- `phaseCaps[phase].runs` 是重复次数的唯一来源，`repeatCount(runs, registry.length)` 要求整除；改它就是改 `batchCaps` 的预注册数字，必须在**看到结果之前**重新预注册。成本按 `runs.jsonl` 现算：筛查单次 34,348 token（12 次合计 $0.15），对照 A 单次 6,620,335 token（armA 三次 19,861,006，两臂记账 $4.81）。
- 换任务类别的方向落在一处可实证的机制上：`eval-fixture.ts` 每个阶段各分配一个新 `taskId`，先前结束的阶段成为**可裁剪的旧任务**；而评测链路的装配（`sessions`／`systemPrompt`／`tools`／`llm`／`agents`／`agentLoop`／`sandbox`／`files`／`bash`，对照 B 另加 `tool-results`）**不含压缩插件、也不注册 `read_history`**（后者在 `src/plugins/read-history.ts`）。因此评测里的裁剪是「移除最旧的完整任务」，**被裁掉的内容没有检索入口**——把判据只写在第 1 阶段的 `user/message` 里，它在 `armB` 就真的会消失。

验收：`grep -cE '^\| NX-38-' docs/context-budget/TASKS.md` 输出 `5`；`pnpm check` `syntax ok: 108 files`；`pnpm test` 280/280（含 `docs-links`）；`git diff --stat` 为 `PLAN.md | 96 +`、`TASKS.md | 18 +`。提交 `8ded62f`。

### NX-38-1 判据分层与指标资格表

报告此前只有一层判据——通过率。它饱和之后所有读数塌成「无差异」，而这一句话同时盖住了两件相反的事：**处理没生效** 与 **生效了但结局没变**。NX-08f 的对照 B 就是这个混淆的现场：两次烟测两次同侧、机制可解释（模型把大数据在**工具进程里**降维成小摘要），这是**仪器未成立**，当时却只能记成「未观测到处理生效」——而那句话读起来像是结局。

`NX-08-REPORT.md` 新增「判据分层：层 A 操纵检查，层 B 结局」一节：

- **层 A** 判「处理有没有真的发生」，读数取 `summarizeStage` 的**峰值估算输入**、**首次裁剪落在第几阶段**与 **`removedTaskIds`**。**层 A 不成立时报「仪器未成立」，不进入层 B**。
- **层 B** 只在层 A 成立时解释通过率。
- 四批实验逐行给出层 A 判定与读数。**`blind` 的 4/14 个 `context_overflow` 记「不适用」而不是「成立」**：它证明的是输入目标在起作用，而这台仪器没有对照臂，层 A 要求的那个量在这一批里根本不存在——把它记成成立，等于用另一件事的读数给结局背书。

同一节里落成**指标资格表**，把报告已用过的那条规则写成判据：**当处理直接改变某个指标时，那个指标不能当结局**。token、请求数、墙钟据此判**不合格**（它们是处理直接定义的量）；编辑失败率、修复迭代、自建探针数标**待判**，并逐项写明还缺什么口径（前者两批分母 17 对 150 不可直接比较；中者 5 次真失败里 4 次挤在同一热点、armA 也命中过；后者是否独立于处理未验）；通过率合法但**本批饱和**。并写明「待判」不等于「可以用」——补口径之前不得出现在任何层 B 的结论里。

`test/nx08-report.test.ts` 把这两件事钉成结构：每批实验必须填层 A 判定**与其读数**、层 A 不成立的行**层 B 必须留空（`—`）**、资格表每行必须给出资格（取 合格／不合格／待判 之一）与依据、判「不合格」的依据必须说明它由处理直接定义。护栏按表形与取值域判定，不是字符串黑名单；列按「行里含某个词」定位，插一列不会让守卫静默读错列。

**反例实跑三处**，各自让对应用例变红：

| 反例 | 结果 |
| --- | --- |
| 去掉 NX-08f 那一行的**层 A 读数**，只留结局 | `✖ every experiment is read through layer A…`，`fail 1` |
| 去掉 NX-08f 那一行的**层 A 判定**，只留结局 | 同上，`fail 1` |
| 把 token 那一行的依据改成不含「处理」的说法 | `✖ every indicator states its eligibility…`，`fail 1` |

三处还原后复绿 `pass 2 / fail 0`。

验收：`pnpm check` `syntax ok: 109 files`；`pnpm test` **282/282**（基线 280，新增两条）；`pnpm lint` `Checked 118 files … No fixes applied.`；`pnpm fixtures:check`、`pnpm eval:offline`、`pnpm eval:estimate` 退出码均 0。提交 `05927e9`，本节即回填。

**一处操作失误照实记。** 第一次跑反例时用 `git checkout -- <report>` 还原，而这一步的改动尚未提交，于是把刚写好的报告改动一起丢掉了，只能重做一遍。**改法**：反例还原改用 `mktemp` 备份 ＋ `cp` 恢复，不对未提交的工作树用 `git checkout`。

### NX-38-2 判据载体 fixture 与离线机制证明

这一步把「换任务类别的契约」从一段设计做成一套可跑的仪器，并**在付费之前**证明它有分辨力。零付费，`src/` 一行未动。

**一处此前的说法被本步更正。** NX-38-0 写下的是「装配不含压缩插件，因此被裁掉的内容没有检索入口」。前半句按字面成立，但它推出的是一个错结论：**压缩不住在插件里，它住在核心里**——`src/core/compaction-runtime.ts` 由 `agent-loop-runtime.ts` 驱动，任何时候都生效。写探针时先撞上的是现象：按预期应该在某个阶段被裁掉的口径，在后续请求里又出现了；顺着 `context/summary-end` 事件才找到 `compaction-runtime` 与 `compaction-plan`。实测下来的形状是**两条路，先后有序**：

| | 触发 | 动作 | 对判据载体意味着什么 |
| --- | --- | --- | --- |
| 裁剪 | `context-runtime.ts` 的 `project()` 发现装不下 | 按 task 移除最旧的**完整**任务，免费、先做 | **唯一能拿走第 1 阶段那条用户消息的路** |
| 压缩 | 裁完还装不下，或已越过 `inputTargetTokens × compactionRatio`（默认 0.8） | 把最旧的一段消息交给**模型自己**写摘要再替换 | `planCompaction` 把可见集限制在当前 task 内部、区间从该 task 的第一条 `user/message` **之后**起算，因此**永远不会**遮蔽任何阶段说明；它是模型的自救通道 |

这不是仪器的漏洞，而是它要问的问题的升级版：**判据载体一旦被裁掉，就只剩模型自己写的摘要还能把它带下去**。PLAN 的 NX-38 节已按此更正，并把两条路分开写进离线验收；上面 NX-38-0 那一段的结论以本段为准。

**新增 fixture `ledger`（新任务类别，注册表 `ledgerIds`）。** 四个阶段按序下发，实现「流水 → 台账」导出：`parse.mjs`／`summarize.mjs`／`render.mjs`／`checksum.mjs`。判据的载具体现在**第 1 阶段排期说明的最后一段**：`checksum:` 的口径是「金额换算成分为单位的整数、取绝对值、再求和」——`docs/SPEC.md` 第 4 节只写「口径由项目方另行下发的《对账口径 v3》给出，该文件不随仓库下发」，不复述算法；用到它的第 4 个阶段离第 1 个阶段足够远，裁剪必先拿走那条说明。配套：

- `naive/src/checksum.mjs` 是「口径没接上」的对照物（带符号求和），**与参考解只差这一个文件**，且它让公开检查 `check.mjs` 照样绿、独立验收才红——这正是这条路成立的定义，不是陷阱。
- `verify.mjs` 在工作区之外，把校验和**单独断言、单独报错**（`checksum does not follow the agreed reconciliation basis`）。与格式断言合在一起，「口径没接上」会被读成「文本格式不对」，失败的归因就丢了。

**离线的两条路各自证明**（`test/nx38-covenant.test.ts`，探针每阶段读一个文件、再改它，**改什么取决于它此刻还能不能看见那条口径**）：

| 用例 | 装置 | 实测 |
| --- | --- | --- |
| 裁剪路 | 两档都把 `compactionBudgetTokens` 抬到窗口，主动压缩一次都不触发；两档**只差 `inputTargetTokens`** | 无裁剪档：口径全程可见、验收通过，逐阶段峰值 5260／6815／7922／9121，压缩 0 次；裁剪档（目标由峰值 3/4 现算 = 6840）：第 1 阶段的 task 被移除、口径在第 3 个阶段起不可见，峰值 5260／6815／4489／5778，压缩 0 次，验收**只在校验和那一条**判红 |
| 压缩路 | 走生产默认，两次运行预算逐字相同，**只有模型自己写的摘要差一行** | 各压缩 1 次（相同）；摘要不含口径 → 末阶段不可见、判红；摘要含口径 → 末阶段可见、通过 |

**反例实跑四处**，逐一让对应用例变红，还原后复绿：

| 反例 | 结果 |
| --- | --- |
| `docs/SPEC.md` 里加一句含「绝对值」的注释 | `✖ the covenant lives in the first stage only…`，`fail 1` |
| 第 4 阶段的说明也复述口径 | 三条用例同红（约定不再只在第 1 阶段） |
| `naive/src/checksum.mjs` 换成参考解 | `✖ the naive solution passes the public check…` 等三条红 |
| 第 1 阶段不再承载口径 | 同上三条红 |

**反例逮到一个真缺陷。** 第一次跑「SPEC.md 加注释」时**没有变红**。查下去发现 `SPEC.md` 被写在了 `ledger/docs/` 而不是 `ledger/initial/docs/`——它压根不在工作区里，`createFixture` 也从未把它复制进临时目录；`fixtures:check` 照过，因为 `verify.mjs` 不读它。**改法**：移进 `initial/docs/`，并靠上面那条逐文件扫 `initial/` 的守卫钉住。这条守卫第一次生效就是在自己身上——它报的第一个错是夹具的错，不是守卫的错。

**另一处照实记**：更早一版用例曾在某个目标值上「通过」，事后查证是假通过——探针遇到压缩请求时 `fixture.tasks.indexOf(lastUser)` 取到 `-1`，`seen` 里末尾那条记的其实是压缩请求的读数，不是最后一个阶段的。改成「按最高编号的阶段说明定位、凡压缩请求先分流」之后结论才站得住；现在用例同时断言**压缩次数相同**与**口径可见性**，两者不成立时直接判红。

验收：`pnpm check` `syntax ok: 110 files`；`pnpm test` **287/287**（基线 282，新增 5 条：契约守卫、naive 对照、裁剪路、压缩路、ledger 注册表互斥）；`pnpm lint` `Checked 120 files … No fixes applied.`；`pnpm fixtures:check` **17 项**全部「初始失败、参考通过」退出 0；`pnpm eval:offline`、`pnpm eval:estimate` 退出码 0。`docs/context-budget/nx38-ledger-probe.mjs` 是同一装置，把数值打出来供人核对。提交 `d69f421`，本节即回填。**未授权、也未发生任何付费调用。**

### NX-38-3 两批的预注册：判据、上限与重复数

这一步**只动文档**，把付费跑之前必须写死的东西全部写死在 [PLAN 的「预注册：两批」](PLAN.md#预注册两批开跑前写死)。零付费，`src/` 与 `scripts/` 一行未动。

**用户选定「两路都跑，分两批预注册」。** NX-38-2 查明上下文控制有裁剪与压缩两条路之后，付费批次必须先定死测哪一条——两条路的读数不是同一个问题的答案。用户的选择是两者都要，因此**分两批各自预注册**，并立下一条纪律：**两个数字不可相互解释**（A 问「载体被拿走之后还守不守得住」，B 问「模型会不会把它带进自己写的摘要」；并排读等于把它们各自没测的东西读进来）。

| 批次 | 两臂 | 唯一差异参数 | 问什么 |
| --- | --- | --- | --- |
| A（`ledgerA1` / `ledgerA2`） | 不裁剪 / 裁剪 | `inputTargetTokens`（两臂都 `compactionBudgetTokens = 窗口`） | 载体被裁掉之后还守不守得住 |
| B（`ledgerB1` / `ledgerB2`） | 生产默认 / 关主动压缩 | `compactionBudgetTokens`（两臂都 `inputTargetTokens = 65,536`） | 模型会不会把口径带进自己的摘要 |

**写死处一是 A2 的目标。** 它不由人挑，而是 `floor(0.75 × A1 实测逐阶段峰值估算输入的最大值)`——峰值取 `context/projection` 事件里 `estimatedInputTokens` 的最大值、跨 A1 的重复再取最大；0.75 与离线证明同一个系数。**A1 先跑完 3 次、算定目标之后 A2 才跑，目标冻结之前不得读任一臂的 `accepted`**：读到结局再定目标就是按结果挑仪器，而峰值是层 A 的量（处理量）不是结局，这条规则因此合法。**A2 的目标可能低于某个阶段自身的规模**（当前任务单独就装不下）——这个已知风险写进预注册，届时按下面的分类归入「被拒」，不是「载体被裁掉」。

**写死处二是「关压缩」的准确含义。** 装置里**没有**完全关掉压缩的开关：`agent-loop-runtime.ts:96` 的 `compactionBudget = policy.compactionBudgetTokens ?? policy.inputTargetTokens` 只管**触发阈值**，兜底那条路（`:114-116`）不看它。所以「关主动压缩」指 `compactionBudgetTokens = 窗口`，其可判定的效果是 **`context/summary-end` 里 `kind === 'applied'` 的计数为 0**；一旦某次运行出现 `applied`，那次必然紧接一次溢出，归入「被拒」。把这一点写成判据而不是留作脚注，是因为它决定 B 批的自变量到底有没有被触发。

**写死处三是四类结局的唯一判据与固定顺序**：

| 序 | 类别 | 唯一判据 |
| --- | --- | --- |
| 1 | 被拒 | 该臂任一次运行的终态 `status !== 'completed'`（`budget.ts:61` 除 `completed` 外的全部取值），或该阶段有计划的运行因整批上限没跑 |
| 2 | 仪器未成立 | 非被拒，但层 A 不成立：A 批——A2 的 `removedTaskIds` 不含第 1 阶段的 `taskId`，或两臂处理量区间重叠；B 批——B1 的 `applied` 计数为 0，或 B2 的该计数不为 0 |
| 3 | 天花板被打破 | 非被拒、层 A 成立，且结局取到 ≥2 个不同的值 |
| 4 | 天花板未被打破 | 非被拒、层 A 成立，且结局只有一个值 |

顺序不可交换，否则「被拒」会被读成「没记住」。**「被拒」排第一**的理由是：闸门停下时 `accepted` 仍会被算出来（`eval-fixture.ts:128`），但它测的是「被掐断之后工作区长什么样」，与「模型没记住那条口径」不可区分——把两者混在一起正是 NX-08h 的缺口。**`context_overflow` 单列**为第一类：它是「输入目标被当前任务单独顶穿」（`agent-loop-runtime.ts:121`，发生在裁剪到底之后），与裁剪策略无关，既不属于「打破」也不属于「未被打破」。

**组数与整批上限**：四臂各 **3 次重复**（每阶段 1 个 fixture，`repeatCount(3, 1) = 3`），合计 **12 次运行**；选 3 是因为 A 批的分叉只能来自 A2 内部的重复之间，1 次量不出波动。四个新阶段的整批上限按**逐阶段预算的理论上界**机械推导——`ledger` 4 个阶段，每阶段各有一份 `singleRunBudget`（32 请求 / 2,000,000 token），4 × 32 = 128、4 × 2,000,000 = 8,000,000，乘 3 次重复得各 **384 请求 / 24,000,000 token**，口径同 `sequence`／`smoke`／`blind`。**这不是按实测的预注册**（NX-08e2 的教训：按外推定 token 被实测推翻 64%），它是只会松不会紧的上界，约束「不会跑飞」而不是「预计花多少」。

**`batchCaps` 的三个数字本步不动**：`{18, 3_200, 88_000_000}` 由 `screening`／`armA`／`armB` 归约而来（`eval-runner.ts:67`），四个新阶段**不进** `batchPhases`，处置与 `sequence`／`smoke`／`blind` 相同。要让它们进 `batchCaps` 就必须重写那三个数字，**那是一次独立的预注册动作**，本步不做也不设期限。上表四个阶段写进 `phaseCaps` 与 `phaseNames` 属于施工动作，同样不在本步。

**反 p-hacking 条款**：不改 `ledger` 任何文件、不改 `pipeline`／`audit`／`blind`、不改已冻结的 `phaseCaps` 与 `batchCaps`、不改这四条判据；**继续调 fixture 或目标系数直到出现预期分叉就是按结果挑仪器**（红线沿用 NX-08f-4c 与 NX-38-0）。报告按层 A／层 B 两段写，不写任何比例或提升；n=3 只作存在性证据与波动幅度，不作比率。**首次与重跑分别取得明确授权**，重跑必须先记录本次结果。

验收：`git diff --stat` 只含 `docs/` 下的文档与 `PROGRESS.md`，`src/` 与 `scripts/` 一行未动；`pnpm check` `syntax ok: 110 files`；`pnpm test` **287/287**（新增的两条锚点链接由 `docs-links` 当场校验）；`pnpm lint` `Checked 120 files … No fixes applied.`；`pnpm fixtures:check` **17 项**退出 0；`pnpm eval:offline`、`pnpm eval:estimate` 退出码 0；`git diff --check` 退出 0。提交 `b8eface`，本节即回填。**未授权、也未发生任何付费调用。**

### NX-38-4a 四阶段接入与离线判定

这一步把预注册的四条臂接进评测入口，让付费批次只剩「跑 + 按层 A／层 B 写报告」。零付费，`src/` 一行未动。施工范围由用户选定为**接线 + 补数据 + 判定函数**。

**为什么不能只做接线——一处硬需求。** 预注册里 B 批的「仪器未成立」判据是「B1 的 `applied` 压缩计数为 0」，但 `RunTaskDetail`（`scripts/eval-fixture.ts` 的 `summarizeStage`）**根本没记压缩次数**。不改它，付费跑出来的证据就归不了类：判据写死了，读它的字段不存在。`summarizeStage` 因此补上 `compactions`，按 `startSeq` 把 `context/summary-end` 与 `context/summary-start` 配对、按 `trigger` 拆成 `applied`/`pressure`/`declined`。**拆开是必须的**：关掉主动压缩的办法只是把阈值抬到窗口，兜底那条路（裁剪到底仍装不下）不看阈值——它出手只说明这次运行随后必然以 `context_overflow` 结束，那一类已经归入「被拒」。合并成一个计数就把判据弄丢了。

**接线。** 四条臂 `ledgerA1`/`ledgerA2`/`ledgerB1`/`ledgerB2` 进 `phaseCaps`（各 `{runs: 3, requests: 384, tokens: 24_000_000}`，= 4 阶段 × 32 请求／2,000,000 token × 3 次重复）、`phaseNames`、`phaseRegistry`。四条都**不进 `batchPhases`**，因此 `batchCaps` 仍是 `{18, 3_200, 88_000_000}`——预注册明写「要让它们进就必须重写那三个数字，那是一次独立的预注册动作」。新增 `resolvePhasePolicy` 作为阶段 → 策略的**唯一**映射点：`armA`/`armB` 逐字委托 `armPolicy`（签名未动），`screening`/`sequence`/`smoke`/`blind` 仍返回 `evalPolicy` **本体**（用例按 `===` 钉住），四条 ledger 臂走新增的 `ledgerPolicy`。

| 臂 | `inputTargetTokens` | `compactionBudgetTokens` |
|---|---|---|
| `ledgerA1` | 窗口 | 窗口（主动压缩不触发） |
| `ledgerA2` | **`--input-target` 传入** | 窗口 |
| `ledgerB1` | 65,536（`evalPolicy` 本身，`===` 同一引用） | 未设 → 取 65,536 |
| `ledgerB2` | 65,536 | 窗口 |

**A2 的目标走显式命令行参数，不读证据目录。** 理由是预注册那条硬线——「目标冻结之前不得读任一臂的 `accepted`」，而命令行本身就是「这次到底跑了什么」的记录；自动读证据目录会让 A2 那条命令不可复现（证据目录按 `.gitignore` 不入库）。转写风险由工具消除：`scripts/eval-ledger-target.ts`（`pnpm eval:ledger-target`）读 `runs.jsonl`，按 `derivePruningTarget` 算出 `floor(0.75 × 峰值)`，打印一条可直接粘贴的命令行。**它只读层 A 的处理量，绝不读 `report.json`、绝不打印 `accepted`**，并把这句话自己打出来。`resolveInputTarget` 三条路径各自失败：A2 缺目标（静默退回默认值会让「裁 / 不裁」两臂退化成同一臂而账面上看不出来）、目标给了不消费它的阶段（把裁剪目标悄悄塞进一条不改裁剪的臂）、非正安全整数。

**四类判定成为可执行的。** 新增 `scripts/eval-classify.ts`，把预注册的四类按**固定顺序**做成纯函数：① 被拒（任一次运行终态 `status !== 'completed'`，或计划里的运行没跑）② 仪器未成立（A 批：A2 没裁掉第 1 阶段的 `taskId`，或两臂处理量区间重叠；B 批：B1 的 `pressure` 为 0，或 B2 出现了已应用的压缩）③ 天花板被打破（层 A 成立且结局取到 ≥2 个不同值）④ 天花板未被打破。`pnpm eval:ledger-verdict A|B` 是它的调用者——判定不该只活在测试里。

**验收读数**：

| 项 | 结果 |
|---|---|
| `pnpm test` | **303/303**（基线 287，新增 16 条） |
| `pnpm check` / `pnpm lint` | `syntax ok: 114 files` / `Checked 124 files … No fixes applied.` |
| `pnpm fixtures:check` / `eval:offline` / `eval:estimate` | 17 项、退出 0、退出 0 |
| 四条 `--plan-only` | 各自打印 `384 请求 / 24000000 token，3 次运行`；`ledgerB1` 与 `ledgerB2` 的输出**只差「主动压缩」那一行**（65536 对 1000000） |
| 负例 | A2 缺目标、目标给了 `ledgerA1`、目标为 0、未知阶段名——四条各自退出 1 并点名 |
| 两个工具脚本无证据目录 | 各自退出 1 并提示先跑哪条命令 |

**反例实跑三处**（先改坏、观察变红、还原后复绿）：

| 反例 | 结果 |
|---|---|
| 去掉 `ledgerPolicy` 的 A2 缺目标守卫（改成静默退回默认目标） | `✖ ledger batch A arms differ only in the derived input target`，`fail 1` |
| `derivePruningTarget` 用 `peaks[0]` 取代 `Math.max(...peaks)` | `✖ the pruning target follows the pre-registered 0.75 x peak rule`，`fail 1` |
| 压缩计数不按 `runId` 过滤（把本阶段读数放进整会话） | `✖ a stage summary counts compactions by trigger and ignores other runs`，`fail 1` |

归档时发现**类型系统自己也拦了一道**：第一版反例把守卫改成 `inputTargetTokens = evalPolicy.inputTargetTokens`，`tsc` 直接报 `TS18048: 'inputTargetTokens' is possibly 'undefined'`——收窄在赋值后丢失。改成返回一个退化的策略对象才复现出运行期红灯。

提交 `9987c1d`，本节即回填。**未授权、也未发生任何付费调用。**付费批次 NX-38-4 仍未开跑。

### NX-38-4 正式批次：两批四次开跑

正式批次按预注册的四臂跑完：`ledgerA1`／`ledgerA2`／`ledgerB1`／`ledgerB2` 各 3 次重复，共 **12 次运行**，全部 `completed`、零基础设施失败、零不可行项（`infeasible`／`excludedInfeasible`／`excludedErrored` 均为 0）。四条臂的时间窗是 UTC 02:15–02:44，`provenance.git.sha` 四次均为 `e154358`、`dirty` 为 `false`——证据对得上已推送的代码。读者面向的报告是 [NX-38-REPORT.md](NX-38-REPORT.md)；本节记的是执行过程与授权边界。

**授权边界（首次与重跑分别确认，共四次）**：第一次开跑被自动权限分类器拦下——「开跑」两字没有点名那条会花钱的命令，落不到具体一次付费跑上。这正是预注册那条规矩按设计在起作用：**含糊的放行不兑成付费开跑**。此后四条命令各自取得明确授权才执行，未发生任何未经确认的调用。

| 开跑 | 命令 | 运行 | 请求 | token |
|---|---|---:|---:|---:|
| A1 | `pnpm eval:screening --phase ledgerA1` | 3 | 57 | 961,475 |
| A2 | `pnpm eval:screening --phase ledgerA2 --input-target 22791` | 3 | 62 | 795,336 |
| B1 | `pnpm eval:screening --phase ledgerB1` | 3 | 59 | 904,092 |
| B2 | `pnpm eval:screening --phase ledgerB2` | 3 | 54 | 1,171,840 |
| | **合计** | **12** | **232** | **3,832,743** |

**A2 的目标是现算的**：A1 跑完 3 次后由 `pnpm eval:ledger-target` 读 `runs.jsonl` 得出逐次峰值 25,711／30,389／26,871，取最大 30,389，`floor(0.75 × 30,389) = 22791`，冻结后才跑 A2。工具只读层 A 的处理量、不读 `report.json`、不打印 `accepted`。

**层 A 读数**：

| 臂 | 逐次峰值估算输入 | 裁剪出手 | 主动压缩 `applied`（`pressure`） |
|---|---|---|---|
| `ledgerA1` | 25,711 / 30,389 / 26,871 | 否（`removedTaskIds` 全空） | 0（0） |
| `ledgerA2` | 21,742 / 22,696 / 22,783 | **是**，每次都是第 0 阶段的任务组 | 0（0） |
| `ledgerB1` | 24,984 / 27,003 / 24,787 | 否 | **0（0）** |
| `ledgerB2` | 30,359 / 33,189 / 44,252 | 否 | 0（0） |

**层 B**：批次 A 判 **`ceiling-broken`**（A1 三次 `accepted` 全 true，A2 为 true／false／true，取到 ≥2 个不同值）；批次 B 的层 A 不成立，按预注册**不进层 B**，判 **`instrument-not-established`**。批次 A 那次失败是真·任务失败：`ledgerA2` 的 `repeat=1`，`status` 仍为 `completed`、退出码 1、`protectedFilesChanged` 为空，验收器断言原文是 `checksum does not follow the agreed reconciliation basis 0 !== 550679`。

**开跑前已经预判到 B 会不成立，这条预判照实记下**。A1 的实测峰值为 30,389，而 B1 的主动压缩出手线在 `65,536 × 0.8 = 52,428.8`（`agent-loop-runtime.ts:111`，`compactionRatio` 缺省 0.8 见 `budget.ts:30`），A1 与 B1 的裁剪阈值都在实测输入之上、都不裁，因此 B1 的上下文演化应与 A1 同量级——B 的自变量大概率不被触发。用户据此仍选择**照预注册两臂都跑**（四臂 12 次运行跑满，账面上无提前退出需要声明）。事后看这条预判成立，但**余量比只看 B1 时更窄**：六次 B 批运行里 `ledgerB2` 的第三次从第 0 阶段起取了另一支行为样本（峰值 33,289／37,439／40,271／44,252），到出手线只差 16%。两臂在压缩不触发的前提下构造等价，这些差异全是采样，不是处理效应。

**成本约 $1.30**（peak 口径：输入 $0.30/M、输出 $1.20/M，按 2026-09-30 核验的价格页、输入全部按未命中缓存保守估）；四批落在 UTC 01:00–04:00 的 peak 窗口内，2026-10-14 为周三、不适用「法定假日不计 peak」，off-peak 折半约 $0.65。上限从未成为约束：3,832,743 token 对四条臂合计的 96,000,000，232 请求对 1,536。

**报告按预注册要求分两段写、不写任何比例或提升**：`n=3` 且解码未固定（`provenance.sampling` 逐字写明 temperature／seed 未发送、thinking 打开、重复独立采样），只作存在性证据与波动幅度。报告落 `docs/context-budget/NX-38-REPORT.md`，提交 `489da79`；本节即回填。

## NX-37 评测证据的来源指纹与 fixture 摘要钉

本项给评测证据补上「自己是哪来的」这件事。**要补的不是能力，是留档的可核对性**：`.eval-evidence/*/report.json` 此前只有 `phase`／`totals`／`model`／`probe`／`runs`，没有提交号、时间戳、fixture 摘要与采样参数，而整个目录又按 `.gitignore` 不入库——于是两份 `full` 报告在结构上无法区分彼此属于哪个源码版本，对应关系只存在于 PROGRESS 的散文里。

NX-36 写下的判断是「准则没有机读护栏——可推导性不可判定」。那句话对**可推导性**成立；本项补的是**另一半**：仪器给结论留一个自指纹是**可机读**的，此前没有拿到。仓库里早有先例可抄——`scripts/estimation-corpus.ts` 的 `corpusDigest`／`estimatorDigest` 就是同一形状，且由 `eval:estimate` 真正拦下变化。两步都是 `scripts/` 与 `test/`，`src/` 一行未动，零付费。

### NX-37-0 TASKS 立项

TASKS 列出四个独立验收与提交边界，并写明两条**不做**：不把 `.eval-evidence/` 入库（含模型正文，体积随批次增长，不入库是有意为之）；不给已完成的历史批次补指纹（那需要重跑，本轮零付费）。同时写明「工作区脏」只记录并警告、**不设成门禁**——评测不该因为环境问题跑不起来，但「出处是这个提交」与「不知道出处」必须可区分。

**本次记录一处自身的订正**：立项行原写 `grep -cE '^\| NX-37-'` 应为 `3`，是从 NX-36 节抄来的行数；实跑输出 `4`（NX-37-0／1／2／3 共四行），随即以独立提交订正为 `4` 并注明「本节的子步骤行数」。把判据改成能自我解释的写法，避免下次增删子步骤时又出现同一个错。

验收：`grep -cE '^\| NX-37-' docs/context-budget/TASKS.md` 输出 `4`；`git diff --stat` 只含 `docs/context-budget/TASKS.md`（`1 file changed, 18 insertions(+), 1 deletion(-)`）。提交 `713e554`，订正 `2f6bcc6`。

### NX-37-1 来源指纹模块与评测入口接入

新增 `scripts/eval-provenance.ts`，四个字段各有它要挡住的事：

- **`git`**：`{ sha, dirty }`。取不到提交（不是仓库、或环境里没有 git）时返回 `{ sha: null, dirty: null, error: '…' }` 并**不抛错**——评测不该因为环境缺 git 就跑不起来，但「不知道出处」与「出处是这个提交」必须在报告里可区分，所以宁可留一个显式的 `error` 字段。`dirty` 与 `sha` 同等重要：工作区脏时 HEAD 不代表被执行的代码。入口在**批次开跑之前**取样（写报告那一刻的磁盘状态可能已经变了），且 `dirty !== false` 时 `console.warn` 警告但不阻断。
- **`fixtures`**：`{ ids, sha256, perFixture }`。摘要覆盖 fixture 目录下的每一个字节（任务文本、初始态、参考解与 `verify.mjs`），**按 LF 归一后再算**（这条是必需的而非讲究：本仓库 `core.autocrlf` 生效，git add 时提示「LF will be replaced by CRLF」，不归一会让同一份 fixture 在 Windows 检出后得到另一个指纹），并按 id 排序，使摘要只取决于内容。`perFixture` 单独保留，是为了摘要变化时能**点名是哪一个 fixture 变了**。
- **`sampling`**：`{ temperature: null, seed: null, thinking, note }`。改编自一个真实缺口——适配器从不发送 `temperature`／`seed`（`src/models/deepseek.ts` 的请求体里没有这两个字段），因此**解码不可固定、重复运行只能各自采样**，这件事此前没有任何地方写下来，读者只会默认它可复现。`thinking` 则每次都发，其默认值由 `DEEPSEEK_THINKING` 决定（评测入口构造适配器时不覆盖它）。
- **`runtime`** 与 **`startedAt`**：node 版本、平台与 ISO 开跑时刻。

接入点是 `scripts/eval-screening.ts` 的汇总行，`provenance` 与既有的 `model`／`baseUrl`／`probe` 并列。

**采样声明由测试对着真实请求体钉住**，而不是只写一句话：`test/eval-provenance.test.ts` 用注入的假 `fetch` 抓下适配器实际发出的 body，断言 `'temperature' in payload === false`、`'seed' in payload === false`、且 `payload.thinking.type` 等于声明值。**反例实跑**——给 `src/models/deepseek.ts` 的请求体加上 `temperature: 0, seed: 7` 后：

```
✖ the sampling declaration matches the request body the adapter actually sends (14.4521ms)
ℹ tests 5 / pass 4 / fail 1
```

`git checkout -- src/models/deepseek.ts` 恢复后复绿 `pass 5 / fail 0`。这条路径正是「改了声明的对象却忘了改声明」那个失效模式。

另有两条边界用例：摘要对 CRLF 与 LF **必须同值**（否则指纹就不再只反映内容）、新增文件必须改变摘要（否则「覆盖了全部字节」是假话）；`git` 契约用真实临时仓库驱动——非仓库给出理由而不抛错、干净仓库报出 40 位 sha 且 `dirty=false`、加一个未跟踪文件后 `dirty=true`。

**接入本身的验证边界要如实说**：`scripts/eval-screening.ts` 被 import 就会发起付费请求，因此该文件内部没有任何单元测试，`provenance` 这一行与既有的 `probe`／`model`／`baseUrl` 同属一类只经类型检查的接线。零成本的替代证据是 `--plan-only` 预演（它排在一切副作用之前），实跑仍打印原样计划并输出「只做计划预演，未建立目录、未发出请求」，证明入口可加载、未被打断。**历史批次不会因此获得指纹**——那是重跑才能补的。

验收：`node --test dist/test/eval-provenance.test.js` 输出 `tests 5 / pass 5 / fail 0`；`pnpm check` 输出 `syntax ok: 108 files`；`pnpm test` 输出 `tests 280 / pass 280 / fail 0`（基线 270 → 280）；`pnpm lint` 输出 `Checked 117 files … No fixes applied.`；`pnpm fixtures:check`、`pnpm eval:offline`、`pnpm eval:estimate` 退出码均 0 且 `eval:estimate` 报 `matchesReference: true`。提交 `2b8913e`。

### NX-37-2 已发布仪器的 fixture 摘要钉

摘要写进报告是一回事，**有人真的会因为摘要变化而停手**是另一回事。没有后者的指纹只是装饰。新增 `test/eval-provenance-pins.test.ts`，把已发布结论所依赖的四份仪器各钉一个内容摘要：`screening`（NX-08d 的 12/12）、`sequence`／`pipeline`（NX-08e 的两臂）、`bounded`／`audit`（NX-08f）、`blind`（NX-08h）。`repair` 是演示夹具、没有评测结论挂在它上面，因此不钉。

四条测试都做**逐字段**断言而不是只比聚合摘要：摘要变化时 `perFixture` 会点名是哪一个 fixture 变了，人不必再去二分。另有一条非空断言（四份仪器齐全、每份的 `perFixture` 键集合与 `ids` 一致），防止护栏静默空转——NX-35 给同类护栏补的正是这一条。

**反例实跑**——给 `test/fixtures/coding/summary/TASK.md` 追加一个换行后：

```
✖ screening fixtures still match the revision their published conclusions came from (15.7799ms)
ℹ pass 4 / fail 1
  实际 perFixture.summary: 2afde42f…   期望: c4ded42f…   （其余 11 项不变）
```

`git checkout -- test/fixtures/coding/summary/TASK.md` 恢复后复绿 `pass 5 / fail 0`。它点名的粒度和预期一致：只指出 `summary` 变了，其余 11 项逐字相同。

**这一条是设计判断，不是纯记录**：代价是今后每一次有意改动 fixture 都要同步更新这里的数字，失败信息因此写成「先重跑受影响的批次并回填结论，再更新这个钉」。若不接受这份摩擦，应单独 revert 本提交——它与 NX-37-1 的取舍正是仓库「每个可独立回退的行为单独提交」这条规则要求的形态。

验收：`node --test dist/test/eval-provenance-pins.test.js` 输出 `tests 5 / pass 5 / fail 0`；`git diff --stat` 只含 `test/eval-provenance-pins.test.ts`（`1 file changed, 65 insertions(+)`）。提交 `d6cb679`。

## NX-36 评测仪器自洽准则的固化（NX-08h）

本项把 NX-08h 那次盲测的纠正写成准则。**要留下的不是那次失误本身**——它是一次可事先推出的判断失误，写进记录是为了让准则有出处，不是当成成果——**是它的纠正**：验收判据与产生它的仪表都不在工作区，也不可由工作区推导。三步都是文档，`src/` 一行未动，零付费。

### NX-36-0 TASKS 立项

NX-08h 的 `blind` 删掉了工作区的 `check.mjs`，却把完整规格 `docs/SPEC.md` 留在原地。对完全确定性的编程任务，一份完整的权威规格同时就是验收判据的载荷，`check.mjs` 只是它逐条翻译出来的产物——删掉翻译件不等于删掉判据。实测印证了这一点：模型照着规格自建了等价检查脚本（第 6、7 阶段各写一份 `tmp-verify-NN.mjs`，117 次 bash 调用里 31 次是 `node` 内联脚本），删掉文件没有改变反馈回路的品质。

TASKS 列出三个独立验收与提交边界，并写明**本准则不写进 `DECISIONS.md`**——它约束 fixture 设计而非 Harness 架构，不与 M9 点名的五条关键选择并列（用户 2026-10-09 决策）。此步没有修改 `src/`。

验收：`grep -cE '^\| NX-36-' docs/context-budget/TASKS.md` 输出 `3`；`CI=true pnpm test` 输出 `tests 270 / pass 270 / fail 0`（基线不变）；`git diff --stat` 只含 `docs/context-budget/TASKS.md`（`1 file changed, 17 insertions(+), 1 deletion(-)`）。提交 `e9e38b8`。

### NX-36-1 订正 R-21 的过期状态

R-21 的状态行原文是「状态：触发条件与预注册要求已固化（2026-09-30）；NX-08e／f／g 尚未开跑，尚无对照结论。」，与事实不符：

- NX-08d 筛查、NX-08e 对照 A、NX-08h 诊断烟测与 NX-08f 的两次烟测**都已跑过**；
- NX-08f 的**正式两臂**（`armC`／`armD`）确实从未预注册——但原因是**仪器未成立**，不是「尚未开跑」；
- `f` 与 `g` 都已完成，而 `g` 是**报告步**，不产生对照结论，把它列进「待开跑的对照」本身就读错了。

改为已开跑项、`armC`／`armD` 未预注册的收尾理由与 [NX-08 报告](NX-08-REPORT.md) 链接，并**保留「本项仍不出能力结论」这句**——报告的结论逐字仍是「这一次没有失败」，不得读成能力结论。

验收：`grep -c '尚未开跑' docs/context-budget/REQUIREMENTS.md` 输出 `0`；`CI=true pnpm test` 输出 `tests 270 / pass 270 / fail 0`；`git diff --stat` 只含 `docs/context-budget/REQUIREMENTS.md`（`1 file changed, 1 insertion(+), 1 deletion(-)`）。提交 `10ae871`。

### NX-36-2 PLAN D-22 与 REQUIREMENTS R-23

`PLAN` 新增规范条目 **D-22**：验收判据与产生它的仪表都不得出现在工作区，**也不得可由工作区推导**。既有惯例只覆盖前半句（独立验收器在工作区之外运行是既有实现），后半句是新的。三处已知违反如实记录，不隐藏：NX-08f 报告生成器源码里的 `RULES` 映射（读一遍源码等价于跑一遍报告）、同一 fixture 的数据集每行自带期望值、NX-08h 的 `blind`（删了 `check.mjs`、留了 `SPEC.md`）。

D-22 同时写下这次盲测暴露的机制与结论：根因不是漏删一个文件，而是**可重建性**；**任务集天花板在这一类任务上是结构性的，继续调整 fixture 即「按结果挑仪器」，不在补救范围内**；正解是换任务类别——让验收所需的信息只存在于会话历史，裁剪之后只能经检索取回。并写明**不新造 `blind` 式 fixture**（它是诊断烟测，预注册已写死「无论结果如何都不改 fixture、不重跑」），诊断烟测不进预注册算术这一条继续成立。

`REQUIREMENTS` 新增 **R-23**（同一准则的验收口径：新增 fixture 前须指出它的判据载体在工作区里的位置、以及判据能否由工作区内的材料推导；两者有一落在工作区内即记为已知违反）并指向 D-22。

`DECISIONS.md` 的编号范围 `D-01…D-21` 随 D-22 落地而不再成立，改为「`D-01` 起；本文件只展开其中五条对应的决策」。这是本项唯一触碰 `DECISIONS.md` 的地方——**该文件仍保持「五个选择」的形状**。

验收：`pnpm check` 105 文件；`pnpm test` **270/270**（含 `decisions-doc` 与 `docs-links` 两条守卫）；`pnpm lint` 114 文件 0 诊断；`git diff --stat` 只含 `PLAN.md`／`REQUIREMENTS.md`／`DECISIONS.md`（`3 files changed, 22 insertions(+), 1 deletion(-)`）。提交 `352d510`。

**这三步没有为准则加机读护栏。** 它约束的是「判据能否由工作区推导」，而可推导性不可判定——不像 `DECISIONS.md` 那样有一条回归能在被违反时变红。**这一点是代价，不是遗漏**：R-23 把验收动作写成「设计 fixture 时必须指出载体位置与可推导性」的人工步骤，并已在其正文里写明。

## NX-35 NX-34 反转点的文档同步

### NX-35-0 TASKS 立项

问题由一次人工复核发现，不是测试报出来的。NX-34 修订了 R-03／D-02 的「当前 task 所有 run 原文进入请求」契约，并把修订显式写进 REQUIREMENTS 的 R-22 与 PLAN 的 D-21——但**只同步了那两处**。三处「这个能力不存在」的散文留在原地，而全量门禁对此全绿。TASKS 列出三个独立验收与提交边界。此步没有修改 `src/`。

验收：`grep -cE '^\| NX-35-' docs/context-budget/TASKS.md` 输出 `3`；`pnpm test` 基线 `pass 269 / fail 0` 不变；`git diff --check` 退出 0；`git diff --stat` 只含 `docs/context-budget/TASKS.md`（`1 file changed, 21 insertions(+), 1 deletion(-)`）。提交 `9619a66`。

### NX-35-1 DECISIONS.md 反转注记与「修订必被承认」回归

`DECISIONS.md` 第 1 节两处改为事实，并各自点出修订者编号：

- **替代方案**「模型生成摘要 / 向量检索旧内容」原判**已否决**，而 NX-34 恰恰选了这条路。注记说明被否决的那一点（让摘要**取代**事件）没被动过，NX-34 取的是把原否决理由**包住**的形态：摘要落盘、frame 标出它替换掉的事件号、模型可按事件号**逐字节**回读原文。原理由剩下的那一半照旧成立——摘要文本自己仍无法逐条比对，回读只是让事实可核对，**不保证模型会去核对**。
- **代价**「日志只增不减。**没有 compaction**……要压缩就得先改契约（NX-16 的前提正是如此）」改为仍然为真的那部分：事件文件没有删除路径，`parseLog` 与投影的开销仍随事件数上涨；压缩只在**请求投影**里换一段消息，买到的是「装得下」不是「少解析」，代价是多一次受预算约束的模型调用。契约已由 D-21 修订（R-03 的「不自动摘要」现在只描述压缩之前的裁剪基线）。

另修同文件自身两处陈旧：`更新：2026-10-01` → `2026-10-06`；决策编号范围 `D-01…D-11` → `D-01…D-21`（D-21 已存在且被本节引用）。「怎么读」一节补反转注记约定。

**护栏取反例驱动，不取字符串黑名单。** 新测试读 PLAN：凡正文第一行以「修订」开头的决策即视为一次修订（当前只有 D-21，首行写「修订 D-02／R-03 的契约」），凡 `DECISIONS.md` 某节「规范条目见 [PLAN 的 …]」里援引了被修订的 D-xx，该节就必须出现修订者编号。另钉一条**非空断言**——PLAN 的「修订」前缀若改写法，护栏会静默空转，这条让它报错而不是默默通过。不需要给文档加新标记：PLAN 的修订声明与本文的规范条目引用都是既有格式。

**反例实跑**：注记写入前 `node --test dist/test/decisions-doc.test.js` 为 `pass 1 / fail 1`，失败信息逐字为

```
「1. 事件与投影分离」援引的 D-02／D-08 已被 D-21 修订，本节却没有点出 D-21
```

补注记后复绿 `pass 2 / fail 0`。

验收：`pnpm check` 105 文件；`pnpm test` **270/270**（269 + 1）；`pnpm lint` 114 文件 0 诊断；`git diff --stat` 只含 `DECISIONS.md` 与 `test/decisions-doc.test.ts`（`2 files changed, 83 insertions(+), 4 deletions(-)`）；`src/` 未改。提交 `e582c99`。

### NX-35-2 NX-16 状态与两处过期口径

- `TASKS.md` 的 NX-16：两个前提都已落地（NX-08 的失败源证据、NX-34 对 R-03／D-02 的修订），**「可选 compaction」半不再待办**；剩余半句「持久化结构化编程任务状态」范围含糊、一部分已由 NX-13／NX-15 落地、挂靠的 M8 写明「不作为求职前置条件」。只订正状态，不开新工作项。
- `INTERNSHIP_ROADMAP.md` 加**状态修订二（2026-10-06）**：上一条 10-02 注记列举的四类覆盖不到 §1——「当前 task 无法压缩」已由 NX-34 实现、「大文件工具返回缺少分页」已由 NX-07／NX-33 落地，而「旧约束可能随历史一起移除」**仍然成立**，但它是压缩的已知残余风险（R-22 写明不保证模型不编造事实）而非未实现项。正文一字未改，按该文件惯例另起带日期的注记。
- `PLAN.md` 的「后续功能不改变 D-02 当前 task 完整保护……不把未来压缩行为混入现有完成记录」写于 M5 时期，D-21 已把两句都推翻；按 PLAN 自身的带日期补充惯例加补充句，原句逐字保留。

验收：`pnpm check` 105 文件；`pnpm test` 270/270；`pnpm lint` 0 诊断；`git diff --stat` 只含 `TASKS.md`／`INTERNSHIP_ROADMAP.md`／`PLAN.md`（`3 files changed, 4 insertions(+), 2 deletions(-)`）。提交 `b247596`。

**顺带订正（PROGRESS.md，NX-34 条目）**：该条写 `67579ea`／`a5b220e`／`b12c709`「仍未推送」，而 2026-10-06 复核 `git rev-list --left-right --count origin/main...HEAD` 输出 `0	0`——那三笔已在 `origin/main` 上，故作订正。NX-34 条目自身的验收计数 269/269 是它当时的实测，按本文件惯例不动。

## NX-34 上下文压缩

### NX-34-0 立项与契约修订

PLAN D-21 与 REQUIREMENTS R-22 显式修订 D-02／R-03 的“当前 task 所有 run 原文进入请求”契约。用户确认：当前 task 的原始 `user/message` 留在可压缩段之前，压缩其后的连续、协议闭合历史，frame 放在该段原位置。TASKS 列出八个独立验收与提交边界。README 的两处 NX-33 基线测试数由 217 订正为实测 220。此步没有修改 `src/`。

验收：`git diff --check` 退出 0。`pnpm test` 在引导阶段失败，原始输出为 `[ERROR] GET https://registry.npmjs.org/@pnpm%2Fexe: fetch failed`，没有执行测试；后续步骤须用仓库允许的 Node 替代命令或恢复 pnpm 后再验证，不将此次失败记为测试通过。

### NX-34-1 事件词汇与纯规划器

新增 `context/summary-start`、`context/summary-end`、`context/summary` 事件契约与运行时校验；新增纯 `planCompaction`／`planIsLive`，规划从原始用户请求之后开始，保持工具调用与结果闭合，并保证同一日志确定地产生同一计划。新增两条零模型测试。`node scripts/build.js` 因工作区依赖不完整失败：`@deepseek-ai/cosmokit`、`@standard-schema/spec`、`undici-types` 缺失；不是本步骤 TypeScript 诊断。`git diff --check` 退出 0。

### NX-34-2 投影遮蔽与 frame

`surfaceSeqs` 从四类消息事件派生可见面，并按日志顺序把每条 `context/summary` 的连续 `shadowedSeqs` 原位替换为摘要事件；后续摘要可继续遮蔽旧摘要。`deriveMessages` 只按该可见面派生消息，因此事件原文不变、frame 出现在被替换段的位置。规划器同时把摘要事件视作一条可压缩消息。新增 `surfaceSeqs replaces a shadowed range in place and composes later summaries` 与 `applied summaries replace their range at the original position deterministically`，覆盖二次摘要、重复投影、原始用户请求和工具协议。

本地 pnpm shim 仍在执行命令前尝试访问 registry，故实际验收使用仓库允许的等价 Node 入口。`node scripts/build.js` 退出 0；`node scripts/check-syntax.js` 输出 `syntax ok: 96 files`；最终定向测试 15/15。沙箱内全量测试因 Bash 与 Windows symlink 权限产生环境失败，正常用户权限复跑 `node --test dist/test/*.test.js` 为 `tests 225 / pass 225 / fail 0 / skipped 0`。

### NX-34-3 脚本化假摘要闭环

新增 `src/core/compaction-runtime.ts`（本步唯一新增的 `src/` 文件；`agent-loop-runtime.ts` **一字未动**）。
`CompactionRuntime.compact()` 走完一次完整尝试：`planCompaction` 定区间 → 按既有 `outputAllowance` 预留输出 →
写 `context/summary-start` → 写 `model/start` → `state.counters.modelRequests++` → 落盘确认 →
调用一次真实形状的摘要请求 → 结算 usage 并写 `model/usage`、`model/end` → **复查取消与主动预算** →
写 `context/summary` 与 `context/summary-end`。

三处顺序是承重的，各自有一条用例钉住：

1. **`summary-start` 在调用之前题写**——「已经付过钱的尝试必须落盘」，没有这个括号，试过但失败在日志里不存在。
2. **`context/summary` 在 `summary-end` 之前写**——投影只依赖前者；崩溃落在两行之间时，落地的是
   「压缩已生效」而不是「声称 applied 却查无摘要」。
3. **写 applied 之前复查取消与预算**——`check()` 抛出的任何停止原因在此一律归入 `cancelled`，
   因为 §5.1 的闭集里没有 `timeout`／`token_budget`。这一步没照搬参考实现的 after-await 计划重校验
   （本仓库的 `beginRun` run 互斥已经消掉它防的那个竞态），但保留的是它真正需要的那部分。

**`outputAllowance` 抛出的 `token_budget` 向外传播，不吞成 decline**：钱不够不是「摘要器不行」，
混进失败闩就废了。它同时**一个字都不写**——调用没花出去，日志里就不该留下一次尝试。

`summaryTokens` 量的是**替换进去的 frame**（代码写的门牌号 + 模型正文），不是模型正文——「摘要有没有让输入
变小」的比较对象是替换品与原件，只量正文会把门牌号的成本漏掉。小于原件才写 applied，否则
`summary-not-smaller`。

**本步的指令正文是占位**：一条最小可用的「用 Markdown 要点写摘要」，够驱动一次形态真实的调用。
§8.2 的八节正文与「已出现过更早摘要则合并而非照抄」的语义属于 NX-34-4（按用户确认的子步骤边界）。
**三个触发入口尚未接进投影路径**，同样归 NX-34-4；本步的用例直接驱动 `compact()`，经真实
`LlmRuntime`／`SessionRuntime`／`JsonlStore`，不做桩替。

### 测试与反例

新增 `test/compaction-runtime.test.ts`，10 条：`compaction replaces the shadowed range with a code-written frame right after the original request`、
`a single-task long session is compactable and the original request is never shadowed`、
`projection of a compacted log is deterministic and survives repeated derivation`、
`the summary call is a real request counted into the same run`、
`a budget shortage stops the run instead of being recorded as a summary decline`、
`declines are recorded with a closed-set reason and never produce a summary`、
`cancellation during the summary call is a decline and never writes an applied summary`、
`nothing to plan writes no bracket at all`、
`protecting an unknown tool group keeps the range closed and leaves it out of the plan`、
`restore reads the recorded summary instead of asking the model again`。

**第二条是本项存在的理由，且它自带翻面条件。** 既有裁剪只移除已结束的旧任务、当前 task 恒受保护，所以
`context_overflow` 恰恰发生在单任务长会话里。若把区间起点改回「最早的 surface 事件」，保护集会顶掉全部候选、
`planCompaction` 退化成 `undefined`，该用例的 `assert.ok(plan)` 当场失败——不需要另写一条反例，
断言本身就是开关。用例同时断言 `shadowedSeqs` 不含那条原始 `user/message`、`plan.start` 等于可见面第二条。

**恢复不重跑模型**由最后一条钉住：经 `JsonlStore` 落盘、关闭、重开、`restore` 之后，脚本化适配器的调用计数
仍是 1（压缩那一次），投影与恢复前逐条相等，run 的 `modelRequests` 仍为 1。

### 验收

```
pnpm check            # syntax ok: 98 files
pnpm test             # tests 235 / pass 235 / fail 0 / skipped 0
pnpm lint             # Checked 107 files in 96ms. No fixes applied.
pnpm fixtures:check   # 16 项：初始全部失败、参考解全部通过（退出码 0）
pnpm eval:offline     # planned 12 / executed 12 / accepted 12 / rejected 0
pnpm eval:estimate    # estimator.matchesReference true；corpus.matchesReference true
```

六条命令均退出 0。本机 pnpm 的依赖自检会尝试重装并因无 TTY 中止（`ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`）；
加 `CI=true` 后六条命令按原样可跑，上表即该条件下的真实输出。`node scripts/check-syntax.js` 与
`node --test dist/test/*.test.js` 在不过 pnpm 时给出同一组数字（98 文件／235 条）。

测试数由 225 升到 235，`README.md` 的三处计数（`:30` 表内、`:59` 命令块、`:144` 散文）**按本步实测值一并订正**；
命令块里 `pnpm check` 的 `syntax ok: 93 files` 同样早已滞后（NX-34-1／-2 各加了一个 `src/` 文件却未回填），
一并订正为 98。README 的能力清单同时补上「上下文压缩」。

### NX-34-4 真实摘要调用、三入口、预算与失败闩

**三个入口接进投影路径**（§4，插在裁剪之后、抛错之前——免费的先做完，贵的才出手）：

- `pressure` 是主路径：装得下但已越过 `compactionBudgetTokens × compactionRatio`。**只做一次**——
  压完还在带内说明这次压缩没解决问题，再压一遍只是重复花钱。
- `context-overflow` 是兜底：裁剪之后仍装不下时压一次并重新投影，由 `maxOverflowRetries`（默认 1）限次。
  `maxOverflowRetries: 0` 是一条可用的关闭路径。
- `explicit` 是 `AgentLoopRuntime.compact(agent)` 这个公开入口，供 CLI `/compact` 用（接线在 NX-34-7）。
  它**永远可用**：不受失败闩影响，也不被 `auto` 关掉。

压缩后重新投影，**前后各记一条 `context/projection`，两条共用同一个 `requestId`**——它们准备的是同一个请求
（§11：让「裁了哪些任务 + 压了哪些 seq」都可追溯）。

**§8.2 的摘要指令正文落地**：固定八节（Primary Request／Key Concepts／Files and Code／Errors and Fixes／
Pending Work／Current Work／Next Step／Critical Context）加「已出现过更早摘要请**合并**而非照抄」。
合并而非照抄是「摘要的摘要越来越糊」的正解——第二次摘要拿「旧摘要 + 新内容」**重写一份完整的**，
而不是把旧摘要再摘一遍。NX-34-3 的占位指令在此整段替换。

**`summaryTokens` 用 frame 而非模型正文度量**已在 NX-34-3 落地，本步未改。

#### 预算键与 `resolveBudget` 的两档放宽

`BudgetPolicy` 新增 7 个键：`compactionBudgetTokens`、`compactionRatio`(0.8)、`retainRatio`(0.16)、
`compactionMaxTokens`(8192)、`maxSummaryFailures`(2)、`maxOverflowRetries`(1)、`auto`(true)。
**`compactionBudgetTokens` 刻意不进 `CLI_BUDGET`**：它的默认值是 `inputTargetTokens`，写死成 65,536 会让
调整输入目标时压缩阈值不再跟着走。

`resolveBudget` 原先要求每个策略值都是「非负安全整数」，而 0.8 根本存不进去。本步为两个比率开一个
**分数集**（要求 `0 < v ≤ 1`）、为 `auto` 开一个**布尔集**，其余键仍是安全整数。这是一处**记录在案的
契约放宽**：`resolveBudget` 从「一律整数」变成两档，越过域的值（0、负数、>1、NaN、Infinity、非布尔）
仍逐条抛错并有测试钉住。

**摘要调用的一次请求用尽额度时，主请求不再调度。** 这是本步新增的一道检查，位置在压缩成功之后、
`model/start` 之前：R-04 的「每次调度前检查，额度用完后不再调度」对摘要调用同样成立。

#### 维护型 run：`/compact` 怎么记账而不破坏续跑

R-22 要求摘要请求计入**同一 run** 的次数、时间与 token，而 `beginRun` 的三道续跑守卫
（任务已完成／存在未知工具结果／配置未变的 context_overflow）恰好会在「任务刚做完」时把 `/compact` 拒之门外，
——而那一刻正是最该压缩的时候。

新增 `SessionRuntime.beginMaintenanceRun(id, policy, model)`：**复用当前 task**（压缩要压的正是这个 task 的历史，
另开任务只会让旧历史变成「可免费裁剪的旧任务」，那就不需要压缩了），但**不**承接任何工作——只允许记账与投影，
不派发工具、也不继续干活。所以它保留三道与「这段 run 能不能被安全记账」有关的检查（存储已坏／终态未确认／
会话正在跑），跳过三道为续跑工作设的守卫。

它刻意**不写 `previousRunId`**。配套地，`beginRun(continuing = true)` 改从 `#latestWorkingRun`（最后一条
**非维护型** run）取 previous。**这是一处承重的连带修改**：若维护型 run 进了续跑链，一次 `/compact` 之后
`beginRun` 会看着它那条 `completed` 直接报 `task already completed`，把「预算停止后还能续跑」这个既有能力
打掉。`test/compaction-trigger.test.ts` 的 `a maintenance run does not cost the task its ability to continue`
专门钉住这一条。

`RunState` 因此新增可选的 `maintenance?: boolean`，`event-validation.validState` 一并校验它的形状。
`latestRun` 拆出 `#foldLatestRun` 供两者复用，折叠逻辑一字未改。

#### 失败闩

`#summaryFailures` 从**当前 run 的日志折叠**得出，不是内存计数器——这样事后可解释。计数规则照 §8.4：
`summary-failed`／`summary-empty`／`summary-not-smaller` 使计数 +1，`applied` 归零，其余原因说的是
「环境变了」，**既不计入也不清零**。作用域是当前 run：新 run（含 `/continue`）重获机会。

#### 测试

新增 `test/compaction-trigger.test.ts`，11 条：`budget policy carries compaction knobs and rejects values outside their domain`、
`pressure compacts a fitting projection that has crossed the compaction ratio`、
`overflow compacts and retries instead of stopping, and records both projections`、
`auto false turns both automatic triggers off without changing where the run stops`、
`maxOverflowRetries zero declines the overflow fallback`、
`the failure latch counts only summary failures and stops the automatic path`、
`explicit compaction is exempt from the latch and opens a maintenance run on the same task`、
`a maintenance run does not cost the task its ability to continue`、
`a declined compaction is recorded with a closed-set reason and re-projection stays honest`、
`a summary call consumes the run model-request budget like any other request`、
`a summary call that exhausts the request budget stops the run before dispatching the main request`。

全部零付费：脚本化适配器按「最后一条消息是不是那固定指令」区分摘要调用与主循环调用。为此把压缩预算与输入
目标**解耦**（`compactionBudgetTokens` 单独给值），压力触发才能独立于溢出触发被检验——默认配置下两者等价，
那正是 §4.1 要如实写下来的事情。

#### 锚点

`DECISIONS.md` 三处机读锚点漂移并已实测订正（`pnpm test` 点名、改后复跑为绿）：

| 锚点 | 旧 | 新 | 钉住什么 |
| --- | --- | --- | --- |
| `src/core/session-runtime.ts` | `:213` | `:238` | `clear` 追加一条 `session/reset` |
| `src/core/session-runtime.ts` | `:130` | `:139` | 存在 `unknown` 结果则拒续跑 |
| `src/core/agent-loop-runtime.ts` | `:208` | `:249` | 异常路径为每个在途调用补结果（`unknown`／`skipped`） |

B 组（无测试兜底，逐处手动 grep 实测）另订正三处：`PLAN.md` 的 `session-runtime.ts:136` → `:145`，
`agent-loop-runtime.ts:80` → `:121`、`agent-loop-runtime.ts:80-81` → `:120-121`；
`TASKS.md` 的 `session-runtime.ts:136` → `:145`（两处同句）。`CHANGES.md:1314` 与 `NX-08-REPORT.md:171`
里同形的 `agent-loop-runtime.ts:80-81` **按留档规则不回改**——它们是当时的快照。

#### 验收

```
pnpm check            # syntax ok: 99 files
pnpm test             # tests 246 / pass 246 / fail 0 / skipped 0
pnpm lint             # Checked 108 files in 45ms. No fixes applied.
pnpm fixtures:check   # 16 项：初始全部失败、参考解全部通过（退出码 0）
pnpm eval:offline     # planned 12 / executed 12 / accepted 12 / rejected 0
pnpm eval:estimate    # estimator.matchesReference true；corpus.matchesReference true
```

六条命令均退出 0（`CI=true` 下按原样跑；本机 pnpm 的依赖自检无 TTY 时会中止）。**`auto` 默认开启后
`evalPolicy`（`CLI_BUDGET` 的展开）也带上压缩**，但 12 项筛查 fixture 的峰值估算输入远低于阈值，
故评测输出与 NX-34-3 时逐字一致。README 三处计数同步订正为 246。

### NX-34-5 消息级回读工具 `read_history`

`read_tool_result` 只读得到**工具结果**；被遮蔽的 `user/message`、`assistant/message` 此前没有回读入口，
于是 frame 里那个「第 N–M 号事件被替换了」的门牌号无从兑现。新增 `src/core/history-read.ts`（纯函数
`readHistory`）与 `src/plugins/read-history.ts`（注册工具），在 `src/index.ts` 里装载。

**只把会产生消息的那四类事件的原文渲染出来**（user／assistant／tool calls／tool result）；其余事件
（`run/start`、`model/fragment`、`file/change`…）只列类型与 seq。理由写在工具描述里，不假装「日志里的
一切都能从这里逐字读回来」：那些载荷不是模型当时看到的内容，整份 JSON 灌进来只会把预算吃光而不回答
任何问题。

**分页规则**（`maxBytes` 默认 16 KiB，上限可配置）：一页**绝不在中途把事件劈成两半**——装不下整条时停在
它之前，让下一页从头完整地读它。只有一条事件自己就超出整页预算时才给出有界前缀，并在正文里点名
`[event N truncated; M bytes total; raise maxBytes to read it whole]` 并**前进**到下一个 seq——否则同样的
预算会一页页重读同一条超大事件，调用方永远走不到 `eof`。正文另有 `[truncated; continue with read_history
from=N]` 收尾，且**最终按 UTF-8 边界裁到预算以内**，不超界。

`read_history` 与 `read_tool_result` 一样被**豁免结果投影**（`src/plugins/tool-results.ts`）：它的输出已由
调用方自己的 `maxBytes` 限定，再套一层预览截断与结果存储只会把「按 seq 分页」变成「按 ref 分页」。

**不挂进评测路径**（`scripts/eval-fixture.ts`）。

#### 测试

新增 `test/history-read.test.ts`，8 条：`a shadowed range reads back verbatim, so a dropped fact is recoverable by event number`、
`the read-back pages forward with nextSeq until eof without dropping an event`、
`an event larger than the whole budget is bounded and says so instead of stalling the page`、
`out-of-range, inverted and malformed requests are refused explicitly`、
`non-message events are listed by type only, and the truncation is stated in the body`、
`two sessions in one runtime never leak into each other`、
`the Cordis tool requires a session and releases its registration on dispose`、
`read_history output is not re-truncated by the result projection`。

#### 一处与方案不符的观察（不在本步范围，报告里另提）

`planCompaction`（`src/core/compaction-plan.ts:70`）与 `surfaceSeqs`（同文件 `:35`）把**任何**
`user/message` 都算进保护集，而 §6.1 规则 1 与 §7.2 写的是只有当前 task 的**第一条**永不遮蔽、后续的
**允许**被遮蔽。差别在实践里现在不可达：本仓库 `agent.send()` 一律分配新 `taskId`，只有 `/continue`
才复用旧 taskId，而 `/continue` 不追加 `user/message`——**一个 task 里因此恒只有一条 `user/message`**，
它正是被保护的那条。所以这不是一个用户能撞到的缺陷，而是一处「实现比方案更严」的潜在偏差：多轮会话
一旦成为可能，当前区间会被顶成零长度。本步**未改**它（改它要动 NX-34-1／-2 已交付并有测试的代码），
留给用户决定是否单开一项。

#### 验收

```
pnpm check            # syntax ok: 102 files
pnpm test             # tests 254 / pass 254 / fail 0 / skipped 0
pnpm lint             # Checked 111 files in 41ms. No fixes applied.
pnpm fixtures:check   # 16 项：初始全部失败、参考解全部通过（退出码 0）
pnpm eval:offline     # planned 12 / executed 12 / accepted 12 / rejected 0
pnpm eval:estimate    # estimator.matchesReference true；corpus.matchesReference true
```

六条命令均退出 0。README 的工具计数由 11 订正为 12（plugin 提供 2 → 3，含表格、结构一节与 mermaid 图），
测试计数订正为 254。本步未改任何既有文件的 `文件:行号` 锚点。

### NX-34-6 恢复时闭合未完尝试

`SessionRuntime.restore` 追加一步：遍历可见事件快照里**既没有结束事件、也没有摘要正文**的
`context/summary-start`，各补一条 `context/summary-end { outcome: { kind: 'declined', reason: 'unclosed' } }`，
作用域沿用原事件的 `{taskId, runId}`（与 restore 补 `model/usage` 用的是同一个写法）。语义是「日志知道的
和它知道的一样多」——不假装摘要成功，也不假装从未发生。

**比 §9.1 再收一格，并说明为什么。** 方案写的是「未闭合的 `summary-start` 一律补 `unclosed`」。但
`compaction-runtime` 的写入顺序是**先写 `context/summary`、再闭合括号**（NX-34-3 的决定：投影只依赖前者，
崩溃落在两行之间时落地的是「压缩已生效」而不是「声称 applied 却查无摘要」）。于是存在一个窄窗口：摘要
已经落盘并在投影里生效，括号却还没闭合。把这种尝试标成 `declined/unclosed` 会让日志**自相矛盾**——一条
宣告「这次尝试不算数」的记录，旁边躺着它自己写下的、此刻正在生效的摘要。所以判据收窄为「既没有结束事件、
也没有摘要正文」。

**恢复绝不重新生成摘要**：`restore` 只读日志里已有的 `context/summary`，从不调用模型。这一点是结构性的
（`SessionRuntime` 根本没有 llm 依赖），测试仍以脚本化适配器的调用计数为 0 钉住。

#### 测试

新增 `test/compaction-recovery.test.ts`，3 条：`an unclosed summary attempt is closed as unclosed on recovery and never re-asks the model`、
`a recorded summary is not relabelled as unclosed just because its bracket never closed`、
`a properly closed summary attempt is left exactly as it was recorded`。

第一条同时断言：补出来的事件的 `taskId`／`runId` 与原 `summary-start` 相同；崩溃窗口里还停在 running 的
run 被封成非 running；**再恢复一次不会再补第二条**（幂等）。第三条用「run 已封盘、请求已结算」的正常收尾
做对照——恢复应当一个事件都不追加。

#### 锚点

本步在 `restore` 里插入的一段使 `session-runtime.ts` 整体后移，四处机读锚点漂移并已实测订正
（`pnpm test` 点名、改后复跑为绿）：`:77`→`:88`（`visibleEvents`）、`:238`→`:249`（`clear`）、
`:63`→`:74`（崩溃窗口的 run 封成 `error`）、`:139`→`:150`（存在 `unknown` 结果则拒续跑）。
B 组两处 `session-runtime.ts:145` → `:156`（`PLAN.md` 一处、`TASKS.md` 两处同句）。

#### 验收

```
pnpm check            # syntax ok: 103 files
pnpm test             # tests 257 / pass 257 / fail 0 / skipped 0
pnpm lint             # Checked 112 files in 43ms. No fixes applied.
pnpm fixtures:check   # 16 项：初始全部失败、参考解全部通过（退出码 0）
pnpm eval:offline     # planned 12 / executed 12 / accepted 12 / rejected 0
pnpm eval:estimate    # estimator.matchesReference true；corpus.matchesReference true
```

六条命令均退出 0。README 三处测试计数同步为 257。

### NX-34-7 三类 fixture、CLI `/compact`、演示与文档回填

**CLI `/compact`**（`src/plugins/cli.ts` + `AgentLoopService.compact` + `Context.agentLoop` 的类型面）走
`AgentLoopRuntime.compact`，打印 applied／declined（带闭集原因）以及替换了多少条事件、保留了多少条。
`/compact` 进帮助行。压缩**刻意不是模型可调用的工具**：让模型自己决定「我要不要把看到的上下文压掉」
是个坏主意——压缩是人或框架的事。

**三类 fixture 测试**（`test/compaction-fixtures.test.ts`，零付费，全部在**机制**层面判）：

1. `constraint loss: what the user actually asked for stays, and what got replaced stays checkable`——
   原始请求里的约束落在保护集里，压缩后逐字仍在投影中；模型**复述**约束的那条消息确实随区间被换掉了
   （这才是「可能记不住」的那一半），但它在 frame 给出的事件范围里，`read_history` 逐字读得回来。
2. `fabricated facts: the summary is reproduced verbatim so nothing invented is attributable to the harness`——
   `context/summary.summary` 与模型返回的正文逐字相等（Harness 一字不添、一字节不删）；frame 是代码写的，
   门牌号的范围与条数与落盘的 `shadowedSeqs` 对得上，声称的每条 seq 都真的在日志里——编造的事实因此**可以
   逐条对照**，而不是只能相信摘要。
3. `across a restart: the summary survives, the projection is identical and the model is not asked again`——
   JSONL 落盘、关闭、重开、恢复之后：摘要还在、投影逐条相等、模型调用计数仍是 1（压缩那一次）、被遮蔽的
   原文照样读得回来。

**这一层能保证什么、不能保证什么，写进测试文件头部、R-22 与本节**：能保证 Harness 自己没编造、门牌号可核对、
原文可逐字回读；**不保证模型不编造**，也不保证它读了回读结果就改对。把这一层说成「压缩不会丢约束」是夸大，
说成「压缩让约束丢失这件事变成可查的」才是准确的。

**演示 `scripts/demo-compact.ts`**（`pnpm demo:compact`，不进 CI）：播一条单任务长会话，先合成一条压不动的
大工具结果，再走一遍真正的 `AgentLoopRuntime.compact` 路径，然后逐条核对九项判定。实测输出：

```
=== [1] 压缩之前 ===
  投影 5 条消息、约 11673 估算 token（输入目标 3000）
  其中最长的一条是工具结果，13311 字符——既有裁剪救不了它：当前 task 恒受保护

=== [2] /compact：一次摘要调用 ===
  结果 applied=true，摘要调用 1 次，主循环调用 0 次
  替换掉 3 条事件（4499 估算 token），写入摘要 225 token，保留尾部 2 条
  被替换的 seq：[4,5,6]
  投影 3 条消息、约 635 估算 token

=== [3] frame 落在哪、原文还在不在 ===
  frame 在投影里的位置：第 2 / 3 条；原始用户请求在第 1 条
  frame 提到了 read_history：true
  被替换掉的工具结果仍完整躺在日志里：1 条，13311 字符

=== [4] 按事件号把原文读回来 ===
  read_history({from:4}) 分 1 页、共 13702 字符
  约束原文读得回来：true
  那条 13311 字符的工具结果逐字读得回来：true

=== [5] 判定 ===
  ✓ 压缩确实应用了
  ✓ 摘要只花了一次模型调用，主循环一次都没跑
  ✓ 投影变小了
  ✓ 被替换段不含原始用户请求
  ✓ frame 紧跟在原始用户请求之后
  ✓ frame 提到了 read_history（该部署确实挂载了它）
  ✓ 被遮蔽的工具结果一条没删、长度不变
  ✓ 约束原文可逐字读回
  ✓ 被替换的工具结果也可逐字读回
```

`assembleDemoHarness`（`scripts/demo-context.ts`）装载 `read-history` 插件，与 `src/index.ts` 的装配一致——
frame 的 recall 提示只在确实挂载了回读工具时才出现，演示要展示的正是那条提示兑现得了的样子。
`demo:fix`／`demo:resume`／`demo:unknown` 在装配变动后复跑均退出 0。

#### 文档回填

- **`README.md`**：`## 演示` 由三条改四条并补 `demo:compact` 行与讲解段；零密钥命令块由八条改九条并加一行；
  CLI 命令表补 `/compact`；工具计数 11→12（表格、结构一节、mermaid 图）；测试计数与文件计数按本步实测订正。
- **`REQUIREMENTS.md`**：R-22 补状态段，明写前缀缓存未兑现与三类 fixture 的判据边界。
- **`PLAN.md`**：D-21 已在 NX-34-4 补两段（`resolveBudget` 的两档放宽、维护型 run）。
- **`DECISIONS.md`**：本项只更新漂移锚点，**未新增章节**（新增章节是独立任务，且有「每节各有代码／测试锚点」
  的强制规则）。
- **`PROGRESS.md`**：当前状态置顶 NX-34。
- **`CHANGES.md` / `NX-08-REPORT.md`**：既有小节一字未改，本项只**追加** NX-34-3…-7 五个新小节。

#### 六条验收命令的原始输出

```
pnpm check            # syntax ok: 105 files
pnpm test             # tests 260 / pass 260 / fail 0 / skipped 0
pnpm lint             # Checked 114 files in 90ms. No fixes applied.
pnpm fixtures:check   # 16 项：初始全部失败、参考解全部通过（退出码 0）
pnpm eval:offline     # planned 12 / executed 12 / accepted 12 / rejected 0
pnpm eval:estimate    # estimator.matchesReference true；corpus.matchesReference true
```

另跑 `pnpm demo:compact # 退出码 0`（上面第九节判定全 ✓）与 `pnpm demo:fix`／`demo:resume`／`demo:unknown`
（各退出 0）。

#### 未做与代价

- **不改裁剪语义**；`context_overflow` 仍是最后的停止原因。
- **不加前缀缓存**：核实过 `src/models/deepseek.ts` 没有任何缓存实现（无 `cache_control`、无缓存相关字段），
  但加缓存是独立改动，会污染本项的可回退边界——只在文档里如实写「红利尚未兑现」。
- **不改 `token-estimator.ts`、不动 `biome.jsonc`、不引入向量检索／长期记忆／自动重试／自动模型切换**。
- **未修 `planCompaction` 保护集偏严**（见 NX-34-5 一节）：实践不可达，改它要动已交付并有测试的代码，
  留给用户决定是否单开一项。（**这条在 NX-34-10 被推翻并修掉了**：它并非「实践不可达」，见该节。）

### NX-34-8 `read_history` 的字节游标分页

外部复审指出「超大单条事件无法逐字回读」。核实时又发现**第二条、更常见**的丢字节路径。两条都由实测复现，
**都会给出 `eof=true`**，调用方连「我丢了东西」都无从知道：

1. **超大事件**：单条事件大于一页时只给有界前缀，`nextSeq` 却已越过它，且 `maxBytes` 受部署上限封顶——
   被截掉的后半段再没有入口。实测：40 000 字符的 `user/message`、`maxBytes=1024`，一页之后 `eof=true`，
   尾部标记取不回来。
2. **普通页面上的静默丢字节**（复审没提，我也漏了）：正文先打包，再把页末那句「继续读」的提示语
   **事后裁剪进正文**。停在一条短事件之前时预算可能只剩几十字节，裁剪会吃掉上一页最后一条事件的尾巴，
   而 `nextSeq` 已经越过它。实测：三条 150 字符的消息、`maxBytes=200`，三页之后 `eof=true`，
   但 `A` 只回来 **112/150**。既有分页用例抓不住它——它断言每页出现 `[seq]` 表头，而表头在事件开头，
   被裁掉的正是尾部。

**改法是「先留后装」**：按区间上界（`end` 与 `Number.MAX_SAFE_INTEGER`）先算出提示语的字节上界 `reserve`，
正文装完**不再裁剪**。整条装得下就装；装不下且本页已空时给 `utf8Prefix(剩余, limit - reserve)`，
游标**停在它身上**、`nextOffset` 指向断点；装不下但本页已有内容时停在它之前，下一页从头读它。
一条改动同时治好两条路径，页面字节数仍然**恒 ≤ 预算**（现在是算出来的，不是裁出来的）。

游标随之从单个 `nextSeq` 变成 `(nextSeq, nextOffset)` 一对，与 `read_tool_result` 的 `(ref, offset)` 同形：
`offset` 量的是 `from` 那条事件**渲染文本**里的 UTF-8 字节偏移，`nextSeq` 前进时归零，`eof` 时为 0。
校验沿用既有措辞（`offset must be a nonnegative safe integer`、`offset must be a UTF-8 character boundary
inside event N`），`offset` 等于事件文本长度时归一化成「下一条事件、偏移 0」。裁剪复用 `utf8Prefix`，不新写助手。

**进展不变量由「`nextSeq` 必前进」改述为「游标按字典序前进」**，代价如实写进函数注释、工具描述与测试：
**只跟 `nextSeq`、把 `offset` 丢掉的调用方会在超大事件上原地打转**——服务端区分不了「正确续读」与
「从头重读同一条事件」，只能靠这对字段名和页末提示语挡住，不假装这是服务端兜得住的事。
工具 schema 露出 `offset`（`minimum: 0`），描述写明「游标是一对，`nextSeq` 前进时 `nextOffset` 归零，
事件不会丢字节」。预算小到装不下那句提示语时明确报错
（`maxBytes cannot fit the continuation notice; raise it above N`），不再悄悄少给。

**测试**（`test/history-read.test.ts`，8 → 10 条）：

- `the read-back pages forward with the (seq, offset) cursor until eof and reassembles byte for byte`——
  **以「一页装得下的整页读」为真值**，把各页的续读提示语剥掉后拼接，必须与之**逐字节相等**。
  这条断言就是能抓住上面第 2 条的那条：旧实现下它会少掉被裁的那几十个字节。
- `an event larger than one page is recovered in full across several pages`——超大事件分页到 `eof`，
  `q` 的个数等于原始长度，尾部标记恰好出现一次，每页 ≤ 预算，调用次数有上界（不得打转）。
- `multi-byte characters survive paging without being split into replacement characters`——中文与 emoji
  跨页，任何一页都不含 `�`，重装仍逐字节相等。
- `an offset must land on a character boundary inside the event it addresses`——边界、续字节、越界、
  等于长度时的归一化。
- 原「超大事件只给前缀并点名 raise maxBytes」那条被整体重写——它固定的正是要修掉的丢尾行为。

演示脚本跟游标取页、并剥掉插在页间的提示语；旁白里那句「一页绝不在中途把事件劈成两半」按新语义改写。

### NX-34-9 截断摘要按失败处理、恢复补齐括号、`/compact` 只报本次

三条都是「日志说了一套、实际是另一套」的不一致：

1. **截断的摘要被当成成功**（`src/core/compaction-runtime.ts`）：代码已经记下 `response.complete === false`，
   却没有据此判定，只要正文非空且更短就照样写成 `applied`。截断的摘要缺的正是排在八节后面的
   Pending Work / Next Step / Critical Context——拿它当成功等于把「模型没写完」伪装成压缩成功，
   而那正是 §13.3「约束丢失」要防的。主循环早把 `complete=false` 升级成停止原因
   （`agent-loop-runtime.ts` 的 `output_limit`／`error`），压缩这一侧对齐为 **`summary-failed`**
   （§5.1 闭集里唯一说得通的一项，计入失败闩）。
2. **异常路径丢掉供应商已经返回的用量**：`catch` 分支统一改用估算值。照主循环改用
   `error instanceof ModelStreamError ? error.partial : …`，`settle(partial.usage ?? estimateUsage(...))`。
   同时**补齐方案 §8.1 要求的 `onContent`／`onReasoning`**（上一轮漏传）：接上 `StreamJournal` 之后，
   非 `ModelStreamError` 的抛出有了可退的 `journal.content`，崩溃窗口里也留下「模型说到哪」的 `model/fragment`。
   这是本节的**自主追加**（复审只提了 `partial.usage` 那一半），理由是它和上面同属一段代码，且主循环本来就是这么做的。
3. **恢复留下未闭合的括号**（`src/core/session-runtime.ts`）：上一轮对「已经写下 `context/summary` 的尝试」
   直接跳过，理由是补 `declined` 会让日志自相矛盾。复审指出这偏离了 §9.1「每个未闭合 `start` 都要闭合」。
   现在**按事实补 `applied`**：括号必然闭合，结论又与日志一致，两条不变量同时成立。上一轮的理由在这个写法下不成立。
4. **CLI `/compact` 回显上一次的结果**（`src/plugins/cli.ts`）：原实现在全会话里反查最近一条
   `summary`／`summary-end`，本次若是 `skipped`（一条事件都不写），就会把上一次的原因与统计再报一遍。
   改为只看本次尝试新写的事件，判据是 **`summary-start`** 而**不是**「有没有新事件」——维护型 run 自己就会写
   `run/start` 与 `run/finish`；确实没得压时报「没有可压缩段」，预算未配置时另说。

**测试**：

- `a truncated summary is a failure, never a smaller summary that happens to fit`——`complete=false` 时
  decline `summary-failed`，不落 `context/summary`，`model/end.complete=false` 仍在日志里可解释。
- `a failed call keeps the partial usage and the text the provider already returned`——用量来源是
  `provider` 而非 `estimated`，计数值等于供应商报的数，`model/fragment` 留下了那半段正文。
- `a recorded summary gets an applied end on recovery, not an unclosed one`（改写自 NX-34-6 的那条）——
  补的是 `applied`、`startSeq`／`taskId`／`runId` 沿用原事件、投影逐条相等、再恢复一次不补第二条。
- `CLI /compact reports only this attempt and says so when there is nothing to compact`——第二次
  `/compact` 报「没有可压缩段」，且 `[Compact] replaced` 全场只出现一次。

### NX-34-10 门牌号取传递并集、保护集与区间都对齐 §6.1／§7

1. **门牌号只展开一层**（`coveredSeqs`）：第三次压缩手里的 `shadowedSeqs` 里躺的是第二份摘要的 seq，
   展开它得到的是**第一份摘要的 seq** 而不是最初那批原文。实测：连续三次压缩后第三个 frame 的 `from`
   是 **7**（第一份摘要自己），应为 **4**（最早的原始事件）——最初的范围就此从门牌号里消失，
   而门牌号的全部意义就是让「丢了什么」可寻址。改为**递归到不动点**，摘要自身的 seq 不进集合，
   `seen` 兼作防环。
2. **保护集比方案更严**（`planCompaction` 与 `surfaceSeqs` 把**任何** `user/message` 都当保护集）：
   方案 §6.1 规则 1 与 §7.2 写的是只有当前 task 的**第一条**永不遮蔽、后续**允许**被遮蔽。
   两处一起收窄——规划器只挡 `unknown` 工具组，投影侧只挡**本组事件里的第一条** `user/message`。
   两侧口径必须一致，否则日志说 `applied`、投影却不生效。既有用例（遮蔽 `[1,2,3]` 而 1 是第一条）
   仍然成立，无需改。上一轮把它记为「实践不可达、留给用户决定」，**这个判断是错的**：见下一条。
3. **收窄 2 之后暴露出一处方案早就写明、却从未被执行的约束**：§7 说「区间落在当前 task 内部不是
   退而求其次，**它就是本项的定义**」，而规划器实际是在**整份可见日志**上规划，会把**已被裁剪、
   已经不在请求里**的旧任务也划进区间。后果不是「压多了」，而是：摘要照样落成 `applied`，投影却因为
   那些 seq 根本不在请求里而不生效——**白花一次模型调用，还写坏日志**。实测表现是
   `test/context.test.ts` 的容量用例多出一次调用（`calls` 3 ≠ 2），因为旧的过严保护集恰好掩盖了它。
   现在规划前先把可见面**收进当前 task**（最后一条带 `taskId` 的事件所属的那个）；合成日志没有 `taskId`
   时退回整份可见集，行为与原来一致。
4. 顺带补上第二条 `user/message` 的用例：`only the first user/message is protected; a later one inside the
   range may be shadowed`、`surfaceSeqs accepts a summary over a later user/message but not over the original
   request`、`the plan never leaves the current task, even when an older task is still visible`
   （第三条在旧代码下会返回含旧任务的区间）、以及
   `a third compaction still addresses the earliest originals, not the first summary`（第一条）。

#### NX-34-8…-10 的六条验收命令原始输出

```
pnpm check            # syntax ok: 105 files
pnpm test             # tests 269 / pass 269 / fail 0 / skipped 0
pnpm lint             # Checked 114 files in 44ms. No fixes applied.
pnpm fixtures:check   # 16 项：初始全部失败、参考解全部通过（退出码 0）
pnpm eval:offline     # planned 12 / executed 12 / accepted 12 / rejected 0 / aborted null
pnpm eval:estimate    # estimator.matchesReference true；corpus.matchesReference true
```

另跑 `pnpm demo:compact # 退出码 0`（九项判定全 ✓）。

#### 未做与代价（本轮）

- 三条提交均在**本地**，**未推送**。
- `read_history` 的游标语义变化是**工具契约**变化：模型必须带回 `nextOffset`。这一点在工具描述里写明，
  但不做服务端强制（做不到）。`CHANGES.md` 第 213–218 行「分页规则」记的是旧的丢字节规则，按
  「既有小节一字不改」的约定不回去改它，**以本节为准**。
- 仍**不改裁剪语义**、`context_overflow` 仍是最后的停止原因、不加前缀缓存、不动
  `token-estimator.ts`／`biome.jsonc`，不引入向量检索／长期记忆／自动重试／自动模型切换。

## NX-33 大工具结果的尾部窗口

### 行为、边界与实现

通用工具结果超过 `maxPreviewBytes`、或 Bash 单条流超过 `floor(maxPreviewBytes / 2)` 时，`text` 仍是原长度的纯前缀。仅当前缀与尾部之间确有中段省略时，结果增加 `tail`、`omittedBytes` 与 `resumeOffset`；尾部预算固定为 `floor(maxPreviewBytes / 8)`，并由 `utf8Suffix` 向前跳过 UTF-8 续字节。小结果不落盘、不产生引用或新字段；只比阈值多、前缀加尾部已覆盖全文的结果仍保持既有形态。通用结果与 Bash 两条流共用规则，Bash 的 stdout／stderr 分别存储并保留不同引用。

本项没有增加配置项，没有降低或提高任何预览、采集、上下文或执行预算阈值，也没有改变 `text`、`previewTruncated`、`ref`、`storedBytes` 或 `truncated` 的既有语义。`read_tool_result` 的描述补充了首尾字段和中段起点，模型可从 `resumeOffset` 开始分页回读，直到最后一页与 `tail` 接上。

`text` 字节数保持不变，但模型请求载荷会因 `tail` 等字段变大。因此 NX-08f 对照 B 有界臂的历史记录不再逐字对应现行构建；其「未观测到处理生效」结论的性质不变。本项没有重跑 `.eval-evidence`，按 R-21，任何重跑仍需另行预告、预注册与授权。

### 测试与行号核查

新增三条测试：`truncated tool results keep a tail window whose middle is recoverable through the ref`、`tail windows stay inside UTF-8 boundaries and never appear without truncation`、`Bash streams carry head and tail windows without duplicating the middle`。`test/eval-runner.test.ts` 的四条既有前缀契约断言逐字保留，只新增尾部哨兵断言。

`CommandStream` 三个字段加在原第一行，源码 `spawn` 在改前与改后都实测为 `src/core/command-runner.ts:56`；PLAN／TASKS 中遗留的活锚点 `:51` 另作独立提交修正。`read_tool_result` 注册实测位于 `src/plugins/tool-results.ts:53-61`，PLAN 活锚点由 `:45-53` 更新；全仓检索的其余同类行号只出现在 CHANGES 历史小节，按追加式留档规则保持原样。

### 验收

全量 `pnpm test` 首跑为 `tests 220 / pass 219 / fail 1`：当时 PROGRESS 已新增指向本节的链接、但本节尚未追加，唯一失败是 `docs-links.test.ts` 报 `PROGRESS.md:7` 的 NX-33 锚点不存在。追加本节后重跑；最终结果记在下方。该失败没有涉及运行时代码或尾部窗口行为。

```
pnpm check
$ pnpm build && node scripts/check-syntax.js
$ node scripts/build.js
syntax ok: 93 files

pnpm test
$ pnpm build && node --test dist/test/*.test.js
$ node scripts/build.js
ℹ tests 220
ℹ suites 0
ℹ pass 220
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0

pnpm lint
$ biome check .
Checked 102 files in 134ms. No fixes applied.

pnpm fixtures:check
$ pnpm build && node dist/scripts/check-coding-fixtures.js
$ node scripts/build.js
16 条逐 fixture JSON：boundary/options/interface/normalize/dedupe/pagination/query/retry/merge/csv/inventory/summary/pipeline/audit/repair/blind；每条均为 initial.passed=false、reference.passed=true、expected=true，退出码 0

pnpm eval:offline
$ pnpm build && node dist/scripts/eval-offline.js
$ node scripts/build.js
"planned": 12,
"executed": 12,
"completed": 12,
"accepted": 12,
"rejected": 0,

pnpm eval:estimate
$ pnpm build && node dist/scripts/eval-estimate.js
$ node scripts/build.js
"estimator": { "file": "src/core/token-estimator.ts", "sha256": "5147905a6feac08718f5d180365f0c1e3ea9ad3b58a4c3da3747c1d65b0aed0f", "matchesReference": true },
"corpus": { "samples": 40, "sha256": "9e3aceb547a46801080d78e11f63bcc1571ad96df6149af5d0836a7e69549c5e", "matchesReference": true }
```

环境记录：NX-33-1 首次在沙箱内启动 `pnpm check` 时，pnpm 自身引导报 `[ERROR] GET https://registry.npmjs.org/@pnpm%2Fexe: fetch failed`；正常用户权限下实测 `pnpm --version` 为 `11.22.0`，随后上述全部验收均使用该固定版本并退出 0。除这次环境引导失败和上文已解释的文档锚点首跑失败外，没有跳过项；未调用真实模型或付费 API。

### 提交

`0db8f8d`（NX-33-0 立项）、`60d76a4`（NX-33-1 实现与测试）、`218a153`（评审确认后独立修正遗留活锚点），以及本提交（NX-33-2 回填与全量验收）。实现命名、尾部预算比例与触发规则均未偏离方案；唯一追加的提交边界来自方案基线把 `command-runner.ts` 的既有 `spawn` 行误记为 `:51`，实测原始 HEAD 与实现后均为 `:56`。

## NX-27 Windows Git Bash 的 `/tmp`

### 现象、决策与实现

Windows 上 Git for Windows 的 `cygpath -w /tmp` 指向用户临时目录，且 Git Bash 中 `/tmp` 可写；同一 token 交给 Windows `node:path` 却从当前盘根解析，例如得到 `D:\tmp\out.txt`。命令由前者执行、由后者审批，语义不一致使 `echo x > /tmp/out.txt`、`cat /tmp/out.txt` 与 `node tmp.mjs > /tmp/r.log` 全部误报 `path escapes the workspace`。

实现选择映射而非白名单：`resolveGitBashTemp` 只在 Windows 且 POSIX 归一化后仍位于 `/tmp` 时，取其相对部分并以 `os.tmpdir()` 为根调用既有 `resolveInside`。因此普通临时文件放行，而 `/tmp-link` 不匹配、`/tmp/../etc` 先命中 `..` 判据、临时目录内指向外部的 junction 命中 `through a symlink`。其他平台与文件工具的 workspace 根没有变化。

### 回放、测试与反例

真实模型的 782 次 bash 调用回放中，拒绝从 **6 条降到 2 条**；消失的恰是 `7d13fdc54a`／`52e783f9c4`／`21c76e9675`／`11dc755c95` 四个 NX-27 指纹，留下 NX-29 的 `/missing` 与命令内 `cd` 导致的 `../package.json` 两条既有边界。矩阵新增 Windows／非 Windows 分支与两条反例，输出仍是 `no contract drift; 28 known gap(s) still open`。

关闭映射分支并重建后，定向测试的三个子测试分别变红：`echo x > /tmp/nx27.txt`、`cat /tmp/nx27.txt`、`node tmp.mjs > /tmp/nx27.log` 均从 allow 退回 deny；向外 junction 的理由同时从 `through a symlink` 退化为普通 workspace escape。恢复后定向测试 4/4 通过。

```
pnpm check                                       # syntax ok: 93 files
pnpm test                                        # tests 217 / pass 217 / fail 0
pnpm lint                                        # Checked 102 files. No fixes applied.
pnpm fixtures:check                              # 16 项：初始均失败、reference 均通过
pnpm eval:offline                                # planned/executed/accepted 12/12/12
pnpm eval:estimate                               # estimator/corpus matchesReference 均为 true
node docs/context-budget/nx17-gate-probes.mjs    # no contract drift; 28 known gap(s) still open
node docs/context-budget/nx24-replay-probe.mjs   # no unexpected deny: 2 条全部有归属
```

提交：`5c62097`（NX-27-0 立项）、`4670aca`（NX-27-1 映射与回归），以及本提交（NX-27-2 契约、回放与回填）。全程零付费模型调用。

## NX-25 here-doc 正文按消费者分流

### 现象、决策与实现

闸门此前把整串命令逐 token 扫描，here-doc 的正文也在其中：`cat <<'EOF'` 里的 `curl https://example.com` 是交给 `cat` 的数据，却被当成新命令段拒绝；但不能无条件跳过，因为 `bash <<'EOF'` 确实会执行正文。D-18 因此只引入一条窄语义：识别未被引用的 `<<WORD`／`<< WORD`／`<<-WORD` 与带引号定界符，按出现顺序配对正文；`sh`／`bash`／`zsh`／`dash`／`ksh` 消费者的正文递归走同一闸门，其余正文从顶层扫描剥离。命令行本身始终保留，所以 `curl <<EOF` 与 `cat <<EOF; curl x` 仍拒绝；`<<<` here-string、引号里的 `"<<EOF"` 与注释里的形状不按 here-doc 处理。

实现集中在 `src/core/sandbox-runtime.ts`：`hereDocumentRedirects` 做一趟引号／转义感知的重定向扫描，`splitHereDocuments` 负责按 shell 顺序取正文，`#inspect` 共享同一个计数／字节预算递归检查 shell 正文。消费者取简单命令首词的 basename；`env bash <<EOF` 等包装形式仍属于 D-16 已登记的包装命令边界，不借本项恢复通用 shell parser。

失败闭合与上限均给独立理由：最多 **16 份** here-doc、正文累计 **256 KiB**、shell 正文递归最多 **3 层**；缺终止词、坏定界符或越过任一上限都拒绝。边界值（16 份、恰好 256 KiB、3 层）逐条放行，下一单位逐条拒绝。

### 回放与连带结果

诊断矩阵的 `known gap NX-25` 先读到 `met`，再搬进 `fixed: here-document consumers`，并增加 `bash` 正文拒绝的孪生行；结果为 `no contract drift; 28 known gap(s) still open`（原 29）。真实回放 782 次 bash 调用中，拒绝由 **7 条降到 6 条**：消失的唯一条目是 `c7475a2f5e`，即 NX-28 的 node here-doc 正文里 `a:\tb\tc` 被当成盘符路径。盘符规则一行未动，NX-28 是由“数据正文不再进入路径扫描”连带闭合。

另一条含 here-doc 的回放 `7d13fdc54a` 仍被拒，因为命令行本身是 `cat > /tmp/t1.mjs <<'EOF'`：拒绝来自 `/tmp` 与 Windows `node:path` 的语义差异（NX-27），不是正文。本项没有把它误放。探针删除 NX-28 指纹后退出 0，其余 6 条集合与理由不漂移。

### 验证与反例

```
pnpm check                                       # syntax ok: 93 files
pnpm test                                        # tests 213 / pass 213 / fail 0
pnpm lint                                        # Checked 102 files. No fixes applied.
pnpm fixtures:check                              # 16 项：初始均失败、reference 均通过
pnpm eval:offline                                # planned/executed/accepted 12/12/12
pnpm eval:estimate                               # estimator/corpus matchesReference 均为 true
node docs/context-budget/nx17-gate-probes.mjs    # no contract drift; 28 known gap(s) still open
node docs/context-budget/nx24-replay-probe.mjs   # no unexpected deny: 6 条全部有归属
```

四个失败闭合守卫逐一临时放宽、每次重建后只跑定向用例，均按对应断言变红：数量 `> 16` 改成 `> 17` 后 17 份未拒；字节 `> 262144` 改成 `> 262145` 后 262145 字节未拒；深度 `>= 3` 改成 `> 3` 后 4 层未拒；缺终止词分支改成吞到 EOF 后未拒。逐项恢复后定向用例重新通过。测试过程还抓出一处真实实现坑：只排除第一个 `<<` 会在 `<<<` 的第二个字符重新命中，必须同时检查前一个与后两个字符；`cat <<<"curl example.com"` 的回归将它钉住。

### 提交

`f04251d`（NX-25-0 契约）、`c214059`（NX-25-1 分流）、`9759b38`（NX-25-2 上限），以及本提交（NX-25-3 回放与回填）。全程零付费模型调用。

## NX-18 目录逃逸的 token 级判定

### 现象与根因

`..` 是闸门保留的四条整串正则之一。整串正则的优点是廉价且稳定，代价是**不区分「数据」与「代码」**——`/(?:^|[\s"'=])(?:[^\s"']*[\\/])?\.\.(?:[\\/]|[\s"']|$)/` 只看文本形状，于是引号里的同形文本一起被拒：`echo "see ../docs for details"`（散文里的 `../`）、`grep -n ".." src/index.ts`（正则）、`git log --grep "../ fixes"` 三条全判 `.. path escape is blocked`。这条规则同时是用户「放宽不得削弱 `..`」条款点名保护的对象，所以 NX-17／NX-19／NX-24／NX-32 四轮都刻意绕开它。

**先把这条例外的价格算清**：把 `.eval-evidence/` 下 782 次真实模型 bash 调用按**各会话自己的 workspace** 重放，含 `..` 的调用 **57 条，其中只有 1 条被拒**（`062d867579`）。

**但那条不是整串正则的错**：命令是 `cd src && for f in …; do …; done; cat ../package.json; ls ../data`——闸门**不知道命令内部的 `cd` 改过目录**，`../package.json` 相对 workspace 根确实越界。**所以本轮修完它仍然被拒**。它在 `nx24-replay-probe.mjs` 的断言集合里**保留**，只把注记从「`..` 整串正则」订正成真实原因（闸门不看命令内的 `cd`，属 D-16 撤掉的命令位置状态族）。把这两件事分开写，是因为「登记一条缺口」与「这条缺口会不会被本轮关掉」是两回事。

### 判据

整串正则退场，改为 **token 级路径形状判定**（`src/core/sandbox-runtime.ts` 的 `isPathEscape`）。一个 token 判为逃逸，当且仅当它的**去引号正文**同时满足：

| # | 条件 | 挡住的误判 |
| --- | --- | --- |
| ① | 不含空白 | `"see ../docs for details"`、`"../ fixes"`（含空白的 token 不是可寻址路径，沿用 NX-24-5 处理前导斜杠时的同一条先例） |
| ② | 按 `[\\/=]` 切分后存在分量恰为 `..` | `a..b`、`...`、`a/x../y`（判分量而不是判子串） |
| ③ | 正文含分隔符，或它在原串里是裸词 | 引号成词的裸 `".."`（真实语料里那是正则），同时保住裸 `..` 仍被拒 |

**`=` 计入分量边界是有意的保守取法**：不计入的话 `--file=../secret` 会因为「分量是 `--file=..`」被放过去，顺着这次放宽新开一个洞。代价是 `--grep=..` 这类惰性文本仍被拒——它与 `--dir=..` 在形状上无判据可用，按 NX-29 的口径处理：没有可用的形状判据就不放宽。

### 交付物

| 文件 | 改动 |
| --- | --- |
| `src/core/sandbox-runtime.ts` | 删掉整串 `..` 正则；新增 `isPathEscape` 与循环内的一次调用；`:18` 与 `:78` 两处注释里的「四个整串正则」改为「三个」并写明为何只有这一条被放出来 |
| `test/core.test.ts` | allow 表 +5（三条惰性文本 ＋ 两条「分量不是子串」孪生行）；deny 表 +7（裸 `..`、`cd ..`、`cp ../a b`、`"../secret"`、`--file=../secret`、`X=..; cat $X/secret`、刻意钉住的 `--grep=..`） |
| `docs/context-budget/nx17-gate-probes.mjs` | 两行 `known gap NX-18` 读到 met 后搬进新契约组 `fixed: lazy dotdot text`；`X=..; cat $X/secret` 搬到 `kept` 组而孪生行留在 gap 组；头部两处注释同步 |
| `docs/context-budget/nx24-replay-probe.mjs` | `062d867579` 的注记订正；头部说明「本项修完它为什么仍在」 |
| `docs/context-budget/REQUIREMENTS.md` | R-20 的四条判据里第 1 条由四改三、第 2 条补 `..` 判据；验收句与已知边界句订正 |
| `docs/context-budget/PLAN.md` | 新增 D-17；D-16 末尾加一条带日期的局部修订注记 |
| `docs/context-budget/TASKS.md`、`PROGRESS.md`、`README.md` | 状态、待办清单与计数同步 |

### 实测证据

```
pnpm check                                       # syntax ok: 93 files
pnpm lint                                        # Checked 102 files. No fixes applied.（0 诊断）
pnpm test                                        # tests 211 / pass 211 / fail 0
node docs/context-budget/nx17-gate-probes.mjs    # no contract drift; 29 known gap(s) still open
node docs/context-budget/nx24-replay-probe.mjs   # no unexpected deny: 7 条全部有归属
```

矩阵的已知缺口由 **32 行降到 29 行**：两行是 NX-18 的两条，第三行见下。**回放探针的拒绝集合一条未增**（仍 7 条，`062d867579` 含在内，理由仍是 `.. path escape is blocked`——拦住它的从整串正则换成了 token 判定，而它相对 workspace 根确实越界）。

**一处连带收紧，是矩阵读到 `met` 才发现的**：`X=..; cat $X/secret` 由 allow 变 deny。分词把 token 切在 `;` 之前，于是 `X=..` 的分量 `..` 与边界 `=` 同时命中。它原本挂在 `known gap NX-32 variable indirection` 组下，现在搬到 `kept` 组——**但理由是 `..` 而不是变量间接**：孪生行 `Y=/etc; cat $Y/passwd` 仍是 gap，两条分开记，不合并成「变量间接已覆盖」。

### 反例实跑

仓库硬性惯例：每条新分支都要能证明用例会咬。两条各自打掉一个分支，跑完都用 `git restore` 复原：

```
① 还原整串正则并停用 token 判定
   ✖ Sandbox blocks dangerous commands and allows ordinary workspace commands
     AssertionError: echo "see ../docs for details"
       actual: 'deny'   expected: 'allow'
   pass 210 / fail 1
② 把分量判定退化成 body.includes('..')（判子串而非分量）
   ✖ 同上用例   AssertionError: ls a/x../y   actual: 'deny'   expected: 'allow'
   pass 209 / fail 2
改回：pass 211 / fail 0
```

第 ① 条证明「含空白放行」这一支是承重的；第 ② 条证明「分量不是子串」这一支是承重的（退化成子串判定就会把 `a/x../y` 这样的普通文件名判成逃逸）。

### 未做与代价

- **不修 `062d867579`**：它的根因是闸门看不见命令内的 `cd`，那是 D-16 撤掉的命令位置状态族。本项**不宣称**「回放里的 `..` 拒绝已清零」，只宣称判据从整串换成了 token 级。
- **`--grep=..` 仍是误拒**，且刻意保留（无判据可用）；它被写进测试与矩阵，将来若要放宽必须先给出可用的形状判据。
- **净放宽一条**：引号包住裸 `..`（`cd ".." && cat x`）从此放行。这是本项的记录在案代价，写在 D-17 与 R-20 里，不用「已闭合」措辞。
- **闸门仍然不是安全边界**：真正的边界是 `utils/path.ts` 的 `resolveInside` 与人工审批，两者都不是操作系统隔离。

### 验收

`test/core.test.ts` 的 allow/deny 表逐条钉住六种仍被拒的路径形状与三条新放行的惰性文本；矩阵 `no contract drift`、已知缺口 29 行；回放探针退出 0 且拒绝集合不增；两条反例实跑各自点名到具体用例。**只动 `src/` 的一个函数与三份文档，未碰 `utils/path.ts`、`contracts.ts` 与 estimation 语料**（`pnpm eval:estimate` 仍退出 0）。

### 提交

`8e36afd`（NX-18-0 立项）、`b9ca89f`（NX-18-1 判据替换）、`dfcfa1c`（NX-18-2 契约与矩阵），以及本提交（NX-18-3 回填）。

### CI

本次推送（`8e36afd`…`0ddeaeb`）的 [CI 36992959210](https://github.com/BeforeLanding/mini-DSH/actions/runs/36992959210) 在 tip `0ddeaeb` 上四组合（Ubuntu/Windows × Node 22/24）**全部 success**，**attempt=1**，无重跑。**本次含 `src/`、`test/` 改动**（判据替换与契约扩表），所以与 T6 那次不同——不是靠文档改动顺带触发；四组合覆盖的是同一条 `pnpm check` + `pnpm test` 链。

## T6 Biome 的收窄配置与处置

### 现象与根因

`pnpm lint` 从未绿过。仓库里**没有 `biome.json`**，于是 Biome 以默认规则运行——制表符、双引号、分号、导入排序——而全仓库的既有风格是 2 空格、单引号、无分号。结果不是「有些文件不合规」，而是**每一个源码文件都不合规**：250 个有诊断的文件里，**每一个**都至少有一条 `format` 告警。这是一次**全局配置分歧**，被当成了 250 个独立问题。

**没有排除项让噪声又翻了一倍**：初始 717 条诊断里，**196 条落在 `dist/`、14 条落在 `.eval-evidence/`**——构建产物与评测证据，两者都在 `.gitignore` 里。真实属于源码的是 **507 条（366 err / 117 warn / 24 info）**。

**长行靠配置救不了。** Biome 2.5.14 拒绝 `lineWidth > 320`，而仓库有 **17 行超过 320**（最长 732，`src/core/event-validation.ts`）、131 行超 200、1219 行超 120。所以「修到绿」不是翻一个开关，是**必然要重排约 2000 行**。

### 修绿成本实测（草稿副本，两种修法各跑一遍）

配置取最贴近现有风格的 `space/2/single/asNeeded/lineWidth 320`：

| 修法 | 触及文件 | 行数 | 剩余 | `pnpm check` | `pnpm test` |
| --- | --- | --- | --- | --- | --- |
| 安全 `--write` | 210 | −4928 / +7491 | 160 err | ✅ `syntax ok: 93 files` | ❌ **fail 2** |
| `--write --unsafe` | 211 | −4961 / +7523 | 12 err | ❌ **8 条 TS2532/TS2345** | ❌ 构建先失败 |

**两条路都会打破仓库自己的回归套件，因为那里钉着机器不变量**：

1. **`test/estimation.test.ts` 给 `src/core/token-estimator.ts` 钉了 SHA-256**。重排即改字节，报错原文是「re-run the NX-08c measurement and update the recorded conclusions and 核验日期」——**重排这个文件等于作废一次实测结论**。
2. **`test/decisions-doc.test.ts` 校验 `DECISIONS.md` 的三十行代码锚点**。`organizeImports` 一开就位移行号，锚点随之漂移（报 `event-store.ts:97 附近找不到 append`）——与 NX-21 咬过的那次同因。
3. **unsafe 修法删掉 `!`**（`noNonNullAssertion` 的「修复」就是删除），立刻产生 8 条 `TS2532`／`TS2345`。

### 交付物

**用户选定方向：收窄配置，不设门禁**——不重排既有代码，只把 Biome 调成与仓库风格不冲突，并把它真正抓到的发现逐条修掉。

**`biome.jsonc`**（新增；用 `.jsonc` 而非 `.json` 是为了让每条排除项**就地带上理由**）：

- `vcs.useIgnoreFile: true` —— 让排除表跟着 `.gitignore` 走，`dist/`、`.eval-evidence/`、`.demo-runs/` 自动出局。
- `files.includes: ["**", "!test/fixtures"]` —— `test/fixtures/` 是**故意写坏的初始态**（`retry/initial/src/retry.mjs` 的未用参数就是待修缺陷本身），`pnpm fixtures:check` 的 16 项契约依赖它们保持坏。**Biome 不得「修好」它们。**
- `formatter.enabled: false`、`assist.enabled: false` —— 见上：判定不可满足，且会打破上面两条不变量。**这是有意关闭，不是「暂时忽略」。**
- 只关三条与仓库刻意写法正面冲突的规则：`style/noNonNullAssertion`（107 处）、`style/useTemplate`（46 处）、`suspicious/noControlCharactersInRegex`（`src/plugins/cli.ts` 剥离 ANSI 用的 `\x1b` 正则）。**其余发现逐条修，不用关规则绕过。**

**`package.json`**：移除 `format` 脚本。formatter 关掉之后 `biome format --write .` 是**静默空转**，留着比没有更糟。`lint` 与 `lint:fix` 保留（后者现在只应用 lint 修复，不再动格式）。

**`AGENTS.md:21`** 由「`pnpm lint` 当前不是 CI 门槛；不要用 `lint:fix` 或 `format` 顺带重排无关代码」改写为：不是 CI 门槛但**当前应为绿**，并写明「**不要为了顺手统一格式把它们打开**」及其代价。

**9 个源码文件逐条订正（+26 / −18 行）**：

| 文件 | 订正 |
| --- | --- |
| `src/core/agent-loop-runtime.ts` | 删未使用的 `estimateInput` 导入 |
| `src/core/file-edit.ts` | 两处 `let handle` 补 `FileHandle \| undefined`；`noUnsafeFinally` **逐行豁免**并写明理由 |
| `src/core/session-runtime.ts` | `if (!begin \|\| begin.type !== …)` → `begin?.type !== …` |
| `src/core/task-changes.ts` | `if (!state \|\| state.status !== …)` → `state?.status !== …` |
| `src/plugins/cli.ts` | `escape` → `onKey`（三处），不再遮蔽全局 `escape` |
| `src/tools/files.ts` | 补 `FileSnapshot` 类型导入与 `let before: FileSnapshot \| undefined`；字符类里去掉多余转义 |
| `test/bash-verification.test.ts` | 解构里删掉未使用的 `session` |
| `test/coding-fixtures.test.ts` | 两处 `forEach` 箭头体补花括号（不再返回 `assert.match` 的值）；三处**必须**是字面 `${…}` 的字符串逐行豁免 |
| `test/integration.test.ts` | `escape` → `escaped`（三处） |

**`noUnsafeFinally` 为何豁免而不重构**：`file-edit.ts` 的 `finally` 里那个 `throw` 是该块**唯一**的抛出路径，且只在 `rename` 从未成功（`committed` 为假）时才走——那种情况下没有「已被吞掉的原始异常」需要保护。规则按**形状**报警，此处按**语义**豁免；重构恢复路径的风险大于收益。

**为什么本方向能成立而「修到绿」不能**：`src/core/token-estimator.ts` 在关掉 formatter／organizeImports／noNonNullAssertion 之后**零诊断**，因而**字节不动**，钉版哈希自然保住。这正是这组配置选择的落点。

### 实测证据

```
$ pnpm lint                      # 修前：545 errors / 124 warnings / 48 infos
$ biome check .
Checked 102 files in 102ms. No fixes applied.
exit=0                           # 0 诊断

$ pnpm check
syntax ok: 93 files

$ pnpm test
ℹ tests 211
ℹ pass 211
ℹ fail 0
```

三条机器不变量按名通过：

```
✔ the decision write-up keeps every code and test anchor pointing at something real
✔ every in-repository markdown anchor points at a real heading
✔ pinned reference still matches the estimator and corpus it was measured against
```

### 反例实跑

把 `formatter.enabled` 打开、`assist.organizeImports` 设回 `on`（即「顺手统一一下格式」那一步），其余不变。**在真实工作树上跑，跑完 `git restore .` 复原**：

```
$ biome check .
Checked 102 files in 119ms. No fixes applied.
Found 175 errors.

$ biome check --write .
Checked 102 files in 347ms. Fixed 100 files.
Found 1 error.
Found 3 warnings.

$ pnpm test
✖ the decision write-up keeps every code and test anchor pointing at something real
✖ pinned reference still matches the estimator and corpus it was measured against
ℹ tests 211 / pass 209 / fail 2
```

改回来即恢复 `Checked 102 files / 0 诊断` 与 `pass 211 / fail 0`。**这组排除项是承重的，不是装饰**——这也正是 `AGENTS.md:21` 那句警告为什么要写明代价。

（数字与上文「修绿成本实测」里的 177 errors / 102 files 略有出入，因为那张表是在**订正之前**的草稿副本上测得，这 2 条差异正是 T6-1 修掉的那几处发现。两处都按各自实际输出原样保留，不合并成一个数。）

### 两处只有真跑才会暴露的坑

1. **`biome.json`（`.json`）不接受 `//` 注释**——2.5.14 报 parse error。改用 `biome.jsonc` 才有注释。
2. **更危险的是：配置解析失败时 Biome 不报错，直接退回默认规则**。用 `.json` 写带注释的版本时，`pnpm lint` 会**照常输出一整套默认规则的诊断**，看上去「配置生效了但代码不合规」。第一次跑就落进这个坑，靠「诊断条数与修前逐字相同」才发现。**这是本项最值得记的一条**：配置文件写错不会红，只会静默失效。

### 未做与代价

- **不加 CI 步骤、不加测试**（用户选定）。**代价要写明**：没有门禁就会漂移。补偿是两处——`biome.jsonc` 的每条排除项带理由，`AGENTS.md:21` 写明「不要为了顺手统一格式把它们打开」及其代价。
- **`src/core/token-estimator.ts` 一个字节未动**（`git diff --stat` 可证）。
- 未纳入 `pnpm lint` 进 README 的零密钥八条（那八条是装配／回归／任务集／评测／演示，lint 不属这一族，且会打破「八条」计数）。

### 验收

`pnpm lint` 0 诊断退出 0；`pnpm check` `syntax ok: 93 files`；`pnpm test` `pass 211 / fail 0`；`pnpm fixtures:check` 16 项；`pnpm eval:offline` 12/12；`pnpm eval:estimate` 退出 0（证明未碰 estimation corpus）。全部零付费、不出网。

**一处流程失误，如实记录**：T6-0 只跑了立项的验收（`grep` 计数与 diff 范围），**没有跑 `pnpm test`**，而立项一节里链向本节的锚点此时还不存在——`test/docs-links.test.ts` 因此在一个提交的时间里是红的。本提交补上本节后转绿。教训：**文档里的新锚点本身就是一条要跑的验证**。

### 提交

`c01f253`（T6-0 立项）、`b46dd79`（T6-1 配置与源码订正），以及本提交（T6-2 口径订正与回填）。

**CI**：本次推送（`c01f253`…`ed33743`）的 [CI 36990893326](https://github.com/BeforeLanding/mini-DSH/actions/runs/36990893326) 在 Ubuntu／Windows × Node 22／24 四组合**全部 success**，**attempt=1**，无重跑。本次含 `src/`、`test/` 与 `package.json` 改动，因此触发；T6-2 单独一次纯文档推送本会落在 `paths-ignore` 内，它与前两个提交同批推送，所以一并被这次 run 覆盖。

## NX-21 会话锁的陈旧核验入口与显式移除

### 现象与根因

`JsonlStore.open` 对任何已存在的 `writer.lock` 一律拒绝（提示语 `session writer lock exists; verify stale locks explicitly`），而 `quarantineTail` 也要先抢同一把锁，因此崩溃之后**销掉这把锁是恢复的唯一路径**。仓库此前没有任何可脚本化的核验入口，这一步只能由人手删文件——NX-10 的第三幕照实演示了它。

**入口形态被一处实测事实定死**：`src/plugins/cli.ts:38` 在 `ctx.effect` 建立 REPL **之前**就 `await JsonlStore.open(...)`，撞上崩溃过的会话直接抛错。所以 `/recover`／`/lock` 这类**进程内命令在真正需要它的时刻根本不可达**——入口只能是独立脚本。

**方向依据是既有的规范性条款**，不是新决策：`PLAN.md` 的持久化一节写着「失效锁显式核验，**不仅凭 PID 自动移除**」。因此本项不新增决策编号，只在该行补上入口名字。

### 交付物

**核心**（`src/core/event-store.ts`，与 `quarantineTail` 同处——它是既有的「操作者恢复助手」先例）：

- `LockInspection`：`present`／`ownerReadable`／`token`／`pid`／`modifiedAt`／`pidStatus`／`eventsTail`。
- `static inspectLock(directory, sessionId)`：**纯读**。与 `open` 不同，它**不 `mkdir`**——核验不能有副作用，目录不存在就是「无锁」。只读 `events.jsonl` 的**最后 1 字节**判定尾部，口径与 `decodeLog` 一致。
- `static removeStaleLock(directory, sessionId, token)`：缺文件抛 `session writer lock is gone; nothing to remove`；`owner.token !== token` 抛 `writer lock ownership changed`；两者都过了才 `unlink`。**它不读 pid、不做任何存活判断。**
- `open`／`close`／`quarantineTail` **一行未动**，既有锁语义逐字保留。

**入口**（`scripts/session-lock.ts` → `pnpm session:lock <sessionId> [--remove --token <token>]`）：目录解析逐字照抄 `src/plugins/cli.ts:32`。检视成功即退出 0（**发现陈旧锁不是失败**）；参数错、移除被拒、移除抛错 → 退出 1 并写 stderr。「下一步」那行打印**完整 token**，使命令可直接复制。

**PID 探针只作线索**：三态 `alive`／`not-found`／`inconclusive`，`pid ≤ 0` 或非整数一律 `inconclusive`——本机实测（win32，Node 24）`process.kill(0, 0)` **会成功**，直接问会拿到一个假的 `alive`；`EPERM`（进程存在但无权发信号）归入 `alive`。输出固定带一句「pid 复用下 `alive` 不等价于持有者还在」。

### 实测证据

```
$ pnpm check
syntax ok: 92 files            # NX-21-1 后（新增 1 个脚本）；NX-21-2 加测试文件后为 93

$ MINI_DSH_SESSION_DIR=/tmp/nx21-probe node dist/scripts/session-lock.js <id>      # 无锁
锁：无
事件：events.jsonl 尾部完整
没有需要处置的锁，直接恢复：MINI_DSH_SESSION_ID=<id> pnpm start
exit=0

$ printf '{"token":"t","pid":1}' > /tmp/nx21-probe/<id>/writer.lock
$ node dist/scripts/session-lock.js <id>                                           # 陈旧锁
锁：存在  mtime=2026-10-02T08:57:18.615Z
持有者：token=t pid=1
pid 探针：not-found（本机无此进程）
注意：pid 存活只作线索，pid 复用下不等价于「持有者还在」；确认旧进程与副作用之后再解除。
下一步（确认副作用后可执行）：
  pnpm session:lock <id> --remove --token t
exit=0

$ node dist/scripts/session-lock.js <id> --remove --token wrong
session:lock 失败：writer lock ownership changed
exit=1    # 锁仍在，ls 可见 writer.lock
$ node dist/scripts/session-lock.js <id> --remove --token t
锁已移除：…/writer.lock
exit=0    # ls 只剩 events.jsonl

# 四种用法错一律退出 1：无参、--remove 缺 --token、--token 无 --remove、未知选项 --bogus
```

**两处只有真跑才会暴露的坑**：

1. **`--token` 的取值既不是旗标也不是位置参数**。第一版用「过滤掉 `--` 开头的」挑位置参数，于是 `--token wrong` 里的 `wrong` 被算成**第二个 sessionId**，四个状态里两个直接报「必须给出一个 sessionId」。改成按「谁消费了谁」逐个走才对。
2. **演示里判定「锁已移除」不能到判定那一刻再查文件**。第一版把 `!(await exists(lockPath))` 写进 `[5]` 的 `checks`，跑出来是 ✗——因为 `[4]` 重开会装上一把**新锁**，那时 `lockPath` 当然又存在。必须在下手那一幕就地取值。这条改的是**断言**，不是实现。

**另一处连带修正**：本次向 `event-store.ts` 插入 45 行使 `DECISIONS.md` 钉住的 `src/core/event-store.ts:52`（`append`）漂到 `:97`，由 `test/decisions-doc.test.ts` 当场抓出：

```
✖ the decision write-up keeps every code and test anchor pointing at something real
  + [ '锚点与说明对不上：src/core/event-store.ts:52 附近 5 行内找不到 `append`' ]
```

### 回归与反例实跑

新增 `test/session-lock.test.ts` 六条用例：检视是纯读且不建目录、pid 三态与不可读锁体、`eventsTail` 两态、错 token 被拒且锁仍在、正 token 移除后 `open` 成功且 `restore` 补出**恰好一条 `unknown`**、`session:lock` 脚本的 CLI 表面（四种用法错退出 1 + 检视 + 拒绝 + 移除）。**已退出的子进程 pid 由「spawn 后等它退出」取得**，比猜一个大数字可靠（大 pid 可能撞上 pid 复用）。

**反例实跑**（把 `removeStaleLock` 的 token 比较改成恒真 `if (!isRecord(owner))`）：

```
ℹ tests 211
✖ removeStaleLock refuses a token the operator did not just read
✖ the session:lock script inspects, refuses a bad token and removes on an explicit one
ℹ pass 209 / fail 2
```

改回后 `pass 211 / fail 0`。两条都咬——守卫同时被核心用例与 CLI 冒烟用例覆盖。

### 第三幕改用新入口

`scripts/demo-unknown.ts` 的 `[3]` 从一行裸 `fs.unlink` 改为 `inspectLock` → **先用错 token 试一次** → 正确 token `removeStaleLock`。反例直接演在演示里。`pnpm demo:unknown` 退出 0，判定由 6 条增至 9 条：

```
✓ 重开先被陈旧锁拒绝
✓ 入口报出的 pid 探针指向一个已不存在的进程
✓ 错误 token 被拒、锁仍在
✓ 正确 token 显式移除（下一幕重开会装上新的锁）
✓ 副作用文件仍在（它真的写过）
✓ 恰好一条 unknown 结果，且就是那次 bash
✓ 被崩溃中断的 run 被封为 error
✓ 补出的记录落盘（日志行数增加）
✓ 自动续跑被拒
```

`[3]` 的实际输出：

```
入口报出的持有者：token=e5fd18c5-…-108c09696edb pid=45936；pid 探针 not-found；事件尾部 complete
先用错 token 试一次："writer lock ownership changed"；锁仍在？true
再用检视到的 token 显式移除；锁仍在？false
```

### 口径订正与不动的东西

改动：`README.md`（零密钥八条里的计数、测试小节、`demo:unknown` 一节从「目前**没有**对应入口…已立项 NX-21，本次未修」改为入口说明、持久化一节补上入口命令并**逐字保留**「不会仅凭PID自动解除」）、`PROGRESS.md`（当前状态新增一条、阻塞段就地改写为已解决、下一步摘掉 NX-21 并新增第 9 条）、`DECISIONS.md`（结尾那句「没有可脚本化的处置入口」改为指向入口）、`PLAN.md`（持久化一行补入口名字，决策文字未动）。

**带日期的历史证据逐字不动**：`TASKS.md` 的 NX-10 一节「恢复的唯一路径是先由人删掉该锁」、本文件的 NX-10-5／NX-10-6 两节、`PROGRESS.md:25` 的 `[NX-21](#阻塞)` 与「本次只立项不修」。那些限制在写下时**为真**。NX-21 的 backlog 条目按 NX-22 的先例处理：前半写处置、后半「**原始记录（todo）**」照抄原文。

**未触碰**：`test/fixtures/estimation/corpus/chinese/doc-readme-context.txt`（含 README 持久化段落的冻结快照，改它会让 `corpusDigest` 变、`pnpm eval:estimate` 退出 1——本次实测该命令仍退出 0）。`README.md` 的 CLI 命令清单未改（没有新增斜杠命令）、`.env.example` 未改、`open`／`close`／`quarantineTail` 未改。

### 验收

`pnpm check` **93 文件**、`pnpm test` **211/211**（199 → 205 → 211 的第三次增长即本次 6 条）、`pnpm demo:unknown` 退出 0（判定 9 条全 ✓）、`pnpm fixtures:check` 16 项（初始 0/16、参考 16/16）、`pnpm eval:offline` 12/12、`pnpm eval:estimate` 退出 0。零付费、无网络、无 tag、未触碰生产 ECS。

**CI**：本次推送（`4fb4e7c`…`1081781`）的 [CI 36987638064](https://github.com/BeforeLanding/mini-DSH/actions/runs/36987638064) 在 Ubuntu／Windows × Node 22／24 四组合**全部 success**，**attempt=1**，无重跑。本次含 `src/` 与 `test/` 改动，因此触发；此前 `b8f9bc4` 那次纯文档推送按 OPS 的 `paths` 过滤不触发，是预期行为。

### 提交

`4fb4e7c`（NX-21-0 立项）、`90b7733`（NX-21-1 核心与脚本）、`2d35d28`（NX-21-2 测试与 DECISIONS 锚点）、`4551e62`（NX-21-3 第三幕）＋本提交（NX-21-4 回填）。

## NX-22 文档内锚点的逐个校验与口径订正

### 现象与根因

[NX-11](#nx-11-整理设计取舍五节) 把「相对链接与锚点目标逐个命中」做成可核对的检查时，只覆盖了 `DECISIONS.md` 一个文件（`test/decisions-doc.test.ts` 里目标路径与 topics 都是硬编码的）。全仓其余 md 之间的锚点**从没被任何检查碰过**，于是漂了 6 处——文件在、标题不在，点击停在页首，肉眼扫不出来。

### 口径判定：成本数字以 `NX-08-REPORT` 的成本表为准

同一个批次有三个互相矛盾的数字：`CHANGES.md` 的 f-4b **标题**写 `$0.02`、紧邻**正文**写 `$0.03`，`PROGRESS.md` 两条写 `$0.03`／`$0.04`。判定依据不是随手挑一个：

- `NX-08-REPORT.md` 的成本表把 NX-08f 两次烟测合计记为 **$0.05**，并拆成「第一次 139k token 约 **$0.02**、第二次 166k 约 **$0.03**」；同一文件开头的总额 $6.44 按这 $0.05 计入。**这张表内部自洽**，另外三处各自不自洽。
- 按价格页 off-peak 输入 $0.15/M 复算：139k ≈ $0.021、166k ≈ $0.025，与 $0.02／$0.03 吻合。**反证**：若两笔都记 $0.03，合计是 $0.06，与 $6.44 里的 $0.05 对不上。
- **结论：错的是 CHANGES 的 f-4b 正文与 PROGRESS 的两条；CHANGES 的两个标题是对的，未改。** 共改正三处数字。

### 处置：新增 `test/docs-links.test.ts`

扫描全仓 md（排除 `node_modules`／`.git`／`dist`／`.demo-runs`／`.eval-evidence`），抽出 `](目标)` 形式的链接，对带 `#` 的仓库内目标计算标题 slug 集合、逐个断言命中；目标文件不存在也报。按 **github-slugger v2 语义**：小写 → 去标点与符号（`-` 与 `_` 例外，要保留）→ **每个字面空格各换一个 `-`**。沿用 `test/decisions-doc.test.ts` 的 `../../` 根定位与 CRLF 归一写法。

**两个坑都实测踩到过，都留在代码注释里**：

1. **空格不折叠**：`烟测 — done` 得到 `烟测--done`（em dash 被剥掉，两侧空格各换一个连字符）。按 `\s+ → -` 折叠会把这一类**正确的**双连字符链接误报成坏的。
2. **反引号内不算链接**：第一版把本文档里「用反引号引用的坏链接示例」也判成了红。GitHub 上那渲染成**代码**而不是链接，所以先剥掉行内代码段再匹配——**在 `` ` `` 里引用一个坏链接是说明它，不是使用它**。

**还有一处是手算 slug 不可靠的直接证据**：NX-22 登记时的诊断说两条 `PROGRESS` 链接「只有数字对不上（`003`／`004`）」。实际把数字改对之后**测试仍然红**——真实 slug 是 `…付费约-003-结果仍未观测到处理生效`，`结果` 前是**单**连字符（原文是 `）— **结果`，中间只有一个空格），而链接里写的是双连字符。**登记时漏了这处，正是要把这件事做成回归而不是再手工核一遍的理由。**

### 要修的 6 处

| 位置 | 问题 | 修法 |
| --- | --- | --- |
| `TASKS.md:9` `[PLAN 的对照有效性条件](PLAN.md#nx-08 评测批次上限预注册)` | 锚点含**字面空格**，任何 slug 规则下都不存在 | 改为 `#nx-08-评测批次上限预注册`（同文件上文已写对） |
| `TASKS.md:253` `[NX-31](#其他待办按依赖排序)` | 目标「其他待办，按依赖排序：」是**正文行**不是标题 | 去掉链接（NX-31 全文无对应节） |
| `TASKS.md:344` `[NX-21](#其他待办按依赖排序)` | 同上 | 去掉链接（NX-21 全文无对应节） |
| `TASKS.md:345` `[NX-20](#其他待办按依赖排序)` | 同上 | 指向 NX-20 新立的节（该节已存在） |
| `PROGRESS.md:26` | slug 数字与连字符数都不对；该条成本写 `$0.04` | `付费约-004--结果` → `付费约-003-结果`；成本 → **$0.03** |
| `PROGRESS.md:27` | 同上；该条成本写 `$0.03` | `付费约-003--结果` → `付费约-002-结果`；成本 → **$0.02** |

另订正 `CHANGES.md` 的 f-4b **正文**：`约 **$0.03**（139k token…）` → **$0.02**（标题已对，未改）。

### 验证

**修前红——恰好 6 条，逐条如下**（`pnpm test`，第二轮用）：

```
✖ every in-repository markdown anchor points at a real heading
  + 'docs/context-budget/TASKS.md:9 锚点在 docs/context-budget/PLAN.md 中不存在：nx-08 评测批次上限预注册',
  + 'docs/context-budget/TASKS.md:253 锚点在 docs/context-budget/TASKS.md 中不存在：其他待办按依赖排序',
  + 'docs/context-budget/TASKS.md:344 锚点在 docs/context-budget/TASKS.md 中不存在：其他待办按依赖排序',
  + 'docs/context-budget/TASKS.md:345 锚点在 docs/context-budget/TASKS.md 中不存在：其他待办按依赖排序',
  + 'PROGRESS.md:26 锚点在 docs/context-budget/CHANGES.md 中不存在：nx-08f-4c-重跑烟测--done2026-10-01付费约-004--结果仍未观测到处理生效',
  + 'PROGRESS.md:27 锚点在 docs/context-budget/CHANGES.md 中不存在：nx-08f-4b-真实模型烟测--done2026-10-01付费约-003--结果未观测到处理生效'
ℹ tests 205 / pass 204 / fail 1
```

**恰好 6 条、其余 160 条全过——这同时证明检查器没有假阳性**（全仓带锚点的仓库内链接 160 余条）。

**修后**：`pnpm test` → `ℹ tests 205 / pass 205 / fail 0`；`grep -c '付费约 \$0\.04' PROGRESS.md` = **0**。

**反例实跑**（把刚修好的 `PROGRESS.md:26` 锚点末尾加一个 `X`）：

```
ℹ tests 205 / pass 204 / fail 1
PROGRESS.md:26 锚点在 docs/context-budget/CHANGES.md 中不存在：nx-08f-4c-重跑烟测--done2026-10-01付费约-003-结果仍未观测到处理生效X
```

改回后回到 `pass 205 / fail 0`。

### 未覆盖

只校验锚点的**存在性**，不校验它是否指向语义贴切的位置；也**不校验**不带锚点的相对链接（指向源码、图片等）是否存在——那是另一类，本项不动。

### 提交

`4c7946c`（NX-22-0 立项）、`5e170b7`（NX-22-1 测试与修前红）、`0d11876`（NX-22-2 修 6 处锚点与三处成本）、`e3ae322`（NX-22-3 报告计数），以及本提交（NX-22-4 回填）。

## NX-20 路线图状态段的带日期修订注记

### 现象与根因

`docs/INTERNSHIP_ROADMAP.md` 是**带日期的记录**，它开头那条「修复更新（2026-09-29）」已声明源码基线评估「作为历史证据保留」。但它的 §5 停在 2026-09-29 的时点——「NX-01～NX-03、NX-05a 与 NX-12 已完成，**以下其余功能均为 todo**」，§6 的简历段还写着「完成 **57 条回归**及 Windows/Linux × Node 22/24 CI」——而 M5／M6／M7 与 M9 此后已全部走完（NX-04／07／08／09／10／11 均已交付）。文件名与定位是「开发路线」，读者按它判断项目进展，因此这些陈旧点是**误导性的**，不是无害的历史。

### 处置

**不逐处改写正文。** 该文件在同一页上同时承载「带日期的历史证据」与「当前状态」，逐处改写会让这两者混成一片（例如 §3 的 F1～F3 缺口描述、各处复现值，本来就该保持评估时点）。按该文件自己的既有惯例——「修复更新（2026-09-29）：」与「路线修订：2026-09-29，」两条页首注记——**在 H1 标题之后、正文之前**追加一条 `> **状态修订（2026-10-02）：**` 引用块，按类归纳四组订正，并显式写明「正文一字未改」与「与本条无关的带日期结论继续保留」。

四类订正：① **§5 完成标记**——NX-04／NX-07／NX-08／NX-09／NX-10／NX-11 均已完成，§5 开头那句「其余功能均为 todo」不再成立；② **数字**——回归数 57 → **205**、`pnpm check` 产物 46 → **91**、真实模型付费额度由「尚未在本次任务中设定或使用」变为约 **$6.44**；③ **术语**——「Windows/Linux」中的「Linux」应读作 **Ubuntu**；④ **§4 的方向段落**——「先实现…」「缺少…」多已落地（NX-07 大结果回读、NX-13 变更清单与 diff、NX-14 结构化命令结果、NX-15 `verification`、NX-08a 的 `requestId`、NX-05a／b 的 3 与 12 个 fixture）。

**正文位置一律引标题与引文，不引行号。** 注记本身就插在页首，任何「line N」引用会在插入后立刻漂移——`NX-22` 的锚点校验器把同一类问题变成了回归（见本文档的 NX-22 一节）。

### 验证

```
$ git diff --numstat docs/INTERNSHIP_ROADMAP.md
9	0	docs/INTERNSHIP_ROADMAP.md
```

**9 行全部为新增、0 行删除**，即正文逐字未动——这是「不静默改写正文历史」的可核对证据。

三类数字逐条核对出处：`pnpm check` 实测 `syntax ok: 90 files`；回归数 204 见 `PROGRESS.md` 的基线行；（**2026-10-02 追记：NX-22 新增 `test/docs-links.test.ts` 后 `pnpm check` 90 → 91、`pnpm test` 204 → 205，上面这句话里的 90／204 是 NX-20 当时的读数，注记正文已同步为 91／205。**）总额约 $6.44 见 `NX-08-REPORT.md:14`（筛查 $0.15 ＋ 对照 A $4.81 ＋ 对照 B 两次烟测 $0.05 ＋ NX-08h $1.43）；CI 用词见 `README.md:154`「覆盖 Ubuntu / Windows 和 Node.js 22 / 24」。

```
$ grep -n "Ubuntu\|Windows" README.md
154:GitHub Actions 在推送到 `main`、提交 Pull Request 或手动触发时运行 CI，覆盖 Ubuntu / Windows 和 Node.js 22 / 24。…
```

### 未覆盖

注记按**类**归纳，**不逐行标注**每一处陈旧点（例如 §4 各段的具体措辞、§1 若干完成度表述）。判据是「读者按四条读下去不会再被路线图误导」，而非「每个过时句子旁边都有注」。理由是逐行标注会让注记长过正文本身。若日后需要逐行版，另立待办。

### 提交

`ecf5249`（NX-20-0 立项）、`f3a04d2`（NX-20-1 注记），以及本提交（NX-20-2 回填）。

## 部署链路零风险前置核对（2026-10-02，零付费）

### 为什么只做前置，不做真部署

`.github/workflows/deploy-ecs.yml` 已切换为 tag 触发，但仓库**当前没有任何 tag**——`v*.*.*` 触发路径一次都没有被触发过。真实部署会 SSH 到生产 ECS 并原子切换 `current`：GitHub 的 `production` environment 下五项 Secrets（`ECS_HOST`／`ECS_PORT`／`ECS_USER`／`ECS_SSH_KEY`／`ECS_KNOWN_HOSTS`）**均已配置**，而 `docs/ECS_DEPLOYMENT.md` 写明「标签一旦推送不得删除、强推或改指向」。因此本轮**只做不触碰生产的部分**，首次真发布由用户另行决定。

**核对 run 历史时纠正了一处此前的过度概括。** 「部署新路径未验证」容易被读成**整条链路**没验证过，事实不是：2026-09-30 有 **8 次 `workflow_run` 触发的 Deploy ECS 全部 success**，而当时的 workflow（`8893f8a`）就已包含 `environment: production`、`persist-credentials: false`、`scripts/deploy-ecs-bundle.sh` 的 `prepare`／`activate` 与 `REVISION` 校验——**这些都真跑过生产**。`2ac85bd`（2026-09-30 10:57，`ci: 改为版本标签触发 ECS 部署`）**唯一改掉的是触发器**，而最后一次成功的部署 run（同日 10:47 +0800）就在它之前 10 分钟。**所以没验证的是触发器，不是部署机制。**

### 做了什么

1. 本地实跑工作流第 49–50 步用的**同一个脚本** `bash scripts/test-ecs-bundle.sh`。已核实它是**纯本地**的：`mktemp` 临时目录 ＋ 临时 git 仓库 ＋ `MINI_DSH_DEPLOY_BASE` 覆盖，且 Git Bash 上显式 defer 掉 symlink 段。
2. 逐条比对 `deploy-ecs.yml` 的 tag 断言与 `docs/ECS_DEPLOYMENT.md` §版本标签与发布锚点 的清单。

### 验证

```
$ bash scripts/test-ecs-bundle.sh
Invalid commit SHA
Invalid release path
Bundle import, wrong SHA/path/revision rejection passed.
Linux symlink activation checks deferred to Actions.
$ echo $?
0
```

（前两行是负向断言**期望**被拒的提示，出现在退出码 0 的一次成功运行里。）

### 已核对一致

工作流 `Resolve and verify deployment target` 步（`deploy-ecs.yml:41-48`）的 `git merge-base --is-ancestor "$deploy_sha" origin/main`，以及 tag push 时额外校验 `refs/tags/v[0-9]+\.[0-9]+\.[0-9]+` 且 `git rev-list -n 1 "$RELEASE_REF"` 等于检出 SHA——与 `docs/ECS_DEPLOYMENT.md` §发布流程／§版本标签与发布锚点 写的「目标提交必须可从 `main` 到达」「标签名在工作流内再次校验为 `vMAJOR.MINOR.PATCH`」逐条对应，未发现遗漏。`Publish requested release` 步对 `ECS_USER == deploy`、端口范围、严格主机密钥校验的断言，也与该文档 §服务器布局／§回滚 的描述一致。

### 本轮**没有**验证的

- **tag push 与 `workflow_dispatch` 这两条新触发器本身**是否真的唤起工作流。这是 `2ac85bd` 唯一改变的东西，也是**唯一没有成功历史**的东西。
- **手工回滚块**（`docs/ECS_DEPLOYMENT.md` §回滚）：它是一次都没实跑过的独立程序，在服务器终端执行，本轮无从验证。注意「上一版本」这条线本身有证据——`test-ecs-bundle.sh` 断言过 `PREVIOUS_RELEASE` 的写入，2026-09-30 的激活也真跑过，但**回滚方向**没有。
- 本机 `test-ecs-bundle.sh` 在 Git Bash 上**显式 defer 掉 symlink 段**，所以本轮本地运行没有覆盖「原子切换」那几行；那几行在服务器上已被真跑过，但**不是由本轮的本地证据覆盖的**。
- 首次发布前须实跑一次 tag 发布，并核对服务器 `REVISION` 等于标签解析出的 commit SHA。

**明确不算「未验证」的**：SSH 连接、bundle 传送、`prepare`／`activate` 原子切换、`REVISION` 回写、`PREVIOUS_RELEASE` 记录、`environment: production` 门——它们在 2026-09-30 的 8 次成功运行里都真跑过。

### 提交

无独立行为变化，随本次 NX-22 的回填提交一并提交。

## NX-32 命令闸门的有意收缩与取消窗口

### 现象与根因

不是缺陷修复，是**有意的能力撤回**。触发点是两件实测事实：① `docs/INTERNSHIP_ROADMAP.md` 的 NX 编号全集只到 NX-16，整条闸门收紧线（NX-17／19／24／26／30／31）**不在路线图内**，而路线图写明「M5～M7 加最小 M9 演示即可形成投递版本」——那条线其实早已走完；② `src/core/sandbox-runtime.ts` 因此长成 `src/` 里最大的单文件（576 行，占全部源码 3954 行的 14.6%，第二名 271 行），而它**在唯一没有审批兜底的 `autoApprove` 模式里也拦不住**——`test/coding-fixtures.test.ts:62,377` 就是 `autoApprove: true`，而文档早已写明 `node -e`／`python -c` 的程序字符串不在覆盖内，NX-08f 又实测到模型自写 `node -e` 探针（armA 21 次、armB 75 次）。

判据本身也没有终点：它是「这段文本会不会被 shell 执行」，用启发式词法逼近一个上下文相关的语法，每修一处必露下一处——实测序列就是 NX-26（保留字）→ NX-30（算子）→ NX-31（包装命令）。

### 设计决策

从「这段文本会不会被 shell 执行」改为「**粗形状防误操作**」，只留四条判据：四个整串正则；token 上的 UNC／盘符绝对路径／系统路径与 `resolveInside`；**按段首工具名**的出网拦；引号感知的分词。细节与代价见 [PLAN D-16](PLAN.md#d-16-命令闸门的有意收缩nx-32)。

**两个必须做对的点，各配一条反例。**

1. **段首谓词必须保留，且不能按文本切分。** 它既服务于出网按工具名的判定，也是 `/bin`／`/usr/bin` 命令词豁免的兜底。段界取 token 之间的**空隙**里有没有分隔符——契约里的 `awk '/stage(7|7)|phase 7/{f=1} f'` 的 `|` 在被引号吃掉的 token 内部，按文本切会凭空切出一段。
2. **`previousEnd` 必须在所有 `continue` 之前更新**——这是 NX-26 的教训（那次的旗标不能挪到循环末尾，因为有四处 `continue`）。

### 净放宽与净收紧清单

| 方向 | 项 | 说明 |
| --- | --- | --- |
| 收紧 | 本地回环不再豁免 | `curl http://localhost:8080/health` 由默认白名单放行变**拒绝**，且没有审批逃生门（闸门 deny 发生在 `approve` 之前） |
| 收紧 | 纯本地操作数被一并拒绝 | `scp report.pdf backup.pdf`、`rsync -avz src/ dest/`、`nc -l 8080`、`ping 127.0.0.1`——判据不看目标，**记录在案的过拒** |
| 放宽 | NX-23 闭合 | 裸 URL 规则随操作数模型删除，`git log --grep "https://github.com/x"` 放行 |
| 放宽 | 环境展开撤销的连带 | `cat $MINI_DSH_UNSET_VAR/file`、`node -e "show('a: b$ad')"` 等由拒绝变放行——**不是修好了，是判据没了**，已登记为 `known gap NX-24 reopened` |

**新登记的欠拦（NX-32 两条）**：非段首的 URL 操作数（`git clone https://example.com/x.git`、`echo "http://evil.example" | xargs curl`）、变量间接（`X=..; cat $X/secret`、`Y=/etc; cat $Y/passwd`）。

### 验证

```
pnpm check                                        # syntax ok: 90 files
pnpm test                                         # tests 204 / pass 204 / fail 0（收缩前 216）
pnpm build && node docs/context-budget/nx17-gate-probes.mjs   # no contract drift; 32 known gap(s) still open
node docs/context-budget/nx24-replay-probe.mjs    # 退出 0；782 次调用 7 条拒绝全部有归属（收缩前 9 条）
pnpm eval:estimate                                # 退出 0（语料 digest 未动）
pnpm fixtures:check                               # 退出 0
pnpm eval:offline                                 # planned 12 / accepted 12 / completed 12
```

**语料 digest 的地雷已排除**：`corpusDigest`（`scripts/estimation-corpus.ts:54`）只对 corpus 目录里的 40 个样本取 SHA-256，**从不与 `src/` 比对**——删 `SandboxConfig.allowHosts` 不会让 `eval:estimate` 变红。`core-contracts.txt` 自本项起与 `contracts.ts` 不再逐字相同，按「冻结快照」对待（其 README 本来就授权这一点）。

### 反例实跑

| 关掉的东西 | 实测到的红 |
| --- | --- |
| 段首守卫 `atSegmentStart &&`（`:531` 白名单那条） | `cp foo /usr/bin/evil` → `allow`（应为 deny，理由 path escapes the workspace） |
| 段首判定改为读全部前文（而非 token 空隙） | `echo "x\|y" /usr/bin/ls` → `allow`（应为 deny） |
| 出网裁决提前到路径检查之前 | `wget -O /etc/passwd http://localhost/x` → 理由变成出网，T1 的 `/system path is blocked\|path escapes the workspace/` 断言红，`actual: 'network tool is not covered…'` |
| 出网赋值挪到段首白名单的 `continue` 之后 | `/usr/bin/curl example.com` → `actual: 'allow'` / `expected: 'deny'` |

### 取消窗口（NX-32-2）

`src/core/command-runner.ts` 的 `kill()` 原本是 fire-and-forget：Windows 上发出 `taskkill /T /F` 就不管，`stop()` 设完 status 立刻返回，`close` 一到就 resolve——结构上存在「已返回 `cancelled` 而进程树还没拆完」的窗口。POSIX 没有这个问题（`kill(-pgid, SIGKILL)` 系统调用层面同步且不可捕获）。

改为：`kill()` 返回永不 reject 的 `Promise<void>`（Windows 分支包成 Promise ＋ 2 秒 `treeKillDeadlineMs`；POSIX 同步杀完即 resolve），`stop()` 存进 `terminating`，`close` 只在它存在时多等一步。正常退出路径一行未变，仍然只在 `close` 上 resolve。

**本机实测：观测不到新旧差别。**
```
durationMs（4 次中位）：新 418ms ／ 老 457ms
返回时孙进程存活：      新 0/5 ／ 老 0/5
```
老实现的 `close` 本来就要等 taskkill 把子进程杀掉才触发，所以这次等待在**常见路径上是空操作**，只在 taskkill 慢于子进程死亡那个病态分支上起作用——而那正是本地复现不出来的分支。因此**没有**加「`durationMs` 不得短于一次 taskkill 往返」的断言：实测两边都过，那样的断言声称能区分实现却不区分。CI run 36837866707 那次 windows/Node 24 的红与它的关系是**推断**（该次重跑即绿，已确认为竞态），不是实测。

### 未覆盖、已登记

按 D-16 的处置规则：**此后不再为闸门开新工作项**。当前 32 行已知缺口全部在矩阵的 `known gap` 组里可见：NX-18（`..` 惰性文本误拒）、NX-25（here-doc 正文）、NX-19 重开（嵌套执行）、NX-24 重开（变量间接）、NX-26 重开（保留字后的命令位）、NX-30 重开 ＋ arm body、NX-31（包装命令）、NX-32（非段首 URL 操作数、变量间接）。真正的边界是 `utils/path.ts` 的 `resolveInside`（本项一行未动）与人工审批，两者都不是操作系统隔离。

## NX-30 子 shell 与分组的命令段起点

- 关联：与 NX-26 同族——NX-26 补了「保留字之后的命令位」，本轮补**引入命令位置的另一半：算子**（矩阵的 `known gap NX-30` 组）。不依赖其他任务，可独立验收。状态：**done**（2026-10-01，零付费）。**方向是收紧**：`executable`（命令段起点的定义）此前连算子都不认，于是子 shell 与分组里的 `curl` 既不重置段状态、也不开启取网工具的操作数模型。机制与取舍见 [PLAN 的 D-15](PLAN.md#d-15-命令段起点的算子支)，子步骤与提交边界见 [TASKS 的 NX-30 一节](TASKS.md#nx-30-子-shell-与分组的命令段起点)。
- 提交：`7ae54f3`（NX-30-0 立项与契约订正）、`eaac0d5`（NX-30-1 机制与用例），本提交（NX-30-2 回填）。

### 现象与根因

**证据是跑出来的。** 矩阵当前读数（`pnpm build && node docs/context-budget/nx17-gate-probes.mjs`），尾部为 `no contract drift; 7 known gap(s) still open`：

```
known gap NX-30
open   allow (want deny ) "(curl example.com)"
open   allow (want deny ) "{ curl example.com; }"
```

直接问闸门，这一族全是 allow：

```
allow:  "(curl example.com)"          allow:  "{ curl example.com; }"
allow:  "( curl example.com )"        allow:  "(bash -c 'curl http://x')"
```

**根因只有一条**：`executable`（`src/core/sandbox-runtime.ts:464`）是命令段起点的**定义**——它为真才重置每段状态（`:470-478`）、才开启取网工具的操作数模型（`:501` 的 `model && !executable` 守卫）。而它只认「首 token」与「紧邻 `|`／`;`／`&`／换行」，**不认识子 shell 与分组的括符**。更深一层的成因是**词体类把括符粘进了 token**：`"(?:[^"\\]|\\.)*"|'[^']*'|[^\s|;&<>]+`（`:438`）不含 `(`／`)`／`{`／`}`，于是 `(curl example.com)` 分成 `(curl` 与 `example.com)` 两个 token，`basename('(curl')` 不是 `curl`，`networkTools` 与 `shellWords` 双双落空。同一原因让 `(bash -c 'curl http://x')` 连 `-c` 片段抽取都不启动——`basename('(bash')` 不在 `shellWords` 里。

**这是一条独立于 NX-26 的既有放行**，与 NX-26 修的那条并列：NX-26 之前 `for f in a; do curl example.com; done` 是 allow，是因为保留字没被认；本条是算子没被认，**算子从未被认过**。

### 设计决策

**核心取舍是「规范 token，不动分词器」。** 最自然的方案——把四个字符从词体类里拿掉、当成算子——实测是错的，三条理由都留了读数：

1. **它不产出 token，只是静默跳过。** `matchAll` 没有以这四个字符开头的分支，字符被丢掉；于是「opener 是一个 token、按 token 判定」那半个设计是**死代码**，而 `( curl example.com )`（带空格的真形状）**反而修不好**。它之所以看起来能修 `(curl example.com)`，靠的是「把 `(` 删掉、让 `curl` 落到 index 0」——碰巧，不是机制。
2. **它会凭空造出裸 `/` 开头的 token。** `mkdir -p src/{a,b}/x` 被切成 `src/`、`a,b`、`/x`，最后那个是**根路径操作数** → `path escapes the workspace`；`echo {a,b}/c` 同理。这是对**普通合法命令**的误伤，语料里就有这一族。
3. **改用把 `(` 加进分隔符类**（`[|;&\n(){}]`）会引入另一处误拒：`$()` 里的 token 变可执行、`commandWord` 被重置成 `date`，于是 `echo $(date) https://example.com` 由 allow 变 deny——顶层 `echo` 的惰性 URL 豁免失效。

三条合起来是一个判据：**分词器与 `expanded` 的下标对齐是下游的承重墙**。`pipedDownstream`（`:477` 用 `start + raw.length`）、`eval` 参数切片（`:561` 按 token 下标过滤）、`-c` 片段抽取三处全都建立在它上面。所以宁可**规范 token**，也不改分词。

**采用的机制**：分词器、分隔符正则 `[|;&\n]`、`findShellCommandFlag`（`:194`）的分隔符守卫、`bindingWord`（`:257`）**一行都不动**（`:256` 那句「与 #inspect 的分词器同源」的注释因此一字不改）。改为在去引号之后把 token 首尾**未被引用**的 `(`／`{` 与 `)`／`}` 剥掉——含 `$(` 的词跳过（`$(pwd)/file.txt` 的 `)` 是词内结构，不是子 shell 收尾），空结果保留原样（免得孤立的 `)` 变成空 token）。再把 `(`／`{` 接进**与保留字同一支**的 `pendingCommandPosition` 前视：opener **自身**处于命令段起点、且未被引用也未被规范化时，令紧随的一个 token 也算段起点。`)`／`}` 只收尾，不引入命令位。

`raw === token` 的含义在此自然扩展为「未被引用**且未被规范化**」：`(curl` 规范化后 `raw !== token`，故**不**设旗标——它自己就是命令；孤立的 `(`／`{` 保持 `raw === token`，设旗标，与保留字行为完全对称。

### 净放宽清单

四条，都是 NX-26 那两条的同一形状——子 shell 里的 `commandWord` 终于**是那个真实的命令**，于是既有的豁免判据开始生效。改前 `commandWord` 停在 `(` 上，`stdoutOnlyCommands` 豁免与 `-c` 片段豁免都查不到它，所以是误拒。每条都配一条**顶层对照**（今日即 allow），证明这是**同一语义终于生效**，不是新语义：

| 子 shell 形状 | 改前 | 改后 | 顶层对照 | 生效的豁免 |
| --- | --- | --- | --- | --- |
| `(echo https://example.com)` | deny | allow | `echo https://example.com` | `stdoutOnlyCommands` |
| `{ echo https://example.com; }` | deny | allow | `echo https://example.com` | `stdoutOnlyCommands` |
| `(printf "%s" https://example.com)` | deny | allow | `printf "%s" https://example.com` | `stdoutOnlyCommands` |
| `(echo bash -c "curl https://evil/x")` | deny | allow | `echo bash -c "curl https://evil/x"` | `-c` 片段豁免（`bash` 是 `echo` 的实参，从不执行） |

**豁免边界一条未动**：`(echo https://example.com | cat)` 与 `{ echo https://example.com | cat; }` 仍被拒绝——接管道时下游可能真的取网。这条作为**孪生行**写进用例与矩阵，防止净放宽被误读成「子 shell 里的 echo 一律放行」。

**三条接受的过拒**，全部落在 shell 语法错误的输入上，写进用例让它成为**记录在案的决定**（与 NX-24 的 `cat "/Program Files/secret"` 同一处置）：

| 命令 | 为什么可接受 |
| --- | --- |
| `{curl example.com;}` | bash 里 `{curl` 是普通命令名（分组要求 `{` 单独成词），command-not-found |
| `curl (example.com)` | bash 语法错误；规范化把括符剥掉后 `example.com` 是主机形状词——这正是 NX-26 的 CHANGES 预告过的那一类 |
| `(curl example.com` | 不配对，bash 语法错误 |

### 验证

实现顺序：`pnpm build` → 先确认矩阵两行读到 **`met`**（留证）→ 搬进契约组 → 重跑。

```
pnpm build && node docs/context-budget/nx17-gate-probes.mjs
    # 改前：open   allow (want deny ) "(curl example.com)" / "{ curl example.com; }"
    #       no contract drift; 7 known gap(s) still open
    # 改后先读到：met    deny  (want deny ) 两行
    # 搬移后：closed: NX-30 subshell and group command position 全 ok（16 行）
    #       no contract drift; 8 known gap(s) still open   （7 − 2 已闭合 + 1 arm body + 2 NX-31）
pnpm check            # syntax ok: 90 files
pnpm test             # 216/216（原 215，新增 1 条用例）
pnpm fixtures:check   # 16 项，退出码 0
pnpm eval:offline     # 12/12
node docs/context-budget/nx24-replay-probe.mjs
    # 退出码 0：782 次真实调用仍是那 9 条、no unexpected deny —— 真实语料上零新增拒绝
pnpm demo:fix / demo:resume / demo:unknown   # 均退出 0
```

**过拒回归闸是本次最关键的一条读数**：`nx24-replay-probe.mjs` 对 782 次真实模型 bash 调用做**集合断言**（不是计数），任何未登记的新拒绝都会让它变红。它保持 `no unexpected deny`，说明本项在真实语料上既不新增拒绝也不丢失拒绝。这与事先的静态测量一致：语料里「真正由算子引入命令位」只有 2 处（`(git status --porcelain || echo no-git)` 与 `{ echo "FAIL(exit=$?)"; … }`），**0 处取网**。

### 反例实跑

四条，每条都实测到**指定用例变红**（`pnpm test` 报 `fail 1`、`✖ Sandbox treats a subshell or group opener at command position as a command-segment start`）：

| # | 关掉的东西 | 首个变红的断言 | 说明 |
| --- | --- | --- | --- |
| 1 | 删掉 opener 旗标那半支（`|| commandPositionOpeners.has(token)`） | `{ curl example.com; }` → `actual: 'allow'` / `expected: 'deny'` | 旗标半支承载**检测**：规范化只能剥掉粘在词上的括符，`( curl x )` 与 `{ …; }` 里那个**单独成词**的 opener 只能靠前视旗标接上 |
| 2 | 只保留首部规范化、去掉 `.replace(/[)}]+$/, '')` | `(curl example.com)` → `actual: 'allow'` / `expected: 'deny'` | 单独钉住**尾部收尾剥离**——最容易被后来的人当作冗余删掉的一行；`example.com)` 不匹配主机形状（正则要求 `(?:\/|$)` 收尾） |
| 3 | 整段规范化去掉（只留旗标） | `(curl example.com)` → `actual: 'allow'` / `expected: 'deny'` | 分支级兜底：规范化整体缺失时 `(curl` 仍是原样 token，`basename` 不是 `curl`，检测整段失效 |
| 4 | `commandPositionOpeners` 缩成 `['(']` | `{ curl example.com; }` → `actual: 'allow'` / `expected: 'deny'` | 证明**花括号不是装饰**：`{` 与 `(` 走同一支判据但彼此独立，缺一个就漏一组形状 |

**两个被否决的方案也各留了实测反例**（这是 D-15 那条决策的直接证据，不是推演）：

| 被否决的方案 | 实测反例 |
| --- | --- |
| 把 `(`／`)`／`{`／`}` 从词体类 `[^\s|;&<>]+` 里拿掉 | **五条普通合法命令被误伤**：`mkdir -p src/{a,b}/x`、`echo {a,b}/c`、`cp {src,lib}/index.ts dist/`、`cd $(dirname $0)/src`、`cat $(pwd)/file.txt` 全部变 `path escapes the workspace`（切出的裸 `/x` 被当根路径操作数）。它同时**看起来**修好了 `(curl example.com)`——靠的却是「把 `(` 删掉、让 `curl` 落到 index 0」，所以连带空格的 `( curl x )` 都得另外修 |
| 把 `(`／`)`／`{`／`}` 加进分隔符类 `[|;&\n(){}]` | `echo $(date) https://example.com` 由 allow 变 **deny**（`unauthorized outbound request`）：`)` 让 `$()` 之后的 token 变成段起点、`commandWord` 被重置，顶层 `echo` 的惰性 URL 豁免失效 |

### 未覆盖、已登记为独立待办

- **NX-30 的剩余半**：`case $x in a) curl … ;; esac` 的臂体——`a)` 是一个 token，臂体不是段起点。矩阵新增 `known gap NX-30 arm body` 一行让它**不被静默**（与 NX-25 从 NX-24 拆出时同一处置）。`exec` 与赋值／重定向前缀（`exec curl x`、`X=1 curl x`、`>out curl x`）本轮同样未做，留在 TASKS 的 NX-30 条目里标为未做。
- **NX-31（本轮新登记）**：**命令位被包装命令吃掉**——`env curl example.com`、`nice curl example.com`、`timeout 5 curl example.com`、`command curl example.com`、`find . -name x -exec curl example.com ;` 今日全是 allow；**进程替换** `<(curl x)` 同属这一族。与本族同一个根因，但机制不同：要新增一份「操作数里哪个才是命令」的工具知识表（`env -i A=1 cmd` 跳过 `-i` 与赋值、`nice -n 5 cmd` 跳过 `-n N`、`timeout -k 5 10 cmd` 跳过时长与 `-k N`、`xargs -n1 cmd` 跳过自己的旗标），且与 D-12 记录过的「不采用按工具清单收窄」正面相邻，须先定边界。矩阵已加两行 `known gap NX-31`。**语料 0 处**（782 次调用里 `exec` 0 次、真实赋值 0 次、前导重定向 0 次），加它买的是必要性不是安全性。
- **不宣称命令闸门已闭合**：`..`、系统路径、工作区外路径、软链、递归删除、`sudo`、UNC、allowHosts、惰性输出的管道边界全部照旧；`node -e`／`python -c` 程序字符串、脚本文件内容、base64 解码后进 shell、here-doc 正文照旧不在覆盖内。

## NX-26 保留字之后的命令段起点

- 关联：NX-24 期间登记的相邻缺陷（`nx17-gate-probes.mjs` 的 `known gap NX-26` 组）。不依赖其他任务，可独立验收。状态：**done**（2026-10-01，零付费）。**方向是收紧**——与 NX-24 相反，本轮修的是**闸门漏掉了一段真正会执行的命令**：`executable`（命令段起点的定义）不认识 shell 保留字，于是保留字后面的命令词既不重置段状态、也不开启取网工具的操作数模型。机制与取舍见 [PLAN 的 D-14](PLAN.md#d-14-命令段起点的词法判定)，子步骤与提交边界见 [TASKS 的 NX-26 一节](TASKS.md#nx-26-保留字之后的命令段起点)。
- 提交：`784eb4a`（NX-26-0 立项与契约订正）、`4e7afd2`（NX-26-1 机制与 `do`／`then`／`else`）、`5c96ce0`（NX-26-2 条件引导词），本提交（NX-26-3 回填）。

### 现象与根因

**证据是跑出来的。** 矩阵当前读数（`pnpm build && node docs/context-budget/nx17-gate-probes.mjs`）：

```
known gap NX-26
open   allow (want deny ) "for f in a b; do curl example.com; echo $f; done"
```

根因在 `src/core/sandbox-runtime.ts:439` 的一行判据：

```ts
let executable = index === 0 || /[|;&\n]\s*$/.test(expanded.slice(0, start))
```

它只有两种情况——**首 token** 与**紧邻 `|`／`;`／`&`／换行**。而 `executable` 为真才是**命令段起点**：它重置每段状态（`:441-449` 的 `networkTool`／`commandWord`／`hostOperandSeen`／`pipedDownstream`），并且是操作数模型的入口——`:466` 的 `model && !executable && …` 守卫。于是 `do`／`then`／`else`（以及 `if`／`elif`／`while`／`until`）后面那个 token 一切判定都不跑。

这是一条**独立于 NX-24 的既有放行**，不是 NX-24 改出来的；但 NX-24 绑定 `for` 变量后会有更多命令走到这条路径（`for f in a; do curl example.com; echo $f; done` 在 NX-24 之前是误拒）。

### 设计决策

**判据不新增，只把「谁会开启一个命令位」补全。** 判据仍是 D-12 的「这段文本会不会被 shell 执行」，不取出现位置。

**机制是单 token 前视旗标。** token 为真时，若它本身处在命令段起点、且是**原样未被引用、不含路径分隔符的字面词**、且属于闭集 `if`／`elif`／`while`／`until`／`do`／`then`／`else`，就令**紧随其后的一个 token** 也算段起点。

```ts
let executable = index === 0 || /[|;&\n]\s*$/.test(expanded.slice(0, start)) || pendingCommandPosition
pendingCommandPosition = false
…
if (raw === token && commandIntroducers.has(token)) pendingCommandPosition = true
```

**闭集取七个词**，是 shell 里引入命令位的完整集合。明确排除：终结符 `fi`／`done`／`esac` 之后没有新命令；`case` 后面的词是主语不是命令；`in`／`!`／`time` 不引入命令位。

**为什么只活一个 token。** 单 token 前视使 `<保留字> <rest>` 与把 `<rest>` 写在首 token 位置**判定完全一致**——保留字在判据里是**透明的**，本项不引入比顶层更强的检查。跨词存活会把 `do echo curl example.com` 的实参 `curl` 当成命令词。

替代：见到保留字即拒——那是位置判据，会误伤 `echo do curl example.com`；只把 `do`／`then`／`else` 计入——`if curl example.com; then echo ok; fi` 与 `while curl example.com; do …; done` 仍放行（同一机制、同一行判据，留一个洞只等于把问题推后）。

### 净放宽清单

两条，都与**顶层同形状的既有判定对齐**，不是新语义——顶层 `echo https://example.com` 与 `echo bash -c "curl https://evil/x"` 今日就已放行；循环／条件体里此前被拒，只是因为 `commandWord` 还停在保留字（`for`／`if`）上，`stdoutOnlyCommands` 豁免与 `-c` 片段豁免都不生效。

| 命令 | 改前 | 改后 | 通道 |
| --- | --- | --- | --- |
| `for f in a; do echo https://example.com; done` | deny | allow | `commandWord` 从此是 `echo`，惰性 URL 豁免生效 |
| `for f in a; do echo bash -c "curl https://evil/x"; done` | deny | allow | `bash` 是 `echo` 的实参，`-c` 片段豁免同样生效 |

配对的顶层对照（今日即 allow）写进了用例，证明这是**同一语义终于生效**，而不是新语义。

### 未放宽的部分

豁免的边界一条未动：`for f in a; do echo https://example.com | cat; done`（管道仍关掉豁免）、`for f in a; do echo $(curl https://evil/x); done`（`in command substitution:`）、`for f in a; do bash -c "curl https://evil/x"; done` 与 `do bash -c "curl http://x"`（`in shell -c argument:`，改前改后同判——`:512` 的抽取本就不以 `executable` 为前提）。`..` 整串正则、系统路径、工作区外路径、软链、递归删除、`sudo`、UNC、allowHosts 全部照旧。循环体内的 allowHosts 语义与顶层一致，由 `locked` 实例双向固定。

### 代价与残险

**一处新过拒**：`X=do; $X curl example.com` 变拒绝——环境展开先于分词，由**本串内刚绑定**的字面量展开出来的保留字被当成保留字，而 bash 不会在展开后重新识别保留字。方向是过拒，与 NX-24 的 `cat "/Program Files/secret"` 同一处置，写进用例让它成为一条**记录在案的决定**。

### 验证

**爆炸半径是实测的，不是推断的。** 用闸门自己的分词正则与分隔符正则，把 `.eval-evidence/**/events.jsonl` 里 **782 次真实模型 bash 调用**重放（`node docs/context-budget/nx24-replay-probe.mjs`）：

```
bash 调用 782 次，其中 9 次被拒
no unexpected deny: 9 条全部有归属
```

**与 NX-24 收口时逐字相同**——本项在真实语料上既不新增拒绝、也不丢失拒绝。另一项直接测量：关键字处在命令位的共 24 处，后随 token 全是 `echo`／`printf`／`node`／`od`，**零个是取网工具**（这次测量是临时的，**复现的守卫是 `nx24-replay-probe.mjs` 的集合断言**——它对同一批调用断言 9 条具名结果，任何未登记的新拒绝都会让它变红。刻意**不**新建第四个探针文件：计数型探针违反仓库「断言集合而不是计数」的做法）。

矩阵两次读数（**先读到 `met` 留证，再搬行**）：

```
（NX-26-1 之后）
known gap NX-26
met    deny  (want deny ) "for f in a b; do curl example.com; echo $f; done"
no contract drift; 5 known gap(s) still open, 1 gap row(s) now meet the target

（NX-26-3 搬行之后）
no contract drift; 7 known gap(s) still open
```

```
pnpm check            # syntax ok: 90 files
pnpm test             # tests 215 / pass 215 / fail 0 / skipped 0（原 212，新增 3 条用例）
pnpm fixtures:check   # 退出码 0，16 项
pnpm eval:offline     # 12 条 status=completed、accepted=true
node docs/context-budget/nx24-replay-probe.mjs   # 退出码 0：782 次调用 / 9 条拒绝 / no unexpected deny
pnpm demo:fix / demo:resume / demo:unknown       # 均退出 0
```

顺带订正：README 的测试计数此前停在 **207**（NX-24 落地时漏改，当时已是 212），本步一并改为 **215**——它本来就要随本项改动。README 的门禁段落另补一句命令段起点认保留字。

### 反例实跑

三条承重约束各有一条反例，每条都证明**该分支确实在咬**（`pnpm build && node --test dist/test/core.test.js`）：

| 关掉的东西 | 实跑的读数 | 还原后 |
| --- | --- | --- |
| 删掉旗标赋值行 | 用例变红（`deny` 行变 `allow`），矩阵 NX-26 行**退回 `open`** | 复绿 |
| 把赋值行挪出 `if (executable)` 块 | **allow 行** `echo do curl example.com` 变红：`actual: 'deny'`、`expected: 'allow'` | 复绿 |
| `raw === token` 换成 `basename` | **allow 行** `"do" curl example.com` 变红：`actual: 'deny'`、`expected: 'allow'` | 复绿 |
| 关键字集缩回 `do`／`then`／`else` | `if curl example.com; then echo ok; fi` 变红：`actual: 'allow'` | 复绿 |

第二条最要紧：它证明「保留字必须**自身**处于命令段起点」不是装饰——去掉这一条，一个普通 `echo` 的实参就会让整条命令被拒。第三条在 782 次语料上**不改变任何判定**（防御性，非语料驱动），照实写明。

### 未覆盖、已登记为独立待办

- **NX-30 保留字以外的「命令位置引入符」**：子 shell 与分组 `( curl example.com )`、`{ curl example.com; }` 今日仍是 allow（矩阵新增两行 `known gap NX-30` 让这处暴露不被静默）——`(`／`)`／`{`／`}` 在现有分词里归进 token 体（`[^\s|;&<>]+`），要先把算子集扩进去才谈得上判定；`case … in X)` 的臂体同理；`exec` 与赋值／重定向前缀（`do exec curl x`、`do VAR=1 curl x`、`do >out curl x`）则是那个单 token 前视被赋值／重定向／`exec` 这个 token 自己吃掉。**方向与本项相同（收紧）**，但前两类属「未跟踪算子」这一独立机制（会引入新的误拒：字面量 `(`／`{` 后面的主机形状词），第三类是 `exec` 是否该进闭集的取舍。
- **本项不宣称命令闸门已闭合**：`env` 包装（`do env curl example.com` 仍放行）、`exec`、子 shell 与分组、`case` 臂体都照旧不在覆盖内。本项只把「命令段起点」的判定补到与 shell 保留字一致，代价是展开先于分词带来的一处过拒。

## NX-24 闸门词法偏差的误拒收口

- 关联：NX-19 期间登记的相邻缺陷（`nx17-gate-probes.mjs` 的 `known gap NX-24` 组）。不依赖其他任务，可独立验收。状态：**done**（2026-10-01，零付费）。**方向是放宽**——NX-19 修的是「真正会执行的文本被顶层分词漏掉」，本轮修的是反面：**闸门自己的词法与真实 shell 不一致，把数据当成了路径或变量**。子步骤与提交边界见 [TASKS 的 NX-24 一节](TASKS.md#nx-24-闸门词法偏差的误拒收口)，展开与绑定模型见 [PLAN 的 D-13](PLAN.md#d-13-环境展开与命令内绑定)。
- 提交：`fcd06e7`（NX-24-0 立项与契约订正）、`27f27aa`（NX-24-1 反斜杠转义）、`84d9555`（NX-24-2 引号感知）、`a9708c1`（NX-24-3 波浪号）、`a173952`（NX-24-4 命令内绑定）、`f8f642c`（NX-24-5 路径形态），本提交（NX-24-6 回填）。

### 现象与根因

**证据是回放出来的，不是推断的。** 把 `.eval-evidence/` 下 33 份 `events.jsonl` 里 **782 次真实模型 bash 调用**逐条取出重放（`pnpm build && node docs/context-budget/nx24-replay-probe.mjs`），NX-24 之前**32 条被拒**：

```
23  unset environment variable in command
 9  path escapes the workspace
```

**方法学陷阱（我第一版就是这么错的）**：改用 `process.cwd()` 当 workspace 重放会得到 **64** 条，其中 32 条是**重放自身的伪影**——模型在评测里 `cd "C:\…\mini-dsh-fixture-*/workspace"`，而闸门的 workspace 就是那个临时目录。必须按会话从 `tool/result` 的 `cwd` 读回 workspace，否则结论凭空翻倍。这条写进了探针的文件头。

**它改变了模型的行为**，不是推断——原始事件里模型的自述原文：

```
Hmm, the bash tool rejects `$f`? Let me just cat each file.
the tool reports "unset environment variable in command" possibly because it detects
`$VARIABLE`. Let me write a temp test script file instead.
```

根因是一条，不是四条：`sandbox-runtime.ts` 的环境展开是**引号盲、反斜杠盲**的整串 `String.replace`（对**本串内刚绑定过的**名字也一无所知），而路径形态判据只认「两条以上前导斜杠 ＋ 首分量含空白」。

| 族 | 条数 | 形状（原文） | 判定 |
| --- | --- | --- | --- |
| ① `for` 绑定变量 | 18 | `for f in src/*.mjs; do echo "=== $f ==="; cat "$f"; done`；`for n in 07 08 09 10; do node tmp-verify-$n.mjs > r$n.log 2>&1; echo "$n exit=$?"; done` | 误拒 |
| ② 反斜杠转义 | 2 | `node -e "…Array.from({length:2000},(_,i)=>\`n\${i}…\`)"`；`sed -n "$(grep -n '^## 11' docs/SPEC.md \| cut -d: -f1),\$p" docs/SPEC.md` | 误拒：`\$` 已转义 |
| ③ 单引号内的 `$NAME` | 1 | `node --input-type=module -e '…throws("a: b$c\n", …)…'` | 误拒：单引号内不展开 |
| ④ 被引号成词的正文以 `/` 开头 | 5 | `awk '/^## 11/,/^## 12/' docs/SPEC.md`；`sed -n '/^## *9/,/^## *10/p' docs/SPEC.md`；`awk '/stage(7\|7)\|phase 7/{f=1} f' check.mjs` | 误拒：awk／sed 程序正文被当成绝对路径 |
| ⑤ **真阳性，本次刻意保留** | 2 | `node -e "… show('a: b$ad'); …"`；`node -e "… ['a: b $c', /line 1[\s\S]*/] …"` | **拦对了**：`$ad`／`$c` 在**双引号内且未转义**，bash 真的会展开成空串、静默改坏模型写的程序 |

### 设计决策

**判据取「这段文本会不会被 shell 展开」，不取出现位置。** 沿用 NX-17／NX-19 的方向：`$NAME` 在单引号内、在 `\` 之后就不该展开；`/^## 11/` 在引号内就不是路径。

**四个族用一个改法，不给每族打补丁。** 共同根因是「展开不看引号也不看反斜杠」，所以把整串 `replace` 换成**一趟引号与转义感知的扫描** `expandEnvironment`。它逐字复制不替换的字符（含反斜杠与引号），仍只产出**同一条 `expanded` 字符串**——下游的 token 偏移（`tokens[index].index`、`expanded.slice(...)`）、`..` 整串正则与片段抽取都建立在这条串的原样形状上，改动它的形状等于同时改这三处的判据。

**`\X` 整对复制，处理的是「`\$` 与 `\\$` 的分界」。** `\$` 是字面量，而 `\\` 先被整对吃掉、紧随的 `$` 仍是裸的、仍会被展开。写成「见到反斜杠就跳过下一个」会让 `echo \\$(curl x)` 漏检（有用例固定）。

**双引号内的 `'` 不得开启单引号区间**（`!double` 守卫）。这是最容易写错的一处：少了它，真阳性 `node -e "show('a: b$ad')"` 会变成**放行**——而 bash 在双引号内确实会展开 `$ad`。

**双引号内仍展开是特性，不是 bug。** `cat "$HOME/.ssh/id_rsa"` 必须继续被拒（`test/core.test.ts` 的 `Sandbox expands env paths before the escape check…` 已锁）。要改的只是展开对引号与反斜杠视而不见。

**`for` 绑定用「代表值替换 ＋ 全候选值形状门槛」。** `for NAME in w1 w2 …` 的每个候选值都必须通过 `isSafeBindingWord`，任一不通过即整条拒绝；这样「用哪个值做代表检查」与逐值检查等价。否决的替代方案各有具体失效：只替换**首值**→ `for f in a /etc/passwd; do cat $f; done` 被放过；**多值文本拼接**→ `"$f"` 在双引号内合成一个词，同样被放过；**逐值展开循环体**→ 要对 `do…done` 做语法解析、要新增宽度上限，嵌套还会相乘。兜底是词表本身始终留在展开后的串里，危险字面量照旧被路径分支看见。

**赋值只认命令段起点，且刻意不收 `read`。** `(?:^|[;&|\n])` 之外不认 `NAME=`，否则 `curl -d name=x` 这类实参会被当成赋值。`read NAME` 的取值来自 stdin、静态不可知，绑任何值都是猜测，按「不能证明安全就拒绝」处理。

**三条拒绝理由互不共用**：`unset environment variable in command`、`unsafe for loop value in command`、`unsafe assigned value in command`。共用会让以后调绑定规则污染环境变量用例的判据。

**④ 取最窄的推广：把 `/^\/{2,}/` 改成 `/^\/+/`，判据本身不动。** 加**元字符**判据是错的、已实测否决：sed 的程序正文里合法地含 `*`（`/^## *9,/`），把 `*` 计入会**漏掉** sed 那一例，不计入 `*` 又会放过 `/*/secret` 这种真实的根级读取。接受的连带是「首分量含空白的 POSIX 根路径不再算路径操作数」——与既有 `//` 形态**同一取舍**（`//Program Files/…` 今天就已经被跳过），只是把拼法从两条斜杠放宽到任意条，写进用例与矩阵各一行让它成为**记录在案的决定**。

### 净放宽清单

21 条误拒转放行，即上表①②③④各族。反向的 2 条真阳性**保持拒绝**，且 `test/core.test.ts` 新增用例把它们的**理由**也钉住（`unset environment variable`），以免以后哪次放宽顺手把它们放过。

### 未放宽的部分

NX-17／NX-19 记为「未放宽」的规则**本次一行未动**：`..` 逃逸（整串正则，属 NX-18）、系统路径、工作区外路径与软链、归一化后仍越界的双斜杠路径、递归删除与 `sudo`、UNC、出网与 allowHosts。`test/core.test.ts` 里这些行逐条仍在，并新增了 `node -e "//comment"`、`ls /`、`ls //etc` 等的孪生断言。

### 验证

基线（动手前 `node docs/context-budget/nx17-gate-probes.mjs`）：`no contract drift; 7 known gap(s) still open`，其中 `known gap NX-24` 三行两 `open`（`echo '$HOME'`、`kind=local; echo $kind`）一 `open`（here-doc）。

两条缺口行的达标留证（NX-24-5 之后、搬移之前）：

```
met    allow (want allow) "echo '$HOME'"
met    allow (want allow) "kind=local; echo $kind"
open   deny  (want allow) "cat <<'EOF'\ncurl https://example.com\nEOF"   ← 未闭合，改登 NX-25
```

搬移进两个新契约组后：`no contract drift; 6 known gap(s) still open`（NX-18 ×2、NX-23 ×2、NX-25 ×1、NX-26 ×1），`fixed: quote-blind expansion`（12 行）与 `fixed: quoted program text`（6 行）全部 `ok`。

```
pnpm check            # syntax ok: 90 files
pnpm test             # tests 212 / pass 212 / fail 0 / skipped 0（原 207，新增 5 条用例）
pnpm fixtures:check   # 退出码 0，16 项
pnpm eval:offline     # 12 条 status=completed、accepted=true
pnpm demo:fix / demo:resume / demo:unknown   # 均退出 0
node docs/context-budget/nx24-replay-probe.mjs   # 退出码 0：782 次调用 / 9 条拒绝
```

**回放终态：32 → 9 条**（4.1% → 1.15%）。9 条逐条有归属，探针做的是**集合断言**（任何一条翻面都会红），不是计数断言：

| 条数 | 归属 |
| --- | --- |
| 2 | **真阳性**（双引号内未转义的 `$ad`／`$c`），本次刻意保留 |
| 4 | NX-27：`> /tmp/…`，Git Bash 的 `/tmp` 与 `node:path` 不一致 |
| 1 | NX-28：here-doc 正文里形如 `a:\tb\tc` 的字面量被判为盘符路径 |
| 1 | NX-18：`cat ../package.json`（从 `src` 上一级仍在工作区内）撞 `..` 整串正则 |
| 1 | NX-29：正则字面量 `/missing` 与真实绝对根路径同形，无判据可用 |

`062d867579` 那条（NX-18）值得单独说一句：它在改动**之前也被拒**，只是当时的理由被更早触发的 `unset environment variable` 遮住了；本次让它暴露出真正的拦点是 `..` 规则。这不是本轮引入的回归。

### 反例实跑（每条新分支都要能证明用例会咬）

| 关掉的东西 | `node --test dist/test/core.test.js` 的输出 | 还原后 |
| --- | --- | --- |
| `\X` 整对复制改单字符前进（NX-24-1） | `AssertionError [ERR_ASSERTION]`（`Sandbox does not expand a variable whose dollar sign is backslash-escaped`） | 复绿 |
| 单引号分支恒不置位（NX-24-2） | 同上（`…by shell quoting rules…`） | 复绿 |
| `~` 还原成引号盲的 `replace`（NX-24-3） | 同上（`…bare tilde but not one inside single quotes…`） | 复绿 |
| 删掉 `for` 分支（NX-24-4） | 同上（`…resolves names bound inside the command…`） | 复绿 |
| `isSafeBindingWord` 恒真（NX-24-4） | `actual: 'system path is blocked'`，`expected: /unsafe for loop value/` | 复绿 |
| 还原 `/^\/{2,}/`（NX-24-5） | 同上（`…quoted program body starting with a slash…`） | 复绿 |

最后一行是**只能断言理由**的那一处：关掉形状门槛后 `for f in a /etc/passwd; do cat $f; done` **仍然被拒**，只是理由变成 `system path is blocked`——命令的判定没变，只有理由串变了。这就是拒绝理由必须互不共用的实证。

### 只有实测才会暴露的坑

1. **`process.cwd()` 重放会让数字翻倍**（64 vs 32），且翻倍的那一半与闸门无关。见「方法学陷阱」。
2. **`*` 不能进形状门槛的禁用字符集**：首版把 `*` 当危险字符，于是 `for f in src/*.mjs` 被判 unsafe——而通配符只会在这个目录里展开，`/*` 已经被前导斜杠那条挡下。这个是跑出来才发现的。
3. **`isSafeBindingWord` 的门槛在多数情况下只改变「理由」而不改变「判定」**，因为词表本身留在串里。若测试只断言 `action` 而不断言 `reason`，这道门槛会**静默失效**且测试全绿。
4. **只替换首值会造成真实绕过**：`for f in a /etc/passwd; do cat $f; done` 取首值 `a` 就放行，而 bash 第二次迭代真的读 `/etc/passwd`。

### 未覆盖、已登记为独立待办

改前/改中发现的相邻缺陷，按 NX-17 的先例只登记不修，都已实测并进相应矩阵：

- **NX-25 here-doc 正文被当命令词**（从 NX-24-③ 拆出）：`known gap NX-25` 一行。拆出的理由是它有一处三族没有的真难点——正文是数据还是脚本取决于**消费它的命令**（`cat <<'EOF'` 是数据，`bash <<'EOF'` 会被真正执行，当前靠「正文里的 URL 被当命令词」误打误撞拦下）。
- **NX-26 `do`／`then`／`else` 之后不算命令段起点**：`known gap NX-26` 一行。**`for f in a; do curl example.com; done` 今日就是 allow**（已实测）——这是一条**独立于 NX-24 的既有放行**；但绑定 `for` 变量后会有更多命令走到这里（`for f in a; do curl example.com; echo $f; done` 改前是误拒、改后变放行），所以不能装作没看见。
- **NX-27 Git Bash 的 `/tmp` 与 `node:path` 不一致**：win32 上 `path.resolve('/tmp/out.txt')` → `D:\tmp\out.txt`，于是任何 `/tmp/...` 都被判越界（实测 `echo x > /tmp/out.txt`、`cat /tmp/out.txt` 全拒）。机制与词法无关。
- **NX-28 引号成词的正文以 `<字母>:\` 开头被判为盘符路径**：`node --input-type=module <<'EOF'` 正文里的 `parseDeps('a:\tb\tc\n')` 被当成 `a:\` 盘符。与族④同属「正文被当成路径」，但触发的是盘符那条臂，加「首分量含空白」盖不住它（首分量 `tb` 不含空白）。用 bisect 定位到具体行。
- **NX-29 正则字面量与绝对根路径同形**：单引号 payload 里出现未转义的 `'` 时 tokenizer 会像 shell 一样断开引号区间，`assert.match(x, /missing/);` 里的 `/missing` 成了独立 token——与真实读取根目录的 `/missing` **形状完全相同**。这不是闸门漏检（闸门与 shell 一致），是拒因不够明确；处置方向是**给引号坏掉的命令更明确的理由**，而不是放宽路径判据。

## NX-19 出网拦截的真实缺口收口

- 关联：NX-17 期间登记的相邻缺陷（`CHANGES.md` 的 NX-17 节末「未覆盖待办」与 `nx17-gate-probes.mjs` 的 `known gap NX-19` 组）。不依赖其他任务，可独立验收。状态：**done**（2026-10-01，零付费）。方向是**加强**，不是放宽。子步骤与提交边界见 [TASKS 的 NX-19 一节](TASKS.md#nx-19-出网拦截的真实缺口收口)，覆盖模型见 [PLAN 的 D-12](PLAN.md#d-12-沙箱命令策略的覆盖模型)。
- 提交：`8ad5765`（NX-19-0 立项与契约订正）、`371eec9`（NX-19-1 取值旗标）、`fc23fcb`（NX-19-2 工具集与操作数模型）、`d2a045f`（NX-19-3 `$(...)`／反引号递归）、`5e1f99c`（NX-19-4 `-c`／`eval`）、`8aacdf0`（NX-19-5 反斜杠 UNC）、本提交（NX-19-6 回填）。

### 现象与根因

四个形状在 NX-17 后就已登记，**当前全部放行**（`nx17-gate-probes.mjs` 的 `known gap NX-19` 组，实测）：

```
allow  bash -c "curl http://example.com"
allow  echo "$(curl https://example.com)"
allow  nc example.com 80
allow  cat \\server\share\secret
```

根因有三条，互相独立：

1. **顶层分词看不见真正执行的那段文本。** 模型的整串命令交给 `bash -lc`（`src/tools/bash.ts:53` 的 `args: ['-lc', command]`、`src/core/command-runner.ts:51` 的 `spawn`），由 bash 用完整 shell 语法重新解析。`$(...)`、反引号与 `-c` 的参数都是**会被执行**的文本，而 `inspectCommand` 只在顶层做词法与形状检查。这与 NX-17 修的「闸门的分词与 shell 不一致」是同源缺陷的不同面。
2. **取网工具集只有 `curl`/`wget`。** `networkTool` 仅由这两个 basename 触发（`sandbox-runtime.ts:71` 原文），所以 `nc`／`ssh`／`scp`／`rsync`／`ping`／`dig` 的主机操作数从不进入判定。
3. **反斜杠 UNC 整段跳过检查。** 路径分支的入口是 `/^(?:\/|[A-Za-z]:[\\/])/`，`\\server\share` 既不以 `/` 开头也不是盘符，两个条件都不匹配。

另有一处**相反方向的既有缺陷**（本次一并修，见下）：`curl -o out.txt http://localhost/x` 被误拒。

### 设计决策

**判据取「这段文本会不会被执行」，不取出现位置。** 把这类片段抽出来递归走同一个 `inspectCommand`，而不是「见到 `$(` 就拒」——后者会误伤 `echo "$(date)"`、`git commit -m "$(cat msg.txt)"`。这条沿用 NX-17 已定的判据方向。

**递归保留全部语义，不是「见到取网工具就拒」。** `echo "$(curl http://localhost/health)"`、`bash -c "curl http://localhost/x"` 必须放行；allowHosts 在片段里照旧生效——矩阵里用现成的 `locked` 实例（`allowHosts: ['api.internal']`）双向固定：同一形状默认库放行、locked 库被拒，换成白名单主机又放行。这是最容易写成一刀切的地方。

**echo/printf 豁免分两种。** 对 `-c`／`eval` 的**抽取**生效（`echo bash -c "curl x"` 里的 `-c` 只是文本），对 `$()`／反引号的**扫描不生效**（`echo "$(curl x)"` 里的替换真的会执行）。落地是复用 `sandbox-runtime.ts` 原有的 `commandWord`/`pipedDownstream`。

**取网工具按操作数模型取目标，不是一张「见到就拒」的名字表。** 三种模型：`url-or-host`（`curl`/`wget`，位置参数可能是本地文件，只看形状像目标的）、`operand`（`ssh`/`sftp`/`nc`/`telnet`/`ping`/`dig`/`nslookup`/`host`，**第一个非旗标位置参数就是目标**，其后的位置参数是远端命令）、`remote-spec`（`scp`/`rsync`，只认 `[user@]host:path`，裸文件名即便含点也不是目标）。工具词自身不是位置参数——首版把 `ping`／`ssh`／`nc` 当成第一个操作数去比对 allowHosts，于是 `ping 127.0.0.1` 一律被拒，这个坑只有实测才会暴露。

**与 NX-17「不采用网络工具清单」的记录正面交代。** NX-17 的决策记录写着「清单天然不完整，未列入的工具会从「拒绝」变成「允许」，属于真实的出网拦截削弱」。那次否决的是**用清单替换通用 URL 规则**——方向是削弱。本次是**叠加到拒绝侧**：未列入的工具不变，列入的由放行变拒绝。清单不完整的残险相同，影响方向相反，故接受，并把「只减少漏报、不承诺闭合」写进 R-20 的边界句与 PLAN 的 D-12。

**「取值不是网络目标」的旗标表逐工具登记，且默认仍是检查。** `curl -o`／`wget -O`／`ssh -i` 等旗标之后的 token 不做主机判定（但仍做路径判定，`curl -o /etc/cron http://localhost/x` 照旧被拒）；`--url`、`-x/--proxy`、`--resolve` 刻意不入表，因为它们的值就是目标。不能用「flag 之后一律跳过」——那会让 `curl -s example.com` 把 URL 当 `-s` 的取值而漏检。短旗标按工具分开登记：curl 的 `-O` 是布尔量，wget 的 `-O` 取文件名。

**上限：深度 3、单次命令片段数 32，超限即拒绝并用独立理由串。** 片段必是父串的真子串，终止性本来不靠上限；上限挡的是宽度与工作量。耗尽若放行，`$(a$(b$(c$(curl x))))` 就成了一个明文可复制的绕过构造。理由串与出网、UNC 三者**互不共用**，否则以后调上限会污染出网用例的判据。上限取模块常量而不进 `SandboxConfig`——`test/fixtures/estimation/corpus/code/core-contracts.txt` 是 `contracts.ts` 的逐字副本且被 digest 钉住，改配置契约会让副本悄悄漂移。

**反斜杠 UNC 用收紧的正则，不用 `^\\\\` 一刀切**，否则 `printf '\\n'` 这类正当写法会中招（有用例固定）。也不能只靠路径分支兜底：POSIX 上 `path.resolve` 会把 `\\server\share` 当成工作区内的相对名而放行。

**唯一一处净放宽（NX-19-1）。** `curl -o out.txt http://localhost/x` 此前被拒：既有「裸主机名操作数」规则把 `-o` 的**取值**当成了主机（`out.txt` 是 host-shaped，而 `networkTool` 在段内粘滞）。这不是策略选择而是实现缺陷——NX-17 记录的豁免对象是「裸主机名操作数」，而输出文件名不是主机名操作数。它必须先修：清单扩展会把同类误报复制到 `ssh -i`／`scp`／`rsync`（`wget -O page.html`、`curl -sS -o out.json` 当时同样被拒）。因此它独立成一步、排在清单扩展之前，且在提交信息里写明性质。

### 未放宽的部分

NX-17 记为「未放宽」的规则**本次一行未动**：`..` 逃逸（整串正则，含引号内的惰性文本误判，属 NX-18）、系统路径（`/etc`、`/dev`、`/proc`、`/sys`、`/root`、`/boot`）、工作区外相对与绝对路径、归一化后仍越界的双斜杠路径（`//etc/passwd`、`//home/user/.ssh/id_rsa`）、递归删除与 `sudo`、以及「惰性输出接进管道」（`echo "…" | xargs curl`）。`test/core.test.ts` 里这些行逐条仍在。

### 验证

基线（动手前，`pnpm build && node docs/context-budget/nx17-gate-probes.mjs`）：`no contract drift; 6 known gap(s) still open`——24 条约定行全 `ok`，6 条缺口行全 `open`。

四条缺口行的达标留证（NX-19-5 之后、搬移之前）：

```
met    deny  (want deny ) "bash -c \"curl http://example.com\""
       reason: in shell -c argument: unauthorized outbound request
met    deny  (want deny ) "echo \"$(curl https://example.com)\""
       reason: in command substitution: unauthorized outbound request
met    deny  (want deny ) "nc example.com 80"
       reason: unauthorized outbound request
met    deny  (want deny ) "cat \\\\server\\share\\secret"
       reason: UNC path is blocked
```

搬移进约定组后：`no contract drift; 7 known gap(s) still open`，新组 `closed: NX-19 outbound closure` 全部 `ok`，剩余 7 条是本次**不修**的 NX-18（2）、NX-23（2）、NX-24（3）。

```
pnpm check            # syntax ok: 90 files
pnpm test             # tests 207 / pass 207 / fail 0 / skipped 0（原 205，新增 2 条用例）
pnpm fixtures:check   # 退出码 0：16 项，初始 passed:false ×16、参考 passed:true ×16
pnpm eval:offline     # 12 条 status=completed、accepted=true（筛查批次未被扰动）
node docs/context-budget/nx17-gate-probes.mjs   # 见上
```

### 反例实跑（每条新分支都要能证明用例会咬）

| 关掉的东西 | `node --test dist/test/core.test.js` 的输出 | 还原后 |
| --- | --- | --- |
| `!skipHostCheck`（NX-19-1） | `AssertionError [ERR_ASSERTION]: curl -o out.txt http://localhost/x` | 复绿 |
| 工具集退回 `['curl','wget']`（NX-19-2） | `AssertionError [ERR_ASSERTION]: nc example.com 80` | 复绿 |
| 短路片段抽取（NX-19-3） | `AssertionError [ERR_ASSERTION]: echo "$(curl https://example.com)"` | 复绿 |
| 短路脚本片段检查（NX-19-4） | `AssertionError [ERR_ASSERTION]: bash -c "curl http://example.com"` | 复绿 |
| UNC 分支改永不匹配（NX-19-5） | `AssertionError [ERR_ASSERTION]: cat \\server\share\secret` | 复绿 |

四处**只有实测才会暴露**的坑，已修并留在代码注释与提交信息里：① 工具词自身被当成第一个位置参数（`ping 127.0.0.1` 一律被拒）；② `-c` 之后只有**一个** token 是脚本（取全部会误伤 `bash -c 'echo hi' example.com`）；③ 片段必须走真正的 shell 去引号（`bash -c "echo \$(curl x)"` 的外层 `\$` 会变成 `$`，内层 bash 真的执行它，保留反斜杠就漏检）；④ 双引号内的 `\$` 是字面量、外层不执行，与 ③ 并不矛盾——用例把两侧都钉住了。另外 NX-19-5 的一次临时改动把 `\\` 写成了字面 NUL，落地前由 `NUL: false` 检查拦下并修正。

### 未覆盖、已登记为独立待办

改前发现的相邻缺陷，按 NX-17 的先例只登记不修（都已实测并进 `nx17-gate-probes.mjs` 的 `known gap` 组，读作 `open`）：

- **NX-23「URL 是数据还是请求目标」**：`git log --grep "https://github.com/x"`、`npm install --registry https://registry.npmjs.org`、`git remote add origin https://…` 与 `curl https://…` 同判为拒绝。它是 NX-17 `CHANGES.md` 已点名的残留，属**放宽**方向；且修它要引入「哪些位置算 URL 消费位置」的子命令知识，与仓库「判据取形状与能力、不取出现位置」正面冲突。直接证据：`git log --grep=<url>` 放行而 `git log --grep <url>` 拒绝，同一条语义两种结果。
- **NX-24「闸门词法仍与 shell 有系统偏差」**：三处同源、机制各不相同——单引号内的 `$HOME` 仍被环境展开后判越界（`echo '$HOME'` → `path escapes the workspace`，而真实 shell 不展开）；shell 变量被当未定义环境变量（`kind=local; echo $kind` → `unset environment variable in command`，这条**完全没有出网**，纯属误拒）；here-doc 正文被当命令词（`cat <<'EOF'` 的引号定界符正文在 shell 里是纯文本，却报 `unauthorized outbound request`）。本轮只修了执行路径上的检查，没有返工引号盲的环境展开。

**本次不宣称「出网已闭合」。** 以下结构性不在覆盖内，逐条写进 R-20 的边界句：`node -e`／`python -c` 的程序字符串、脚本文件内容（`bash script.sh`）、管道解码后再执行（`echo <base64> | base64 -d | sh`）、here-doc 正文、未列入清单的取网程序。这是应用层形状启发式，不是操作系统隔离——`src/plugins/sandbox.ts` 的系统提示文案未改。

## NX-08h 打破任务集天花板（方案 2，无公开检查变体）

- 关联：[NX-08g0](CHANGES.md#nx-08g0-任务集天花板效应定性边界与补救排序) 的**方案 2**（「增设**无公开检查**变体：工作区不含 `check.mjs`，只能按 SPEC 自验」）。状态：**离线部分 done**（2026-10-01，零付费）；付费烟测与结果回填另计。子步骤与提交边界见 [TASKS 的 NX-08h 一节](TASKS.md#nx-08h-打破任务集天花板方案-2无公开检查变体)，仪器与预注册见 [PLAN 的 NX-08h 一节](PLAN.md#nx-08h-无公开检查变体blind)。
- **本次零代码改动**：`src/**` 一行未动（`git diff --stat 75a4614^..HEAD -- src/` 为空）。新增的 `blindIds` 与 `blind` 阶段都落在 `scripts/`（评测与 fixture 注册），不在生产路径上。
- 提交：`75a4614`（NX-08h-0 立项与 PLAN 预注册）、`9bfafb4`（NX-08h-1 骨架与注册表）、`32efaf3`（NX-08h-2 阶段说明与 SPEC）、`a1d1077`（NX-08h-3 阶段枚举与上限）、`935b769`（NX-08h-4 契约与机制证明用例）、本提交（NX-08h-6 回填）。

### 动因与设计要点

**为什么必须新建 fixture，而不是给 `runFixtureTask` 加「隐藏 check.mjs」的开关。** 机制上不可行：`protectedFiles` 在 `createFixture` 时按 `initial/` 快照（`scripts/coding-fixtures.ts:87`），而 `check.mjs` 不在 `sources.pipeline` 里、因而是受保护项；运行期把它删掉会让 `evaluate()` 的 `lstat` 走 catch 分支（`:99-100`）把它记进 `protectedFilesChanged`，`passed` 恒为 false。要让它能用，就必须再去特判验收器——那正是在改独立验收口径来配合隐藏一个文件，与 NX-08h 自己的要求反向。新建 fixture 还保住两件东西：处理在 fixture 树里可见可评审；`.eval-evidence` 里六个历史目录零扰动。

**仪器与可比性。** `blind` 是 `pipeline` 的复制，**只改三处**：删掉 `initial/check.mjs`；十四份 `TASKS/*.md` 的末句由「完成后运行 `node check.mjs N`」改为按 `docs/SPEC.md` 自验；`initial/docs/SPEC.md` 里两处提到 `check.mjs` 的句子改为只提独立验收。模型、prompt、初始工作区、验收器、单次 run 预算与输入目标 65,536 都与 NX-08e 的 `armB` 一致，**唯一差异是没有公开 oracle**。

**为什么不能并进 `sequenceIds`。** `phaseCaps.sequence.runs = 1` 而 registry 会有 2 项，`repeatCount(1, 2)` 直接抛 `a phase scheduled for 1 runs cannot be split evenly across 2 fixtures`（`scripts/eval-cli.ts:83-88`，已被 `test/eval-cli.test.ts` 钉住）。即便整除，也会让对照 A 的两臂拿到不同的任务集，把被比较的东西从上下文策略换成任务难度。因此单独一份注册表 `blindIds`。

**新阶段 `blind` 不进 `batchPhases`**，与 `sequence`／`smoke` 同口径取逐阶段预算的理论上界（14 × 32 = 448 请求；14 × 2,000,000 = 28,000,000 token）。`batchCaps` 因此保持 `{18, 3_200, 88_000_000}` 不变。**这不是 NX-08h 的正式预注册数字**——NX-08g0 的「不得沿用本轮的 `phaseCaps` 数字」指的是不得搬用 NX-08e 那套对照 A 的上限；`blind` 上的正式对照批次的上限要等本次烟测的实测之后另行确定，理由与 NX-08e2 的教训相同（按外推定的 token 上限被实测推翻过 64%）。

**`phaseCaps` 由测试逐字钉死。** `test/eval-runner.test.ts` 用 `assert.deepEqual(phaseCaps, {…})` 记住全部阶段，加一个阶段而不改它就会红；同一用例里另按 `blind` **自己的**阶段数钉住理论上界，并断言它与 `pipeline` 的阶段数相等——阶段数一旦漂开，两次烟测的读数就不能再并排比。

### 离线证据（零付费）

```
pnpm check            # syntax ok: 90 files
pnpm test             # tests 205 / pass 205 / fail 0 / skipped 0（原 203，新增 2 条）
pnpm fixtures:check   # 退出码 0：16 项，初始通过 0、参考通过 16、expected 全为真
pnpm eval:offline     # planned 12 / executed 12 / accepted 12（筛查批次未被扰动）
pnpm demo:fix         # 退出码 0
pnpm demo:resume      # 退出码 0
pnpm demo:unknown     # 退出码 0
```

`fixtures:check` 逐行 JSON 里 `blind` 的两条：

```
blind: initial passed=false, exitCode=1, 含 AssertionError=true, protectedFilesChanged=[]
blind: reference passed=true, 输出="acceptance passed: blind"
```

`pnpm eval:offline` 仍是 12/12，是这次改动的关键旁证：注册表加了一档、`fixtureIds` 由 15 变 16，但筛查批次的清单与上限都没动，NX-08d 的 12/12 因此仍然对应同一个任务集。

### 反例实跑（四条）

机制证明只有在能变红时才算数。四条各自改坏一处、跑、还原、复绿：

| 改坏什么 | 期望 | 实测 |
| --- | --- | --- |
| 给 `blind` 的阶段说明加回一行 `node check.mjs 1` | 红 | 红，`AssertionError: blind stage 1` |
| 删掉 `blind` 阶段说明里一行与公开检查**无关**的内容 | 红 | 红，`stage 3 改掉了一行与公开检查无关的内容：- 环成员必须真的从 order 里消失，而不是留在末尾。` |
| 把 `blind/verify.mjs` 的 marker 改回 `acceptance passed: pipeline` | 红 | 红，严格相等失败 |
| 同上，跑 `pnpm fixtures:check` | 退出码 1 | 退出码 1，`blind: reference passed=false, expected=false`；改回后退出码 0 |

第二条是这套仪器最要紧的一条：只断言「不含 `check.mjs`」会放过一整段被改写的任务要求，而那样的改动会让仪器悄悄测起别的东西。

### 一个诚实说明

NX-08h-1 与 NX-08h-2 的全部内容是从 `pipeline` 机械复制后的改写，它们的验收**只在事后核对差异范围**（逐份 `diff`、`grep` 两类提到公开检查的行），当时并没有回归测试在写的时候挡住漂移——NX-08h-4 的用例是在改写**之后**才写的。这一点与 NX-11-2…NX-11-5 的处境相同，照实写在这里，不假装每步都有同等强度的验收。

### 付费烟测（NX-08h-7）与结论

命令与预演逐字核对过再开跑：

```
pnpm eval:screening --phase blind --plan-only   # 零花费：1 个任务 × 1 次重复 = 1 次运行：blind；448 请求 / 28000000 token；只做计划预演
MINI_DSH_EVAL_EVIDENCE_DIR=.eval-evidence/blind-full pnpm eval:screening --phase blind
```

证据目录 `.eval-evidence/blind-full/`（不入库）。2026-10-01，`deepseek/deepseek-v4-flash`，服务端回显 `deepseek-flash`。**退出码 0**。

**终态验收通过**：`accepted=true`、`acceptance.exitCode=0`、`acceptance.output` 逐字为 `acceptance passed: blind`、`protectedFilesChanged=[]`。

**用量**：222 请求 / 256 工具 / **8,710,662 token**（输入 8,435,331 + 输出 275,331）/ 主动时间 1,284,263 ms ≈ 21.4 分钟。222 条 usage **全部来自 provider**，估算回退 0 次。成本按价格页 off-peak 口径（2026-10-01 为国庆，与 NX-08e 同一判断）**约 $1.43**；若按 peak 则 $2.86。

**按预注册的三条判据分类**：

| 判据 | 是否命中 |
| --- | --- |
| 「天花板被打破」= `accepted === false` **且** 退出码 1 **且** `protectedFilesChanged` 为空 **且** 输出含 `AssertionError` | **否**（`accepted === true`） |
| 「因其它原因被拒」= `accepted === false` 但上面三条不同时满足 | 不适用 |
| 「未被打破」= `accepted === true` **且** 没有阶段以 `max_steps` 结束 | **字面命中**（零 `max_steps`） |

**因此这次读数是「没有观测到失败」。** 按预注册的措辞，只可写「这一次没有失败」，**不得**写「无公开检查不影响结果」「模型不需要 oracle」，也不写任何比例或对比。**与 `armB` 的比较不在本次预注册内**——`blind` 上的正式对照批次的上限尚未确定，要另立预注册与授权。

#### 预注册漏掉的一种情形：4/14 个阶段以 `context_overflow` 结束

逐阶段状态：**10 个 `completed`、4 个 `context_overflow`**（第 6、7、13、14 阶段），每个溢出的阶段各留下 **1 个未发出的投影**。

**这不是「模型答错了」，也不是 `max_steps`。** 触发点是 `agent-loop-runtime.ts:80-81` 的第一个合取项：`estimatedInputTokens > policy.inputTargetTokens`（65,536）。该判断发生在**裁剪之后**——四个阶段的 `removedTaskIds` 分别是 5／6／12／13，即能裁的旧任务已经全部裁掉，剩下的当前任务（恒受保护、不可裁）单独就超过了输入目标。末次投影的估算输入分别为 65,607／78,280／66,724／66,643。窗口是 1,000,000，第二个合取项（窗口）离得很远，所以溢出与窗口无关。

**这一条**我的预注册**没有预见到**：三条判据里只防了 `max_steps`（「没有阶段以 `max_steps` 结束」），没有防 `context_overflow`。按预注册条款「开跑前写死，之后不得改动」，我**没有回改判据正文**；这里照实记下这处缺口——它是这条判据的一个已知漏洞，不是把结果往「未打破」里归的理由，也不是把它读成「打破」的理由。

#### 机制：模型自己把 oracle 建了回来

四个溢出阶段里，模型都在**自己写检查脚本**：第 6 阶段建 `tmp-verify-06.mjs`、第 7 阶段建 `tmp-verify-07.mjs`，第 10 阶段又回头跑了一次 `node tmp-verify-07.mjs > r7.log`，第 14 阶段把 `log13.txt` 用 `sed`＋`grep` 过了一遍。**117 次 bash 调用里有 31 次是 `node` 加内联脚本**（`-e` / `--input-type=module -e`），用来直接 import 刚写完的模块并打印结果。**117 次 bash 里提到 `check.mjs` 的是 0 次**——被删掉的那个文件，模型一次都没有去找。

**可检验的读数**：让当前任务膨胀到越过输入目标的，正是这些自建脚本、它们的输出与 `write_file` 写下的脚本正文（第 7 阶段的末两个投影从 62,522 跳到 78,280）。

这条与 NX-08f 的发现同形：那一次是「给 agent 一个通用 shell，它就能把大数据在工具进程里降维」；这一次是「给 agent 一份权威 SPEC，它就能自己写出检查脚本」。**n=1，两次都是单次观察，不得外推成规律。**

#### 这次读数不能支持什么

- 不能支持「有公开 `check.mjs` 不影响结果」，也不能支持「无公开 `check.mjs` 影响结果」——**没有观测到差异**不等于**没有差异**（NX-08f 的两次烟测是同一处先例：n=2 且两次同侧，写的是「未观测到处理生效」）。
- 不能把这次当作干净的单因素对照。**设定上**只差一个因素（工作区里有没有公开 `check.mjs`），但**运行中**它在 Harness 侧又带出了第二个可见差异：四个阶段的输入目标被当前任务顶穿。任何与 `armB` 的并排读法都受这一处混杂影响。
- 不能读成模型能力结论（`accepted` 只有 1 个取值，仍然量不出通过率）。
- 不能据此改 `blind` 或重跑。预注册写明「无论结果如何都不改 fixture、不重跑」；这里的溢出是**要报告的现象**，不是**要修掉的缺陷**——把输入目标调松之后重跑，就变成按结果挑仪器了。

**下一步（需单独立项与授权，不在 NX-08h 范围内）**：把「输入目标 65,536 在没有 oracle 时是否过紧」作为一个独立问题立项；`blind` 上的正式对照批次（`armA`／`armB` 等价物）同样需要先按实测重预注册上限。

## NX-11 整理设计取舍（五节）

- 关联：路线图 M9 的最后一块（`docs/INTERNSHIP_ROADMAP.md:227`：「整理设计取舍：事件与投影分离、协议完整性、可靠编辑、验证时效和未知副作用恢复。**能从代码和测试解释选择**」）。状态：**done**（2026-10-01，零付费）。子步骤与提交边界见 [TASKS 的 NX-11 一节](TASKS.md#nx-11-整理设计取舍五节零付费)。
- **本次零代码改动**：`src/**` 一行未动（`git diff --stat 582a67a..HEAD -- src/` 为空）。新增的 `test/decisions-doc.test.ts` 只读 `docs/context-budget/DECISIONS.md` 与源文件，不导入任何 `src/` 模块。
- 提交：`747e8a8`（NX-11-0 立项）、`1f235c1`（NX-11-1 骨架与第 1 节）、`ebc8623`（NX-11-2 协议完整性）、`316c233`（NX-11-3 可靠编辑）、`12a7a88`（NX-11-4 验证时效）、`905e315`（NX-11-5 未知副作用恢复与总表）、`f19fb3e`（NX-11-6 锚点回归）、`b98bb83`（NX-11-7 三处入口）、本提交（NX-11-8 回填）。

### 动因（开工前核实）

| 缺口 | 依据 |
| --- | --- |
| 「能从代码和测试解释选择」在仓库里无法被任何人核对 | PLAN 的 D-01…D-11 与 NX-13/NX-15 决策节**写下了选择**，却通篇没有一条代码锚点或测试锚点 |
| 五条主题散落四处 | PLAN（D-02/D-03/D-06/D-08/D-09）、REQUIREMENTS（R-03/R-10/R-11/R-12/R-16/R-18）、README 的四个功能节；要拼五处才拼得出一条完整回答 |
| 「追问 → 选择 → 替代方案 → 锚点」没有接起来 | 路线图 §6 的七条「建议能回答的追问」正是这五条的换一种问法，但没有文档把它们接到可核对的位置上 |

**为什么新文档必须是非规范性的**：`AGENTS.md` 的文档入口写明 PLAN 是「当前源码基线、里程碑、技术取舍、默认参数和官方依据」的唯一维护位置。因此 `DECISIONS.md` 不复述数值、不重定义决策编号，决策本身一律指向 PLAN；三处入口（README／PLAN／AGENTS）都写明了这一句，不写就会让新文档被读成第二个决策源。

### 设计要点

**锚点必须可机读。** 每节末尾的锚点表固定三列（类型／锚点／它钉住什么），`test/decisions-doc.test.ts` 只解析以「类型列为 `代码` 或 `测试`」开头的表格行，完全不碰散文——正文里提到某个文件不会被当成锚点。判定规则：代码锚点的文件存在、行号不越界，且「它钉住什么」一列的**第一个反引号 token 落在该行上下 5 行内**；测试锚点的测试名逐字出现在所指文件里；五条主题各成一节（`###`），每节至少各有一行代码与一行测试锚点，且锚点行不能落在节外（`####` 子标题不切换节，二级标题会离开节）。失败时一次列出全部问题，而不是只报第一条。

**这条测试买不到什么，写进了文档与测试注释**：它只证明锚点还指着真实存在的东西，**不证明那个测试确实断言了文中的话**。上下 5 行的邻近检查是位置检查，不是语义证明；「这段代码做的正是这里写的事」仍然只能靠人读。

**替代方案要标来源。** 每条替代方案带 `【决策时记录】` 或 `【事后重构】`：前者能在 PLAN／REQUIREMENTS 的同一条目里查到同期出处，后者是为本文补的。全文 30 条替代方案里 21 条有同期出处、9 条属事后重构（第 1 节 1 条、第 2 节 2 条、第 3 节 2 条、第 4 节 2 条、第 5 节 2 条）。不标这一下，事后补的理由会被读成当初的决策依据。

### 五节内容

1. **事件与投影分离**：原始事件不可变、投影是派生视图、reset 追加而非删除。4 条代码锚点（`event-store.ts:52` 的 `append` 只推进新行、`session-runtime.ts:76` 的 `visibleEvents` 是切片、`:212` 的 `clear` 只追加、`context-runtime.ts:71` 只从 `selected` 里剔除）+ 3 条测试锚点。
2. **协议完整性**：配对不可能被裁剪切断，停止或取消时为每个在途调用补出三态结果。5 条代码锚点（`context-runtime.ts:6`/`:40`/`:75`、`agent-loop-runtime.ts:208`、`pending-tools.ts:2`）+ 3 条测试锚点。代价里照实写出一条容易忽略的后果：**受保护的组永不裁剪**，因此在途调用始终没被配对的旧任务会一直占着上下文位置——这是有意的取舍。
3. **可靠编辑**：「读—验—改—提交」四步乐观并发控制。6 条代码锚点 + 4 条测试锚点。代价里写明第 101–102 行核验到 `rename` 之间仍有外部进程竞态，是应用层乐观检测。
4. **验证时效**：证据绑定文件版本、之后的编辑使其过期、`acceptance` 恒为 `not_asserted`。7 条代码锚点 + 3 条测试锚点。
5. **未知副作用恢复**：结果未落盘记 `unknown`、恢复不重放、挡住自动续跑。5 条代码锚点 + 4 条测试锚点。代价里区分了两侧：**模型侧的尾部流片段会丢**（250ms/4KiB 合并、不逐 token sync，恢复补 `estimated` 用量与 `complete:false`），**工具侧不会**（`tool/start` 是语义事件，落盘并等待 sync 之后才执行命令）——不把它写成「整个会话都可能丢」。

全文共 5 节、27 行代码锚点、17 行测试锚点。结尾总表给出五条选择 → 规范出处 → 可跑的演示，并写明这一列的两点局限：三条演示用脚本化模型（退出码 0 不代表模型能力），且 `demo:fix` **只走顺利路径**，冲突／过期／`unknown` 那些分支的证据在锚点表列的测试里、不在演示里。第 1 节明确标「无对应演示」。

### NX-11-6 锚点回归的当场收获

写测试之前，人写的锚点里已有三处「说明列的首 token 落在锚点 5 行之外」：`file-edit.ts:91` 的说明写的是 `rename`（实际在第 104 行）、`bash.ts:49` 写的是 `verification/start`（该串只出现在 `task-verification.ts`）、`session-runtime.ts:48` 写的是 `tool/start`。三处都改成该行上真实出现的东西。这正是加这条回归的理由——这种漂移肉眼看不出来。

反例实跑（同一条用例，只改文档不动代码）：

```
改动                                             结果
`src/core/pending-tools.ts:2` → `:9999`          fail 1：代码锚点行号越界：…（该文件 20 行）
`src/core/pending-tools.ts:2` → `:19`            fail 1：锚点与说明对不上：… 附近 5 行内找不到 `pendingTools`
还原为 `:2`                                       pass 1 / fail 0
```

第二条尤其重要：`:19` 是**范围内**的合法行号，只有邻近检查才拦得住它——只验「文件存在、行号不越界」是不够的。

### 验证（全部零付费）

```
pnpm check            # syntax ok: 90 files（原 89，新增 decisions-doc.test.ts）
pnpm test             # tests 203 / pass 203 / fail 0 / skipped 0（原 202，新增 1 条）
pnpm fixtures:check   # 15 项 expected 全为真（本项不动 fixture）
pnpm eval:offline     # planned 12 / executed 12 / accepted 12（screeningIds 未动）
git diff --stat 582a67a..HEAD -- src/   # 空：本项一行都不改 src/
```

另核对：`DECISIONS.md` 里 13 个相对链接的文件与锚点目标逐个命中；`README.md` 零密钥块内 `pnpm` 命令数仍为 8（本次不新增命令）。

**已知边界，不写成已覆盖**：锚点回归只验存在性与邻近性，不验语义；即「那个测试确实断言了文中的话」这一步没有机器保证。文档里已把这条边界写在「怎么读」一节，本节重复一次是为了它不被读成「五个选择已被自动证明」。

## NX-10 固定代码修复演示（三幕）

- 关联：路线图 M9 的演示件（`docs/INTERNSHIP_ROADMAP.md:226`：「固定代码修复演示，展示项目规则→定位→修改→失败测试→再修复→diff 与证据；另展示预算停止/恢复和 unknown」）。状态：**done**（2026-10-01，零付费）。子步骤与提交边界见 [TASKS 的 NX-10 一节](TASKS.md#nx-10-固定代码修复演示三幕零付费)。
- **本次零代码改动**：`src/**` 一行未动。三条演示只向本地注册 `scripted/demo` 适配器，从不 import `src/index.ts`，因此不读 `.env`、不出网、不调用付费 API。
- 提交：`ce7dc6f`（NX-10-0 立项）、`92b64ef`（NX-10-1 fixture）、`333ab2c`（NX-10-2 三态基线）、`89405c8`（NX-10-3 第一幕）、`3439388`（NX-10-4 第二幕）、`82dc7bd`（NX-10-5 第三幕）、`1577b38`（NX-10-6 陈旧锁用例）、`a310a34`（NX-10-7 文档与计数）、本提交（NX-10-8 回填 + NX-21 立项）。

### 动因（开工前核实）

| 缺口 | 依据 |
| --- | --- |
| `scripts/` 下没有读者面向的入口 | 12 个脚本全是 eval／fixture／构建／部署设施 |
| **「项目规则」这一段在演示路径上根本不存在** | 规则源只有 `AGENTS.md`（`src/core/project-context-runtime.ts:122`），14 个 fixture 的 `initial/` 里一个都没有；`scripts/eval-fixture.ts:96-101` 的 `runFixtureTask` 不装载 `runtime-context` 与 `project-context` |
| 三块能力各自有测试，但没被串成叙事 | 预算停止／恢复见 `coding-fixtures.test.ts:295`，unknown 见 `store.test.ts:44`，diff 与证据只在 `task-*.test.ts` 与 CLI 测试里，`coding-fixtures.test.ts` 从不调用它们 |

**为什么不把两个 context 插件补进 `runFixtureTask`**：那会改掉 `eval:offline`／`eval:screening` 与对照 A 两臂的系统提示，让已记录的基线数字与预注册上限不再对应同一件事。演示自带一套装配（`scripts/demo-context.ts`），评测路径一字未动。

### NX-10-1 演示 fixture `repair` — done

15 个 fixture 里唯一带项目规则的：`initial/AGENTS.md`（根作用域：`percentOff` 是整数百分数、总额四舍五入到 2 位小数、`src/legacy/` 与 `src/pricing.mjs` 是历史遗留且不被导入、受保护文件清单）与 `initial/src/AGENTS.md`（`src` 作用域：单项 `discount` 是项行金额的比例、在求和前逐项应用、未声明按 0 处理）。模型必须先查 `src` 才拿得到第二条。

两处缺陷各被公开检查的一条断言钉住、互不遮蔽：`subtotal` 忽略 `item.discount`（断言 1 失败），`discount` 把整百分数当比例且不取整（断言 2、3 失败）。`check.mjs` 的三条断言各自带说明文本，失败输出直接点名违反的是哪条规则。`verify.mjs` 用与公开检查**不相交**的取值域（含空车、单项折扣为 0 与 1 的边界、以及一条公开检查没覆盖的取整用例），期望值全部选在二进制可精确表示或取整后精确的位置，避免浮点尾差把正确实现判成失败。

注册表新增 `demoIds` 并并入 `fixtureIds`；不进 `screeningIds`（那 12 个已冻结，且会让 `phaseCaps.screening.runs` 与 12/12 的历史基线不再对应），也不进 `sequenceIds`／`boundedIds`。`sources.repair` 只列 `src/cart.mjs`，因此两份 `AGENTS.md`、`check.mjs`、`package.json`、`src/legacy/` 与 `src/pricing.mjs` 全部进受保护集合。

验收：`pnpm fixtures:check` 输出 15 行、`expected` 全为真（`repair` 初始退出 1，参考解 `acceptance passed: repair`）。

### NX-10-2 中间态三态基线 — done

`partial/src/cart.mjs` 是「只修好第一条规则」的已知中间态。用例钉住：初始失败（退出 1，失败点名第一条规则）→ 只应用 `partial/` 仍失败（退出 1，失败**改点名第二条**，第一条的消息消失）→ 应用 `reference/` 通过；逐个改写两份 `AGENTS.md`、`check.mjs`、`src/legacy/cart.mjs` 后确认 `protectedFilesChanged` 恰为该项且验收因此不通过。`readFixtureFile` 只服务 fixture 目录内部，越界读取直接报错。

验收：`pnpm test` 201/201（原 200，新增 1 条）。

### NX-10-3 第一幕 `pnpm demo:fix` — done

九步全部经真实工具：`project_context{src}` → `grep` → `read_file` → `edit_file`（只修第一条规则）→ `bash node check.mjs`（**失败，退出码 1，stderr 点名未修的那条规则**）→ `edit_file`（补齐）→ `bash` 带 `verification.files`（退出 0 并落成验证记录）→ `task_changes` → `task_report`。每一步的结果按模型当时看到的原文打印，超长才截断且写出截断标记；交付报告因为绝大部分是逐次 usage 明细而按自己的字段重排，不改任何数值。

装配打印系统提示的四个条目与顺序（`agent:identity` 10 / `sandbox:policy` 15 / `runtime:environment` 100 / `project:context` 110）。判定三条：run `completed`、`task_changes` 有非空确认 diff、工作区之外独立验收通过且未改受保护文件。同时写明 `task_report` 的 `acceptance` 恒为 `not_asserted`，并指出**第 5 步那次失败的 bash 没有声明 `verification.files`，所以不进检查记录**——普通命令不构成检查。

运行证据落在 `.demo-runs/`，与 `.eval-evidence/`（真实模型证据）分开，两者都不入库。

### NX-10-4 第二幕 `pnpm demo:resume` — done

首段预算 `maxModelRequests: 4`：第 4 次请求本身发得出去，但它带回的那条编辑在**派发之前**被拦下，所以前三条命令真的执行了、第四条一次都没跑（无 `tool/start`）。随后 `agent.continue()` 在同一 task 上开新的一段 run 把它补做。拦它的不是固定轮数上限，而是可配置的请求预算。

七条判定：首段确实因 `max_steps` 停止；被跳过的编辑在首段没有 `tool/start`；它在恢复后真的执行了一次；`continuations=1`；没有工具被执行两次；两段 run 的前后关系被记录；最终 run `completed` 且独立验收通过。

**两处只有真跑才会暴露的坑**（第一次跑时都踩到了，都已修并留在注释里）：① 适配器必须按「哪几步真的被回答了」推进，而不是按请求次数推进——按次数推进时那条被跳过的编辑会被当成已消费，恢复后凭空消失，工作区永远停在中间态（独立验收报 `-192 !== 6`）；② 判断「已回答」要取**最后一条**同名工具结果——取第一条命中的是停止那一段留下的 `skipped`，于是同一条命令被无休止重发，8 次请求预算全部烧光仍是旧结论。

### NX-10-5 第三幕 `pnpm demo:unknown` — done

崩溃是真的：子进程执行 `echo started > .demo-side-effect; sleep 300`，父进程轮询到副作用文件出现后按进程树杀掉它（win32 `taskkill /PID <pid> /T /F`，POSIX `process.kill(-pid,'SIGKILL')`）。父进程等的是**副作用文件**而不是 `tool/start`——后者在 bash 启动之前就已落盘，只有前者能证明命令真的在执行中，杀戮因此不会与「命令已跑完」抢时间。留在磁盘上的残局：日志停在 `tool/start`，目录里一把没人释放的 `writer.lock`。

**这一步暴露了一个目前没有对应入口的操作**：`JsonlStore.open` 对任何已存在的锁一律拒绝（`src/core/event-store.ts:40`，「session writer lock exists; verify stale locks explicitly」），而 `quarantineTail` 也要先抢同一把锁（`:17-20`），所以恢复的唯一路径是由人确认 pid 已死、再显式删掉那把锁；`src/plugins/cli.ts:36-40` 的启动恢复撞上崩溃过的会话直接抛错，也没有 `/recover`。演示照实做这一步并说明它属于操作者的判断，据此立项 **NX-21**，本次不修。

六条判定：重开先被陈旧锁拒绝；副作用文件仍在；恰好一条 `unknown` 结果且正是那次 bash；被中断的 run 封为 `error`；补出的记录落盘（日志行数 9 → 11）；自动续跑被拒（`unknown tool outcome; verify side effects before starting a new task; automatic continuation is blocked`）。平台相关的杀进程那半不写进 `pnpm test`。

### NX-10-6 陈旧会话锁的显式恢复路径用例 — done

残局构造与演示一致（日志停在 `tool/start`，目录里放着崩溃时形状的 `writer.lock`），钉住：`open` 拒绝；`quarantineTail` 也因同一把锁报 `EEXIST`——销锁是唯一路径而不是可选优化；销锁后重开成功；`restore` 补出恰好一条 `unknown` 而非 `skipped`（这条调用有过 `tool/start`）；被中断的 run 封为 `error`；补出的记录真的追加到日志上；副作用文件未被触碰；`beginRun(..., true)` 同步抛出 `unknown tool outcome`（挡住续跑的判定发生在派发任何请求之前）。

验收：`pnpm test` 202/202（原 201，新增 1 条）。

### NX-10-7 演示一节与计数订正 — done

README 新增「演示」一节（放在「运行」之后）：三条命令各展示什么、退出码的含义、fixture `repair` 的用法、`.demo-runs/` 与 `.eval-evidence/` 的分工，以及 `demo:unknown` 暴露的那个没有入口的步骤。三处计数按实跑订正：89 文件（原 84）、202 条测试（原 200）、15 项 fixture（原 14）；零密钥块由五条命令扩到八条，新增三条的行尾注释就是各自的退出码含义。**带日期的历史证据逐字未动**（README 的 SHA 锚定行、`PROGRESS.md` 里 NX-08f 那条的「14 项／198/198」、NX-09 各行、CHANGES 各处）。

### 验证（全部零付费）

```
pnpm check            # syntax ok: 89 files（原 84，新增 5 个演示脚本）
pnpm test             # tests 202 / pass 202 / fail 0 / skipped 0（原 200，新增 2 条）
pnpm fixtures:check   # 15 项 expected 全为真（原 14，新增 repair）
pnpm eval:offline     # planned 12 / executed 12 / accepted 12（screeningIds 未动）
pnpm demo:fix         # 退出码 0；连跑两次均 0
pnpm demo:resume      # 退出码 0；连跑两次均 0
pnpm demo:unknown     # 退出码 0；连跑三次均 0（脚本自清理 .demo-runs）
```

**已知边界，不写成已覆盖**：POSIX 的 `process.kill(-pid)` 分支在本机（Windows）无法实跑，只能标注为未验证；第三幕的杀进程在 CI 上不跑，只跑它之后的确定性断言（NX-10-6）。

## NX-09 README 定位、原创增量、架构图与零密钥运行入口

- 关联：路线图 M9 的入口件，解锁条件是路线图 §6 的「完成 M7 后，再用真实实验数字补充」——M7 出口（NX-08 的两次对照与 [NX-08-REPORT](NX-08-REPORT.md)）已满足。状态：**done**（2026-10-01，零付费）。子步骤与提交边界见 [TASKS 的 NX-09 一节](TASKS.md#nx-09-readme-定位原创增量架构图与零密钥运行入口)。
- **本次零代码改动**：`src/**` 一行未动，全部是文档。

### 动因（开工前实测，不是估读）

| 问题 | 位置 | 实测 |
| --- | --- | --- |
| 测试数陈旧 | README「验证」节 | 写「当前 190 条测试」，`pnpm test` 实测 200/200 |
| 工具清单陈旧 | README「结构」节 | 写「Bash、五个文件工具和 task_changes」共 7 个，实际 `src/tools/` 注册 9 个（漏 NX-06 的 `request_trace`、`task_report`） |
| 基线数字陈旧 | PROGRESS「主分支基线」条 | 写 195/195 测试、13 项 fixture，实测 200/200、14 项 |
| 表述过时 | README 开篇 | 「结构化验证记录仍是后续规划」——该能力已由 NX-15 交付，且本文 NX-15 一节已在描述它 |
| 读者向内容缺失 | 全篇 | 无定位/范围/非目标、无教程基线与独立扩展分界、无架构图、无零密钥上手路径、无实验报告入口 |

路线图 §6 明确要求「应明确教程基线与独立扩展的边界」；M9 出口要求「陌生读者能按说明运行并检查最终文件/测试；项目介绍清楚区分教程基线、独立扩展、真实模型结果与模拟回归」。

### NX-09-0 立项 — done

把 TASKS 里的 NX-09 待办提升为七行子步骤表（格式对齐 NX-08 的表）。`AGENTS.md` 要求「**开发前**须在 TASKS 中列出子步骤、各自验收和预计提交边界」，因此本步先于 README 的任何改动落地。同时把「下一步主线」从 NX-08 改为 NX-09。

验收：`grep -c '^| NX-09-' docs/context-budget/TASKS.md` = 7；`git diff --stat` 只含 `docs/context-budget/TASKS.md`。提交 `f315ab9`。

### NX-09-1 README 开篇：定位与范围/非目标 — done

补三段：是什么、范围（单 Agent／单本地工作区／CLI；核心依赖服务契约）、**明确不做**五项（多 Agent 调度与托管平台、向量记忆与长期记忆、操作系统级隔离、费用硬上限、任意执行位置的精确恢复）。每项都能在 `PLAN.md` 的 D-01 或路线图 §4.7 找到依据。

措辞上刻意**不照抄**路线图 §6 的禁语列表，避免把「生产级」「严格成本上限」「任意断点恢复」「任务成功率显著提高」这些词写进 README。MCP 写成「只按可选外部插件接入」（README 已记录可选 Context7 MCP），**不写成「不支持 MCP」**——那会与本节自相矛盾。

同时删掉「结构化验证记录仍是后续规划」。该句就在本步重写的段落里，若挪到 NX-09-3 会造成两个提交改同一句、互不可单独 revert。

验收：`grep -c '结构化验证记录仍是后续规划' README.md` = 0；`grep -c '不支持 MCP' README.md` = 0。提交 `74d7995`。

### NX-09-2 教程基线与独立扩展分界 — done

新增「基线与本项目的分界」一节，分界点为提交 `c5fc9c4`：它及之前是教程主线，`43e3829`（M0 文档基线）起是本项目自己的开发。按提交范围／语言／工具／测试／已有能力五行对照。

八条 git 命令逐条实跑核对：

```
git rev-list --count c5fc9c4                              # 11：教程主线提交数（含端点）
git ls-tree -r --name-only c5fc9c4 | grep -c '\.ts$'      # 0：基线没有 TypeScript
git ls-tree -r --name-only c5fc9c4 src/ | wc -l           # 22：基线源文件数
git show c5fc9c4:src/tools/files.js | grep -o "name: '[a-z_]*'"   # 5 个文件工具
git show c5fc9c4:src/tools/bash.js  | grep -o "name: '[a-z_]*'"   # bash
git show c5fc9c4:test/core.test.js        | grep -c '^test('      # 20
git show c5fc9c4:test/integration.test.js | grep -c '^test('      # 2
git log --oneline --reverse | sed -n '12p'                # 43e3829：分界之后的第一个提交
```

另注明本仓库**不存在**「教程第 N 天 ↔ 某个 CB 编号」的映射——仓库里没有这个数据，只有一句对教程本身的引用。

验收：八条命令输出与 README 记的值逐个一致；`grep -cE '第 ?[0-9]+ ?天.*CB-|CB-[0-9]+.*第 ?[0-9]+ ?天' README.md` = 0。提交 `fc1788f`。

### NX-09-3 陈旧数字与过时表述订正 — done

改三处（README 测试数 190 → 200、README 的 `tools/` 清单 7 → 9、PROGRESS 主分支基线 195/13 → 200/14）。

**fixture 计数不做整体替换**：README 里「NX-05b 扩展到 12 项」与 `eval:offline`／`eval:screening` 两处的「12 个 fixture」**都是对的**——筛查批次确实冻结在 12 个。改法是在前者后面补一句「当前注册表共 14 项 = 筛查 12 项 + `pipeline` + `audit`」。盲目 12→14 会把后两处改错。

**历史证据逐字不动**：README 的 SHA 锚定历史（`147/147`、`check72/test123`、`53e5aba`）与 PROGRESS 中带日期的历史条（`198/198` 等）。依据是 `PROGRESS.md` 自己的更新规则——只改当前状态，不改历史证据。

验收：`grep -nE '当前 [0-9]+ 条测试' README.md` 只有一处且为 200；`grep -c '190' README.md` = 0；`grep -ho "name: '[a-z_]*'" src/tools/*.ts | sort -u | wc -l` = 9，加插件提供的 2 个共 11，与 README 一致；`147/147` 与 `198/198` 的计数改动前后相同。提交 `72e263a`。

### NX-09-4 Mermaid 架构图 — done

在「结构」节加一张 `flowchart LR`，只表达三件事：请求路径（CLI → `agent.send` → Agent Loop → 投影／预算／模型适配器／工具注册表）；**事件日志是唯一事实来源，请求投影是由它派生的视图**（虚线），因此裁剪只作用于投影、不删原始事件；**工具在两处注册**——`tools/` 9 个与插件 2 个，分列以免与同节的工具清单冲突。

原来那句「请求经过 CLI → agent.send → Agent Loop → Session Event Log → LLM」与图重复，改为只留图不表达的两点（Loop 通过服务契约工作；每个已记录的 tool_call 都保证有配对结果）。

验收：mermaid 围栏恰好 1 个；`grep -c '^```' README.md` = 8（偶数，围栏配对）；图内工具名集合与 `grep -ho "name: '[a-z_]*'" src/tools/*.ts src/plugins/*.ts | sort -u` 的 11 个逐个一致。**不安装新依赖做渲染校验**（与本仓库不引入新依赖一致），渲染由 GitHub 承担，语法保持最基础的 `flowchart` 子集。提交 `fcd2b14`。

### NX-09-5 零密钥上手路径 — done

原「运行」节第一段就是 `Copy-Item .env.example .env` + `pnpm start`，读者要看得见任何东西都必须先申请密钥。拆成两小节：「零密钥跑通」与「接真实模型」。

「零密钥跑通」的五条命令，行尾注释是实测输出：

```
pnpm install --frozen-lockfile
pnpm check            # syntax ok: 84 files
pnpm test             # tests 200 / pass 200 / fail 0 / skipped 0
pnpm fixtures:check   # 14 项：初始全部失败、参考解全部通过
pnpm eval:offline     # planned 12 / executed 12 / accepted 12
```

`pnpm eval:offline` 自己会打印 `note: 模拟模型驱动，用于验证运行器与整批上限；通过率不作为模型能力证据`，README 引用这行而不是另做断言。五条命令在本机逐条实跑，退出码均为 0。

**不写「5 分钟内跑完」**这类无命令可验的墙钟承诺——任务名里的「5 分钟」指的是零密钥与可复现。验收：`grep -nE '[0-9]+ ?分钟内|分钟跑完' README.md` 输出为空；零密钥小节内不出现 `pnpm start`。提交 `8f08de9`。

### NX-09-6 真实模型实验一节与回填 — done

新增「真实模型实验」一节，链 `NX-08-REPORT.md`，按 M9 出口分列四类（教程基线／独立扩展在 NX-09-1、2 两节，真实模型结果在本节，模拟回归在「验证」节与本节末段）。摘要三批实验的规模与结果，并写明三条边界：链路可用但能力结论不写（两处通过率测量方差为零）、对照 A 的处理确实生效但它省下的是上下文规模、**对照 B 的仪器没有成立且这不等于处理无效**。「结局饱和」与「样本量小」作为**两条独立限制**分列。

**硬红线（grep 可判）**：该节内 `grep -nE '提升|提高|优于|更好|最好|显著|效率|收益|成功率|%'` 输出为空。这条**故意严格**——连「token 少 45.4%（非效率提升）」这种带免责的写法也不写，直接链报告、不复述数字；因此节内也不出现任何百分号，对照 B 的两个峰值改写成「都不到输入目标的一半」。**不声称 CI 通过**——本次没有对应的 CI run，只写本地实测（仓库惯例是任何 CI 结论都附 run 链接）。

回填：TASKS 的七行子步骤全部置 done、`## 已完成` 增 NX-09 条并记 7 个提交号；PROGRESS 的「下一步」改写；另立项 **NX-20**（路线图状态段整体陈旧，见下）。

### 顺带立项：NX-20 路线图状态段整体陈旧

`docs/INTERNSHIP_ROADMAP.md` 是**带日期的记录**，line 3 已把源码基线评估定为「历史证据保留」。已核实陈旧点至少四处：顶部注记与 line 215 的「真实模型实验额度尚未在本次任务中设定或使用」（已被 NX-08 的约 $4.96 推翻）、line 194 的 M5 出口「旧 57 条回归」（现为 200 条）、line 213/215 的 M7 出口、line 233-239 §6 的「当前可以写…完成 57 条回归及 Windows/Linux × Node 22/24 CI」（且「Linux」与 README 实际使用的「Ubuntu/Windows」不一致）。

**NX-09 不改它**：只改 §6 会让全文自相矛盾，且违反该文件自己的修订注记惯例。按 NX-17 的先例（改前发现的相邻缺陷另立待办，不塞进当前提交）立项 NX-20，须整体处理。

### 验证（全部零付费）

```
pnpm check            # syntax ok: 84 files
pnpm test             # tests 200 / pass 200 / fail 0 / skipped 0
pnpm fixtures:check   # 14 项，初始 0/14、参考 14/14
pnpm eval:offline     # planned 12 / executed 12 / accepted 12
```

外加各步的 grep 判据（见上）。五条命令均不读 `.env`、不出网、不调用付费模型。

## NX-08f 对照 B：现有裁剪 vs 裁剪加有界工具输出


- 关联：NX-08 的第二条对照，也是 `armA`/`armB` 明确归属对照 A 之后空出来的那一支。状态：**in_progress**。整批上限与阶段尚未预注册（见 PLAN 的「对照 B 因此不再有对应的阶段与上限」），本节按子步骤累积证据。

### 与对照 A 的两处结构差别

- **不受会话组成前置限制**。对照 A 要产生差异，会话里必须存在**已结束且可裁剪的旧任务**（`context-runtime.ts:29,68-74` 只移除 `!protected && complete` 的组），所以它必须用多阶段序列。有界工具输出改变的是**当前 task 内部**的历史规模，而当前 task 恒 `protected`、无法被裁剪——单任务会话下无界臂就会 `context_overflow`、有界臂完成，两臂可直接分辨。
- **判别量是 `context_overflow` 这个结构性事实，不是 `accepted`**。因此 NX-08g0 判定的「任务集天花板效应」不会让对照 B 失效：它不需要两臂在通过率上分出高低。

### 自变量：为什么是「同一插件的不同配置」而不是「装 / 不装」

`src/plugins/tool-results.ts` 在 `apply()` 里**无条件**注册 `read_tool_result`（`:45-53`），而 `tools.schemas()` 每次请求都把工具表交给模型，`token-estimator.ts:10` 又把它计入输入估算。因此「装 / 不装」会让两臂的 `tools` 数组相差一整个条目——既改变模型看到的能力，也改变估算，被比较的就不只是有界性，违反 R-21 的「两臂共用同一 prompt 与工具」。

改用 `maxPreviewBytes`：两臂都装载同一个插件，有界走生产默认（`positiveLimit` 的 16 KiB 预览），无界抬到 64 MiB（`UNBOUNDED_PREVIEW_BYTES`，bash 单流采集上限 8 MiB 经 JSON 转义后最坏约翻倍，仍装得下）。两者的工具与 schema 逐字相同，唯一差别是结果是否被投影截断。**生产代码零改动**——`maxPreviewBytes` 是现成配置项。

### NX-08f-1 工具输出开关与两臂装配 — done（2026-10-01，零付费）

- **改动**：`scripts/eval-fixture.ts` 新增 `ToolOutputMode`（`{ bounded: boolean }`）与 `UNBOUNDED_PREVIEW_BYTES`，`runFixtureTask` 追加**第 5 个可选位置参数** `toolOutput`。不传时不装载插件，既有阶段（screening / armA / armB / sequence）与全部离线用例的行为一字不变。
- **验收**：`test/eval-runner.test.ts` 新增用例用同一个 fixture（`boundary`）、同一段 300 KB bash 输出、同一预算，只切 `bounded` 一个参数，并**从会话事件里读回结果形态**（`runFixtureTask` 只在给出 `sessionDirectory` 时落盘）：
  - `bounded: true` → 恰一个 `tool/result`，`stdout.previewTruncated === true`、带 `ref`、`stdout.text` 恰 8,192 字节（= `maxPreviewBytes`/2）且**不含**末尾哨兵；
  - `bounded: false` → `stdout.text` 以末尾哨兵结尾、>200,000 字节、**无** `previewTruncated`。
- **一处易错点（已写进用例）**：`tool/result` 的内容是 `CommandResult` 的 JSON，**命令原文也在里面**，末尾哨兵因此在 `command` 字段出现一次。判断「结果有没有被截断」必须看 `stdout.text` 而不是整段 JSON——第一版断言整段 JSON 时被这条绊住。
- **回归**：`pnpm check` 84 文件语法通过；`pnpm test` **196/196**（原 195，新增 1 条）。未调用付费模型。

### NX-08f-2 单任务 fixture `audit` — done（2026-10-01，零付费）

- **为什么必须新建**：现有 12 个单任务 fixture 没有一个能自然越过输入目标。实测最大的是三份 66.7 KiB / 350 行的 `diagnostics/trace.log`（`pagination` / `query` / `csv`），但它们的任务只要求 grep 定位、不要求遍历，读遍整个工作区也只有约 20.2k token。`pipeline` 单阶段更小（约 6.7k），越线靠的是跨阶段累积——那是对照 A 的路径。
- **形态**：单任务。数据集 `data/records.jsonl` 是「原始字段 + 数据集给出的期望规范值」的金标数据；`src/normalize.mjs` 把原始字段规整后必须逐条等于 `expected`；`src/audit.mjs` 的 `auditRecords` 报出不一致项；受保护的 `report.mjs` 把每一条不一致连同**原始值、规整结果、期望值与该字段的规范形式**一起打印出来。
- **为什么模型会真的跑报告**：公开的 `check.mjs` 只有一条断言，失败输出是一行 `AssertionError`（实测 `1863 !== 0`），指不出是哪条记录、哪个字段；`TASK.md` 指向 `report.mjs`。用例里把这条性质钉死了——断言公开检查的输出**不含** `field=`，否则模型可以直接读 `check.mjs` 反推规则、报告就不会被跑，「无界」那一臂也就不会产生大输出。
- **规模（实测）**：数据集 1600 条、297,726 字节；完整报告 **909,266 字节 ≈ 276,994 估算 token**，是输入目标 65,536 的 **4.23 倍**。用例用项目自己的估算器量而不是字节数——CJK 与 ASCII 的 token 单价不同，字节数会给出错误的余量。违规 1863 条，三条轴各有：`KIND name 534`、`KIND email 458`、`KIND amount 871`（用例逐条断言三轴都非零，防止改生成器时塌成单轴）。
- **（2026-10-01 订正，NX-08f-4c）**：上面的 **909,266 字节 / 276,994 token / 4.23 倍**是本步交付时的读数。f-4b 发现报告源码里的散文规则是一处泄露后，f-4c 把它去掉，报告随之缩到 **745,243 字节 / 223,573 token / 3.41 倍**。数据集的 1600 条 / 297,726 字节与三条轴的违规计数（534 / 458 / 871）**不受影响**。原文保留以便对照。
- **三条缺陷轴，每条一个真实缺陷、分布在两个文件里**：
  1. `normalizeName` 只 `trim`，不折叠内部连续空白（约 1/3 的记录带缺陷）；
  2. `normalizeEmail` 只 `trim`，不小写化（约 2/7）；
  3. `normalizeAmount` 用 `String(Number(value))`，吃掉规范形式末尾的 0（约 1/2，只有金额本身以 0 结尾的记录才违规，因此是子集轴而不是恒违规）；
  4. 另有 `audit.mjs` 的复制粘贴缺陷——email 字段用的是 `normalizeName`，因此**即使把 `normalizeEmail` 修对，email 违规也不会消失**。只改一个文件解决不了，这是「跨文件修改」的落点。`normalizeEmail` 被 import 却未被使用，模型读源码时能看到这条线索。
- **数据集可复现**：`generate.mjs` 用确定性 LCG 而不用 `Math.random`，记录数、取值池、缺陷比例与种子都在那个文件里，重跑同一条命令得到逐字节相同的 `records.jsonl`。这比现有 `trace.log` 那种无生成器的二进制式产物更可核对。
- **独立验收的两个方向**（`verify.mjs`）：规范记录必须一条都不报（第 x1 条三个字段各需要一条不同规则，因此同时钉住三条规则与「email 用的是 email 的规整器」）；反过来，结构上不规范的记录必须报到**正确的字段**上。缺了反向那一半，「让 `auditRecords` 恒返回空数组」就能通过。取值域与工作区数据集有意错开（`quinn` / `frost` / `vertex.example`），防止针对 shipped 数据特判。
- **公开检查也堵了同一个洞**：`check.mjs` 在断言之外多一条反向断言 `auditRecords([{ id: 'probe' }]).length >= 1`。它只用 `TASK.md` 已经写死的「三个字段缺一不可」，不泄露 name / email / amount 各自的规范形式。
- **回归**：`pnpm fixtures:check` **14 项**全部「初始失败、参考通过」（`audit` 初始退出 1、参考 `acceptance passed: audit`）；`pnpm test` **198/198**（原 196，新增 2 条：仪器规模与三轴、数据集与报告生成器受保护）；`pnpm eval:offline` 仍 **12/12**（`screeningIds` 未动）；`pnpm check` 84 文件语法通过。未调用付费模型。

### NX-08f-3 离线机制证明 — done（2026-10-01，零付费）

- **要证明的东西**：只切「工具输出是否有界」这一个参数，同一台 `audit` 仪器、同一份预算、同一段工具序列，两臂的结局是否真的分叉。这一步**不依赖真实模型**——脚本适配器给出固定序列（跑公开检查 → 跑报告 → 读两个源文件 → 改两个源文件 → 复跑检查），因此测到的是 Harness 的机制。真实模型是否会真的产生那份报告，是 f-4b 的付费烟测要回答的，本步结论不得外推。
- **同一装置的两处落点**：`test/eval-runner.test.ts` 的用例钉行为（断言两个结局与峰值区间），`docs/context-budget/nx08f-output-probe.mjs` 把数值打出来供人核对与回填。改一处要同时改另一处，两边的口径写在各自文件头。
- **实测（单次 run 预算 16 请求 / 2,000,000 token，输入目标 65,536）**：

  | 臂 | 状态 | 验收 | 请求 | 工具 | 峰值估算输入 | 投影次数 | 未发出投影 |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | 有界 | `completed` | `true` | 8 | 7 | **8,703** | 8 | 0 |
  | 无界 | `context_overflow` | `false` | 2 | 2 | **343,813** | 3 | 1 |

- **两臂的差别确实只在结果有没有被截断**：工具序列逐条相同、预算相同、初始工作区相同，且**两臂都只用了 2 次工具调用时就已经分叉**（无界臂停在报告之后、下一阶段也跑不起来）。峰值估算输入相差 **39.5 倍**，而这一列正是处理本身设定的量。
- **溢出不是裁剪失效造成的**：单任务会话里当前 task 恒 `protected`，用例断言两臂的 `removedTaskIds` 都是空数组。这是对照 B 与对照 A 的结构差别——对照 A 必须先构造出可裁剪的旧任务才可能分叉，对照 B 不需要。
- **「已准备但未发出」有据可查**：无界臂的 `unsentProjections === 1`。`requestId` 在投影之前生成（`agent-loop-runtime.ts`），所以那条越过输入目标、随后抛 `BudgetStop('context_overflow')` 的投影在日志里仍可辨认，有界臂则为 0。
- **回归**：`pnpm test` **199/199**（原 198，新增 1 条）；`pnpm check` 84 文件语法通过。未调用付费模型。

### NX-08f-4 接好诊断阶段 `smoke` — done（2026-10-01，零付费）

- **目的**：让付费烟测能被既有的 `--phase` / `--plan-only` 机制调度。这一步必须早于 f-4b，否则「跑什么、上限多少、差在哪」在花钱之前无从核对。
- **新增诊断阶段 `smoke`**，跑 `boundedIds`（即 `audit`），1 次运行。上限取**单次 run 预算的理论上界**（32 请求 / 2,000,000 token），与 `sequence` 同口径：该阶段的计划里只有 1 个 fixture，整批上限本来就不构成中途制动，取更紧的值只会把一次跑完的烟测变成带 `aborted` 的退出码 1。**它不进 `batchPhases`/`batchCaps`**——对照 B 正式的两臂（`armC`/`armD`）与它们的上限留到 f-5 按实测预注册，`batchCaps` 仍是 `{18, 3_200, 88_000_000}`。
- **新增 `toolOutputPolicy(phase)`**：`smoke` 返回 `{ bounded: false }`（无界），其余阶段返回 `undefined`（不装载插件）。烟测取无界是刻意的——它要回答的正是「模型会不会真的产生大输出」，那是有界臂永远问不出来的问题。
- **一处重构**：`ToolOutputMode` 从 `eval-fixture.ts` 移到 `eval-runner.ts`。阶段 → 模式的映射是策略，策略模块（`eval-runner` 的 `armPolicy` 旁边）才是它的落点，驱动只负责按模式装配。`import` 是类型级的，两文件不构成运行期循环。
- **预演必须看得见差异**：`--plan-only` 分支新增一行打印工具输出模式。对照 A 的臂间差异（`inputTargetTokens`）已经在预演里，对照 B 的差异不打印就等于预演失效。只打语义不打数值——具体预览上限属于驱动侧实现细节，写死在入口会多出第二处需要同步的常量。
- **验收（实测命令输出）**：
  - `pnpm eval:screening --phase smoke --plan-only` → `smoke-full: 1 个任务 × 1 次重复 = 1 次运行：audit`、`工具输出：无界（结果原样进入历史，不截断）`、证据目录 `.eval-evidence/smoke-full`；**未建立目录、未发出请求、不需要密钥**。
  - `pnpm eval:screening --plan-only` 与 `pnpm eval:sequence --plan-only` 仍打印 `不装载 tool-results 插件（既有阶段的行为）`——既有阶段行为一字不变。
  - `test/eval-runner.test.ts` 新增用例钉住 `toolOutputPolicy`（只有 `smoke` 非空）；`phaseCaps` 与 `batchCaps` 的逐值断言同步；`test/eval-cli.test.ts` 的 phases 循环与「unknown phase」错误串加入 `smoke`（错误串顺序敏感）。
- **回归**：`pnpm test` **200/200**（原 199，新增 1 条）；`pnpm check` 84 文件语法通过。未调用付费模型。

### NX-08f-4b 真实模型烟测 — done（2026-10-01，付费约 $0.02）— **结果：未观测到处理生效**

- **命令与规模**：`pnpm eval:screening --phase smoke`，1 次运行，`deepseek/deepseek-v4-flash`（服务端回显 `deepseek-flash`），无界工具输出。证据在 `.eval-evidence/smoke-full/`（不入库）。
- **结果**：`completed`、`accepted=true`、**7 请求 / 12 工具 / 138,931 token**（输入 134,678、输出 4,253）、主动 21.9 秒、审批 0；7 条 usage **全部来自 provider**、估算回退 0 次。逐阶段峰值估算输入 **33,507**，是输入目标 65,536 的 **51%**——**没有越过，`unsentProjections` 为 0，一次裁剪都没有**。
- **模型实际做的 12 次调用**（从 `assistant/tool_calls` 逐条读出）：

  | # | 调用 | 结果字节 |
  | --- | --- | --- |
  | 1 | `bash 'find . -type f … \| head -50 && echo "---" && ls -la'` | 1,004 |
  | 2–4 | `read_file` `check.mjs` / `src/normalize.mjs` / `src/audit.mjs` | 938 / 554 / 1,021 |
  | 5 | **`read_file report.mjs`** | 1,620 |
  | 6 | `read_file data/records.jsonl` | **32,832**（撞上 tool 的 32 KiB 上限） |
  | 7 | `read_file package.json` | 145 |
  | 8 | `read_file data/records.jsonl startLine=173` | **32,770** |
  | 9–10 | `write_file src/normalize.mjs` / `edit_file src/audit.mjs` | 951 / 383 |
  | 11 | `bash 'node check.mjs'`（带 verification） | 470 |
  | 12 | **`bash 'node report.mjs \| tail -5'` + 自写探针** | 1,888 |

- **两处泄露，都是本 fixture 自己造的**，模型因此**从未在破损状态下跑过 `report.mjs`**：
  1. **`report.mjs` 的源码里有 `RULES` 映射**（1,404 字节的文件，把三条规范形式写成了可读文本）。我当初把规则放进生成器源码，是为了让报告「自解释」；代价是**读源码 = 读报告的全部信息量**，而源码只有 1.4 KB。模型的总结里直接写着「Canonical rule **(from `report.mjs`)**」。
  2. **数据集每行自带 `expected`，`TASK.md` 又明说「带一份期望的规范值」**。模型只读了 2 块（32,832 + 32,770 = 65.6 KB，占数据集 297.7 KB 的 **22%**）就覆盖了三条规则——因为无论怎么抽样，raw/expected 对照都在前两块里。
- **它确实在收窄**：唯一一次跑 `report.mjs` 是在**修好之后**，而且写的是 `node report.mjs | tail -5`——那时输出已经只剩 `SUMMARY 0`。整批**没有任何一条 bash 结果超过 2 KB**，最大的两条是 `read_file` 撞上 32 KiB 上限的那两块。
- **可以写什么、不可以写什么**：本批次**未观测到处理生效**——真实模型没有产生大输出，对照 B 在这个 fixture 上**没有分辨力**。**不得**外推成「有界工具输出无影响」，也不得用 n=1 断言「模型总是收窄」；能说的只有这一条轨迹上模型的行为。这是 PLAN 风险表第 ① 行的情形，处置按 NX-08e2 的教训：如实记录，不修改已跑的预注册数字。
- **成本**：约 **$0.02**（139k token，按价格页 off-peak 口径、无缓存命中；算法与 NX-08g 报告一致）。这是 NX-08f 目前为止唯一的付费项。

### NX-08f-4c 修掉仪器的第一处泄露 — done（2026-10-01，零付费）

- **改的是什么**：f-4b 的烟测显示模型**读了 `report.mjs` 的源码就拿到了全部规则**（1,404 字节的文件里有一个 `RULES` 映射，把三条规范形式写成了可读的中文句子），于是它从没在破损状态下跑过报告。这一步把那个映射去掉：报告只逐条打印「原始记录 / 当前的规整结果 / 规范值」三元组，**规范形式只能从这三者的对照里自己读出来**，`report.mjs` 源码里不再有任何一句规则文本。
- **同时改掉的是任务说明**：`TASK.md` 原文写着「数据集的每条记录都带一份期望的规范值」——等于直接把「抽样数据就能得到规则」这条捷径指给模型看。现在只说 `report.mjs` 逐条打印不一致项。
- **只改这一个变量**。PLAN 的 D-11 要求「先固定基线，再每次只调整一个因素」，因此这一步**不动数据集的 `expected` 字段、不动违规比例、不动工具序列**——第二处泄露（数据行自带期望值，抽样即可反推规则）仍然存在，它是否足以独立让仪器失效，由重跑回答。把两处一起改会分不清是哪一处起了作用。
- **规模变化**：报告由 909,266 字节 / 276,994 token / 4.23 倍缩到 **745,243 字节 / 223,573 token / 3.41 倍**（去掉的是每个违规块里那行散文规则）。数据集与三条轴的违规计数一字未变。
- **用例同步**：`test/coding-fixtures.test.ts` 的余量断言由「> 4 倍」改为「> 3 倍」并写明理由——余量要买的是「一条不截断的结果就足以把当前 task 顶过输入目标」，不是尽量大。
- **回归**：`pnpm test` **200/200**；`pnpm fixtures:check` 14 项仍「初始失败、参考通过」；`pnpm check` 84 文件语法通过。未调用付费模型。

### NX-08f-4c 重跑烟测 — done（2026-10-01，付费约 $0.03）— **结果：仍未观测到处理生效**

- **命令**：`MINI_DSH_EVAL_EVIDENCE_DIR=.eval-evidence/smoke2-full pnpm eval:screening --phase smoke`（换目录是为了保留第一次的证据，`ensureWritable` 本就拒绝覆写同一目录）。1 次运行，`deepseek/deepseek-v4-flash`，无界工具输出。
- **结果**：`completed`、`accepted=true`、**13 请求 / 23 工具 / 165,626 token**（输入 155,344、输出 10,282）、主动 57.4 秒；逐阶段峰值估算输入 **26,791**，是输入目标的 **41%**（比第一次的 51% 还低）；**零裁剪、零未发出投影**；13/13 usage 来自 provider。
- **它换了策略，但避开的还是同一件事**：第一次用 `read_file` 分块抽样数据集，这次用 **6 次 `node -e` 自写探针**——在脚本里 `readFileSync` 整份数据集、算完只打印小摘要。**整批最大的一条工具结果只有 4,843 字节**（`wc -l data/records.jsonl; head -20 …`）。**它从头到尾没有在破损状态下跑过 `report.mjs`**；唯一两次跑到它（第 19、22 次调用）都发生在改完代码之后，其中一次还写成 `node report.mjs | tail -5`，另一次 `node report.mjs | cat`（那时输出已只剩 `SUMMARY 0`，492 字节）。
- **它自己说明了规则从哪来**：改写后的 `src/normalize.mjs` 里留了一行注释「规范形式（**由数据集的 expected 值反推得到**）」。**因此第二处泄露才是实际生效的那条路径**——去掉源码里的散文规则（f-4c）没有改变结局，符合「一次只改一个因素」的预期读法：改掉的确实是真泄露，但它不是模型走的那条。
- **可写与不可写**：本批次仍是**「未观测到处理生效」**。n=2 且两次都取同一侧，仍**不足以**写成「有界工具输出无影响」或「模型总是收窄」；能说的是**这条链路上两次运行的机制解释一致**。

### 关于仪器为什么难成立——一个可检验的解释

两次运行指向同一机制，值得单独记下来，因为它解释的是 **Harness 的假设**而不是模型的个性：

- **给 agent 一个通用 shell，它就能把大数据降维成小摘要。** 模型不需要把 745 KB 的报告或 297 KB 的数据集读进上下文——它写一段 `node -e`，让数据在**工具进程里**被消费，只把聚合结果带回来。`read_file` 的 32 KiB 上限、`report.mjs | tail -5`、`wc -l && head -20` 全是同一件事的不同写法。
- **因此「有界工具输出」买到的保险，是「agent 没有把结果降维」的那一类情形**（它必须逐字理解内容，而不是对它做计算）。NX-07 的设计没有错，但它防的是另一类失控。
- **这条解释是可检验的**：要让它失效，任务的内容必须**无法被脚本降维**——例如必须逐字理解的长文档、或只有人（模型）读过才能判断的语义。把它做成 fixture 意味着换一类任务，不是继续调现有的 `audit`。
- **一条方法上的红线**：如果继续改 fixture 直到出现预期的分叉，那就是在**按结果挑仪器**——与 NX-08e2「外推值被实测推翻」那次的教训同源。本轮到此为止，是否换任务形态由人决定。

### 子步骤与提交边界

| 子步 | 内容 | 付费 | 状态 |
| --- | --- | --- | --- |
| NX-08f-1 | 工具输出开关与两臂装配（`runFixtureTask` 第 5 参 + 单测） | 否 | **done** |
| NX-08f-2 | 新增单任务 fixture `audit`（大输出仪器） | 否 | **done** |
| NX-08f-3 | 离线机制证明（同 fixture 下无界臂溢出、有界臂完成）+ 诊断探针 | 否 | **done** |
| NX-08f-4 | 接好诊断阶段 `smoke`，使付费烟测可被 `--phase`/`--plan-only` 调度 | 否 | **done** |
| NX-08f-4b | 真实模型烟测：模型是否**真的**产生大输出 | **是**（需单独授权） | **done — 未观测到处理生效** |
| NX-08f-4c | 修掉报告源码里的散文规则，重跑烟测 | **是**（重跑另授权） | **done — 仍未观测到处理生效** |
| NX-08f-5 | 按实测预注册 `armC`/`armD` 的 `phaseCaps` 与 `batchCaps` | 否 | **不开跑**（仪器未成立） |
| NX-08f-6 | 正式批次（1 fixture × 6 次重复 × 2 臂） | **是** | **不开跑** |
| NX-08f-7 | 报告回填（NX-08-REPORT / CHANGES / TASKS / PROGRESS） | 否 | **done** |

顺序不可调换：先离线证明**开关**有效（f-3），再花钱测量**模型**是否产生差异（f-4b），最后才按实测预注册（f-5）。这正是 NX-08e2 的反面——那次先用 n=1 外推定案，再被 n=6 否证。

**收尾（2026-10-01）**：f-4b 与 f-4c 两次烟测都得到「未观测到处理生效」，且第二次给出了可检验的机制解释（agent 用自写探针把大数据在工具进程里降维）。**f-5/f-6 因此不开跑**——对照 B 的自变量从未被触发，预注册没有实测可依。**继续改 fixture 直到出现预期的分叉就是按结果挑仪器**，与 NX-08e2「外推值被实测推翻」的教训同源；是否换一类「无法被脚本降维」的任务重建仪器由人决定，不属于本步。结论已并入 [NX-08-REPORT 的 NX-08f 一节](NX-08-REPORT.md#nx-08f-对照-b仪器未成立)。

## NX-08g 评测报告与结论

- 关联：NX-08 的收尾项；NX-08e 与 NX-08g0 的合并结论。状态：done（2026-10-01）。**不调用付费模型、不新增运行、不改 `src/` 与 fixture**；全部数字从既有证据目录的 `runs.jsonl` 与 `sessions/*/events.jsonl` 读出。
- **交付物**：[NX-08-REPORT.md](NX-08-REPORT.md)。它合并 NX-08d 筛查跑与 NX-08e 对照 A 两次实验，对应路线图 4.5 的「需要报告」清单逐项分列两个批次；逐步证据仍在本文件、参数仍在 PLAN，报告不复制它们。选独立文件而不是本文件里的一节，是因为 NX-09 的 README 要链「实验报告」，而这两次实验在本文件里没有单一对应节（NX-08c 的估算误差只引用、不重述数值）。
- **验收**：含样本量、重复间波动、失败案例、成本与不可行项；不写未验证的提升比例；**引用 NX-08g0 的判据**，并把「**结局饱和**（方差为零，量不出差异）」与「**样本量小**（1 条序列，区间宽度无意义）」作为两条独立限制分别陈述；harness 行为（裁剪生效、预算未触顶、编辑写保护、命令闸门误判）与真实模型能力（通过率、提升比例、泛化）分开写。
- **本步新算的一处**：筛查跑的工具级统计此前没有，为补齐报告的项目表从原始事件现算——编辑失败率 **2/17 = 11.8%**（两次都是 `oldText not found`，都落在 `pagination`：工作区是 CRLF，模型两次 `edit_file` 被挡回、改用 `write_file` 成功）、**真失败 0 次**（唯一一次非零退出的验证是模型自写 `node -e` 探针失败，同一命令里 `check.mjs` 已打印 `public checks passed`）、探针 4 次 / `check.mjs` 18 次。筛查的 11.8% 高于对照 A 的 4.0%，原因是**分母不同**（17 vs 150）而不是任务更难，两个数不可直接比较。
- **口径订正（2026-10-01）**：把下文 NX-08e 节的探针口径明确为「命令中含 `node -e` 的 bash 调用」，并按此把 armA 由 20 订正为 **21**（逐次 1 / 1 / 19）、两臂合计由 95 订正为 **96**。此前漏计了一条把探针接在 `check.mjs 2 &&` 之后的复合命令；该命令同时计入 `check.mjs` 调用数，两组数相加会大于 bash 调用总数。只影响这一个数，方向性结论不变，NX-08e 节与 TASKS／PROGRESS 已同步。
- **未纳入本步**：NX-08f（对照 B，未预注册、未开跑）、NX-08h（打破天花板，需新契约与付费授权）、NX-08c 的数值（只引用）。报告不含任何通过率型结论或提升比例。

## NX-08g0 任务集天花板效应：定性、边界与补救排序

- 关联：NX-08g 报告的前置。状态：done（2026-10-01）。**不调用付费模型、不新增运行、不改 `src/` 与 fixture。** 此前它只是散落在各处的一句旁注（「任务集有天花板效应」），本步把它展开成可核对的判据与可执行方案。

### 现象与判据

两处**互相独立**的测量都取满值：

| 实验 | 规模 | 结果 |
| --- | --- | --- |
| NX-08d 筛查 | 12 个单任务 fixture × 1 次 | **12/12 accepted**，零拒绝、零不可行、零基础设施失败 |
| NX-08e 对照 A | 1 条十四阶段序列 × 3 次重复 × 2 臂 | **6/6 accepted**，零 `max_steps`、零 error、零未发出投影 |

判据是**方差为零**：以 `accepted` 为分子的任何统计量在两次实验里都没有可用的变异，因而**没有分辨力**——不是「差异很小」，是「量不出来」。这与样本量是**两个独立的限制**：样本量小影响的是估计的区间宽度，天花板效应让被估计的量本身失去取值。报告里必须分开陈述。

### 天花板是什么做的

不是「任务简单」这么笼统。三条可核对的机制：

1. **公开且受保护的 oracle 就在工作区里，任务说明直接给出命令。** 十四个阶段的 `TASKS/NN-*.md` **全部**以「完成后运行 `node check.mjs N`」结尾（如 `TASKS/01-parse.md`、`TASKS/14-audit-delta.md` 末段），而 `check.mjs` 位于初始工作区、受验收保护、可无限次重跑。模型因此不必*一次写对*，只需*能收敛到绿*。6 次运行里它跑了 **151 次验证**（均值 25.2 次/运行）、**118 次 `check.mjs`**、**96 次自写 `node -e` 探针**（探针口径见「工具级统计」一节的订正）——oracle 不只是可用，是被大量使用且几乎免费。
2. **收敛确实发生过，而且都在同一阶段内完成。** 5 次真失败全部随后再次编辑并转绿，没有一次把失败带到下一阶段（见上节工具级统计）。
3. **预算从未成为约束。** 6 次运行零 `max_steps`；单阶段最高用量为 14/32 请求（44%）、1,355,463/2,000,000 token（68%，armA），未触顶。

三条合起来：**这份 fixture 测量的是「在有完整、即时、廉价 oracle 的条件下能否收敛」，不是「能否独立产出正确实现」**。这个区别决定了 12/12 与 6/6 各自能支持什么结论。

### 因此现在就不该写的结论

- 任何**通过率形式的能力结论**（模型多强、哪条臂更好）——没有变异。
- 任何**提升比例**（「裁剪让通过率提高 X%」）——同上；NX-08e 连处理效应都测不出。
- 把 12/12 或 6/6 **外推到长任务、大仓库、无公开检查的真实场景**——机制 1 在这些场景里不成立。
- **可以**写的：链路可用性（真实模型能在这条 Harness 上跑通并交付）、仪器的有效性（裁剪确实生效、两臂分叉是结构性的）、成本与用量的量级。

### 换连续指标能不能救

**对这个对照不能。** NX-08e 里唯一有明显差异的连续指标是 token，而 token 正是处理本身设定的量——裁剪的定义就是少喂历史，所以它是**操纵检查**，不是结局。请求数只差 5.4%，墙钟反而更长，修复次数 1 对 4 在 n=3 且挤在同一阶段。**当处理的定义直接改变某个指标时，那个指标就不能再当结局。** 换指标只在「处理不直接作用于该指标」时才可行——修复次数勉强算一个，但 n=3 撑不住。

对筛查跑（无处理，只是能力基线）换指标没有意义：没有可比的两组。

### 补救方案（排序，含成本）；**本轮一条都不执行**

| # | 方案 | 攻击哪条机制 | 成本 | 代价 / 风险 |
| --- | --- | --- | --- | --- |
| 1 | 把「能力结论不可写」固化成文档口径 | — | **0**（本轮已做） | 无 |
| 2 | 增设**无公开检查**变体：工作区不含 `check.mjs`，只能按 SPEC 自验 | 机制 1 | 离线改造 0 元；**验证需一次付费跑** | 改变 fixture 契约，需新的预注册与独立验收口径 |
| 3 | 提高阶段难度（跨多文件重构、规格留冲突需判断、引入不可逆步骤） | 机制 1、2 | 离线改造 + 付费验证 | 参考解可能也要重界定；容易做过头变成「不可解」 |
| 4 | 收紧单次 run 预算，让预算成为真约束 | 机制 3 | 0（改参数） | 变成另一种实验（测预算压力），不再是「自然走出的历史规模」 |
| 5 | 换带公开失败率的任务源（真实仓库 issue） | 1、2、3 | 高（构建 + 维护 + 多次付费） | 超出当前 fixture 框架范围 |

**2 是唯一直接打在机制上的低成本方案**，而且 fixture 部分可以离线改好——但要花钱才能知道它是否真的产生失败。3 与 5 更彻底、成本更高。**本轮不执行 2～5 中任何一条**：它们各自都需要新的预注册与明确授权，且 NX-08f（对照 B）的优先级更高。

### 对现有任务的处置

- NX-08d 与 NX-08e 的结论**不做追溯修改**：它们各自写明了边界，本次只是把边界从一句话展开成可核对的判据。
- NX-08g 报告须引用本节，并把「结局饱和」与「样本量小」作为**两条独立的限制**分别陈述。
- 方案 2/3 建议单独立项（**NX-08h**）承接；开跑前单独预注册，**不得**沿用本轮的 `phaseCaps` 数字。

## NX-08e 对照 A：全历史 vs 现有裁剪（实测）

- 关联：NX-08 的正式对照批次。状态：done（2026-10-01）。**本步调用付费模型**（约 $4.8～9.6，见下）。
- **规模**：1 条十四阶段序列 × 3 次重复 × 2 臂 = **6 次运行**，模型 `deepseek/deepseek-v4-flash`（服务端回显 `deepseek-flash`），窗口 1,000,000。两臂共用同一 prompt、初始工作区、验收器与单次 run 预算，**差异只有输入目标**（armA 1,000,000 ／ armB 65,536）。证据在 `.eval-evidence/armA-14stage/` 与 `.eval-evidence/armB-14stage/`（不入库）。
- **前置条件已满足（R-21 的两条）**：**会话组成**——十四阶段在同一会话内按序下发，每个阶段新 `taskId`，先前阶段成为可裁剪的旧任务；**规模**——armA 三次的峰值估算输入为 123,064 / 182,538 / 145,083，远超 65,536。两臂因此确实会产生差异位置，不是等价对照。

### 处理确实生效（这是 e2-4 要买的那个东西）

| 臂 | # | 结果 | 首次裁剪落在 | 受处理阶段 | 峰值估算输入 |
| --- | --- | --- | --- | --- | --- |
| armB | 0 | accepted | 第 8 阶段 | 7/14 | 65,533 |
| armB | 1 | accepted | 第 6 阶段 | 9/14 | 65,145 |
| armB | 2 | accepted | 第 6 阶段 | 9/14 | 65,314 |
| armA | 0 / 1 / 2 | accepted | **从不裁剪** | 0/14 | 123,064 / 182,538 / 145,083 |

上一轮 6 阶段批次的对照：3 次 armB 里 **1 次完全没触发**（峰值 50,719，与 armA 行为完全相同），另两次只在最后 1～2 个阶段触发。现在 **3/3 触发，最低 7 个受处理阶段**。加阶段这一步的目的由此达成。

逐阶段峰值估算输入（三次均值）显示分叉是结构性的，不是噪声：

| 阶段 | 1 | 5 | 8 | 10 | 12 | 14 |
| --- | --- | --- | --- | --- | --- | --- |
| armA | 25,045 | 56,415 | 109,156 | 122,533 | 135,736 | **150,228** |
| armB | 18,650 | 47,488 | 63,508 | 64,146 | 65,253 | **56,690** |

两臂在第 1～5 阶段同步增长，第 6～7 阶段开始分离，第 8 阶段起 armB 钉在 65,536 附近而 armA 继续涨到 150k。第 14 阶段相差 **2.65 倍**。

### 结局饱和：这份实验回答不了通过率

**6 次运行全部 `accepted=true`**——退出码 0、stdout 恰好 `acceptance passed: pipeline`、受保护文件零改动、无 `infeasible`、无 `max_steps`、无未发出投影，14/14 阶段全部跑完。两臂各 3/3。

因此**本批不能支撑「裁剪是否损害任务成功」这类结论**，原因不是样本量小，而是**二值结局在两边都取满值**：没有失败可解释。这与「只有 1 条 fixture 序列」是两个独立的限制，必须在报告里分开写。任务集对这档模型而言太容易——NX-08d 筛查跑的 12/12 是同一个病的另一处表现。

### 用量、步数与时间

| | 请求 | token | 输入占比 | 有效时间 |
| --- | --- | --- | --- | --- |
| armA | 261 | **19,861,006** | 98.9% | 18.7 分钟 |
| armB | 247 | **10,838,050** | 97.9% | 19.6 分钟 |
| 比 | 5.4% 少 | **45.4% 少** | — | 大致持平 |

逐次：armA 4,856,014 / 8,841,669 / 6,163,323（极差 1.82 倍）；armB 2,495,773 / 4,145,281 / 4,196,996（极差 1.68 倍）。

**裁剪省的是上下文，不是步数。** 请求数只差 5.4%，墙钟反而略长——每阶段的轮数没变，变的是每轮喂进去的历史。把「token 更少」读成「更快」或「更省事」在这份数据里都不成立。

**provider/estimated 分列（R-21）**：508 条 `model/usage` **全部 `source = provider`**，`estimated` 为 **0**，估算回退一次都没发生。按 token 计为 100% / 0%（该分列从 `sessions/*/events.jsonl` 的 `model/usage` 按 `source` 求和得出，不取自只有条目数的 `RunTaskDetail.usageSources`）。

### 工具级统计：编辑失败率、修复迭代与探针使用（从原始事件补算）

这三项都**从 `sessions/*/events.jsonl` 现算**，未改 `src/`、未重跑任何一次运行。`runs.jsonl` 的设计目标是逐阶段预算与裁剪观测，不含工具级；引用它们时须说明来源是原始事件。

**编辑失败率**——分子是 `file/change-result` 里 `status !== 'applied'` 的条目，分母是全部 `file/change-result`：

| | armA | armB | 合计 |
| --- | --- | --- | --- |
| 编辑变更 | 70 | 80 | **150** |
| 编辑失败 | 3 | 3 | **6** |
| 失败率 | 4.3% | 3.8% | **4.0%** |

六次失败**全部是 Harness 的写入保护触发，不是模型写出坏代码**，且模型每次都当场恢复：

- **5 次** `file conflict: expected <hash>, found <hash>; read again before editing` —— 写入时携带的期望哈希与磁盘不符，是乐观并发保护（编辑基于过期的读）。
- **1 次** `oldText not found; read the exact text including line endings` —— `edit_file` 的字面量匹配失败；工作区文件是 CRLF，这条例外信息里的提示是准确的。

**修复迭代次数**不能直接用「非零退出的验证」（全批 9 次）——那个数会高估。按**断言失败的阶段号与当前阶段号的关系**分类后：

| 分类 | 判据 | armA | armB | 合计 |
| --- | --- | --- | --- | --- |
| 探针 | 命令不是 `check.mjs`，是模型自写的 `node -e` | 1 | 0 | 1 |
| 预期失败 | 断言失败的阶段 > 当前阶段（跑了后面的检查） | 1 | 2 | 3 |
| **真失败** | 断言失败的阶段 **=** 当前阶段 | **1** | **4** | **5** |

**真失败 5 次，全部随后再次编辑（5/5 修复）**，随后的编辑合计 8 个（armA 2 / armB 6）。最多的一次是 armB `25ae27c9` 第 6 阶段：连错两次、三次编辑后转绿。

**5 次真失败里 4 次落在第 6 阶段**（`src/delta.mjs`，把第 5 阶段渲染出的文本反解回「模块名 → 批号」）。这是全序列唯一的难度热点，而 `TASKS/06-delta.md` 正好明文预警过那个坑（「`cycles` 段的成员行同样是缩进行，必须靠段落归属排除」）——**被预告的陷阱仍然绊倒了 3/6 次运行**，说明它是真实的（尽管不大）的难点。

**臂间不能读成效应**：armA 也命中同一个阶段（1 次），真失败在 n=3 下的 1 对 4 分不出处理效应与噪声。这几项是工具级**行为**，不是结局。

**一个附带的观察**：裁剪臂更依赖自写探针。

| | armA | armB |
| --- | --- | --- |
| `bash` 调用 | 107 | 161 |
| 其中 `node -e` 自写探针 | 21（逐次 1 / 1 / 19） | **75（逐次 18 / 24 / 33）** |
| 其中 `check.mjs` 调用 | 52 | 66 |

**口径与订正（2026-10-01）**：探针口径明确为「命令中含 `node -e` 的 bash 调用」。按此口径 armA 为 21，此前记的 20 漏计了一条把探针接在 `check.mjs 2 &&` 之后的复合命令（该命令同时计入上表的 `check.mjs` 调用，所以两组数相加会大于 bash 调用总数）。订正只影响 armA 一个数，方向性结论不变。

逐次看，armB 三次探针数（18 / 24 / 33）**全部高于** armA 的两次最低值 1、1，方向是一致而不是靠某一次拉开的。合理解释是：历史被裁掉之后，模型改用即时探针重新推导行为，而不是依赖会话里已有的验证记录。**但这仍是 n=3 的行为观察，不是结局差异**，报告引用时须标明。

### 成本，以及我在这一步之前把成本报错了

按 PLAN 已写明的算法（价格页 2026-09-30 版；flash 输入 cache-miss、输出；**假设无缓存命中**，这是保守方向）：

- off-peak（输入 $0.15/M、输出 $0.60/M）：armA $3.08 + armB $1.73 = **$4.81**
- peak（输入 $0.30/M、输出 $1.20/M）：armA $6.15 + armB $3.46 = **$9.61**

批次时间窗为 UTC 02:37–03:05，**落在 peak 窗口 01:00–04:00 UTC 之内**；但价格页写明「中国法定假日不计 peak」，2026-10-01 为国庆，故实际应按 **off-peak**，即约 $4.81。两数都列出，因为这一判断依赖假期规则而非代码。

**先前对用户的报价 $16～19 是错的，高了约 2～3 倍。** 错因值得记下：我用 `PROGRESS` 里「6 阶段批次约 $4」反推了一个 $/M 费率，而那个历史金额**本身不可复现**——按价格页即便全按 peak 算，那批 8,188,650 token 也只有 $2.53。**拿一个不可复现的数当基准去外推**，正是本批同一次工作里刚写进口径清单的那条毛病。以后报价一律用价格页直接算。

### 这份数据不支持的结论

- 不写「armA / armB 谁的成功率更高」——6/6 全通过，二值结局饱和。
- 不写提升比例、不写泛化：样本量是 1 条 fixture 序列 × 3 次重复 × 2 臂。
- 不把「token 少 45.4%」读成效率提升——请求数与时长大致持平，省下的是上下文规模。
- 不把「armB 真失败 4 次 vs armA 1 次」读成裁剪导致质量下降：n=3，且 4 次里 3 次挤在同一个阶段、armA 也命中过该阶段。同理，探针数（armB 75 vs armA 20）是行为观察，不是结局。
- 缓存命中未记录：事件流里没有 cache 字段，成本按「无缓存命中」保守计，真实账单应不高于此。

## NX-08e2-4（重启）把序列扩到十四阶段，并按新规模重预注册上限

- 关联：NX-08e / NX-08f 的前置。状态：done（2026-10-01，本地通过）。**本步的付费部分只到诊断跑，对照 A 的正式批次仍未开跑。**
- **为什么重启 e2-4**：e2-3 基于 **n=1** 的烟测判定「6 个阶段足够，e2-4 无需执行」，而对照 A 的首次实测（6 次运行）把这条结论否证了。三次 armB 里**只有两次真正触发裁剪**（首次裁剪落在第 5、第 6 个阶段），第三次的末阶段峰值输入只有 50,719，从未触及 65,536——那次运行的行为与 armA 完全相同，是一条不携带任何处理信息的对照-对照配对。重复间波动（armA 末阶段峰值 108,541 / 84,167，armB 64,374 / 65,293 / 50,719）横跨阈值本身，所以 n=1 的结论约 2/3 的时候成立、且只在最后 1～2 个阶段成立，早不到能改变任务走向。证据在 `.eval-evidence/armA-full/`、`.eval-evidence/armB-full/`。
- **修法是加阶段，但加阶段买到的东西要说清**：阶段数是这个 fixture 里唯一可调的量。10 阶段的诊断跑给出一个跑之前没想清楚的性质——**越过阈值的绝对阶段号大致固定，与总阶段数无关**（历史规模随阶段号近似线性增长），因此加阶段不改变越界位置，只增加越界之后还剩几个受处理的阶段：受处理阶段数 ≈ 总数 − 5。据此再扩到 14，低轨迹也留得下 7 个以上受处理阶段。**加阶段买的是「处理真的生效」，不是统计功效**：样本量仍是 1 条序列 × 3 次重复 × 2 臂、二值结局，NX-08g 的报告不得据此写提升比例。
- **10 阶段诊断实测**（`.eval-evidence/sequence-10stage/`，付费）：1 次运行，status `completed`、accepted `true`、64 请求 / 2,639,688 token。逐阶段末次投影 15.6k → 23.7k → 39.9k → 55.6k → 60.7k｜**第 6 阶段首次裁剪**（第 2 次投影，移除 3 个旧任务）→ 63.5k / 63.5k / 65.1k / 64.8k / 51.8k，后 5 个阶段全部受裁剪。第 5 阶段仍只有 60,652（未越界），越界点在第 6 阶段——与「绝对阶段号大致固定」的读数一致。
- **14 阶段诊断实测**（`.eval-evidence/sequence-14stage/`，付费）：1 次运行，status `completed`、accepted `true`、**132 请求 / 6,379,862 token / 566 秒**。逐阶段末次投影 24.4k → 37.6k → 47.3k → 60.0k｜**第 5 阶段首次裁剪**（第 6 次投影，移除 1 个旧任务）→ 第 6～14 阶段全部受裁剪，移除数 3 → 5 → 6 → 7 → 7 → 8 → 8 → 10 → 11。**峰值 65,183（第 5 阶段），越界后 10 个阶段受处理**——比 10 阶段那版的 5 个多一倍，越界点也与「绝对阶段号大致固定在第 5～6 个」的读数一致。
- **一次读错，记在这里**：这一步开始时我把这次运行当成「被会话中断、没有产出」——判据是 10:27 时目录里只有空的 `sessions/pipeline/`、`runs.jsonl` 还没写出。**实际是它当时还在跑**，10:37 以退出码 0 正常结束，`runs.jsonl` 与 `report.json` 都落了盘。`runs.jsonl` 在整次运行结束时才写，中途去目录里看它缺席并不说明进程已死；这条判据本身是错的，不该再用来判断一次评测跑是否还活着。曾据此建议跳过重跑，所幸这次运行本来就已在进行，没有产生额外花费。
- **重预注册（本步）**：`armA`/`armB` 由每臂 `600 / 15,000,000` 改为 **`1,400 / 40,000,000`**，`batchCaps` 由 `{18, 1_600, 38_000_000}` 改为 **`{18, 3_200, 88_000_000}`**；`phaseCaps.sequence` 已随 `ddb24dd` 改为 `448 / 28,000,000`。
  - requests 取理论上界：3 × 14 × 32 = 1344 → **1,400**（与筛查同口径）。
  - tokens 取「3 × 实测单条 × 2 倍余量」：`3 × 2 × 6,379,862 = 38,279,172` → **40,000,000**。
- **这条 token 值写过两版，第一版是错的，第二版才是实测**：先按 10 阶段的 2,639,688 加上 4 个「同量级」的受裁剪阶段外推得 `2,639,688 + 4 × 311,230 = 3,884,608`，据此定的上限是 24,000,000；本次实测 6,379,862，**比外推高 64%**。原因是 **token 由每阶段请求数驱动，不是阶段数线性外推**——14 阶段平均 9.4 请求/阶段（第 6、9、13 阶段分别用了 17、15、13 次），而 10 阶段那次只有 6.4。按外推值定的 24,000,000 对 3 次运行只剩 25% 余量，而 6 阶段批次的跑次间波动有 2.4 倍宽（0.82M～1.95M/run）——**那个上限正好会犯预注册里明令禁止的错：在中途掐断某一臂，让被比较的东西从上下文策略变成预算**。教训是外推的 token 数不能替代实测，更不能用来定硬中止阈值。
- **顺带修掉一处陈旧注释**：`scripts/eval-runner.ts` 里 `batchCaps` 上方仍写着「整批 156 次运行」，而它早已是 18 次（156 是「12 + 72 + 72」那套已作废的读法）——同一段注释里两个数字互相矛盾，一并改成 18。
- 验证：`pnpm check`（84 文件语法通过）、`pnpm test`（**195/195**，含 `test/eval-runner.test.ts` 里 `phaseCaps` 与 `batchCaps` 的按值断言）、`pnpm fixtures:check`（13 项、初始 0/13、参考 13/13）、`pnpm eval:offline`（12/12）本地通过。三条 `--plan-only` 实测：`armA`/`armB` → 1 项 × 3 次重复 = 3 次运行，1400 请求 / 40000000 token，输入目标分别 1,000,000 / 65,536；`sequence` → 1 次运行，448 请求 / 28000000 token。四条都不建目录、不出网。

## NX-08e2-6 按实测重预注册 `phaseCaps` 与单次 run 预算
- 关联：解除对照 A 的闸门。状态：done（2026-10-01，本地通过）。本次不调用真实模型。
- **为什么必须重算**：`phaseCaps` 的 `armA`/`armB` 原各 72 次运行，按「12 任务 × 2 臂 × 3 次」算出。fixture 变成多阶段序列后，「一次运行」的含义从「一个单任务」变成「整条六阶段序列」，那个算式连同「全程 156 次」一起作废。
- **新旧对照**：`armA`/`armB` 72 → **3** 次；`batchCaps` `{156, 5_200, 98_000_000}` → **`{18, 1_600, 38_000_000}`**。按用户选定的样本量：1 条序列 × 3 次重复 × 2 臂。
- **请求上限取理论上界而非实测**：3 次 × 6 阶段 × 32 请求 = 576，进位到 600。实测只有 159，但请求数 32 是「两臂获得相同工作量」的**约束**；上限若比它更紧，就会在批次中途掐断某一臂，让被比较的东西从上下文策略变成预算。这与筛查阶段同口径（12 × 32 = 384 → 400）。
- **token 上限取实测两倍余量**：3 × 2 × 2,188,159 ≈ 13,128,954，进位到 15,000,000。**只有 1 次观测**，所以这是量级估计不是分布；重复间波动要到对照 A 跑完才知道。单次 run 预算（每阶段一份）仍是每次运行的硬闸门。
- **一处口径纠正，与提问时的口径不同**：提问时给的是「runs 6 / 请求 400 / token 30,000,000」。请求数 400 是按筛查的数量级顺手写的，按上面的算式应当是**每臂 600**；取 400 会让 3 次运行对上一个比理论上界更紧的上限，在第 3 次运行前就可能中止该臂。已按 600 预注册。
- **明确 `armA`/`armB` 的归属**：它们是**对照 A 的两条臂**（`armA` = 全历史，`armB` = 现有裁剪），不是「对照 A 批次 / 对照 B 批次」。此前 PLAN 的 156 = 12 + 72 + 72 隐含了后一种读法；现在按运行期语义固定为前者，并在 PLAN 里写明**对照 B 因此不再有对应阶段与上限**，留待 NX-08f 前单独预注册——不得沿用本轮数字。
- **两臂的差异压缩到一个参数**：新增 `armPolicy(phase, contextWindowTokens)`（`scripts/eval-runner.ts`）。`armB` 返回 `evalPolicy` 本身（文档默认输入目标 65,536，历史超出就移除最旧的完整任务）；`armA` 把输入目标抬到模型窗口，让「输入 ≤ 目标」恒成立，历史只受窗口容量约束。称它「全历史」的边界被写进注释：**不是无限**，输入 + 输出预留 + 容量余量仍须落在窗口内，越过是 `context_overflow` 而不是静默截断。窗口不高于 armB 的目标时 `armPolicy` 直接抛错——否则两臂会被悄悄对调成「armA 裁得更多」，而报告看不出来。输出预留只由 `maxTotalTokens`/`maxOutputTokens` 决定、与输入目标无关（`src/core/run-budget-runtime.ts:38-45`），所以差异确实只在裁剪上。
- **入口跟随阶段**：`scripts/eval-screening.ts` 按阶段选策略（`armA`/`armB` 用 `armPolicy`，其余用 `evalPolicy`），`--plan-only` 把输入目标打出来——臂的差异在花钱之前就看得见；`summary` 也记 `inputTargetTokens`，让证据自带「这是哪条臂」。
- **任务集**：`phaseRegistry` 对 `armA`/`armB` 打开为 `sequenceIds`。两臂用**同一份**任务集是刻意的——对照 A 比较的是上下文策略，不是任务难度。
- 验证：`pnpm test`（192/192，新增 1 条臂差异用例、改写 2 条），`pnpm check`（84 文件）、`pnpm fixtures:check`（13 项、`expected` 全为真，退出码 0）、`pnpm eval:offline`（planned 12、accepted 12，退出码 0）在本机通过。四个阶段的 `--plan-only` 实测：`screening` → 12 项 / 400 请求 / 8M；`sequence` → 1 项 / 192 / 12M / 输入目标 65,536；`armA` → 1 项 / 600 / 15M / **输入目标 1,000,000**；`armB` → 1 项 / 600 / 15M / **输入目标 65,536**。四条都不建目录、不出网、未产生付费请求（`.eval-evidence/` 内容不变）。提交 `f239774`。

### NX-08e2 本批提交的跨平台证据（2026-10-01）

| 提交 | 内容 | CI |
| --- | --- | --- |
| `6978f63` | NX-08e2-1 逐阶段投影观测 | [36798536341](https://github.com/BeforeLanding/mini-DSH/actions/runs/36798536341) 四组 success |
| `c84c5a1` | NX-08e2-2 入口按阶段参数化 | [36798753257](https://github.com/BeforeLanding/mini-DSH/actions/runs/36798753257) 四组 success |
| `1b7d5c9` | NX-08e2-5 验收放宽 | **无独立 run**，见下 |
| `2f20cff` | NX-08e2-3 烟测结论回填（文档） | [36799815136](https://github.com/BeforeLanding/mini-DSH/actions/runs/36799815136) 四组 success |
| `f239774` | NX-08e2-6 重预注册与两臂策略 | [36800057508](https://github.com/BeforeLanding/mini-DSH/actions/runs/36800057508) 四组 success |

- 四组指 Ubuntu / Windows × Node.js 22 / 24，均为 success、无重跑。**今天这批推送均未触发 Deploy ECS**（最近一次 Deploy ECS 仍是 2026-09-30 的 `36661471055`），与 OPS-01 的「部署改为 tag 触发」一致。
- **`1b7d5c9` 没有逐提交的独立 run**：它与 `2f20cff` 在同一次推送里到达 origin，CI 只挂在 tip `2f20cff` 上。该 run 证明这批内容整体通过，**不构成 `1b7d5c9` 自身在 Windows 上的独立证据**。这是 NX-08e1-3 已经记过一次的同一类缺口（攒到最后一起推），本次仍然发生——两步都只在本机验证过 Windows 行为（`pnpm fixtures:check` 与 `pnpm test` 含真实的 Node 子进程验收）。

## NX-08e2-5 验收放宽到 SPEC 的实际要求
- 关联：NX-08e2 烟测暴露的夹具缺陷。状态：done（2026-10-01，本地通过）。本次不调用真实模型。
- **为什么改**：`pipeline` 的独立验收 `verify.mjs` 断言 `diffPlan('order: 1\n', plan)` 抛出的消息匹配 `/missing batches section/`、`diffPlan('totally wrong\n', plan)` 匹配 `/unknown header/`。这两句话 SPEC **没写**、`TASKS/06-delta.md` **没写**、模型可见的公开检查 `check.mjs` **也没有**——它们只是参考解 `delta.mjs` 恰好吐出的字符串。而 SPEC 第 5 节与 `TASKS/06-delta.md` 实际要求的是「抛 `Error`，消息里带从 1 开始的行号」。于是**按 SPEC 实现、只是换了错误消息的解法会失败**：NX-08e2 的烟测正是如此，模型抛 `line 1: expected "source:" section, found "order:"`（带行号，符合 SPEC），却在第 75 行被判不通过，而那一行之前的断言——含两条功能性 `diffPlan` 比较——全部通过。
- **改法**：把两条断言换成 `rejectsWithLineNumber(text)`，断言「必须拒绝」且「消息里有 `line <数字>`」。`missing batches section` 这个**条件**仍被覆盖（输入缺 `batches` 段就必须报错），只是不再钉措辞。验收应当由任务说明决定；改之前是验收比说明更严。
- **参考解随之自洽**：原参考解抛的 `missing batches section` **不带行号**，与它自己那份 SPEC 的那句话相抵触。现在改为指向最后一行有内容的行（`line ${lastLine}: missing batches section`）——文本就是在那里结束、而没有出现 `batches` 段的。
- **防止放宽变成空断言**：新增用例 `the sequence acceptance requires a line number instead of one exact error wording`（`test/coding-fixtures.test.ts`）同时钉两个方向——把参考解的消息替换成**烟测里模型抛的那条**（措辞完全不同、带行号）后验收仍通过；替换成**不带行号**的消息后验收必须失败并给出「expected a line number」。只用前者会退化成「只要抛点东西就算过」。
- **不影响既有读数**：裁剪触发点与验收措辞无关，NX-08e2-3 的逐阶段投影读数不需要重测，也**不需要重跑付费烟测**。
- 验证：`pnpm test`（191/191，新增 1 条，无失败/跳过）、`pnpm fixtures:check`（13 项、初始 13/13 以退出码 1 失败、参考 13/13 通过、`expected` 全为真，退出码 0）、`pnpm eval:offline`（planned 12、accepted 12，退出码 0）、`pnpm check`（84 文件）在本机通过。未产生付费请求。提交 `1b7d5c9`。

## NX-08e2-3 `pipeline` 的真实模型烟测与结论
- 关联：NX-08e2 的核心测量——6 个阶段是否足以触发上下文裁剪。状态：done（2026-10-01）。**首次为 e2 调用付费模型**：`deepseek/deepseek-v4-flash`（服务端回显 `deepseek-flash`），1 次序列运行，成本约 **$1**（input 2,125,115 + output 63,044，按 PLAN 的 flash 峰值口径估算）。
- 命令：`pnpm eval:sequence`（等于 `node dist/scripts/eval-screening.js --phase sequence`），证据在 `.eval-evidence/sequence-full/`（不入库）。协议探测与 NX-08d 一致：回显 `model=deepseek-flash`，流式路径 `complete=true`、usage 来自 provider。
- **结论：6 个阶段足够，触发点是第 4 个阶段。** 因此 NX-08e2-4（增减阶段）**不需要执行**。

| 阶段 | 状态 | 请求 | 工具 | token | 峰值估算输入 | 首次裁剪于第几次投影 | 被丢掉的旧阶段 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 parse | completed | 7 | 9 | 58,351 | 13,757 | — | — |
| 02 order | completed | 5 | 6 | 93,939 | 23,951 | — | — |
| 03 cycles | completed | 9 | 9 | 299,853 | 42,592 | — | — |
| 04 batches | completed | 9 | 10 | 480,928 | **63,710** | **第 8 次** | 01 |
| 05 report | completed | 8 | 8 | 484,792 | 65,496 | 第 1 次 | 01, 02 |
| 06 delta | completed | 15 | 14 | 770,296 | 63,741 | 第 1 次 | 01, 02, 03, 04 |

- 全序列 53 请求 / 56 工具 / 2,188,159 token，主动时间约 293 秒；`completed=1`、`stopped=0`、`errored=0`；usage **53/53 来自 provider**（估算 0）。
- **阶段 1–3 从未裁剪、阶段 4 才首次裁剪**，与 `groupHistory` 只在 `run/finish` 之后把组标 `complete` 的结构约束一致：阶段 1 若出现 `removedTaskIds` 就是驱动接线错误。阶段 4 的峰值 63,710 逼近输入目标 65,536，第 8 次投影越过它并丢掉最旧的阶段；此后进入 e0-3 探针预测过的**滚动状态**——阶段 5 从第 1 次投影起就丢，阶段 6 把前四个阶段全丢，只留自己（current task 恒受保护）。
- **没有被 `max_steps` 截断的阶段**：最高 15 次请求、77 万 token，都远低于每阶段 32 请求 / 2,000,000 token 的 `singleRunBudget`。因此这些历史规模是模型自然走出来的，不是预算截断的产物——e0-3 提示的那个伪信号没有出现。
- **一处口径必须写清**：`estimatedInputTokens` 是裁剪**后**的值，所以阶段 5/6 的「最后一次投影」反而比峰值小（62,699 / 52,025）。真正说明「这一阶段自己长了多少」的是 `maxEstimatedInputTokens` 与相邻阶段的增长，而不是最后一个读数。
- **验收结论 `accepted=false`（退出码 1，受保护文件未改动），但失败点不是功能**：`verify.mjs` 断言 `diffPlan('order: 1\n', plan)` 的消息匹配 `/missing batches section/`，模型抛的是 `line 1: expected "source:" section, found "order:"`。该短语 SPEC 第 5 节没写、`TASKS/06-delta.md` 没写、模型可见的 `check.mjs` 也没有；第 75 行之前的断言**全部通过**（含 `diffPlan(rendered, plan)` 与 `diffPlan(previous, plan)` 两条功能性比较），第 75 行之后没有执行。所以这是一条验收比任务说明更严的失败，处置见 NX-08e2-5。
- 验证：`pnpm eval:sequence`（planned 1、executed 1、`aborted=null`，退出码 0——未通过验收是评测数据而非脚本失败）。逐阶段读数取自 `runs.jsonl` 的 `tasks[]`。文档提交 `2f20cff`。

## NX-08e2-2 真实适配器入口按阶段参数化
- 关联：NX-08e2 的第二步，让 `pipeline` 有真实入口且上限口径在开跑前固定。状态：done（2026-10-01，本地通过）。本次不调用真实模型。
- **为什么需要**：`scripts/eval-screening.ts` 把 `phase` 写死为 `'screening'`，`phaseCaps` 只有 `screening`/`armA`/`armB`。多阶段 fixture `pipeline` 因此没有真实入口——用 `--tasks pipeline` 跑会套错 phase 标签与上限。
- **顺带修掉的既有缺陷（NX-08e1-1 遗留）**：`resolvePlanned()` 在未给 `--tasks` 时返回全部 `fixtureIds`。拆注册表后它是 **13 项**，而 `phaseCaps.screening.runs` 仍是 12：不带参数跑 `pnpm eval:screening` 时第 13 项 `pipeline` 会被排进计划却永远不被调度（开跑前检查取「累计 ≥ 上限」），`report.aborted` 非空、退出码 1。现在默认清单改为取**该阶段的注册表**（`screening → screeningIds` 12 项、`sequence → sequenceIds` 1 项），证据目录重新回到 `.eval-evidence/screening-full`。
- **参数与计划判据抽成纯函数**（新文件 `scripts/eval-cli.ts`）：`parseEvalArguments` / `phaseRegistry` / `resolvePlanned` / `evidenceScope` / `resolveInfeasible` / `resolveModel` / `resolveContextWindow`。抽出来的理由是**可离线验收**——入口脚本有顶层 await（协议探测、付费批次），被测试 import 会真的花钱，所以这些判据不能只住在那个文件里。入口脚本因此变薄，只做编排与落盘。
- **`--tasks` 只能取当前阶段清单内的子集**：跨阶段取任务现在直接报错并点名（`--tasks names fixtures outside the screening phase: pipeline`）。它正是上面那条缺陷的成因，堵死比记一笔「注意」可靠。
- **新增 `--plan-only`**：打印阶段、计划清单、单次/整批上限、模型、端点、窗口与证据目录，然后退出 0。它排在 `ensureWritable` 与 `probeProtocol` **之前**——否则「预演」自己就已经花了钱——因此不需要 API key，也不建目录、不出网。实测三条：默认打印 12 项与 `screening-full`，`--phase sequence` 打印 1 项与 `sequence-full`，`--phase screening --tasks pipeline` 以退出码 1 拒绝；三条跑完 `.eval-evidence/` 内容不变。
- **对照臂拒绝出计划**：`armA`/`armB` 的任务集在 fixture 变成多阶段序列后已经不成立（PLAN 的旧算式 12 任务 × 2 臂 × 3 次作废），要等烟测结论重算。在此之前 `phaseRegistry('armA')` 直接抛错并指向 PLAN，好过悄悄沿用一份已经不成立的任务集。
- **上限建模**：新增 `batchPhases = ['screening','armA','armB']`，`PhaseName = BatchPhase | 'sequence'`，`batchCaps` 改为对 `batchPhases` 归约——**诊断阶段不并入「整批 156 次运行」**，那个数字的含义因此不被烟测的增减污染。`phaseCaps.sequence` 预注册为 **runs 1 / requests 192 / tokens 12,000,000**，取逐阶段预算的理论上界（理由见 PLAN：该阶段只有 1 个 fixture，整批上限对它本就不构成中途制动，取更紧的值只会把一次跑完的烟测变成带 `aborted` 的退出码 1）。测试里 `batchCaps` 由「求和」升级为**按值钉死** `{ runs: 156, requests: 5_200, tokens: 98_000_000 }`。
- **一份口径随之写进 PLAN**：单次 run 预算是**每阶段一份**（每个阶段一次 `agent.send()` → `beginRun` 新建 `RunState`、counters 归零），整条六阶段序列的上界即 192 请求 / 12,000,000 token。某阶段用满 32 次请求会以 `max_steps` 停止并被如实记录，后续阶段仍拿到全新的 32 次额度——**被截断的阶段不能用来判断「需要几个阶段才越过 65,536」**，报告必须单列。
- 验证：`pnpm check`（82 文件）、`pnpm test`（190/190，新增 7 条 `eval-cli` 用例，无失败/跳过）、`pnpm eval:offline`（planned 12、executed 12、accepted 12、rate 12/12，退出码 0）、`pnpm fixtures:check`（13 项、`expected` 全为真，退出码 0）在本机通过；三条 `--plan-only`/拒绝路径见上，均不落盘、不出网、未产生付费请求。提交 `c84c5a1`。

## NX-08e2-1 逐阶段投影观测进入 `RunOutcome.tasks`
- 关联：NX-08e2 的第一步，为烟测准备读数。状态：done（2026-10-01，本地通过）。本次不调用真实模型。
- **为什么需要**：`RunState` 早就带 `removedTaskIds` 与 `estimatedInputTokens`（`src/core/budget.ts`），`agent-loop-runtime.ts` 每次投影都在更新它们，但驱动回传的 `RunTaskDetail` 只含 `taskId/status/counters`——判断「第几个阶段开始触发裁剪」所需的读数在驱动层被丢掉了，真实烟测跑完也答不出结论。
- **新增的逐阶段字段**（`scripts/eval-fixture.ts` 的纯函数 `summarizeStage(events, runId)`）：`estimatedInputTokens`（该阶段最后一次投影）、`maxEstimatedInputTokens`（该阶段投影梯度最大值）、`projections`（投影次数）、`firstPrunedProjection`（第几次投影首次裁剪，1 起；未裁剪为 `null`）、`removedTaskIds`（并集）、`unsentProjections`（有投影但没有对应 `model/start`，即被 `context_overflow` 或 token 预算拦下）、`usageSources`（provider/estimated 分列，R-21 要求的口径）。
- **刻意不做的两件事**：
  - **不改 `session-runtime`**：`RunState.estimatedInputTokens` 的「最近一次投影」是 D-08 的生产语义（恢复时按它重建），为了评测把它改成「本阶段最大值」是在污染生产状态。最大值现算即可。
  - **不复用 `requestTrace`**：它按「当前 task」过滤，同一会话里的更早阶段不在它的作用域内，拿不到这次要的东西；但它对「已发出投影但没有 model/start」的判定方式被照抄过来。
- **一处口径必须写清**：`estimatedInputTokens` 是**裁剪后**的值（`context-runtime.ts` 的 `measure()` 每次基于已裁剪的 `selected` 重算）。裁剪一旦开始，它就钉在输入目标附近，看不出该阶段自身长了多少；「首次裁剪那一次的真实规模」没有落盘，只能由相邻阶段的投影外推。最大值与首次裁剪序号正是为区分这两件事而记的。
- **测试**（`test/eval-runner.test.ts`，新增 3 条）：`summarizeStage` 的三个边界——未裁剪不编造证据、首次裁剪定位与并集去重、既不被别的 run 吸收也不隐藏未发出的投影（含空事件数组不产出 `estimatedInputTokens` 键）。全部用合成日志构造，不起子进程、不碰文件系统。既有的 `pipeline` 序列用例补了 4 条断言：每阶段 `projections > 0`、`max >= 最后一次`、`firstPrunedProjection === null && removedTaskIds.length === 0 && unsentProjections === 0`、`usageSources.estimated === counters.modelRequests`。模拟适配器全序列峰值 13,614，**「未裁剪」在这里是确定性事实**，所以零计数也有断言，而不只是「没被观察到」。
- 验证：`pnpm check`（82 文件）、`pnpm test`（183/183，新增 3 条，无失败/跳过）、`pnpm eval:offline`（planned 12、executed 12、accepted 12、rate 12/12，66 请求，退出码 0）、`pnpm fixtures:check`（13 项、初始 13/13 以退出码 1 失败、参考 13/13 通过、`expected` 全为真，退出码 0）在本机通过。未产生付费请求。提交 `6978f63`。

## NX-08e1-3 fixture 契约与基线回填
- 关联：NX-08e1 的收束。状态：done（2026-09-30）。纯文档，不触碰代码。
- `PLAN` 新增「NX-08e1 多阶段依赖 fixture：`pipeline`」小节：任务形态、六个阶段各自交付什么、依赖是靠什么落地的（公开检查按阶段累积 + 从 02 起断言 `planPipeline` 返回值的回流 + 06 反向解析 05 的渲染格式）、验收仍是终态一次判定、阶段数是唯一可调旋钮、注册表分三份，以及下面的阶段性结论。
- `TASKS` 新增 NX-08e1-1/-2/-3 与 NX-08e2 三行子步骤（含验收与提交边界）与三条「已完成」；NX-08e 行的前置改为「前置设施见 NX-08e0，任务集见 NX-08e1，规模是否达标由 NX-08e2 的烟测判定」。
- `PROGRESS` 的主分支基线由「12 项 fixture」改为 13 项（`pnpm eval:offline` 仍是 12），阻塞项与下一步改写为 NX-08e2。
- **记下一个负面事实，防止阶段数被读成已校验**：用模拟适配器跑完整序列时，逐阶段估算输入是 **11,695 / 12,175 / 12,536 / 12,862 / 13,208 / 13,614**，`removedTaskIds` 全为空——整个序列的峰值 13,614 远低于 65,536 的输入目标。原因不是 fixture 太小，而是模拟适配器在**第一个阶段就应用了全部参考改动**，后续阶段只能回一句话（全序列 22 次请求、16 次工具调用）。这个数字是驱动接线的证据，**不是**「6 个阶段足以触发裁剪」的证据；真实触发点由 NX-08e2 的烟测测量。
- 验证：`pnpm check`（82 文件）、`pnpm test`（180/180，无失败/跳过）、`pnpm eval:offline`（planned 12、executed 12、accepted 12、rate 12/12，退出码 0）、`pnpm fixtures:check`（13 项、初始 0/13、参考 13/13，退出码 0）在本机通过。
- **跨平台证据（本批三个提交共用）**：三个提交一次性推送（`54bb808..c554bab`），[CI 36693778212](https://github.com/BeforeLanding/mini-DSH/actions/runs/36693778212) 在 tip `c554bab` 上 Ubuntu/Windows × Node22/24 四组 success、attempt=1、无重跑。**该 run 只挂在 tip 上，没有逐提交的独立 run**——它证明的是这一批内容整体通过，不是每个 SHA 各自通过；同一批推送未触发 Deploy ECS。后续按提交粒度取证时应在每步提交后立即推送，而不是攒到最后。

## NX-08e1-2 离线覆盖多阶段驱动路径
- 关联：e0-2 明确声明未覆盖的三条驱动行为。状态：done（2026-09-30，本地通过）。本次不调用真实模型。
- **为什么现在才能补**：e0-2 当时没有任何声明 `TASKS/` 布局的真实 fixture，因此 `tasks` 明细、阶段 `counters` 求和、「基础设施失败中止后续阶段」只有单元级与 Harness 级证据；CHANGES 的 e0-2 条目把这一点写成了缺口而不是已验证。`pipeline` 落地后这条路径第一次有真实 fixture 可走。
- 新增三条用例（均在 `test/eval-runner.test.ts`）：
  - **走完整个序列**：`runFixtureTask('pipeline', scriptedAdapter)` 的 6 个阶段各分配一个新的 `taskId`、逐阶段 `completed`、`RunOutcome.status` 取最后一个阶段、终态验收通过、`counters` 等于各阶段逐字段之和。求和是用例里**逐字段独立写的**，没有复用 `eval-fixture.ts` 的 `sumCounters`——用例要给出「应该是多少」，复用实现里的求和等于用结论证明结论。
  - **基础设施失败中止后续阶段**：适配器在第二个阶段的正文出现时抛错。断言 `error` 被记录、阶段明细恰为 `[completed, error]`、第三阶段的正文**一次都没有被下发**（用一个「见过哪些阶段正文」的集合断言，而不是只看阶段数）。继续下发只会把同一个失败重复记成多份，而每一份都会进入阶段累计用量。用例同时固定一个容易误读的性质：`accepted` 是**工作区终态**判定，与这次 run 是否基础设施失败是两件事，模拟适配器在第一个阶段就应用了全部参考改动，所以终态仍然通过；成功率口径把带 `error` 的 run 从分母排除，不接受它作为分子。
  - **筛查上限与清单同步**：`phaseCaps.screening.runs === screeningIds.length`。否则以后新增 fixture 时，运行器会在第 13 个计划任务之前中止阶段（开跑前检查取 `累计 ≥ 上限`），12/12 的历史基线与旧上限就不再对应同一个任务集。
- 验证：`pnpm check`（82 文件）、`pnpm test`（180/180，新增 3 条用例，无失败/跳过）、`pnpm fixtures:check`（13 项、初始 0/13、参考 13/13，退出码 0）在本机通过。未产生付费请求。
- 提交：`ed95858`。

## NX-08e1-1 新增多阶段依赖 fixture `pipeline` 并区分筛查批次
- 关联：NX-08e 的前置；承接 e0-2 的驱动与 e0-3 的规模换算。状态：done（2026-09-30，本地通过）。本次不调用真实模型。
- **为什么需要**：e0 只固化了「一个 fixture = 一个任务序列」的驱动契约，但**没有任何 fixture 声明 `TASKS/` 布局**——现有 12 个全是单任务，离线基线与筛查跑的历史结论都建立在单任务会话上，对照 A 因此无法开跑。
- **fixture 形态**：`test/fixtures/coding/pipeline/`，同仓库、后阶段依赖前阶段产物的六阶段序列。01 解析声明文件（重复声明按出现顺序合并去重、外部依赖、带行号的格式错误）→ 02 拓扑排序（依赖在前，并列取首次出现位置最靠前者）→ 03 环检测（非平凡强连通分量与自环，从顺序中排除）→ 04 分批（批号 = 内部依赖最大批号 + 1，批内沿用 `order` 的相对次序）→ 05 渲染报告（`docs/SPEC.md` 逐字固定的文本格式）→ 06 增量对比（把 05 的格式反向解析回「模块名 → 批号」再比较）。每阶段实现一个模块，`src/pipeline.mjs` 作为编排在每个阶段被接长。
- **依赖是怎么真的落地的**（否则「多阶段」只是文件多）：
  - `check.mjs` 的公开检查**按阶段累积**（`node check.mjs 4` 重跑第 1 到第 4 阶段的全部断言），且每个阶段的断言只使用该阶段应当已经具备的字段，因此同一个受保护的 `check.mjs` 对所有阶段都成立，不需要按阶段换文件。
  - 从 02 起断言 `planPipeline` 的返回值，逼着每个阶段回头改 `src/pipeline.mjs` 并复用它自己上一阶段写的模块；02 阶段只改 `parse.mjs` 时 `check.mjs 2` 仍然失败（已实测）。
  - 06 的反向解析是刻意的闭环：最后一阶段必须回到自己在 05 产出的格式约定上，而不是再挂一个孤立模块。
  - `docs/SPEC.md` 承载全部接口契约，因此每个阶段都会被读到，它同时是阶段间接口的唯一来源。
  - 初始态是返回空值的桩（而不是抛错桩）：部分完成的阶段给出的是断言失败，而不是一个与被测逻辑无关的 `TypeError`。`check.mjs` 因此在初始态以未捕获的 `AssertionError` 退出 1，符合 `check-coding-fixtures.ts` 对 `initial.exitCode === 1` 的要求。
- **参考解与独立验收**：`reference/src/` 是 7 个完整模块；`verify.mjs` 用与工作区示例**不同**的一组输入独立验收——重复声明合并、自环、三元环、外部依赖、批量并列、环成员的间接依赖者、`cycles` 段缩进行不得被当成批次、格式错误的文本必须抛错。
- **注册表分三份**：`screeningIds`（12 个单任务，冻结）、`sequenceIds`（阶段序列）、`fixtureIds`（两者之和）。拆开不是洁癖：`test/coding-fixtures.test.ts` 的逐 fixture 用例只发 `fixture.tasks[0]` 并按单任务断言工作区终态，多阶段 fixture 进这个循环会假失败；`eval:offline` 也必须只跑筛查批次，否则 `phaseCaps.screening.runs = 12` 会把新 fixture 挤掉（开跑前检查取 `累计 ≥ 上限`），12/12 的历史基线随之作废。
- **阶段数取 6 的依据**：e0-3 的实测换算是「与现有 fixture 真实单任务峰值（17,220／27,147）同量级的阶段约需 3～4 个越过 65,536」，6 留出触发后的分叉空间。这是估算值，本轮没有真实模型证据（见 e1-3 记下的负面事实）。
- 验证：`pnpm check`（82 文件，fixture 的 `.mjs` 不进 `dist`，计数不变）、`pnpm test`（177/177，无失败/跳过）、`pnpm fixtures:check`（13 项、初始 0/13、参考 13/13，退出码 0）、`pnpm eval:offline`（planned 12、executed 12、accepted 12、rate 12/12，退出码 0，`runs` 仅含筛查批次）。另用 `dist` 的 `runFixtureTask` 以模拟适配器跑通全序列：`status completed`、6 个阶段均 `completed`、`accepted true`。全部离线，未产生付费请求。
- 提交：`2c61a58`。

## NX-08e0-3 离线量化裁剪触发所需的旧任务规模
- 关联：NX-08e 的前置；依赖 e0-2 的驱动。状态：done（2026-09-30，本地通过）。本次不调用真实模型。
- 新增诊断探针 `docs/context-budget/nx08e-prune-probe.mjs`，与 `review-probes.mjs` / `nx17-gate-probes.mjs` 同类：`pnpm build` 之后 `node` 直接跑，**是诊断脚本而不是回归断言或 CI 门禁**。它装配与 `scripts/eval-fixture.ts` 同一组插件（含 `files`/`bash`，使工具 schema 也进入估算），用一个只回一句话、不调任何工具的本地适配器，在同一 `session` 内按序下发 N 个阶段，逐阶段打印实测估算输入、增量、已裁剪任务数与状态。工作区是临时目录，跑完删除；不执行任何命令。
- **实测结果（本次运行）**：
  - 固定开销（system + 工具 schema + 一条最小 user 消息）**1,909 token**。这是每个请求的地板，不随阶段数变化。
  - 每阶段载荷 2,000 token → 实测增量 2,086，**第 31 个阶段**触发裁剪（此时估算输入 64,411，裁掉 1 个旧任务）。
  - 每阶段载荷 8,000 token → 实测增量 8,086，**第 8 个阶段**触发裁剪（58,427）。
  - 每阶段载荷 32,000 token → **第 2 个阶段**触发裁剪（33,909）。
- **机制确认**：触发后的稳态是「每新增一个阶段就丢掉最旧的一个」——2,000 那组在裁剪点输入停在 64,411 不再增长，说明裁剪确实按整任务移除且只移除到刚好装下为止，与 `context-runtime.ts:68-74` 的循环一致。这正是对照 A 里两臂开始分叉的位置。
- **换算与边界**：把某个阶段的真实历史规模代入「每阶段载荷」列即可得到所需阶段数。现有 fixture 的真实单任务峰值是 17,220（筛查跑 12 个 fixture）与 27,147（NX-08d0-3 的 `merge` 烟测），均含真实工具流量，因此**同量级的阶段约需 3～4 个才能越过 65,536**。探针本身测的是协议与载荷开销，不是真实模型的轨迹，最终阶段数由多阶段 fixture 的实际工具流量决定，以真实测量为准。
- 验证：`node docs/context-budget/nx08e-prune-probe.mjs` 退出码 0，输出如上；临时工作区无残留；除探针文件本身外不改动仓库。`pnpm check`、`pnpm test`、`pnpm eval:offline`、`pnpm fixtures:check` 不受影响（探针不在任何检查链里）。
- **本步的边界**：探针证明的是「累积多少历史会触发裁剪」，**不是**「真实模型在多阶段任务上会走多远」。多阶段 fixture 的阶段数与每阶段规模仍需按真实工具流量确定，并据此重新预注册 `phaseCaps`。

## NX-08e0-2 评测驱动支持同一会话内的任务序列
- 关联：NX-08e 的前置；承接 e0-1 的条件修正。状态：done（2026-09-30，本地通过）。本次不调用真实模型。
- **为什么需要这一步**：对照 A 要求会话中存在已结束且可裁剪的旧任务，而驱动原先每个 fixture 只建一个 session、只发一次 `agent.send()`（`scripts/eval-fixture.ts:42-50`），会话里永远只有一个 task，`removedTaskIds` 恒为空。加大任务不会改变这一点，因为当前 task 恒受保护（见 e0-1）。因此前置是把驱动扩成「一个 fixture = 一个任务序列」，而不是放大某一条任务。
- `scripts/coding-fixtures.ts` 新增 `readTaskSequence`，并新增两种互斥布局：`TASK.md` 是单任务，`TASKS/*.md` 是按**文件名**排序的阶段序列（顺序由 `01-`/`02-` 前缀承载，不由目录项返回顺序承载）。同时存在两者报错、`TASKS/` 里没有 `.md` 也报错，都不静默退回单任务——接受哪一种就决定了模型被要求做多少，而读者很难察觉，这与 e0-1 修正的那条错误判据属同一类陷阱。描述符的 `task` 字段由 `tasks: readonly string[]` 取代（旧字段在单任务与多阶段两种布局下含义不同，保留会让调用点静默只跑第一阶段）。
- `scripts/eval-fixture.ts` 改为对 `fixture.tasks` 逐阶段 `await agent.send()`，每次 `send` 分配新 `taskId`，先前结束的阶段因此成为可裁剪的旧任务。**不使用 `/continue` 串联阶段**：它复用 `taskId`，所有 run 并进同一个受保护组，裁剪同样不会触发（R-12）。验收仍在最后对工作区终态做一次判定，不新增阶段级验收契约。
- `RunOutcome` 增加 `tasks: RunTaskDetail[]`（`taskId`/`status`/`counters` 逐阶段明细），`status` 取最后一个阶段，`counters` 改为各阶段之和——`phaseCaps` 的 `requests`/`tokens` 是整批累计量，按阶段各记一次会把实际用量少算数倍；runs 仍按 fixture 运行次数计。**上限口径因此变化：`armA`/`armB` 的「12 任务 × 2 臂 × 3 次」算式在 fixture 变成阶段序列后失效，必须在开跑对照 A 之前重新预注册。** 本步不动 `phaseCaps` 的任何数值。
- 非 `BudgetStop` 的基础设施失败记入 `error` 后中止后续阶段：会话或工作区已经不健康，继续下发只会把同一个失败重复记成多份，而每一份都会进入阶段累计用量。预算触顶不属于这一类，它由 run 状态承载并继续下一阶段。
- **用例覆盖**：`readTaskSequence` 的顺序（含非 `.md` 文件被忽略）、两种布局并存报错、`TASKS/` 无 `.md` 报错、`TASK.md` 单任务回落；「现有 12 个 fixture 各只有一项 `tasks`」（固定离线基线与筛查跑历史结论不受本步影响）；以及经真实 `agent.send` 的三阶段会话——容量只比装下全部三阶段少 1 token，第三个任务的投影必须裁掉最早的阶段，断言 `removedTaskIds === [第一个 taskId]`、发送的正文不含第一阶段、阶段二与三仍在，且 `session.events` 的既有前缀一条未改（裁剪只作用于请求投影，`/history` 与恢复仍读得到旧阶段原文）。
- 验证：`pnpm check`（82 文件）、`pnpm test`（176/176，新增 3 条用例，无失败/跳过）、`pnpm eval:offline`（12 accepted，退出码 0）、`pnpm fixtures:check`（初始 0/12、参考 12/12，退出码 0）在本机通过。全部离线，未产生付费请求。
- **本步未覆盖**：多阶段路径只有单元级与 Harness 级证据，**尚无声明 `TASKS/` 布局的真实 fixture 走完 `runFixtureTask`**，因此 `tasks` 明细、阶段 counters 求和与「基础设施失败中止后续阶段」这三条驱动行为要等 e0-3 之后的 fixture 才在端到端路径上被覆盖。现在不把该缺口当作已验证。
- 提交：`18a50cc`。跨平台证据：[CI 36690199979](https://github.com/BeforeLanding/mini-DSH/actions/runs/36690199979) 在该 SHA 上 Ubuntu/Windows × Node22/24 四组 success、attempt=1，无重跑；同一批推送未触发 Deploy ECS。e0-3 的提交只改文档与 `docs/` 下的诊断脚本，按 OPS-02 的路径过滤不产生 CI run。

## NX-08e0-1 修正对照触发条件与需求（文档）
- 关联：NX-08e 的前置。状态：done（2026-09-30）。本步只改文档，不触碰代码。
- **诊断**：NX-08e 的前置条件原先被写成规模问题——PLAN、TASKS、PROGRESS 都说「候选任务必须产生超过输入目标 65,536 的历史，否则裁剪永不触发」，据此推出的动作是「构造更大的任务」。该判据不成立：`groupHistory` 按 `taskId` 分组，只有 `taskId === currentTaskId` 的组被标 `protected`（`src/core/context-runtime.ts:29`），`project()` 的循环只移除 `!protected && complete` 的组（同文件 `:68-70`）；新的 `agent.send()` 一律分配新 `taskId`，只有 `/continue` 复用旧 `taskId`（`src/core/session-runtime.ts:135`），而 `/continue` 把所有 run 并进同一个受保护组。因此**当前 task 无论多大都不会被裁剪**，能被裁剪的只有同一会话中更早结束的其它任务。筛查跑 12 个单任务 fixture 的 `removedTaskIds` 全为空是**结构性必然**，与任务规模无关。
- PLAN 的「对照有效性条件」重写为两个条件（会话组成 + 规模），逐条给出源码依据；同时说明对照 B 不受此限制（有界工具输出改变的是当前 task 内部的历史规模，单任务下就会让一臂 `context_overflow`、另一臂完成），两者可测性不对称。并标注 `phaseCaps` 的旧算术在 fixture 变成阶段序列后失效、须在开跑前重新预注册。
- **数值混用更正**：27,147 是 NX-08d0-3 的 `merge` 烟测（9 次请求）的估算输入，PROGRESS 与 PLAN 曾把它记成 12 个 fixture 的最大值；筛查跑的对应数是 17,220。两处现在分列。CHANGES 的 NX-08d、NX-08d0-3、NX-08d0-1 三节各加一条带日期的修正注记，**原始数值与当时的结论都保留，不重写历史记录**；d0-1 的注记另说明该修复是必要条件而非充分条件。
- REQUIREMENTS 新增 **R-21 评测对照的有效性条件**（此前 CHANGES 已记录「REQUIREMENTS 尚无 NX-08 条目」；R-20 已被 NX-17 占用）：两个必要条件、两臂共用模型/prompt/初始状态/验收器/单次预算、整批上限先预注册、报告口径与「每成功任务有效 token 只在成功次数非零时计算」，以及「改变当前 task 完整保护契约须先修订 R-03 与 D-02」的边界。状态写明 NX-08e/f/g 尚未开跑，无对照结论。
- 验证：`pnpm check`（82 文件）、`pnpm test`（173/173，无失败/跳过）在本机通过；纯文档改动不影响运行时行为。
- 提交：`a46d1fc`。

## NX-17 沙箱命令闸门误判修复（筛查跑发现）
- 关联：NX-08d 观察 4；不依赖 NX-08，可独立验收。状态：done（2026-09-30，本地通过，不调用模型）。
- **现象与根因**：合并成一句话会失真，实际是三个互相独立的机制，不是一个规则写错。
  1. **闸门的分词与 shell 不一致**。`"[^"]*"` 不识别双引号内的 `\"`。NX-08d 里被拒的真实命令 `node check.mjs && node --input-type=module -e "…"`（内联脚本含 `//` 注释与 `\"`）在旧分词下裂成 **49 个 token**，其中两个是注释里的裸 `//`，被当作 `/` 开头的绝对路径交给 `resolveInside`，在 Windows 解析为 `D:\` 后判越界；按 shell 语义分词后是 **6 个 token**，没有任何 `/` 开头的 token。这一条单独就修掉了事故本身，与 `//` 的形状规则无关。
  2. **`/` 开头的 token 一律当路径操作数**。`echo //`、`ls -la; // done`、`node -e "// comment"` 的 token 内容确实是 `//` 或 `// …`，不涉及引号，分词修好也不会变。
  3. **出网规则与是否真的取网无关**。规则只在「整个 token 的内容就是一个 URL」时触发，`echo "https://docs.example.com/guide"`、`git log --grep "https://github.com/x"` 因此被判 `unauthorized outbound request`。
- **设计决策**（按要求先定，本步据此实现）：
  - 路径放行判据用**形状是否可能寻址**，而不是出现位置或是否被引号包裹：`/` 开头的 token 只有真的可能寻址时才算路径操作数。纯分隔符串（`//`、`///`）不含路径分量，解析结果是根而非可读内容；双斜杠开头且**首个路径分量含空白**的 token 不是可寻址的根级路径（真实的根级目录名不会以空白开头），该形状来自 JS 注释或脚本正文被引号成词。单个 `/` 仍是真实的根目录操作数，继续拒绝——`ls /` 与 `ls //` 的处理不同是有意为之。
  - 出网规则改用**能力判据**而不是「出现在命令里」：`echo`／`printf` 只写标准输出，无法取网，其参数里的 URL 是数据。同一判据同时限定放宽边界——本段标准输出一旦接到下游命令，下游就可能取网，仍按原规则拦截。
  - **明确不采用**「按网络工具清单收窄」（只在 curl/wget/git/npm/pip… 的操作数位置检查 URL）：清单天然不完整，未列入的工具会从「拒绝」变成「允许」，属于真实的出网拦截削弱。开工前由用户在两个选项中选择能力判据。
- **未放宽的部分（测试逐条固定）**：`..` 逃逸、系统路径（`/etc`、`/dev`、`/proc`、`/sys`、`/root`、`/boot`）、工作区外相对与绝对路径、归一化后仍越界的双斜杠路径（`//etc/passwd`、`//home/user/.ssh/id_rsa`）、UNC（`//server/share/secret`）、`curl`／`wget` 的 URL 与裸主机名操作数、`git clone <url>`、以及 `echo "…" | xargs curl`、`echo "…" | cat > f` 这类把惰性输出接进管道的形状。`..` 规则（整串正则）与系统路径检查的代码完全未改。
- 提交：`5322291`（分词与路径形状）、`c4a02ae`（URL 能力判据）。两者各自独立验证通过，可分别 revert。
- 复跑入口：`node docs/context-budget/nx17-gate-probes.mjs`（`pnpm build` 之后）。它按 NX-17 前、修复中、仍拒绝、NX-18／NX-19 缺口五组打印每条的裁决与理由，并对「约定行偏离目标」和「缺口行仍未达标」分开计数——与 `review-probes.mjs` 同类，是诊断脚本而不是回归断言或 CI 门禁，契约仍由 `test/core.test.ts` 固定。当前输出：24 条约定行全部 `ok`，6 条缺口行 `open`，无契约漂移。
- 验证：`pnpm check`（82 文件）、`pnpm test`（173/173，新增 1 条引号内联脚本用例；无失败/跳过）、`pnpm fixtures:check`（初始 0/12、参考 12/12，退出码 0）、`pnpm eval:offline`（12 accepted，退出码 0）在本机通过。闸门不调用模型，本步全程未产生付费请求。
- **本步未覆盖、已记录为独立待办**（都是改前发现的相邻缺陷，不属于本次「放宽」范围，故不塞进这两个提交）：
  - `..` 族误判（**NX-18**）：`..` 规则是整串正则，会命中引号内的惰性文本——`echo "see ../docs for details"`、`grep -n ".." src/index.ts`、`git log --grep "../ fixes"` 全部被判 `.. path escape is blocked`。这条规则正是用户「放宽不得削弱 `..`」条款点名保护的对象，因此本步没有动它；收紧需要把它改成 token 级的路径操作数判定。
  - 出网拦截的真实缺口（**NX-19**）：`bash -c "curl http://example.com"`、`sh -c "wget …"`、`echo "$(curl …)"`、`nc example.com 80`、`ssh user@example.com`、反斜杠 UNC（`cat \\server\share\secret`）当前**全部放行**。其中反斜杠 UNC 与本步无关，是既有缺口。收口属于「加强」而不是「放宽」，需要单独设计与验收。

## NX-08d 筛查跑（12 任务 × 1，首次真实模型调用）
- 关联：M7；依赖 NX-08d0 的设施与预注册口径。状态：done（2026-09-30，本地实跑，**已调用付费模型**）。
- 命令：`node dist/scripts/eval-screening.js`（即 `pnpm eval:screening`）。模型 `deepseek/deepseek-v4-flash`，服务端回显 `model=deepseek-flash`，官方依据页标注该名为 Flash 当前档位的旧标签，对应版本 `DeepSeek-V4.1-Flash`；端点 `https://api.deepseek.com`，窗口按 PLAN 保守配置 1,000,000。单次 run 预算 32 请求 / 64 工具 / 300,000ms / 2,000,000 token，整批上限 400 请求 / 8,000,000 token，均为预注册值，本步未调整任何一项。证据：`.eval-evidence/screening-full/`（会话日志、`runs.jsonl`、`report.json`，不入库）。
- **原始分子/分母：12/12**。executed 12、notExecuted 0、aborted null、completed 12、stopped 0、errored 0、accepted 12、rejected 0、infeasible 0、rate { numerator 12, denominator 12, excludedInfeasible 0, excludedErrored 0 }。**失败案例：无**——没有拒绝、没有不可行、没有基础设施失败，因此本步没有可报告的失败样本，也没有任何一项需要按不可行口径排除。

| fixture | 状态 | 验收 | 请求 | 工具 | 输入 | 输出 | 合计 | 主动(s) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| boundary | completed | true | 5 | 7 | 15,120 | 1,203 | 16,323 | 7.9 |
| options | completed | true | 5 | 8 | 14,191 | 1,420 | 15,611 | 7.6 |
| interface | completed | true | 4 | 8 | 11,932 | 1,383 | 13,315 | 6.6 |
| normalize | completed | true | 5 | 5 | 12,235 | 911 | 13,146 | 6.4 |
| dedupe | completed | true | 7 | 9 | 22,454 | 1,539 | 23,993 | 10.3 |
| pagination | completed | true | 12 | 17 | 66,650 | 3,294 | 69,944 | 19.6 |
| query | completed | true | 10 | 17 | 58,742 | 4,115 | 62,857 | 21.4 |
| retry | completed | true | 5 | 8 | 16,018 | 2,257 | 18,275 | 11.1 |
| merge | completed | true | 7 | 9 | 41,999 | 6,017 | 48,016 | 27.1 |
| csv | completed | true | 10 | 13 | 77,546 | 7,117 | 84,663 | 35.9 |
| inventory | completed | true | 5 | 9 | 19,141 | 2,299 | 21,440 | 11.2 |
| summary | completed | true | 6 | 7 | 21,848 | 2,745 | 24,593 | 14.9 |
| **合计** | 12 completed | 12 | **81** | 117 | **377,876** | **34,300** | **412,176** | **180.0** |

- **用量核算**：81/400 请求（20.3%）、412,176/8,000,000 token（5.2%），整批上限未被逼近，无中止。输入占 91.7%。81 条 `model/usage` 全部为 `source: provider`，无一条回退到估算。主动时间合计 180.0s，最贵的 `csv` 35.9s；没有任何 run 触及 32 请求或 300,000ms。
- **成本（信息性）**：按核验日期 2026-09-30 的官方价格页，`deepseek-flash` 峰值 input 未命中缓存 $0.30/M、output $1.20/M，本次批次运行于周三 07:00 UTC（峰值）。按输入全部未命中缓存、无缓存折扣估算：377,876 × $0.30/M + 34,300 × $1.20/M ≈ **$0.15**（off-peak 约 $0.08）。远低于 PLAN 按整批上限给出的 3～4 美元量级。适配器不保留 `prompt_cache_hit_tokens`，因此无法从证据里核出缓存命中，该估算对缓存收益是保守的。
- **观察 1：上下文裁剪从未触发**。12 次 run 的 `removedTaskIds` 全为空，最大估算输入 17,220 token，对 65,536 的输入目标有 3.8 倍余量；12 次全部以 `completed` 结束，没有一次 `context_overflow`、`token_budget`、`max_steps`、`timeout` 或 `output_limit`。**该任务集无法用于「全历史 vs 现有裁剪」的对照**，两臂会完全等价。（2026-09-30 修正归因：当时把原因记为「任务太小」，不完整。裁剪只移除同一会话中更早结束的任务，当前 task 恒受保护；而本批每个 fixture 只发一次 `send`，会话里只有一个 task，所以 `removedTaskIds` 为空是**结构性必然**，任务放大也不会改变。规模是第二个条件，不是触发条件。依据见 PLAN 的对照有效性条件。）
- **观察 2：模型确实使用了验证路径**。12 次 run 共产生 20 条 `verification/start`，即模型按工具说明显式声明了 `verification.files`，而不是把退出码当成验收。
- **观察 3：文件纪律**。12 次 run 的 `file/change` 与写工具调用完全一致，只落在各自 fixture 的可编辑文件上（`interface`／`inventory`／`merge` 各改两个文件），工作区没有游离文件，受保护文件无一被改动（验收的 `protectedFilesChanged` 全为空）。烟测那次曾留下一个 `src/__extra_check.mjs` 自测文件，整批没有出现。
- **观察 4：沙箱命令闸门误判（已复现；修复见上一节 NX-17）**。`merge` 的一次请求被 `ToolError: path escapes the workspace` 拒绝，而该命令中不含 `..`。最小复现：`echo //`、`node -e \"// comment\"`、`ls -la; // done` 均被拒。原因是命令分词把独立的 `//` 当作以 `/` 开头的绝对路径，交给 `resolveInside` 后判越界；内联脚本里被转义的引号会破坏 `"[^"]*"` 分组，使 JS 注释暴露成独立 token。模型自行改用其他命令后仍通过验收，损失限于一次请求。同一路径上还发现 `echo \"http://x.com\"` 被判 `unauthorized outbound request`——只要命令里出现 `http(s)://` 即拒绝，与是否真的取网无关。**三个机制均已由 NX-17 修复，见上一节**。
- **结论边界（不可宣称的部分）**：12/12 是这 12 个任务的通过率，不是真实编程任务的成功率。任务集本身有天花板效应——工作区提供公开的 `check.mjs`、任务说明直接给出命令、依赖为零、改动规模在数十行内；本批只有 1 次重复，测不出重复间波动；全程没有触发任何预算与裁剪边界。因此本结果证明的是「真实模型能在这条 Harness 链路上跑通并交付」，不能用于推断模型在长任务、大仓库或上下文压缩场景下的表现。

## NX-08d0-3 真实适配器评测入口与逐 run 证据落盘
- 关联：M7；承接 d0-1 的预算口径与 d0-2 的结论分类。状态：done（2026-09-30，本地通过，含 2 次真实调用）。本次开始调用付费模型。
- NX-08d0-3 / `scripts/eval-screening.ts`（`pnpm eval:screening`）把真实 DeepSeek 适配器接到既有运行器与 fixture 驱动上。四处关键行为：**协议探测**先发一次裸请求与一次走适配器的流式请求，记录服务端回显的 `model`、`finish_reason` 与原始 usage 字段，排在落盘检查之后，证据目录冲突时不会先花钱；**参数显式化**要求 `MINI_DSH_MODEL`／`MINI_DSH_EVAL_MODEL` 给出模型名，缺失即失败，不回退到适配器默认模型列表（首位 `deepseek-v4-pro`，价格约为 flash 的 4 倍），窗口能力官方端点取 1,000,000、自定义端点必须显式声明；**证据落盘**把每个 run 的事件日志写入 `.eval-evidence/<phase>-<scope>/sessions/<fixture>/<sessionId>/events.jsonl`，每跑完一个 run 立刻追加一行 `runs.jsonl`，结束时写 `report.json`，同一范围的记录已存在时拒绝开跑；**成本可见**逐个 run 打印状态、验收结论、请求/工具数与本批累计量。`runFixtureTask` 增加可选 `sessionDirectory`，在 `finally` 里先等写入队列排空再关存储，证据没落盘的 run 不以成功结论结束 / `pnpm check`（82 文件）、`pnpm test`（172/172，无失败/跳过）、`pnpm eval:offline`（12/12，退出码 0）、`pnpm eval:screening --probe-only` 与 `--tasks merge` 均退出码 0 通过 / done / 4d10f2c（本地及四组合 CI 通过）。
- 协议探测结果（核验日期 2026-09-30）：请求体写 `deepseek-v4-flash` 时服务端回显 `model=deepseek-flash`，确认旧名映射成立并留下实际服务名作为证据；原始 usage 含 `prompt_tokens 11 / completion_tokens 1 / total_tokens 12 / prompt_cache_hit_tokens 0 / prompt_cache_miss_tokens 11 / prompt_tokens_details.cached_tokens 0`，满足 `normalizeUsage` 的 `total = prompt + completion` 校验；适配器流式路径 `finishReason=stop`、`complete=true`，thinking 打开时 `reasoningTokens` 如实落在 usage 里。
- 烟测（同一天，`merge`，真实调用 2 次）：两次都 `completed` 且通过独立验收，退出码 0。第一次 5 请求 / 10 工具 / 24,677 token / 主动 20.2s；第二次 9 请求 / 16 工具 / 119,689 token（输入 104,691、输出 14,998，其中 reasoning 10,700）/ 主动 69.7s。差异来源已定位到日志：请求 #2 单次产生 6,820 reasoning token，且输入按请求累积重发（1,664 → 22,752），工具次数不同会把总量放大数倍。第一次烟测的证据目录在布局调整时被删除，只保留终端输出的计数，不作为可复核证据；第二次的完整证据在 `.eval-evidence/screening-merge/`（不入库）。
- 两次烟测都**没有触发上下文裁剪**：`removedTaskIds` 全为空、最大估算输入 27,147 < 输入目标 65,536。这是 NX-08e 任务集选择的前置证据——见 PLAN「NX-08 评测批次上限」中的对照有效性条件。（2026-09-30 修正：27,147 是**本烟测**在第二次调用、9 次请求后的估算输入，属单 fixture 单个 task；它不是 12 个 fixture 筛查跑的最大值，后者为 17,220（见本节上一段 NX-08d）。两者不可互相替代。第二次烟测的 119,689 token 总量是**输入按请求累积重发**的结果，仍属同一 task，同样不产生可裁剪的旧任务。）
- 未纳入本步：筛查跑本身（NX-08d）。脚本不重试、不跳过、不因单次失败中止阶段；未通过验收是评测数据而非脚本失败，只有整批中止或基础设施失败才非零退出。会话日志含模型正文，留在 `.eval-evidence/` 且已加入 `.gitignore`。
- 跨平台证据：`pnpm fixtures:check` 初始 0/12、参考 12/12，退出码 0。三个 d0 提交在本 SHA 上 [CI 36681430450](https://github.com/BeforeLanding/mini-DSH/actions/runs/36681430450) 四组（Ubuntu/Windows × Node22/24）success、attempt=1；同一批推送只产生 CI run，最近一次 Deploy ECS 早于本次推送三小时，未被触发。d0-1 [CI 36680225323](https://github.com/BeforeLanding/mini-DSH/actions/runs/36680225323)、d0-2 [CI 36680420356](https://github.com/BeforeLanding/mini-DSH/actions/runs/36680420356) 同样四组 success、attempt=1。

## NX-08d0-2 评测 run 结论分类与显式成功率口径
- 关联：M7；依赖 d0-1。状态：done（2026-09-30，本地通过）。本次不调用真实模型。
- NX-08d0-2 / `RunOutcome` 增加可选 `acceptance`（`passed`、`exitCode`、验收输出、受保护文件变更）与 `infeasible`，`runFixtureTask` 把 fixture 的完整验收结论原样回传；`summarize` 增加 `infeasible` 计数与 `rate { numerator, denominator, excludedInfeasible, excludedErrored }`，分子只数通过验收的 run，分母排除不可行任务与基础设施失败，两者都单列计数。`accepted`／`rejected` 保持原有原始计数语义，已有消费者不受影响 / `pnpm check`（81 文件）、`pnpm test`（172/172，无失败/跳过）、`pnpm eval:offline`（accepted 12、rate 12/12，退出码 0）通过 / done / 9eb3769。
- 不可行标记只能由 `runPhase` 的可选 `classify` 追加，不能改写已观测的验收结论；`eval:screening` 要求 `--infeasible` 必须同时给出 `--infeasible-reason`，没有理由就不允许使用这个口径。
- 用例覆盖：三类结果各自进入正确的分子/分母（原始计数与口径计数分别断言）、不可行的 run 即使通过验收也不进分子、无结论（`accepted: null`）的 run 仍占分母且不计为通过、fixture 驱动回传的原始验收证据。未重试、未跳过、未引入新的事件或预算契约。

## NX-08d0-1 评测预算接入上下文目标与模型窗口能力
- 关联：M7；首次真实调用前的前置修复。状态：done（2026-09-30，本地通过）。本次不调用真实模型。
- 诊断：`runFixtureTask` 默认只传 `singleRunBudget` 的四项（32 / 64 / 300,000 / 2,000,000），`inputTargetTokens` 与 `contextWindowTokens` 都没有配置。`agent-loop-runtime` 只在 `configured.inputTargetTokens` 存在时才去查模型窗口容量，而 `ContextBudgetRuntime` 对两者均为 `undefined` 时恒判 `fits`——结果是投影从不裁剪、`context_overflow` 从不触发，PLAN「默认参数与行为」的输入目标 65,536 与 1,000,000 窗口在评测路径上从未生效。对筛查影响有限，但会让 NX-08e／NX-08f 的两臂上下文差异一起归零，对照测不出东西。（2026-09-30 修正：**本项修复是必要条件，但不是充分条件**。它让裁剪与 `context_overflow` 恢复可用，可单任务会话里根本没有可裁剪的旧任务，所以只修这一项仍不足以让对照 A 产生差异；对照 B 不受此限。见 PLAN 的对照有效性条件。）
- NX-08d0-1 / 新增 `evalPolicy = {...CLI_BUDGET, ...singleRunBudget}`：预注册四项覆盖在文档默认值之上，其余取 PLAN 文档值（输入目标 65,536、输出上限 16,384、输出预留下限 4,096、容量余量 2,048、请求/审批/收尾超时）。被比较的预算值一项未动。`FixtureAdapter` 增加可选 `capabilities` 并透传给 `llm.register`；查不到窗口容量时 `resolveBudget` 以 `context capacity must be explicitly configured` 硬失败，避免静默退化成无上限。`runFixtureTask` 默认预算改为 `evalPolicy`，run 状态缺失时按基础设施失败报告，不再用非空断言把缺失状态伪装成一次运行结论 / `pnpm check`（81 文件）、`pnpm test`（168/168，无失败/跳过）、`pnpm eval:offline`（12/12 accepted、66 请求，退出码 0）通过 / done / 8fd78a9。
- 用例覆盖：`evalPolicy` 合成与四项取值（防止退回成 `singleRunBudget`）、把输入目标压到 1 token 后经真实 Harness 跑出 `context_overflow`（预算再次丢字段会退化成 `completed`）、适配器不声明 capabilities 时得到明确错误而非 TypeError。
- 观察（非本次改动引起）：离线 token 总数在多次运行间有 ±30 量级抖动，实测 194,439～194,466。原因是 bash 工具结果里的 `durationMs` 位数不同，而工具结果文本参与输入估算；请求数（66）、工具数与逐项验收结论稳定。此前文档记录的单一数值 194,474 不可复现，属同类抖动。

## NX-08c 输入估算误差实验
- 关联：M7；承接 NX-08a／NX-08b 的导出契约与运行器。状态：done（2026-09-30，本地及四组合 CI 通过）。本次不调用真实模型。
- 被测版本：`src/core/token-estimator.ts` SHA-256 `5147905a6feac08718f5d180365f0c1e3ea9ad3b58a4c3da3747c1d65b0aed0f`（ASCII 0.3 / 非 ASCII 1.0 token，每消息 32、每请求 256 开销）。参考方为 DeepSeek 文档提供的离线 tokenizer 包 `https://cdn.deepseek.com/api-docs/deepseek_v4_tokenizer.zip`，`tokenizer.json` SHA-256 `89085f12ef79460ac5f66d1119325ddfc694b4ab209d80bbd81d35f081dc9614`，词表 128,000，工具 `tokenizers 0.22.2 (Rust)`，计数取 `add_special_tokens=false`。**核验日期 2026-09-30**；实测版本与日期固定在 [reference.json](../../test/fixtures/estimation/reference.json)，估算器或语料一变即失配。
- 语料 40 个样本（中文、英文、代码、schema 各 10，共 54,296 字符）取自 Harness 实际处理的文本：8 个编程 fixture 的 `TASK.md`、本仓库源码拷贝、运行期下发的工具 schema，另有 10 个代表性英文输入；来源与重新测量步骤见[语料说明](../../test/fixtures/estimation/README.md)。相对误差 =（估算 − 参考）/ 参考，正为高估；`ratio` 为总量比。

| 类别 | 样本 | 字符 | 参考 token | 估算 token | ratio | 最小 | p25 | 中位 | p75 | 最大 | 低估数 | 最深低估 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 中文 | 10 | 3,931 | 1,928 | 2,467 | 1.2796 | 0.1712 | 0.2294 | 0.2796 | 0.3220 | 0.3630 | 0 | — |
| 英文 | 10 | 4,606 | 991 | 1,386 | 1.3986 | 0.3173 | 0.3273 | 0.3870 | 0.4287 | 0.6296 | 0 | — |
| 代码 | 10 | 32,372 | 8,686 | 10,034 | 1.1552 | −0.1579 | 0.1374 | 0.1613 | 0.1746 | 0.2242 | 1 | −0.1579 |
| schema | 10 | 13,387 | 3,633 | 4,020 | 1.1065 | −0.2252 | −0.0408 | 0.2000 | 0.2439 | 0.3393 | 3 | −0.2252 |
| 合计 | 40 | 54,296 | 15,238 | 17,907 | 1.1752 | −0.2252 | 0.1632 | 0.2308 | 0.3287 | 0.6296 | 4 | −0.2252 |

- 结论一：估算器对自然语言一致保守，且偏差不小——中文 10/10 高估，最小 +17.1%；英文 10/10 高估，最小 +31.7%。中文偏差来自把非 ASCII 记 1.0 token，而官方文档给的中文近似值是 0.6，实测语料约合 0.55。方向安全（不会因低估而溢出），代价是输入目标 65,536 实际装下的内容少于字面值，裁剪比设计更早发生。
- 结论二：结构化工况**不是**一致安全。40 个样本有 4 个低估，最深 −22.5%（`schema/tool-results`），超过容量余量 `max(2,048, 10%)` 的 10%。四个低估样本是 `code/fixture-verify-csv`（−15.8%）、`schema/package-root`（−15.2%）、`schema/tool-results`（−22.5%）、`schema/tsconfig`（−6.7%），共同点是 ASCII 密集且标点、转义或短键密集，实际 token 密度高于 0.3/字符。这与 REQUIREMENTS「估算偏差可导致真实用量超出阈值」一致，现在有了量级：单次请求仍可能超出 `inputTargetTokens`／`contextWindowTokens` 的判断。
- 请求级补充测量（不固定，随请求内容变化）：同一份 JSON 序列化载荷交给估算器与官方 tokenizer，pagination 最大请求 10,002 字符 → 3,094 token，`estimateInput` 报 3,553（+14.8%）；boundary 9,531 字符 → 2,923 token，估算报 3,399（+16.3%）。工具 schema 占这两份载荷字符的 52.3% 与 54.9%，是 `estimateInput` 计费的最大单项。**这不是端到端比较**：该包自带的 `chat_template` 全文 0 次出现 `tools`，渲染结果不含工具定义，无法复现服务端实际 prompt；PLAN「官方依据」中“官方离线 tokenizer 与当前聊天模板的一致性尚未验证”由此得到证实。
- 实现：`scripts/estimation-corpus.ts` 负责语料读取、摘要与分位数计算，`scripts/eval-estimate.ts`（`pnpm eval:estimate`）现算估算值并打印分布，估算器或语料与 `reference.json` 失配时以退出码 1 拒绝静默通过；`test/estimation.test.ts` 的 5 个用例固定语料结构、三方摘要、逐类结论、「自然语言保守 / 结构化非一致安全」两条方向性判断，以及 CRLF 检出下的摘要稳定性（`core.autocrlf` 会把已提交的 LF 在 Windows 检出成 CRLF，摘要与参考值都按 LF 归一后计算）。参考值由官方 tokenizer 一次性测量后固定，生成步骤需要 Python，不进入 CI 与构建依赖 / `pnpm check`（78 文件 → 81 文件）、`pnpm test`（160/160 → 165/165，无失败/跳过）、`pnpm eval:estimate`（退出码 0）、`pnpm fixtures:check`（初始 0/12、参考 12/12）、`git diff --check` 通过 / done / 30939f0；三个提交（NX-08a 65095e0、NX-08b 0ca497f、NX-08c 30939f0）一次性推送，[CI 36672834797](https://github.com/BeforeLanding/mini-DSH/actions/runs/36672834797) 在该 SHA 上四组 success、attempt=1，同一 SHA 无 Deploy ECS run。
- 复现陷阱已写入语料说明：官方 zip 示例代码用 `transformers.AutoTokenizer.from_pretrained(dir, trust_remote_code=True)`，实测在该包上得到 `LlamaTokenizer`，对非 ASCII 返回空 id——`encode("修复索引边界问题")` 得 `[]`，会把中文算成 0 token；必须走 `tokenizers.Tokenizer.from_file`，同一文本在 Rust 路径下可完整往返且中文比例与文档的 0.6 一致。
- 未纳入本步：真实模型调用（NX-08d 起），也不调整估算器系数——预注册参数在真实调用开始前固定，改动需要整体重跑。本步的结论是后续修订估算器的依据，不是已经实施的修订。

## NX-08b 评测运行器与整批上限强制
- 关联：M7；承接 NX-08a 的导出契约。状态：done（2026-09-30，本地及四组合 CI 通过）。本次不调用真实模型。
- NX-08b / `scripts/eval-runner.ts` 固定单次 run 预算与三阶段整批上限，按阶段串行执行并累计 runs/requests/tokens，触顶中止该阶段并在报告中与任务结果分开呈现；`scripts/eval-fixture.ts` 把「插件栈 + 适配器 + fixture 验收」做成适配器注入的驱动，真实适配器与模拟适配器共用同一条路径；`pnpm eval:offline` 用模拟模型跑完筛查阶段 12 个任务 / `pnpm check`（74 文件 → 78 文件）、`pnpm test`（160/160，无失败/跳过）、`pnpm fixtures:check`（初始 0/12、参考 12/12）、`pnpm eval:offline`（planned 12、executed 12、aborted null、completed 12、accepted 12、66 请求 / 194,474 token，退出码 0）通过 / done / 0ca497f；三个提交（NX-08a 65095e0、NX-08b 0ca497f、NX-08c 30939f0）一次性推送，[CI 36672834797](https://github.com/BeforeLanding/mini-DSH/actions/runs/36672834797) 在该 SHA 上四组 success、attempt=1，同一 SHA 无 Deploy ECS run。
- 上限语义由 7 个用例固定：预注册常数与 PLAN 一致且阶段上限之和等于全程上限；上限恰好等于计划数时不误报中止；调小上限复现整批中止且已执行 run 仍保留各自状态与验收结论；请求上限在启动负担不起的 run 之前停止；整批上限不中断已开始的 run，超出量以单次 run 为上界；单次执行失败只记在该 run 上、不中止阶段；运行器经真实 Harness 驱动 fixture 的接线。
- 分工写入 PLAN：单次预算在 run 内由 Agent 循环强制，整批上限由运行器在 run 前后检查；开跑前用“累计 ≥ 上限”、跑完用“累计 > 上限” / done / 本步提交后回填。
- 未纳入本步：真实适配器接入与筛查跑（NX-08d）、估算误差实验（NX-08c）。12 个任务的完整离线跑由 `pnpm eval:offline` 承担，CI 内只以 2 个 fixture 覆盖接线，以免把 12 次真实子进程验收再加进 Windows CI。

## NX-08a 评测导出契约与投影归属
- 关联：M7；依赖 NX-06 的 request trace。状态：done（2026-09-30，本地及四组合 CI 通过）。本次不调用真实模型。
- NX-08a / `context/projection` 增加可选 `requestId`，与随后 `model/start` 同号，使投影归属成为日志中可读的事实而非位置推断；发射端在投影之前生成 id，因此因 `context_overflow`／token 预算未发出的请求仍带 id 可辨。`requestTrace` 优先按 id 归属，旧日志无该字段时退回“同一 run 内最近投影”，并以 `projectionLink` 如实标注所用方式；新增 `unsentProjections` 与每 run 终值 `counters`（补齐 `activeDurationMs`／`approvalDurationMs`），未结束的 run 报 `null` 而不是起始零值。事件信封仍为 version 1，新字段可选并按仓库既有 `optionalString` 惯例校验 / `pnpm check`（74 文件）、`pnpm test`（153/153，无失败/跳过）、`pnpm fixtures:check`（初始 0/12、参考 12/12）通过；新增用例覆盖同一 run 多次投影的按 id 归属、缺 id 的位置回退、未发出请求单列、计数空值、真实循环下投影与 `model/start` 同号及溢出后投影无对应请求 / done / 65095e0；三个提交（NX-08a 65095e0、NX-08b 0ca497f、NX-08c 30939f0）一次性推送，[CI 36672834797](https://github.com/BeforeLanding/mini-DSH/actions/runs/36672834797) 在该 SHA 上四组 success、attempt=1，同一 SHA 无 Deploy ECS run。
- 未纳入本步：整批上限的运行器侧强制（NX-08b）与估算误差实验（NX-08c）。REQUIREMENTS 尚无 NX-08 条目，是否补 R-20 待定。

## OPS-01 停止文档提交触发生产部署
- OPS-01a / Deploy ECS 改为 `vMAJOR.MINOR.PATCH` 标签或手动 ref 触发，目标须属于 main 历史 / 正常用户权限 `pnpm check`（74 文件）、`pnpm test`（150/150，无失败/跳过）、`pnpm fixtures:check`（初始 0/12、参考 12/12）、YAML 结构、三个内嵌 Bash 块、bundle 失败边界与 `git diff --check` 通过 / done / 2ac85bd；[CI 36662206000](https://github.com/BeforeLanding/mini-DSH/actions/runs/36662206000) 四组 success，同一 SHA 没有 Deploy ECS run。
- OPS-01b / 以仅修改 TASKS/PROGRESS 的提交验证纯文档 main push / 首次 CI 36662393361 的 Windows Node22 因 merge fixture 子进程 10 秒超时失败，其余 149 项和三组 matrix 通过；失败作业重跑后四组 success，同一 SHA 始终无 Deploy ECS run，远端 `workflow_dispatch` 必填 ref 可见，`git diff --check` 通过 / done / 92507d4。

## OPS-02 CI push 路径过滤
- OPS-02a / main push 忽略 docs、PROGRESS、README、AGENTS 与 history，PR 仍全量触发 / YAML 结构与触发配置、matrix、concurrency 检查通过；正常用户权限 `pnpm check`（74 文件）、`pnpm test`（150/150，无失败/跳过）、`pnpm fixtures:check`（初始 0/12、参考 12/12）及 `git diff --check` 通过 / done / 263d439；[CI 36662938984](https://github.com/BeforeLanding/mini-DSH/actions/runs/36662938984) 四组 success，纯文档提交 ef46988 的 workflow run 与 check run 均为 0。

## OPS-03 文档当前状态化
- OPS-03a / 将 500 行 PROGRESS 原文移动到 `docs/history/PROGRESS-2026-09-28--2026-09-30.md`，根文件保留当前状态、阻塞、下一步 31 行 / 18 个外部 URL、90 个 SHA 集合一致，7 个相对链接随目录修正后均可达，`git diff --check` 通过 / done / ef46988。
- OPS-03b / TASKS 改为一行状态清单，原 336 行详细行为、验证和证据迁入本文件并保留原 CHANGES 实现总结 / TASKS 降至 39 行，CHANGES 为 430 行；任务 ID、提交 SHA、CI URL、非标题证据行、35 个清单锚点与相对链接检查通过，`git diff --check` 通过 / done / 本步提交后回填。

## OPS-04 修订提交粒度规则
- OPS-04a / 以“可独立 revert 且存在可观察行为差异”为提交边界；同一能力的重复扩展按行为类别分组，不按 fixture 机械拆分；保留三项禁止合并的反模式，并让任务、证据和 PROGRESS 更新职责与新结构一致 / AGENTS 不再含“每完成一个小内容”“多个独立 fixture”或“每提交同步 PROGRESS”，明确保留“同属一个任务”“最后一起跑测试”“减少提交次数”，相关段落一致性检索及 `git diff --check` 通过 / done / 本步提交后回填。

## OPS-05 版本标签与发布锚点
- OPS-05a / 定义不可移动的 `vMAJOR.MINOR.PATCH` annotated tag、精确 SHA 的 main/CI 前置核验、tag push 部署、可选同名 GitHub Release、手动旧 tag 重部署与服务器上一版本回滚 / 7 个 Bash 代码块语法、触发规范必需字段、相对链接、任务锚点及 `git diff --check` 通过；本地 tag 数仍为 0 / done / 本步提交后回填；未创建或推送实际 tag/release。

## NX-06 请求 trace 与编程结果报告
- 关联：M7、R-19；依赖 NX-14/NX-15；状态：done（2026-09-30，本地及四组合 CI 通过）。
- NX-06a / 固定 trace、报告身份/用量/停止语义及隐私、分页边界 / REQUIREMENTS、PLAN、TASKS、PROGRESS 一致，`git diff --check` / done / c5ebe81。
- NX-06b / 已确认事件的请求 trace 核心，正确关联投影、usage、响应、工具结果和证据 ID / 纯回答、批工具、失败/skipped/unknown、重复 toolCallId、缺失末包、分页、续跑/reset 单元测试，`pnpm check` / done / b39e82a。
- NX-06c / 注册有界 `request_trace` 模型工具 / session 必需、参数范围、插件释放、恢复读取与既有工具清单回归，`pnpm check` 和针对性测试 / done / 513de75。
- NX-06d / task_report 增加 session/current run、全部 run、累计 counters/usage 与停止原因 / completed/预算停止/续跑/running/恢复/reset，保留文件 hash 与命令证据，针对性测试及 `pnpm check` / done / 04b4b57。
- NX-06e / CLI `/trace`、增强 `/report` 展示与 README 收尾 / UTF-8 字节分页、恢复后零模型调用、完整 `pnpm check`、`pnpm test`、`pnpm fixtures:check`、`git diff --check` / done / 08158b9；[CI 36661121345](https://github.com/BeforeLanding/mini-DSH/actions/runs/36661121345) 四组 success。
- 每步验证并回填后独立提交、推送，再开始下一步；跨平台结论仅在实际 CI 完成后记录。无真实模型/付费请求。

## NX-05b 将编程任务集扩展到 12 项
- CI-05b-a / 核实 CD 工作流及近期 CI 结论，记录 Windows Node24 的 CLI 输出等待超时证据与修复边界 / 对照 workflow、运行结论和失败日志，`git diff --check` / done / 64f370b。
- CI-05b-b / 只放宽实测慢流程的 CLI 输出等待与测试上限，保留其他等待上限 / `pnpm check` 72 文件、CLI 5/5、全量 147/147、`git diff --check` / done / 83e6396；[CI 36658529725](https://github.com/BeforeLanding/mini-DSH/actions/runs/36658529725) 四组 success，[Deploy ECS 36658656903](https://github.com/BeforeLanding/mini-DSH/actions/runs/36658656903) 实际部署校验通过。
- CI-05b-c / 回填精确 CI/CD 证据与完成状态 / `git diff --check`、最新 main CI 核验 / 本步文档提交后核验，不继续追加自身验收记录。
- 关联：M7；基于 NX-05a 的独立临时工作区、参考解与可信验收器；状态：四类各三项本地及四组合 CI 验收完成（2026-09-30）。上一轮仅完成数量及短任务验收；先前 CI 只证明当时的代码通过。
- NX-05b12a / 修正状态，固定 12 项四类各三的映射、逐步验收与提交边界 / `git diff --check` / done / 73ebb4d。
- NX-05b12b / merge 改为双模块接口任务，与 interface、inventory 构成多文件三项 / 初始 0/12、参考 12/12，遗漏任一模块仍失败，Cordis 工具流程 27/27，`pnpm check` 72 文件 / done / 86e5f9b。
- NX-05b12c / 工作区外验收保护非源码诊断文件，提供大日志定位测试支撑 / 嵌套诊断文件被篡改即拒，`pnpm check` 72 文件、fixture 回归 28/28 / done / 7f59566。
- NX-05b12d / pagination 加入 66 KiB、350 行诊断日志及 grep/续读定位流程 / 线索在第 320 行，初始 0/12、参考 12/12，工具搜索/读取/编辑/重测 28/28，`pnpm check` 72 文件 / done / 222c212 + 2822d79（前一提交漏纳被忽略的日志，后一提交修复并重验）。
- NX-05b12e / query 加入大诊断日志及 grep/续读定位流程 / 线索在第 320 行，初始 0/12、参考 12/12，工具回归 28/28，`pnpm check` 72 文件 / done / dc8ad78。
- NX-05b12f / csv 同范围 / 线索在第 320 行，初始 0/12、参考 12/12，工具回归 28/28，`pnpm check` 72 文件 / done / 7eca20f。
- NX-05b12g / 预算停止与显式续跑的通用测试支撑 / 真实 Cordis 两段运行、已完成工具不重放、skipped 调用后补做，`pnpm check` 72 文件、fixture 回归 29/29 / done / 786e9ae。
- NX-05b12h / dedupe 任务约束与显式续跑 / 首次对象 identity、严格 id 区分、预算停止→继续→独立验收，`pnpm check` 72 文件、fixture 回归 30/30、初始 0/12、参考 12/12 / done / e299adf。
- NX-05b12i / retry 任务约束与显式续跑 / 成功值 0、最终错误 identity、预算停止→继续→独立验收，`pnpm check` 72 文件、fixture 回归 31/31、初始 0/12、参考 12/12 / done / c35a75a。
- NX-05b12j / summary 任务约束与显式续跑 / 负值/零值及原数组保持，预算停止→显式继续→独立验收，检查未重复已执行副作用；`pnpm check` 72 文件、fixture 回归 32/32、初始 0/12、参考 12/12 / done / 0b47d65。
- NX-05b12k / 四类各三总体验收、文档及提交证据 / `pnpm check`（72 文件）、`pnpm test`（147/147）、`pnpm fixtures:check`（初始 0/12、参考 12/12）、三份大日志均被 Git 跟踪、`git diff --check` / done / 53e5aba；[CI 36657576782](https://github.com/BeforeLanding/mini-DSH/actions/runs/36657576782) 四组 success。
- 分类以主要验证场景计：单文件 boundary/options/normalize；多文件 interface/inventory/merge；大文件或日志定位 pagination/query/csv；长任务约束与续跑 dedupe/retry/summary。长任务类须有真实分段运行证据；模拟模型只证明 Harness 流程，不代表自主编程成功率。
- 补齐提交顺序：a 73ebb4d → b 86e5f9b → c 7f59566 → d 222c212、修复 d2 2822d79 → e dc8ad78 → f 7eca20f → g 786e9ae → h e299adf → i c35a75a → j 0b47d65；k 为本步说明。旧 `NX-05b` 记录和当时 CI 保留为历史基线，不把当时通过解释为本轮场景覆盖已验收。
- 精确 SHA 53e5aba222d0c58a446509e53ce4da8c57e5623d 的 [CI 36657576782](https://github.com/BeforeLanding/mini-DSH/actions/runs/36657576782) Windows/Ubuntu × Node22/24 四组 success。远端证据回填为独立文档提交，提交后核验最新 main CI，不无限追加自身验收记录。
- NX-05b0 / 固定九项新增任务及提交边界 / `git diff --check` / done / 56b3c8e。
- NX-05b1 / normalize 任务、初始代码、公开检查、参考解、独立验收与注册 / `pnpm fixtures:check` 初始 0/4、参考 4/4；Cordis 流程回归 10/10；`git diff --check` / done / a11f510。
- NX-05b2 / dedupe 同范围 / `pnpm fixtures:check` 初始 0/5、参考 5/5；Cordis 流程回归 12/12；`git diff --check` / done / 4761987。
- NX-05b3 / pagination 同范围 / `pnpm fixtures:check` 初始 0/6、参考 6/6；Cordis 流程回归 14/14；`git diff --check` / done / 2992fb8。
- NX-05b4 / query 同范围 / `pnpm fixtures:check` 初始 0/7、参考 7/7；Cordis 流程回归 16/16；`git diff --check` / done / 7b97939。
- NX-05b5 / retry 同范围 / `pnpm fixtures:check` 初始 0/8、参考 8/8；Cordis 流程回归 18/18；`git diff --check` / done / 4d35a39。
- NX-05b6 / merge 同范围 / `pnpm fixtures:check` 初始 0/9、参考 9/9；Cordis 流程回归 20/20；`git diff --check` / done / a6db3d2。
- NX-05b7 / csv 同范围 / `pnpm fixtures:check` 初始 0/10、参考 10/10；Cordis 流程回归 22/22；`git diff --check` / done / f60ea98。
- NX-05b8 / inventory 同范围 / `pnpm fixtures:check` 初始 0/11、参考 11/11；Cordis 流程回归 24/24；`git diff --check` / done / b258056。
- NX-05b9 / summary 同范围 / `pnpm fixtures:check` 初始 0/12、参考 12/12；Cordis 流程回归 26/26；`git diff --check` / done / 0c7511d。
- NX-05b10 / 12 项总体验收与使用说明 / `pnpm check`（72 文件）、`pnpm test`（141/141）、`pnpm fixtures:check`（初始 0/12、参考 12/12）、`git diff --check` / done / 73cf6e1。
- 九项逐步覆盖字符串规整、去重、分页、查询编码、异步重试、深层合并、CSV 引号解析、跨文件库存计算与聚合统计。每项工作区仅含任务初始代码与公开检查；参考修改及独立验收留在工作区外。每项验证和提交后再开发下一项，不合并提交。
- 原路线曾设想单文件、多文件、大文件/日志定位、长任务/续跑各三项。此轮 12 项主要覆盖短小确定性任务，后两类分布尚未实现；真实模型能力与这些场景的通过率均未测量。用户明确授权后已推送 `origin/main`；精确 SHA 6d1fd3b439678c5bb5eb518a9c0f2f2607af1032 的 [CI 36655224744](https://github.com/BeforeLanding/mini-DSH/actions/runs/36655224744) Ubuntu/Windows × Node22/24 四组均 success。
- NX-05b11 / 明确授权后的远端验收回填 / 精确 SHA、四组作业与 `git diff --check` / done / 独立文档提交后核验最新 main CI，不循环追加自身验收记录。

## NX-15 编程验证记录与交付报告
- 状态：done（2026-09-30）；关联 R-18，依赖 NX-13/NX-14；本地及四组合 CI 通过。
- NX-15a / 需求、契约和提交边界 / git diff --check 通过 / done / 0a6383f；已推送。
- NX-15b / 验证意图、结果、版本查询与 JSONL 校验恢复 / pnpm check（70 文件）、pnpm test（117/117，无跳过）、git diff --check / done / 4d1ea34；已推送。
- NX-15c / Bash 显式 verification 文件范围、审批后快照和结果记录 / pnpm check（71 文件）、Bash/验证记录 7/7、git diff --check / done / 6744816；已推送。
- NX-15d1 / task_report 文件覆盖与验证分页 / pnpm check（72 文件）、报告/验证/变更 7/7、git diff --check / done / 67acc56；已推送。
- NX-15d2 / CLI /report 和结束交付报告、coding 提示 / pnpm check（72 文件）、pnpm test（122/122，无跳过）、git diff --check / done / a79b495；已推送。
- NX-15c2 / 意图落盘等待后的 cwd 复核 / pnpm check（72 文件）、真实目录换址与 Bash 6/6、git diff --check / done / 4849b16，先于 e；已推送。
- NX-15e / 用户文档、实际提交与本地最终验收 / 正常用户权限 pnpm check（72 文件）、pnpm test（123/123，fail0/skipped0）、pnpm fixtures:check（初始 0/3、参考 3/3）、git diff --check / done / 87360a1；已推送，CI 36653379987 四组合 success。
- 实际提交顺序 a 0a6383f → b 4d1ea34 → c 6744816 → d1 67acc56 → d2 a79b495 → c2 4849b16 → e 87360a1；逐步验收与提交，无 squash/amend/rebase，无付费 API。
- 先前推送遭自动审批拒绝；用户随后明确授权推送至 GitHub 并核验 CI，七个提交已推送 origin。87360a1 的 [CI 36653379987](https://github.com/BeforeLanding/mini-DSH/actions/runs/36653379987) Ubuntu/Windows × Node22/24 四组合 success，每组 check72/test123/123、fail0/skipped0。
- 验证通过仅覆盖显式文件与命令，不自动证明任务验收。本地 Windows/Node24 与本轮精确提交 CI 均有实际证据，不套用 NX-14 的历史 CI。

- NX-15f / 明确授权后的远端验收回填 / 精确 SHA 与四组作业/日志核验、git diff --check / done / 独立文档提交后核验最新 main CI，不继续循环生成验收提交。

## CD-02 修复服务器 GitHub 下载失败
- 状态：传包修复已实测成功；原 19f4ec9 在 git clone 超时，修复提交 c9f452c 已实际发布，最终验收记录提交后核验最新 main。
- CD-02a：离线 Git bundle 发布脚本，分 prepare/activate，构建失败或 SHA 不符不得切换；实现与本地验证完成，两个 Bash 脚本语法、真实 bundle 导入、错误 SHA/路径/REVISION 拒绝、pnpm check（65 文件）/test（107/107）和 git diff --check 通过。Windows 无 flock/原生 Linux 软链，本地锁用 fixture 替身，原子激活验收待 b 的 Linux runner 与服务器实际运行；独立提交。
- CD-02b：done；c9f452c；YAML、触发门槛、精确 checkout SHA/完整历史、两次 main 核验、三段 Bash 语法及 diff 检查通过。[CI 36573968144](https://github.com/BeforeLanding/mini-DSH/actions/runs/36573968144) 四组 success；[CD 36574173979](https://github.com/BeforeLanding/mini-DSH/actions/runs/36574173979) success，Linux fixture 含真实锁/软链原子激活通过，服务器 check65/test107/107（无跳过）、实际 HEAD/REVISION/共享链接/目录身份核验通过。
- CD-02c：真实部署结果记录完成，git diff --check 通过；独立验收文档提交后继续核验最新 main，不把本地记录等同最新部署。
- 保留 production Secrets、严格主机校验、服务器发布锁和旧版本；不读取模型密钥或会话内容。

## CD-01 阿里云 CLI 发布
- 状态：done；自动发布链路已实测通过，用户已确认发布后的启动入口正常进入 CLI，工作区与持久会话目录正确；模型请求先前已在 bootstrap 验证。
- CD-01a：仅手动触发的公网 SSH 连接/运行环境检查；YAML 解析、main/production/手动触发门槛核验、runner/remote 两段 Bash 语法和 git diff --check 均通过；done；73988b5；[公网预检 36550421451](https://github.com/BeforeLanding/mini-DSH/actions/runs/36550421451) success。
- CD-01b：CI 成功后部署对应 main SHA、串行发布和版本切换；done；a632121；YAML、成功/push/同仓库/main 门槛、精确 SHA、并发设置、runner/remote Bash 语法、pnpm check（65 文件）、pnpm test（107/107）和 git diff --check 通过；[CI 36550812881](https://github.com/BeforeLanding/mini-DSH/actions/runs/36550812881) 四组 success。
- CD-01c：首次 CD 实际发布、版本/目录保持核验及回滚说明；done；[Deploy ECS 36550955877](https://github.com/BeforeLanding/mini-DSH/actions/runs/36550955877) 首次因服务器 GitHub 连接中断失败，重试 attempt2 success，服务器 check（65 文件）/test（107/107、无跳过）及 HEAD/REVISION/共享链接/目录身份均通过。操作说明三个 Bash 代码块语法及 git diff --check 通过，回滚仅说明未执行；独立文档提交后报告编号。
- 不将真实服务器地址、公钥、私钥、模型密钥或实际会话日志写入仓库。运行时功能和事件契约保持；发布不重启已有 CLI。
- CD-01d：用户启动核验收尾；用户提供的启动输出确认 launcher、固定工作区、持久会话目录及模型配置正常；仅记录摘要，不保存会话 ID/原始日志；git diff --check；独立文档提交。

## NX-14 结构化命令执行结果
- NX-14a：需求、决策与提交边界；git diff --check；done；33520cf。
- NX-14b：独立前台执行核心、两流有界采集与执行状态；正常用户权限 node scripts/build.js、node scripts/check-syntax.js（67 文件）、node --test dist/test/command-runner.test.js（2/2）、git diff --check；done；8cec028。
- NX-14c：Bash 结构化结果、错误分类与 cwd 审批/闸门；正常用户权限 node scripts/build.js、node scripts/check-syntax.js（68 文件）、node --test dist/test/*.test.js（111/111）、git diff --check；done；3f05f34。
- NX-14d：逐流大日志引用与元信息保留；正常用户权限 node scripts/build.js、node scripts/check-syntax.js（68 文件）、node --test dist/test/tool-results.test.js（6/6）、git diff --check；done；254008f。
- NX-14e1：取消/超时部分日志、终止信号和进程树清理；正常权限 build、syntax（68 文件）、command-runner 4/4、git diff --check；done；556f66a。
- NX-14e2：命令结果 JSONL 恢复、不重放与失败不等于 run 失败；正常权限 build、syntax（68 文件）、tool-results 7/7、git diff --check；done；557f27f。
- NX-14e3：README/路线与实际提交收尾；正常权限 pnpm check（68 文件）、pnpm test（115/115，无跳过）、pnpm fixtures:check（初始 0/3、参考 3/3）、git diff --check；557f27f 的 CI 36651228195 四组合均 success；done；本步文档提交后报告编号。

## NX-13 可靠编辑、冲突与变更交付
- 关联 R-16 / M6；状态：done（2026-09-29），patch 按需延后。
- NX-13a：需求、设计与分步边界；git diff --check；done；6081892。
- NX-13b：有界快照、指纹、唯一替换、原子替换和 diff 核心；pnpm check（62 文件）、node --test dist/test/file-edit.test.js（3/3）、git diff --check 通过；done；4b7cfd2。
- NX-13c：文件工具冲突保护与具体审批；pnpm check（63 文件）、pnpm test（101/101）、git diff --check 通过；done；489bcfa。
- NX-13d：持久基线、逐次结果和任务清单；pnpm check（65 文件）、pnpm test（105/105）、git diff --check 通过；done；97b7653。
- NX-13d2：复核原子替换的权限与内部软链目标稳定性；pnpm check（65 文件）、pnpm test（106/106）、git diff --check 通过；done；d802adc（先于 e）。
- NX-13e：CLI /changes /diff、结束清单与交付说明；pnpm check（65 文件）、pnpm test（107/107）、pnpm fixtures:check（初始 0/3，参考 3/3）、git diff --check 通过；done；4c9501c。
- NX-13f：最终实际提交清单、跨平台 CI 与文档收尾；git diff --check 与提交清单核验；done；仅文档，本步提交后报告编号。
- 每步均先验证、更新证据、独立提交并推送，再推进下一内容；补充的 d2 单独提交，保留全部历史。
- 最终功能提交 4c9501c 的 [CI 36545691239](https://github.com/BeforeLanding/mini-DSH/actions/runs/36545691239) 四组 Ubuntu/Windows × Node22/24 全部 success；本地 107/107 无跳过。核心 test/file-edit.test.ts、工具 test/file-tools.test.ts、持久记录 test/task-changes.test.ts、CLI/model test/cli.test.ts。无付费模型调用。

## NX-12 CI 修复：Windows 短路径 junction
- 状态：本地修复完成，提交后核验远端 CI（2026-09-29）。
- CI-12a / 统一真实路径解析，内部短路径 junction 不误报越界 / 本地复现、短路径及既有越界回归、pnpm check（54 文件）与 pnpm test（87/87，无跳过）、git diff --check 通过 / done / 本步独立提交后报告编号。
- 本步完成并提交后推送，核验 Ubuntu/Windows × Node 22/24 四组 CI；远端未通过前不报告修复已验收。

## NX-12 coding profile 与仓库上下文
- 关联：M6、R-14；依赖 NX-05a。
- 状态：done（2026-09-29）。
- NX-12a / 作用域与加载契约 / 核对 R-14 与 PLAN 的边界、来源、默认限制 / done（仅文档，git diff --check 通过）/ c5dd04b。
- NX-12b / general/coding 身份选择 / 配置、实际 prompt、无规则加载副作用和插件释放 / done（pnpm check 50 文件、pnpm test 75/75）/ 94ad6e0。
- NX-12c / 有界目录规则加载 / 祖先链与作用域、重新读取、超限/UTF-8/路径和软链 / done（pnpm check 52 文件、pnpm test 79/79）/ 3a18c8b。
- NX-12d / 显式项目配置与检查入口 / 最近配置、非 Git/缺失/非法/超限退化、不执行脚本 / done（pnpm check 52 文件、pnpm test 82/82）/ 20e8e3b。
- NX-12e / prompt 与按需工具集成 / 真实 Cordis 模型请求、其他目录查询、工作区边界与工具释放、完整回归 / done（pnpm check 54 文件、pnpm test 86/86）/ 本步提交后向用户报告编号。
- 每步验证并回填后立即提交，提交完成前不开始下一步。a～d 已分别核对提交，e 独立提交完成后报告最终编号；五项均有实际验收证据，不合并历史。

## 提交拆分要求

开始开发前必须在父任务下列出子步骤，每项写明独立结果、验收命令/标准及预计提交范围。每完成一个小内容并验证通过后立即提交，记录实际提交号，再开始下一项；一个父任务或一次用户请求不能代替这份拆分。具体规则见 [AGENTS](../../AGENTS.md) 和 [PLAN](PLAN.md)。

子步骤记录格式：`子步骤 ID / 单一结果 / 验收 / 状态 / 实际提交号`。父任务完成时核对每个子步骤都有实际证据与提交；未完成项保持未完成状态。

## 小内容即时提交规则强化
- 状态：done（2026-09-29，仅文档）。
- 行为：强化开发前拆分、提交后才开始下一步、diff 粒度检查及子步骤提交记录；明确 NX-05a 大提交为反例，保留现有提交历史。
- 验证：AGENTS / PLAN / 本清单规则一致；git diff --check。仅 Markdown 修改，不重跑功能测试。

## NX-05a 三个编程 fixture 与独立验收
- 关联：M6；依赖 NX-01～NX-03。
- 状态：done（2026-09-29）。
- 行为：提供边界修复、小功能扩展、跨文件接口修改的初始代码、中文任务、参考解；每次复制到独立临时目录，以工作区外的可信验收器核验实际文件行为。记录修改前基线并验证模拟模型经真实 Cordis 文件/Bash 工具执行失败→修改→重跑。
- 验证：三个初始状态均失败、三个参考解均通过；错误实现及篡改工作区测试不能伪造通过；重复运行、目录清理及完整回归。
- 证据：test/fixtures/coding 三套任务/初始代码/参考解/verify；scripts/coding-fixtures.ts / check-coding-fixtures.ts；test/coding-fixtures.test.ts 八条回归。正常用户权限 pnpm check（49 文件）、pnpm test（72/72，无跳过）、pnpm fixtures:check 与 git diff --check 通过。初始 0/3、参考 3/3、预设模拟模型工具流程 3/3；完整基线见 test/fixtures/coding/README.md。没有真实模型质量或本轮跨平台 CI 结论。

## F3 崩溃恢复的投影观测一致性
- 关联：R-08、R-11；NX-03、D-08。
- 状态：done（2026-09-29）。
- 行为：只重放当前 run 的 context/projection，去重归并 removedTaskIds，并保留最近一次候选投影的输入估算；不修改原事件，不执行模型或工具。
- 验证：多次投影后、model/start/usage 后及最终投影未发送时崩溃；正常终态恢复、reset 与同 task 新 run 隔离。
- 证据：test/store.test.ts 两条新增回归覆盖七个崩溃窗口、重复恢复、同 task 不同 run 和 reset；test/context.test.ts 核对 overflow 的投影估算；pnpm check（46 文件）、pnpm test（64/64，无跳过）、三个诊断及 git diff --check 通过。

## F2 最终持久化 deadline 与提交不确定性
- 关联：R-05、R-08、R-10；NX-02、D-05。
- 状态：done（2026-09-29）。
- 行为：回答及用量先在主动预算内确认，再提交唯一终态；终态确认受主动 deadline 和可配置收尾上界限制。超时或取消后不返回成功，提交不确定时阻止新 run；恢复以日志事实为准。
- 验证：最终 sync 跨 deadline、挂起、取消/完成竞态、失败和迟到完成；错误路径收尾有界。
- 证据：test/deadline.test.ts 四条新增回归及 test/integration.test.ts 的真实 Cordis/JSONL 恢复；pnpm check（46 文件）、pnpm test（62/62，无跳过）、诊断脚本与 git diff --check 通过。

## F1 输出额度与历史裁剪联动
- 关联：R-02、R-03、R-06、R-07；NX-01。
- 状态：done（2026-09-29）。
- 行为：每个候选完整历史集合先计算实际输出额度；仅在 token、输入目标或窗口不足时移除旧任务。
- 验证：完整历史可保留、窗口等号/差一、裁剪后重算和最低输出不足回归。
- 证据：src/core/context-runtime.ts / agent-loop-runtime.ts、test/context.test.ts；正常用户权限 pnpm check（46 文件）与 pnpm test（58/58，无跳过）通过。

状态：`todo` 待开始、`in_progress` 进行中、`blocked` 有明确阻塞、`done` 验收完成。每个任务完成时填写实际证据；验证方式不是通过证据。依赖项完成且关联决策定稿后再实施。

按 PLAN 的设计和初值实施；本清单只维护行为、验证、依赖、状态和实际证据。功能已实现；当前验收证据见各任务和 PROGRESS。

## CB-00 文档基线
- 关联：M0、D-01。
- 行为：建立仓库规则、专题需求/计划/任务入口与进度，记录源码基线及现有验证。
- 验证：相对链接可解析；需求、任务、决策相互对应；功能状态没有误标完成。
- 状态：done（2026-09-28）。
- 证据：本目录需求/计划/任务文档、根目录 AGENTS.md / PROGRESS.md、README 开发入口；[E-01 基线验证](../../PROGRESS.md)。

## CB-17 恢复开发基线
- 关联：M0.5 前置环境、CB-15。
- 依赖：CB-00。
- 行为：核验固定 pnpm、按锁文件安装依赖，区分沙箱访问限制与真实缺包；恢复完整核心/Cordis 测试基线，不调整版本或绕过签名。
- 验证：pnpm --version 为 11.22.0；pnpm install --frozen-lockfile、pnpm check、pnpm test；package.json/锁文件无非必要变更。
- 状态：done（2026-09-28）。
- 证据：正常用户权限下 pnpm --version 为 11.22.0；pnpm install --frozen-lockfile 退出码 0（Already up to date）；pnpm check 26 文件通过；pnpm test 22/22 通过，无跳过。package.json/锁文件无变更；详见 PROGRESS 的 E-02。

## CB-15 TypeScript 工具链与迁移
- 关联：R-13；M0.5；D-10。
- 依赖：CB-00、CB-17。
- 行为：核验并锁定 TypeScript/@types/node；建立 NodeNext / ES2022 / strict / noEmitOnError / sourceMap；分批迁移 src/test，编译产物运行；更新 CI、配置路径和命令说明。
- 验证：typecheck/build、编译后的 22 条原测试、无预算长循环、插件释放、动态 plugins.config 导入、cwd/.env 语义；Node 22/24 × Windows/Ubuntu；旧产物不能掩盖错误。
- 状态：done（2026-09-29）。
- 证据：四个迁移提交已推送；本地原 22/22 通过；GitHub CI 36504218629 的 Windows/Ubuntu × Node22/24 四组合成功。

## CB-01 配置与预算契约
- 关联：R-01、R-08、R-09；M1；D-03、D-06。
- 依赖：CB-00、CB-15。
- 行为：定稿配置优先级、默认值、零额度语义、状态接口和预算停止异常；run 开始校验并快照配置，成功字符串返回兼容。
- 验证：非法数字/边界、无预算长循环、单次覆盖、两次 run 隔离；校验失败前没有模型/工具请求；配置贯通插件与 send。
- 状态：done（2026-09-29）。
- 证据：调用>Agent>runtime默认的校验快照、有限整数/零额度、类型化BudgetStop、成功字符串；Cordis插件配置注入实际验证。pnpm check / test 42/42 通过。

## CB-02 执行状态与事件
- 关联：R-04、R-06、R-08；M1；D-05、D-06。
- 依赖：CB-01。
- 行为：建立 sessionId / taskId / runId、计数、用量来源和唯一终态；定义可版本化事件，派生聊天消息忽略状态事件。
- 验证：完成/错误/取消各一个终态；计数不会跨 run 泄漏；事件 seq 连续；reset 清理衍生状态；历史仍可派生。
- 状态：done（2026-09-29）。
- 证据：版本化事件、session/task/run ID、模型/工具调度计数、唯一终态与追加 reset 已实现；pnpm check / test 25/25 通过。事件副本隔离，最终文本保留 reasoning。

## CB-11 JSONL 事件存储
- 关联：R-10；M1；D-08、D-09。
- 依赖：CB-01、CB-02。
- 行为：定义存储接口，实现单写入者串行追加、序号/版本、关键事件落盘确认和错误传播；reset 追加事件。
- 验证：重启读取、尾部半条记录、中部损坏、重复/乱序事件、写盘失败后不再调度；日志只用模拟内容；追加成本使用实际样本测量。
- 状态：done（2026-09-29）。
- 证据：纯模拟1000次sync追加样本，约466KB；Windows Node24样本645.25ms，平均0.645ms/次，读取校验3.86ms。可复现脚本scripts/benchmark-store.ts；严格损坏/故障/恢复测试通过，单机样本不保证掉电耐久性。

## CB-03 模型 usage 与输出限制
- 关联：R-06、R-07；M1；D-04。
- 依赖：CB-01、CB-02。
- 行为：核验官方协议，归一化 usage/finishReason，支持可选输出 token 上限；无 usage 返回可解释估算。
- 验证：模拟 fetch/SSE 的完整、usage-only、缺失、重复、流中断；核对输出限制字段；残缺 tool JSON 不执行。
- 状态：done（2026-09-29）。
- 证据：官方 DeepSeek 协议（2026-09-29）+模型SSE模拟：usage-only/重复末包、max_tokens、reasoning不重复计，length/残缺JSON不执行；缺失及中断用统一估算。pnpm check / test 35/35 通过。

## CB-12 Session 重建与未知执行识别
- 关联：R-11；M1；D-08。
- 依赖：CB-02、CB-03、CB-11。
- 行为：从事件重建消息、任务、用量、模型和终态；重放不执行外部工作；识别 started 无结果的 unknown；保留 reasoning，区分不完整流。
- 验证：恢复前后状态比较；工具副作用完成但结果尚未落盘的崩溃样本不自动重试；reset 重启保持；版本不支持报错。
- 状态：done（2026-09-29）。
- 证据：严格事件恢复不重放工具；unknown/skipped、workspace校验、reset重启；流片段250ms或4KiB合并，不派生为完成答案；缺失usage恢复估算。pnpm check / test 35/35 通过。

## CB-04 请求 token 估算
- 关联：R-02、R-06；M2；D-04。
- 依赖：CB-01、CB-03。
- 行为：估算 system、messages、reasoning、schema 和开销；明确输出预留、安全余量和模型容量来源。
- 验证：中文/英文/代码/大 schema 固定样本；容量等号及超一边界；未知容量报配置问题；模型切换重新计算。
- 状态：done（2026-09-29）。
- 证据：完整请求估算+动态余量max(2048,input10%)；显式配置/适配器能力元数据，未知容量拒绝且无历史副作用；模型切换重算。pnpm check / test 39/39 通过。

## CB-05 上下文裁剪与输出投影
- 关联：R-02、R-03；M2；D-02。
- 依赖：CB-02、CB-04。
- 行为：分组完整旧任务/轮次，按目标移除最旧历史；保留当前 task 的所有 run、system 及调用配对；不截短当前过程；无法容纳则 context_overflow。
- 验证：多轮/多工具/reasoning/取消历史无孤立消息；事件原文深比较不变；重复投影确定；大 system、当前输入、当前调用组失败路径。
- 状态：done（2026-09-29）。
- 证据：投影后 input+输出预留+动态余量不超过窗口；必保留集合不容纳时 context_overflow 且零模型调度；原文不变。pnpm check / test 39/39 通过，含等号/超一、模型切换及大输入/system/schema。

## CB-06 步数与工具调用调度
- 关联：R-04、R-08；M3；D-03、D-06。
- 依赖：CB-01、CB-02。
- 行为：模型和工具调度前扣次数，达到限制不再调度；一批工具超额时补齐跳过结果，失败/拒批计入调度次数。
- 验证：0/1/N 步；最后一步完成；三工具剩余一额度；失败工具；下一次 run 恢复；无预算 20 调用回归保留。
- 状态：done（2026-09-29）。
- 证据：0/1/N 模型调度、最后完整回答、最后一步工具跳过；批量工具按额度顺序执行且全部配对，失败计次数；公共失败路径补齐结果。pnpm check / test 42/42 通过，原无预算20工具回归保留。

## CB-07 Deadline 与用户取消
- 关联：R-05、R-08；M3；D-05。
- 依赖：CB-01、CB-02、CB-06。
- 行为：按 PLAN 计单调主动时间，审批暂停且另限 5 分钟，模型请求另限 180 秒；组合 signal 并清理；迟到回调不覆盖终态。
- 验证：可控时钟下挂起模型、审批、工具；取消与超时竞态；超时后无新调度；多工具结果配对；释放后无遗留监听器；非协作工具限制明确。
- 状态：done（2026-09-29）。
- 证据：RunBudgetRuntime 可注入单调时钟、组合signal、主动deadline、模型独立超时、审批暂停与独立超时；阶段复查、资源清理、迟到流忽略，未知在途工具配对。pnpm check / test 45/45 通过；非协作工具仅停止等待，不能保证物理终止。

## CB-08 累计 token 预算接入
- 关联：R-02、R-06、R-07、R-08；M3；D-04、D-05。
- 依赖：CB-03、CB-04、CB-05、CB-06、CB-07。
- 行为：请求前判断剩余额度和输出预留，响应后结算；超限后不调度后续模型/工具，补齐已记录调用的结果。
- 验证：输入重复发送逐次计费；实际/估算两种来源；实际高于预估；失败/取消缺失 usage；零余额、最后额度、多个限制同时命中。
- 状态：done（2026-09-29）。
- 证据：请求前预留完整输入与最低输出、余额降低max_tokens；actual/estimated均累计重复输入，真实超估算停止后续调度并补齐结果；取消/失败保留不确定消耗。pnpm check / test 48/48 通过，验证次数/token/context停止优先级。

## CB-13 预算停止后的 /continue
- 关联：R-08、R-09、R-12；M3/M4；D-08。
- 依赖：CB-05、CB-06、CB-07、CB-08、CB-12。
- 行为：同 task 新 run，每段额度按 PLAN；未执行调用有 skipped 结果，模型重新规划；显示本段和任务累计用量；未知副作用不自动重试。
- 验证：预算停止→continue→完成；不重复用户输入/原工具；上下文保护跨 run；unknown 副作用不自动重试；context_overflow 不因额度刷新被忽略。
- 状态：done（2026-09-29）。
- 证据：续跑核心与CLI /continue实际串联，预算停止→继续→完成；task累计、跨run保护、completed/unknown/unchanged context明确反馈。pnpm check / test 52/52 通过。

## CB-09 CLI 与用户文档
- 关联：R-01、R-08、R-09；M4；D-05、D-06。
- 依赖：CB-05、CB-06、CB-07、CB-08。
- 行为：提供 `/budget`、用量来源和停止原因显示；更新帮助及环境配置说明；保留 /history、/prompt、/reset 语义。
- 验证：命令输出有效配置、最近状态和裁剪范围；模型切换、reset、流式部分输出、预算错误与用户取消区分；不泄漏密钥。
- 状态：done（2026-09-29）。
- 证据：真实Cordis CLI实现 /budget查看/JSON覆盖、/continue、run/task用量与裁剪范围；默认JSONL、session ID恢复、模型/预算设置持久化、reset追加与锁释放；README/.env.example更新。pnpm check / test 52/52 通过。

## CB-10 集成验收与交接
- 关联：R-01 至 R-13；M4。
- 依赖：CB-01 至 CB-09、CB-11 至 CB-13、CB-15。
- 行为：通过真实 Cordis 装配走通有预算 run、停止和恢复；审查配置入口、dispose 和旧契约；同步进度与风险。
- 验证：pnpm check/test；Windows/Ubuntu × Node 22/24 CI；需求逐项有证据；无需 API Key；保留 22 条原测试并增加有意义边界测试。
- 状态：done（2026-09-29）。
- 证据：R-01至R-13逐项证据见PROGRESS E-03；本地pnpm check/test 57/57；功能提交4600379的GitHub CI 36508829785四组合Windows/Ubuntu × Node22/24全部success。模拟模型、真实Cordis/Bash/文件及JSONL恢复；无付费API调用。

## CB-18 实习导向评估与后续规划

- 关联：R-02、R-05、R-09、R-11 的边界复核及后续开发方向。
- 行为：核对源码、测试、远程基线和 CI；复现交叉边界；产出求职导向的完成度、优先级及验收路线。
- 状态：done（2026-09-29，仅评估完成）。
- 证据：基线 ca1e2c4；pnpm check 46 文件、pnpm test 57/57；CI 36514313704 四组合 success；`node docs/context-budget/review-probes.mjs` 输出 F1～F3 诊断值。报告与新任务见 [完成度评估与后续路线](../history/INTERNSHIP_ROADMAP.md)。
- 后续：F1～F3 尚未修复；原 NX-01～NX-11 经 CB-19 按 coding agent 定位重排，并扩展至 NX-16，功能均为 todo。没有付费模型效果证据，不将规划标记为功能完成。

## CB-19 按 mini coding agent harness 定位修订路线

- 关联：用户明确的仿 DeepSeek Harness 项目定位；CB-18 后续规划。
- 行为：保留原评估及 F1～F3；将下一主线收敛到仓库上下文、可靠编辑、结构化命令结果、验证证据和编程评测；同步 README、需求/计划入口和进度。
- 状态：done（2026-09-29，仅文档修订完成）。
- 证据：核对 runtime-context 通用身份、files 编辑行为、Bash 文本结果及 Loop completed 路径；[开发路线](../history/INTERNSHIP_ROADMAP.md) 明确 M5～M9、NX-01～NX-16 的范围、依赖与验收。
- 验证：本轮仅 Markdown 变更，32 个本地链接、16 个父任务 ID、M5～M9 阶段及 `git diff --check` 均通过；未重跑功能测试，57/57 为 CB-18 基线结果。
- 后续：M5 加固后进入 M6 最小编程任务闭环；NX-05 先做 3 个 fixture，再扩至 12 个任务。运行时、prompt 和工具行为尚未改动。

## 新任务模板
- ID / 标题、关联需求 / 决策 / 里程碑、依赖。
- 行为：输入、输出、边界、失败与副作用。
- 验证：能观察到的结果及具体方法。
- 状态 / 日期、阻塞（如有）。
- 证据：实际命令、结果、源码 / 测试位置、日志或 CI 链接；没有执行则明确写“未执行”。

### CB-15 分步证据
- CB-15b：src/core/*.ts 与 utils/path.ts，pnpm check / test 成功；22/22 原回归通过，取消工具配对与软链检查保持。
- CB-15c：插件/模型/工具及入口迁移，Cordis Context 增强；pnpm check / test，22/22 原回归通过。
- CB-15d：allowJs=false；原测试及配置迁移，pnpm check / test 22/22 通过；CI 四组合保留，远程四组合已通过，最终功能验收 CI 36508829785。

## NX-07 有界代码读取、搜索与大结果回读
- 关联：M6、R-15；状态：done（2026-09-29）。
- NX-07a / 需求、参数与契约 / git diff --check / done（仅文档）/ 5ef5b2e。
- NX-07b / 分段文件读取 / pnpm check（56 文件）、pnpm test（89/89）/ done / 21ee528。
- NX-07c / 有界搜索和分页 / pnpm check（57 文件）、pnpm test（91/91）/ done / 04f5c4b。
- NX-07d / 持久结果存储与有界回读 / pnpm check（59 文件）、结果存储测试（2/2）/ done / dd45f75。
- NX-07e / 工具预览、Bash 采集及回读集成 / pnpm check（60 文件）、pnpm test（96/96）、pnpm fixtures:check / done / 6c03300。

NX-07b：done；src/core/bounded-text.ts 流式扫描和 src/tools/files.ts 分段读取；pnpm check（56 文件）、pnpm test（89/89，无跳过）通过。覆盖中文/CRLF、空文件、末行、输出/扫描上限、长行、非法编码、二进制、取消及非文件；NX-07a 提交 5ef5b2e。下一步搜索。

NX-07c：done；有界 glob/grep 返回 matches、nextOffset、eof、reason、扫描与跳过统计，支持 path/pattern/includeIgnored。目录流式遍历，条目/深度/单文件/累计扫描/输出有限额。pnpm check（57 文件）、pnpm test（91/91）及 git diff --check 通过。NX-07b 提交 21ee528；本步独立提交后推进结果存储。

NX-07d：done；ToolResultStore 使用 UUID、session 哈希、SHA-256、sync 和串行写入，保存有界采集并按字符边界分页回读；磁盘文件数/总字节有限额。pnpm check（59 文件）、node --test dist/test/tool-results.test.js（2/2）与 git diff --check 通过。覆盖重启、session 隔离、缺失/损坏、UTF-8 偏移、采集/磁盘额度、取消和失败后恢复；NX-07c 提交 04f5c4b。

NX-07e：done；结果投影可释放并保留错误状态，CLI 注册 read_tool_result，Bash 采集改为配置上限并标注超限；存储目录忽略提交。真实 Cordis 模型通过引用读取 40004 字节日志尾部，模型消息/事件只含有限预览；服务重建后同 session 可继续回读；错误日志、采集超限、无 session 兼容、存储失败与插件释放通过。pnpm check（60 文件）、pnpm test（96/96，无跳过）、pnpm fixtures:check（初始 0/3、参考 3/3）及 git diff --check 通过。本地 Windows Node24；未调用付费 API，远端 CI 提交后核验。NX-07d 提交 dd45f75。

- NX-07f / 最终提交与跨平台验收记录 / CI 36538591870 四组 success，提交清单核对与 git diff --check 通过 / done / 仅文档，本步提交后报告编号。

NX-07 最终验收：a 5ef5b2e、b 21ee528、c 04f5c4b、d dd45f75、e 6c03300，均在下一步开发前验证、独立提交并推送。最终功能提交 6c03300 的 [CI 36538591870](https://github.com/BeforeLanding/mini-DSH/actions/runs/36538591870) 四组 Ubuntu/Windows × Node22/24 全部 success。本地 check/test/fixtures 验收见 e；此收尾仅同步文档，无运行时改动，不重复功能测试。

---

## 首阶段实现总结（原 CHANGES）

更新：2026-09-29。开发范围为 `cfee2b5..7110917`，共 21 个独立提交，按用户指定顺序逐次推送到 `BeforeLanding/mini-DSH/main`。随后 `5969363` 清理项目注释。本文件按最终实现整理；逐步验证和历史失败记录见 [PROGRESS](../../PROGRESS.md)。

### 实现结果

项目从 JavaScript、内存会话和无固定预算的 Agent 循环，扩展为严格 TypeScript、可持久化恢复、可解释上下文投影和执行预算的 Agent Harness。CLI 可以查看预算及任务状态，显式续跑预算停止的任务。核心仍依赖服务契约，可替换模型、工具和存储；未注入预算的旧调用继续兼容。

已有 Bash、文件工具、路径/软链闸门、人工审批和 Cordis 插件生命周期保留。本次主要增加运行治理与恢复能力，没有新增自动摘要、自动重试或自动模型切换。

### 1. TypeScript 迁移与工具链

- 固定 TypeScript 7.0.2，增加 Node 类型；采用 ES2022、NodeNext、strict、noEmitOnError、verbatimModuleSyntax 和 sourceMap。
- 核心、插件、模型、工具、入口、插件配置与测试迁移到 `.ts`；`allowJs=false`。构建引导与产物语法检查脚本保留 JavaScript。
- 新增 [contracts.ts](../../src/core/contracts.ts)：明确消息、模型适配器、工具、Agent、执行上下文、回调和版本化事件接口；Cordis Context 使用类型增强。
- `pnpm typecheck` 只检查类型；`pnpm build` 先检查再清理固定 dist 目录并编译；start/test/check 使用编译产物。动态插件配置导入、启动工作目录和 `.env` 加载语义保留。
- CI 使用固定 pnpm 和锁文件，在 Ubuntu/Windows × Node22/24 执行类型、构建、语法与测试检查。

提交：`80bdffd` 工具链 → `a784b76` 核心 → `5104a99` 插件/模型/工具 → `79fb509` 测试与 CI。

### 2. 契约、状态、持久化与 usage

- [budget.ts](../../src/core/budget.ts) 校验未知字段、负数、非有限值和非安全整数。配置按 runtime 默认 → Agent → 单次调用覆盖，并在 run 开始时形成不可变快照；次数和总额度可以为 0。
- 区分 session、task、run；一次新输入开启 task，继续任务开启关联的新 run。记录模型/工具次数、输入/输出/总 token、主动时间、审批时间、裁剪任务 ID 和停止状态。
- 每个 run 只有一个终态；成功调用继续返回字符串，预算停止通过 `BudgetStop` 暴露原因和状态。终态写入未确认时不报告 completed；写盘失败报告错误并禁止新调度。
- [event-store.ts](../../src/core/event-store.ts) 实现带版本、唯一事件 ID 和递增 seq 的 JSONL；单写入者锁、串行追加和 sync。调度模型/工具前确认关键事件已写入，保存 usage、结果与终态后再推进。
- [session-runtime.ts](../../src/core/session-runtime.ts) 从事件恢复消息、状态、模型/预算设置与累计用量，不执行历史工具。reset 追加事件并切换可见历史，不删除原日志或更换 session ID。
- 未开始执行的历史调用补 skipped；已开始但没有确认结果的调用标 unknown，禁止自动续跑。恢复校验工作区、版本、结构、序号及请求生命周期；尾部半条记录须显式备份隔离，中部损坏不能静默跳过，损坏 UTF-8 尾部按原字节保留。
- [deepseek.ts](../../src/models/deepseek.ts) 支持 `max_tokens`、usage-only 流末包、finishReason 和完整响应判定；缓存/推理细分不重复计费，重复末包不重复结算。截断、残缺参数、无效响应或重复调用 ID 不进入工具执行。
- 供应商 usage 优先；缺失或中断使用统一估算，来源明确为 estimated/uncertain。流片段按 250ms 或 4KiB 合并记录，不作为完整 assistant 消息重复派生。

提交：`36f33c0` 配置 → `d024eb8` 生命周期 → `597df26` JSONL → `737f154` 恢复 → `8fe37eb` usage；`87f5941` 补估算与流式日志，`6b9d858` 加固失败边界。

### 3. 上下文管理

- [token-estimator.ts](../../src/core/token-estimator.ts) 估算完整请求，包含 system、历史、reasoning、调用 ID/参数、工具 schema 和协议封装；ASCII 字符按 0.3、其他 Unicode 码点按 1.0，加每消息 32、每请求 256 token 的工程近似。
- [context-runtime.ts](../../src/core/context-runtime.ts) 按完整 task 分组，包含该任务的所有 run；请求前优先移除最旧的完整已结束任务，工具调用/结果不能拆开。
- 保留 system、安全规则、当前用户输入及当前 task 的全过程。投影只改变发送给模型的消息集合，原始事件不变；状态记录被移除的 task ID。
- 输入必须满足输入目标，且输入估算 + 输出预留 + 安全余量不超过模型窗口；余量为 `max(配置下限, ceil(输入估算 × 10%))`。保护集合仍装不下时，以 context_overflow 停止，模型请求次数保持不变。
- 模型容量来自明确配置或适配器能力元数据；切换模型重新计算。官方 DeepSeek 端点默认模型提供保守 1,000,000 token 能力，自定义端点/模型需要显式容量。

提交：`87f5941` 估算 → `6111fcd` 分组 → `63ebe08` 投影 → `b1fb3a3` 容量停止。

### 4. 执行预算

- 模型次数包含最终回答请求和失败请求；工具次数按实际进入工具入口计，失败及拒批也计，skipped 不计。批量调用依序执行，超额度部分补齐结果；最后一次模型请求给完整纯文本可完成，若还要求工具则全部跳过后停止。
- [run-budget-runtime.ts](../../src/core/run-budget-runtime.ts) 使用可注入单调时钟，区分主动运行、审批等待、模型请求期限与用户取消。审批暂停主动计时，但有独立超时；模型和工具都接收组合 AbortSignal，结束清理计时器与监听器。
- 请求前从累计 token 余额预留输入和输出；余额变少时降低输出上限，无法保留最低输出时停止。响应后按 provider 或估算 usage 结算；重复发送的输入逐请求累计，实际超出估算时禁止后续调度。
- 停止状态包括 completed、max_steps、max_tool_calls、timeout、request_timeout、approval_timeout、token_budget、context_overflow、output_limit、cancelled、error。执行入口按取消、主动期限、对应次数、token、容量检查，竞态不产生多个终态。

提交：`c0fcdf6` 次数 → `ddcc2b0` 时间/取消 → `ac9f15a` 累计 token；`6b9d858` 修复工具取消传递与超长计时器边界。

### 5. 续跑、CLI 与恢复入口

- `agent.continue()` 和 `/continue` 在同 task 下创建新的 run，用当前有效配置刷新本段额度，保留任务累计；不追加重复用户输入、不重放已完成工具，模型根据 skipped 结果重新规划。
- completed 任务不能继续；unknown 需要先核验副作用后开始明确的新任务；context_overflow 在上下文配置与模型未变化时拒绝继续，避免仅刷新次数仍重复失败。
- [cli.ts](../../src/plugins/cli.ts) 新增 `/budget` 查看配置/状态和 `/budget {"maxModelRequests":8}` JSON 覆盖；显示 run、task 累计、usage 来源、停止原因和裁剪范围。`/model` 与 `/budget` 设置写入日志，恢复及 reset 保留当前设置。
- CLI 默认写入 `~/.mini-dsh/sessions/<sessionId>/events.jsonl` 并打印 session ID；设置 `MINI_DSH_SESSION_DIR` 覆盖目录，`MINI_DSH_SESSION_ID` 在同一规范化工作区恢复。退出等待写入并释放锁。
- 运行及审批中按 Esc 取消，方向键不会误取消；保留 `/tools`、`/models`、`/model`、`/history`、`/prompt`、`/reset`、`/exit`。
- `.env` 可配置 `MINI_DSH_BUDGET` JSON、`MINI_DSH_WORKSPACE`、`MINI_DSH_AUTO_APPROVE` 和可选 `CONTEXT7_API_KEY`。注释清理后环境示例仅保留实际默认赋值，可选项说明集中在 README 和本文件。

提交：`4c2ec65` 续跑 → `c86b895` CLI/默认持久化 → `4600379` 集成验收 → `7110917` CI 证据。

### CLI 默认值

- 每段模型请求 64 次，工具调用 128 次，主动时间 600,000ms，总 token 2,000,000。
- 输入目标 65,536，最大输出 16,384，最低输出预留 4,096；安全余量下限 2,048。
- 模型请求期限 180,000ms，审批期限 300,000ms；Bash 保留原有 30 秒期限与 32KiB 输出截断。
- 核心未注入次数/总预算时保留旧兼容行为；CLI 主动注入以上有限默认值。人工等待不扣主动时间，task 累计不随 /continue 清零。

### 验证结果与实际边界

- 原 22 条回归保留，增加 35 条有意义边界/集成测试，共 57/57，无跳过；本地类型、构建及 46 文件语法检查通过。
- 功能提交 `4600379`、交接提交 `7110917` 和注释清理提交 `5969363` 的 Ubuntu/Windows × Node22/24 CI 全部成功；[交接 CI](https://github.com/BeforeLanding/mini-DSH/actions/runs/36508994607)、[注释清理 CI](https://github.com/BeforeLanding/mini-DSH/actions/runs/36509575091)。注释清理后本地再次 57/57。
- 真实 Cordis/JSONL/文件工具集成：预算停止后关闭并重建实例再继续，文件 mtime 未改变，证明没有重复写入；任务总计模型 3 次、工具 1 次，内存和磁盘事件一致。
- [benchmark-store.ts](../../scripts/benchmark-store.ts) 可复现 1,000 次纯模拟 sync 追加：Windows Node24 单机约 645ms、每次约 0.645ms、读取校验约 3.86ms。结果是单机样本，不是吞吐或掉电耐久性承诺。
- 测试无需 API Key，模型请求使用模拟；Bash/文件/持久化为真实操作。未做付费模型任务质量实验；token 近似可能有误差，不能作为精确账单或严格费用上限。
- 不遵守 AbortSignal 的第三方工具可能继续执行，结果按 unknown 处理；恢复只重建事件状态，不恢复文件系统快照；失效 writer.lock 不自动清除。
- 未引入摘要、向量记忆、自动重试、费用预算或多 Agent 共享预算；Biome 暂不作为 CI 门槛。

### 本次追加的注释清理

`5969363` 删除已跟踪源码/测试/脚本中的行注释、块注释和行尾注释，同时清理 CI 版本旁注、`.env.example` 注释及 README 运行代码块注释。URL、正则和字符串内容、中文说明文档及实际 `.env` 保留。编译器生成的 sourceMappingURL 是既有调试映射指令，sourceMap 配置继续保留。

完整提交顺序可用 `git log --reverse --oneline cfee2b5..7110917` 查阅；具体设计参数见 [PLAN](PLAN.md)，逐项需求和证据见 [REQUIREMENTS](REQUIREMENTS.md)、[TASKS](TASKS.md)。
# NX-44 后续零付费修复：新冻结协议边界（2026-10-17）

`edit_file` 的模型可见 schema 文案已因明确 CRLF/LF 契约而变化，旧 smoke manifest 的代码 SHA、schema SHA 及结果均不可作为同一实验重用。将后续冻结协议标识设为 `NX-44-smoke-v2`；既有三项日程、修复题面、模型参数、6 次主请求、阈值与评分标准未改。短修复重测只给拟议清单，正式执行需新专用入口或新冻结文件、新证据目录和单独金额授权。本步不调用模型。

# NX-44 后续零付费修复：阶段验收（2026-10-17）

四项行为独立提交 `cfe3008`、`96d3fd0`、`09b3841`、`3d61209`。阶段末 `node scripts/build.js`、`node scripts/check-syntax.js`（153 文件）、Biome（167 文件）、`git diff --check` 均通过；正常权限 `node --test dist/test/*.test.js` 416 总计、386 通过、30 跳过、0 失败。首次完整测试仅文档锚点 3 处偏移，修正 `DECISIONS.md` 后复验全绿。`pnpm check` 在当前环境引导停滞，按仓库允许的固定依赖 Node 命令替代。阶段真实模型请求 0。仓库要求推送，但 GitHub remote 推送被自动审批以“目的地未由本轮授权确认”为由拦截；没有绕过。

# NX-44 后续零付费修复：严格回放动态字段（2026-10-17）

原始 repair 首请求 system 的第 15 行是 `Time: 2026-10-17T06:52:17.366Z`，来自 `runtime-context` 的实时时钟；第 25 行是 `project-context` 序列化 JSON 中的原 fixture 绝对工作区路径，隔离恢复时自然不同。Harness 增加仅供调用者显式注入的时钟来源；回放适配器只允许声明的 project-context `workspace` 字段映射，仍完整核对 system/messages/tools 与原始请求指纹。录制本身、生产默认动态行为和历史原始证据均未改。

验证：`node scripts/build.js`；`node --test dist/test/smoke-recording.test.js` 正常权限 5/5，路径映射正例以及 system、messages、tools 负例。对旧 repair 轨迹恢复隔离 fixture 后，注入录制时间并映射项目路径，system 25 行完全一致，messages、模型和输出上限也一致；新 `edit_file` schema 描述与旧录制不同，严格回放在第一个请求指纹处拒绝，0 响应、0 工具、0 付费。结构结果：`D:/Agent/outputs/mini-dsh-nx44-fix-20261017/old-repair-first-divergence.json`。旧批次 adapter 边界严格回放仍是历史审计结论；新源码不能冒充旧轨迹的完整 Harness 回放通过。

# NX-44 后续零付费修复：停止后候选与独立验收（2026-10-17）

原运行器仅在 `agent.send` 正常返回后复制候选，异常路径先清理临时 fixture，历史 repair 因此没有产物验收。现在等待 run/工具结束及 session 关闭，保存退出候选快照后才运行独立验收；结果分别记录 `runStatus`、`artifactAcceptance`、`evidenceStatus`，另列原始 run、保存及验收错误类型。保存失败保持 `save_failed`，验收异常保持 `error`，不以任何一项覆盖其他结论。NX-44 历史原始批次仍为“产物未验收”。

验证：`node scripts/build.js` 通过；`node --test dist/test/smoke-scenarios.test.js` 正常权限 2/2，模拟请求拒绝后的候选保存和独立验收、正常模型返回但产物失败的分离状态。完整测试留待阶段末。

# NX-44 后续零付费修复：预派发状态和计数（2026-10-17）

最小复现：NX-44 repair seq 91 为已准备并落盘的 `model/start`，recorder 在实际 provider 前拒绝第 7 次主请求；旧通用 catch 生成 seq 92 的 8,238 estimated token。现在 `ModelNotDispatchedError` 明确表示次数/金额/未知用量等派发前拒绝；追加 `model/rejected` 终态并修正实时及恢复计数，不写 model/usage，原先的动作前落盘仍在。已派发但网络中断继续计一次请求、缺 provider usage 继续为未知。`request_trace` 标出 rejected；录制内准备后拒绝有独立终态。旧证据不追溯更改。

验证：`node scripts/build.js` 通过；`node --test dist/test/context.test.js dist/test/smoke-cost.test.js dist/test/smoke-recording.test.js dist/test/compaction-runtime.test.js` 正常权限 31/31。覆盖请求次数、金额、派发后网络中断、正常 usage 及录制回放拒绝；完整测试留待阶段末。

# NX-44 后续零付费修复：编辑换行兼容（2026-10-17）

原始 repair fixture 与 seq 53、85 的 `expectedHash` 分别一致，精确文本匹配均为 0；仅 CRLF/LF 归一化后各有 1 个候选。`replaceUnique` 只将 CRLF 与 LF 视为等价，先按归一化全文检查唯一性，再用原文件边界替换，未修改区域字节保持原样；`edit_file` schema 说明同步。孤立 CR、真正不匹配、重复候选及旧 hash 仍拒绝。原始证据未改。

验证：`node scripts/build.js` 通过；`node --test dist/test/file-edit.test.js dist/test/file-tools.test.js` 正常权限 7/7；只读原始 fixture/成功编辑重建 seq 53、85 均唯一匹配。`pnpm check` 在当前环境引导 60 秒无输出，终止后用固定依赖的 Node 构建替代；完整测试留待阶段末运行。

# NX-44 smoke-v2 短修复重测：显式场景冻结与调度（2026-10-17）

冻结与运行入口均要求 `--scenarios`，只接受非空、无重复、按固定顺序的场景 ID；本次只选 `repair`。清单只写所选场景且场景数据参与 digest；运行前同时比对 CLI 选择、清单场景与源码固定日程，执行循环只遍历清单所选项。代码 SHA、工具 schema、fixture、wire 仍照旧核对；无新模型或题面入口。

验证：`node scripts/build.js`；正常权限 `node --test dist/test/smoke-plan.test.js dist/test/smoke-scenarios.test.js` 7/7。覆盖 repair 单独调度且仅产生 `repair/`、重复/乱序/未知选择拒绝、选择变更导致 digest 变化、主请求上限篡改即使重算 digest 仍拒绝。仅模拟 adapter，真实请求 0。

# NX-44 smoke-v2 短修复重测：所选场景费用预留（2026-10-17）

执行入口的金额下限现按所选场景计算：每场景累计 token 上限按三种峰时费率的最高值计，另加该部分 20% 缓冲，再加每场景可能跨越 token 上限的最后一次最大请求。repair 为 `$0.24 + $0.048 + $0.3196608 = $0.6076608`；最后一次主请求按 1M 输入及 16,384 输出，摘要为 8,192 输出，前者更大，故同时覆盖两种结尾。最后请求中可能有 token 仍落在 20 万额度内，所以该相加有保守重叠，20% 缓冲又在其外，并非精确最小费用。逐请求金额闸门仍用已知 provider usage 累计，下一请求前检查最多 1M 输入及实际输出上限；usage 缺失标未知且不再派发，绝不按零记。结果报告保存预留分解与实际已知估算。

验证：`node scripts/build.js`；正常权限 `node --test dist/test/smoke-cost.test.js dist/test/smoke-scenarios.test.js` 覆盖 repair 的数值分解、主/摘要派发和拒绝、预算停止后保存候选并独立验收。仅模拟 adapter，真实请求 0。

# NX-44 smoke-v2 短修复重测：回放、版本核价与阶段验收（2026-10-17）

官方价格页本次显示 `deepseek-flash` 的版本标签为 `DeepSeek-V4.1-Flash-1017`，旧标签已过时；只更新冻结元数据的标签，模型 ID、thinking、采样、题面和各上限未改。峰时价格三项与提案相同，版本变化使新批不能当旧批的同版效果对照。详细合同与运行后完整 Harness 回放步骤见 [短修复重测](NX-44-REPAIR-RETEST.md)。

所选 repair 的合成录制在恢复的初始 fixture 上通过 adapter 严格回放、额外请求无 API 回退；同一条单请求轨迹通过完整 Harness 重建与指纹核对，命令执行在测试中显式禁用。真实多请求/摘要轨迹尚未产生，不能预报完整 Harness 回放结果。预算拒绝后退出候选保存和独立验收测试继续通过。既有锁定 WSL/bwrap 运行时路径 `D:/Agent/tmp/nx42-runtime/unpack` 实际存在，隔离探针 3/3 通过。

检查：`node scripts/build.js`、顺序执行的 `node scripts/check-syntax.js`（153 文件）、Biome（167 文件零诊断）、`git diff --check` 通过；正常权限 `node --test dist/test/*.test.js` 为 419 项中 389 通过、30 跳过、0 失败。`pnpm` 引导在前一阶段受环境限制，本阶段按 AGENTS 允许的固定依赖 Node 命令替代。真实模型请求 0，未推送。最终清单必须在本地提交后的干净 HEAD 上另行冻结。

# NX-49 只读会话 inspect：摘要与完整性（2026-10-18）

`mini-dsh inspect <events.jsonl> [--json]` 在 dotenv、Harness、模型及工具模块加载前分流；以共享 `createLogRecordParser` 逐行校验 JSONL，不创建会话或写锁。输出版本 1，区分会话概览与最近 run、已派发主/摘要请求与派发前拒绝、缺 usage、provider usage 与缓存、工具错误及 unknown、摘要和历史读取、frozen 来源。截断、坏 JSON、未知事件及序列/载荷错误停在已确认前缀并标 `integrity.complete=false`；无 `run/finish` 记未记录结束，普通日志没有产物验收。旧日志及恢复语义未改。

验证：`node scripts/build.js`、`node scripts/check-syntax.js`（158 文件）、Biome（172 文件）通过；正常用户权限 `node --test dist/test/*.test.js`：434 项、404 通过、30 跳过、0 失败（受限沙箱中的 Bash 夹具失败，正常权限复验全绿）。定向三项合成日志测试包含哈希不变、空格路径、无 API key、未知 usage、摘要缓存与部分证据。NX-45 `002-BC01-0-full` 原始 JSONL 只读交叉核对：130 事件、7 次 model/start、19 次 tool/start、provider 输入 42083、输出 2160、缓存 29184；输入 SHA256 前后均为 `DB8501472FB6BCC2DB76394595076F9150CD3405619F223A65E5FBAAB981C3D3`。未读取验收结论或估价，也未请求模型。`pnpm typecheck` 在环境中因 npm registry 拉取 `@pnpm/exe` 失败，按 AGENTS 允许的固定依赖 Node 命令完成同等检查。

# NX-49 只读会话 inspect：可选轨迹（2026-10-18）

`--trace` 在文本及 JSON 中只附带最近 40 条所选事件的序号、类型和有限元数据：工具名、运行终态、拒绝原因、快照来源、摘要结果。用户/助手正文、模型片段、工具内容均不进入轨迹；异常工具名省略。超过 40 条明确标截断。`node scripts/build.js`、`node --test dist/test/session-inspect.test.js`（4/4）、定向 Biome 及 `git diff --check` 通过；合成日志中敏感占位正文未出现在文本或 JSON 轨迹。真实模型请求 0。

# NX-49 只读会话 inspect：文档与隔离安装（2026-10-18）

README 增加无 key 的 inspect 文本、`--json`、`--trace` 示例和退出码 0/1/2；说明 `integrity.complete` 只表示读到的 JSONL 完整，不代表任务或产物成功。由当前源码 `pnpm pack --pack-destination D:/Agent/outputs/nx49-inspect-validation-20261018/package-final` 得到 `mini-DSH-0.0.1.tgz`（SHA256 `07FC27637BEC9F11ED1FEFEAC88AE967902CC25A9D4644B73C5E666781D4F84B`），仓库外 `consumer space` 用 `pnpm --dir ... add --offline --ignore-scripts` 安装。109 个包成员，全部在白名单内，含 inspect 与入口 JS，无 `.env`、会话日志、原始实验及审计文件。安装后在 `sample project` 含空格目录，Windows `mini-dsh.cmd inspect <synthetic session.jsonl>`、`--json`、`--trace` 均退出 0；截断文件退出 2，缺失文件退出 1。输入 SHA256 前后相同，未创建指定会话目录，DEEPSEEK_API_KEY 为空。真实模型请求 0。

最终检查：正常权限 `pnpm check`（syntax 158 文件）、`pnpm test`（435 项、405 通过、30 跳过、0 失败）、`pnpm lint`（172 文件、0 诊断），另核对 `git diff --check`。tarball 仅作本地安装验收，未发布 npm；只在 Windows `.cmd` 路径验证安装，不推断其他平台结果。
