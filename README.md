# 皮蛋设计 CorelDRAW 插件下载站

下载站使用 GitHub Pages。网站提供 8 类、67 项工具与辅助入口，可搜索用途和常用操作，并查看插件界面预览。

## 查看与上传

双击 **网站预览.html** 即可预览。预览图片从同文件夹的 `public/assets` 读取，实际安装器下载在 GitHub Pages 上提供。

1. 更新现有网站时，使用原发布仓库。用 GitHub Desktop 打开仓库的本地副本，把本文件夹里的内容复制到仓库根目录，包含 `.github/workflows/pages.yml`，然后提交并推送。若用 GitHub 网页上传，保留文件路径并分批上传，每批最多 100 个文件。
2. 在仓库 **Settings → Pages** 的 **Build and deployment → Source** 选择 **GitHub Actions**。工作流默认在 `main` 提交时触发，仓库使用其他默认分支时只需将工作流的 `push.branches` 改成对应分支。
3. 在 **Actions** 中查看 **Sync Feishu and deploy download site**。如果上传时尚未启用 Pages，可启用后点击 **Run workflow**。保留默认的完整同步选项。
4. 工作流成功后，用 **Settings → Pages** 提供的网址打开网站。下载区会显示安装器同步时间。

如果 GitHub 网页上传时选不到 `.github`，可以使用 **Add file → Create new file**，文件名填写 `.github/workflows/pages.yml`，粘贴本地对应文件内容后提交。

## 后续更换安装器

在飞书公开更新页的「安装器：」后放置一个允许匿名下载的文件链接。网站通过公共设置获取更新页，GitHub Actions 约每 15 分钟同步一次，也可在 Actions 手动运行。定时任务受 GitHub 调度影响，发布时间以 Actions 成功记录为准。

构建同时发布网页、安装器和发布清单。校验支持 Windows PE32 x86 与 PE32+ x64 启动程序。网站每次点击下载都会刷新发布清单，核验对应文件后交给浏览器保存为 `皮蛋插件安装器.exe`。同步失败时，正式站会继续提供上一次成功发布的文件。临时飞书下载地址由构建时的公开页面提供。

网页下载区仅显示同步时间。更新源地址保存在 `site.config.json` 中，公开 GitHub 仓库的访问者可以查看该配置。

## 网站维护

- `public/index.html`、`public/app.js` 负责主页、安装指南和下载。
- `public/tools.js` 保存功能名称、分类、说明与搜索词。
- `public/showcase.js`、`public/showcase.css` 负责功能目录、工具详情和主题预览。
- `public/assets` 保存网站图片与图标。布局预览用于展示工具界面，实际功能在 CorelDRAW 中运行。
- `site.config.json` 保存公开更新源与允许的下载主机，`scripts/feed.mjs` 解析页面并验证安装器。
- `scripts/build.mjs` 构建待发布的 `dist/`，由 GitHub Actions 生成和上传。交付目录提供网站源码及预览，安装器从飞书同步。

网站构建依赖 Node.js 22 或更新版本，无需安装第三方 npm 包。项目脚本提供本地预览、同步与回归测试，浏览器测试另需 Playwright 和 Chrome。

