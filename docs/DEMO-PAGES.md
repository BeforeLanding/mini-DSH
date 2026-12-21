# mini-DSH 浏览器回放

下载[源码压缩包](https://github.com/BeforeLanding/mini-DSH/archive/refs/heads/main.zip)，解压后双击 `demo/index.html`。保留同目录的 `replay.css` 和 `replay.js`。浏览器须允许 JavaScript，无需启动服务、安装依赖或配置密钥。

选择顶部案例，点击时间线、使用左右方向键或自动播放（每步 8 秒）。地址末尾保留当前步骤。打开以下片段可直接进入关键事件。

| 片段 | 观察点 | 依据 |
| --- | --- | --- |
| `#timeout/2` | 请求耗尽后，已计划的读取被跳过。第 3 步恢复，第 5 步独立验收。 | [脚本任务](../src/app/portfolio-demo.ts) |
| `#astropy/4` | 空提交和事后留存的 diff | [Astropy](samples/trace-astropy-13236.json) |
| `#matplotlib/2` | 两次本地测试通过，最终官方评分失败 | [Matplotlib](samples/trace-matplotlib-24570.json) |
| `#sklearn/4` | 最终内容出现后的实际消耗 | [scikit-learn](samples/trace-scikit-learn-10297.json) |

回放页面使用人工整理的节选和简化的标识。第一例的模型响应为脚本，Git、文件编辑与测试由本地演示真实执行。其余案例来自历史模型运行的[公开摘要](samples/TRACE-SAMPLES.md)。浏览器不会重跑任务或读取本地会话。要自己生成完整的示例报告，见[本地演示](RECRUITER_WALKTHROUGH.md)。

## 发布到 GitHub Pages

1. 将 [Demo Pages 工作流](../.github/workflows/demo-pages.yml) 与页面合入默认分支 `main`。首次发布时，在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
2. 在 **Actions → Demo Pages → Run workflow** 选择 `main` 并运行。相关 PR 仅做检查，手动运行其他分支也不会发布。以后更新页面同样手动运行。
3. 通过部署任务的 `github-pages` 环境链接打开站点。默认项目地址为 `https://beforelanding.github.io/mini-DSH/`。附加 `#timeout/2` 并刷新，检查能否定位预算停止。若使用自定义域名，以部署输出为准，并同步 README。

工作流只复制三个公开文件，使用 Chrome 检查后上传。发布会更新该仓库的 Pages 站点。若已有其他页面，请先核对站点用途。无需模型、CLI 构建、外部字体或额外密钥。

## 回归检查

在仓库根目录使用 Node.js 22+ 与 Chrome 执行 `node scripts/check-replay.mjs`。可通过 `CHROME_PATH` 指定 Chrome 程序。脚本检查脚本案例的首尾、三份历史投影中的关键值和未知片段回退。修改节选时同时核对原始依据、手机排版、前进后退和自动播放。
