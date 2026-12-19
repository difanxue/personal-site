# Difan 的个人主页

用 Astro 和 Markdown 构建的静态网站。可从现有的示例项目、文章和杂想开始，逐步更新为自己的内容。

## 本地预览

使用 Node.js 24。首次安装执行 `npm ci`，之后运行 `npm run dev`，访问 [本地首页](http://localhost:4321/)。停止服务可用 `npm run dev -- stop`。

这台 Mac 的默认 Node.js 为 18。若尚未切换到 24，可以在项目目录执行以下命令，使用已安装的 Codex 运行时。它只影响当前终端会话。

```sh
export PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH"
npm run dev
```

## 更新内容

界面为英文。Markdown 内容默认使用英文，中文内容可在文件头添加 `lang: zh-CN`，便于浏览器和屏幕阅读器识别语言。

- Now 页在 `src/now.md`。更新开头的 `summary` 和 `updated`，再编辑正文。首页自动使用同一份摘要。
- 姓名、简介、公开邮箱、时区和 GitHub 地址在 `src/lib/content.ts` 的 `profile` 中。邮箱及 GitHub 地址留空时隐藏对应链接。「关于我」正文在 `src/pages/about.astro`。
- 将 `templates/project.md`、`templates/post.md` 或 `templates/note.md` 复制到对应的 `src/content/projects/`、`src/content/posts/` 或 `src/content/notes/`。给文件起一个简短、唯一的名字，它会成为网址的一部分。
- 填好内容后移除 `draft: true` 即可显示。草稿不参与页面生成，但如果提交到公开仓库，源文件仍然公开。
- 项目和文章用年月日。杂想写带时区的时间，页面按洛杉矶时区显示。项目封面推荐 16:9，放在 `public/covers/`，填写路径如 `/covers/focus.svg`。文章的 `project` 字段填关联项目文件名，不含扩展名。
- 首页优先展示可直接试用的 Focus Timer，其余位置先填精选项目，再填最近更新的项目。首页还展示最近一篇文章和一条杂想。

## 静态构建

执行 `npm run build` 生成 `dist/`。本地 RSS 默认指向 localhost。

GitHub Pages 使用个人站根域名。将代码放到 `<用户名>.github.io` 仓库，在仓库的 **Settings → Pages** 中选择 **GitHub Actions**。向 `main` 推送后，`.github/workflows/pages.yml` 会用 Node.js 24 构建并发布，也可在 **Actions** 页面手动运行。工作流会把 `SITE_URL` 设为对应的 HTTPS 网址，RSS 据此生成完整链接。

## V2 · Lab

- `/lab/` 是 Focus Timer。支持 25 分钟专注、5 分钟和 15 分钟休息。倒计时的截止时间保存在当前标签页的 sessionStorage 中。提示音需要计时页面保持打开，且浏览器允许播放声音。
- `/lab/codesnap/` 使用 Prism 和 Canvas 在浏览器中高亮和导出 PNG，支持 JavaScript、Python、CSS、HTML 与纯文本。限制为 48 行及 4500 字符，不执行输入代码。
- `/lab/trail/` 使用虚构地图 `public/trail-map.svg`，支持点击落点或键盘方向键移动。手记及压缩至最长边 800 像素的照片保存在当前浏览器的 localStorage 中。清除站点数据会删除记录，不同域名之间也不会同步。
- 三个工具的标题、入口和首页文案在 `src/lib/lab.ts`。项目 Markdown 中的 `lab` 可填 `focus`、`codesnap`、`trail`，自动生成双向链接。独立部署的其他项目可改填 `demo` 和 `repo` 链接。项目的 `tags` 用于列出技术栈，二级标题会自动编号。

## V2.5 · 搜索与阅读

- 点击放大镜，或按 ⌘ K / Ctrl K 打开全站搜索。用 ↑ ↓ 选择结果，回车打开，Esc 关闭。可以输入中文、英文或标签，用空格组合关键词。
- 构建时生成 `/search.json`，第一次打开搜索时加载，查询在访客浏览器内完成。索引包含已发布的文章、项目、杂想、Now、Lab 入口和主要页面的简介。新增独立页面时，在 `src/pages/search.json.ts` 补充入口即可。Lab 中的个人记录和输入内容保留在本地。
- 在文章和项目中使用 Markdown 二级、三级标题，合计两个以上会自动出现目录，窄屏默认折叠。代码围栏标明语言后，代码栏会显示语言和复制按钮。
- 文章阅读时间按每分钟约 220 个英文单词或 350 个汉字估算。文末优先推荐同项目或同标签文章，剩余位置按日期补齐。Writing 页的 Random post 只从已发布文章中选择。
- 首次访问跟随系统配色，手动切换后记住选择。系统启用减少动态效果时关闭页面淡入淡出。

## V3 · Archive 与收藏

- `/archive/` 由已发布的项目、文章和杂想自动生成。项目和文章按文件里的日历日期归档，带时间的杂想按 `profile.timeZone` 换算后归档。标签来自 Markdown 的 `tags` 字段。
- 日历只列出有内容的月份。点击高亮日期查看当天内容，点击月份下方的按钮查看整月。窄屏点击 Dates & tags 展开。分类、标签与日期支持组合筛选，地址可以直接分享，例如 `/archive/?type=projects&tag=TypeScript`。
- 从归档列表或详情页点书签，打开 `/archive/?saved=1` 回看收藏。收藏只在当前浏览器的当前站点保存网址（localStorage 键 `difan.bookmarks.v1`），不会上传或跨设备同步。分享 Saved 链接不会分享自己的列表。清除网站数据会删除收藏，改动条目的网址后旧书签也会失效。
