# 外部 SWE-bench runner 的共同快照接入

第三阶段把外部 runner 接入做成针对 `b4b7c43a4d869095695a4d68d00ba1ccfe608136` 的薄补丁。历史分支、历史评分和原始证据保留原样。生产 CLI 不加载这个补丁。它复用第三阶段同一个 [工作区收集器](../scripts/swebench/patch-artifacts.ts)，没有复制到生产代码，也没有修改 mini-SWE-agent 2.4.6。

## 运行和工件顺序

1. 历史批处理将实际导出的 Git patch base 传给外部 runner。真实镜像的 patch base 可能与数据集 base 不同。
2. 宿主 watchdog 对落盘轨迹做轮询。观察已超限与发出 SIGTERM 的时间分别记录，必要时升级 SIGKILL。发出信号不代表进程已经退出。
3. 等待外部子进程关闭，核对带有 episode 标签的容器已经移除，再确认此次 POSIX 进程组不存在。不能确认时记录不可用。Docker bind mount 对应的宿主目录保留。
4. 从原生预测文件读取候选。空字符串、缺失文件或记录、`null`、无效预测和未读取分别有来源状态。原生补丁保持其字节，不用工作区快照补写该文件。
5. 同一 episode 的 `external/dual-patch/` 独立保存 `native.patch` 和 `patch.diff`（如可用）。后者相对于真实 patch base，以临时 Git index 捕获 tracked 变化、删除、未忽略的新增和重命名的增删两侧。收集器排除根目录的 `.mini-dsh`，其他宿主保留路径须按实验事先声明，不能事后猜测。
6. 历史评分路径仍取原生提交。新的共同快照评分应读取 `snapshotDirectory` 对应的 SHA-256 工件，使用新的输出目录和评分批次，继续按来源分别统计。

`timings` 用进程启动后的相对毫秒。分别记录 `watchdogObservedMs`、`terminationRequestedMs`、`processClosedMs`、`containerCleanupFinishedMs`、`producersConfirmedStoppedMs`、`nativeReadMs` 和快照开始及结束。首次实际触线留为 `null`。当前 runner 保留工作区，所以释放时点也为 `null`。进程组与容器检查针对该实验已知的写入者，依赖宿主工作区独占前提。无法证明外部其他宿主进程没有修改目录。

## 离线复验

以下命令只应用补丁并执行离线测试。当前仓库目录不要作为覆盖目标。Linux Node、依赖及已安装的外部 Python 虚拟环境按本机路径配置。若没有固定 Python 环境，可省略 `STAGE3_MINI_SWE_PYTHON`，可选的固定 CLI 测试会跳过。

```sh
repo=/path/to/mini-DSH
stage=$(mktemp -d)
git -C "$repo" archive b4b7c43a4d869095695a4d68d00ba1ccfe608136 | tar -x -C "$stage"
git -C "$stage" apply --check "$repo/scripts/swebench/external-stage3.patch"
git -C "$stage" apply "$repo/scripts/swebench/external-stage3.patch"
cp "$repo/scripts/swebench/patch-artifacts.ts" "$stage/scripts/swebench/"
cd "$stage"
pnpm install --frozen-lockfile --offline
node scripts/build.js
STAGE3_MINI_SWE_PYTHON=/path/to/existing/venv/bin/python \
  node --test dist/test/external-stage3.test.js dist/test/swebench-external.test.js
```

测试使用真正的宿主子进程验证超 Token 后由 watchdog 发送 SIGTERM，确认停机后仍有工作区差异但缺预测。另一个定向测试运行实际安装且未修改的 mini-SWE-agent 2.4.6 benchmark CLI，使用确定性模型、标准的一行 parquet 入口和本地临时 Git 工作区。测试时用 local environment 覆盖 Docker 环境，容器清理注入固定读数。WSL Linux Node v24.16.0 共 17 项通过，未执行真实 Docker transport 或供应商模型。

## 历史重评分边界

检查时 Windows Docker Desktop Linux 引擎命名管道不存在，WSL 只有 Docker Desktop 的客户端入口并报告未启用 WSL integration。已有 SWE-bench 3.0.17 和候选证据可读，但无法检查 18 个候选对应的精确镜像 digest 是否已缓存。可重评分的数量因此未知，实际重评分为 0。没有启动服务、下载镜像或修改原始 `74 / 61 / 57`。若以后镜像经核实已存在，应首先单独评分 `astropy__astropy-13236`，其余候选继续按可用性、通过、未通过及环境阻塞分列。
