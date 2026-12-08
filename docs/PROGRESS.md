# 项目进度

更新日期：2026-12-08。任务编号对应 `ROADMAP.md`。完成或变更任务时更新本文。

## 1. 当前状态

- **阶段**：P1 完成；P2 博客、分类标签、简历、收藏夹、整站备份完成；P3 试验场已从构建期静态页升级为 ZIP 动态化架构（SQLite `labs` 表 + `DATA_DIR/labs/<slug>/` + 沉浸全屏 `/lab/<slug>/` + `/console/lab` 语法高亮工作台，《时间的尽头》已迁入内置种子实验）；P4 增强全部完成（Umami、Uptime Kuma、书签管理、控制台脚本私有化、AIHOT 今日日报、Open-Meteo IP 定位天气小组件、GitHub 贡献热力图）；P1.5 域名 HTTPS、ICP 备案号、`__Host-` Session Cookie 与自动部署均已落地（仅剩异地备份保留策略待定）；安全审查 11 项已处理。
- **仓库**：<https://github.com/MLYR/Lumen-Desk>（公开），分支 `main`。
- **本机部署**：`~/lumen-desk/`（**只在里启动 compose**，数据在 `~/lumen-desk/data/lumen.db`，仓库 `deploy/` 只是模板），5 个容器（caddy、api、umami、umami-db、uptime-kuma）。主站 <http://localhost>，Umami <http://localhost:8081>，Uptime Kuma <http://localhost:8082>（两个后台先过 basic_auth 门口密码）。已导入 296 条书签、6 年版简历（3 段经历 / 7 个项目 / 5 组技能）、GitHub 热力图（`MLYR`）、绑定 Google Authenticator；`.env` 保持 `COOKIE_SECURE=true` 以配合 `__Host-ld_session`。
- **服务器**：腾讯云轻量（上海，2 核 2G / 50G 盘 / 3 Mbps，另加 2G swap）已部署在 `/opt/lumen-desk/`，<https://mlyryyds.icu>（含 `www.mlyryyds.icu`）HTTPS 已上线（Let's Encrypt 自动签发证书，HTTP 308 跳 HTTPS，五容器 healthy；已同步 6 年版简历、GitHub 热力图、动态试验场与多篇博客文章）。**已开 CI 自动部署**：push 到 `main` 后 GitHub Actions 跑测试、构建网页，rsync 静态文件和 api 源码上去（几百 KB），在服务器上 `docker compose build api` 现场打镜像，90 秒左右完成，最后做冒烟检查。源码目录 `/opt/lumen-desk/src` 不再需要手动解包，CI 每次覆盖构建需要的那几个文件；`update.sh` 保留作手动兜底。
- **备案**：ICP 备案已通过（`陕ICP备2026034153号-1`，已挂页脚并链到工信部备案查询页）；公安联网备案待下号后补到 `Footer.astro`。

| 阶段 | 完成度 | 说明 |
| --- | --- | --- |
| P0 准备 | 3 / 5 | 服务器初始化、域名 `mlyryyds.icu`、ICP 备案已完成；COS 已取消；剩 P0-2 公安联网备案、P0-6 主页个人资料完善 |
| P1 MVP | 9 / 9 | 全部完成 |
| P1.5 上线加固 | 9 / 10 | 服务器首次部署、CI 自动部署、域名 HTTPS、`__Host-ld_session` Cookie、CSP、Actions 固定 SHA、定时备份（本机/服务器每日 03:35）、日志轮转、页脚 ICP 备案号、服务器状态卡均已完成；剩 P1.5-7 异地备份保留 |
| P2 博客 | 11 / 11 | 全部完成，线上已发布多篇文章 |
| P2.5 分类、标签、设置 | 8 / 8 | 完成，见 `docs/contracts/taxonomy-profile.md` |
| P2.6 基础 UI 组件 | 完成 | 见 `docs/contracts/ui-components.md` |
| P2.7 博客阅读体验 | 完成 | 见 `docs/contracts/blog-reader.md` |
| P2.8 收藏夹管理 | 完成 | 见 `docs/contracts/bookmarks.md`；不做浏览器扩展 |
| P2.9 服务器状态卡 | 完成 | `docs/contracts/server-status.md` |
| P2.10 简历 | 完成 | `docs/contracts/resume.md`；简历内容只在服务器数据库，已完成 6 年版替换、打印分页修复与主页/页头排版优化 |
| P2.11 重新绑定验证器 | 完成 | `docs/contracts/totp-rebind.md`；新增 `SECRET_KEY` |
| P2.12 整站数据备份 | 完成 | `docs/contracts/backup.md`；控制台导出/导入 ZIP，不含验证器和会话 |
| P3 试验场 | 6 / 7（含工具箱与 ZIP 工作台） | P3-1/2/4/6/7 完成并升级为 ZIP 动态化试验场（`/console/lab` 上传/编辑/预览、《时间的尽头》迁入数据库与磁盘种子）；P3-3 流场页已删除；后续实验可直接在后台上传 ZIP 或在线新建 |
| P4 增强 | 7 / 7 | 全部完成：Umami、Uptime Kuma、书签管理（P2.8）、控制台脚本私有化、AIHOT 今日日报（P4-3）、Open-Meteo IP 定位天气小组件（P4-4）、GitHub 贡献热力图（P4-5） |

## 2. 已完成

### Watermelon UI 全站集成与浅/深双主题改造（2026-12-08）

- **前端底座与注册表接入**（`apps/web/package.json`、`astro.config.mjs`、`tsconfig.json`、`components.json`、`src/lib/utils.ts`、`src/styles/vendor/shadcn-tailwind.css`）：接入 `@astrojs/react`、`react@19`、`tailwindcss@4`、`@tailwindcss/vite`、`tw-animate-css`、`motion`（`LazyMotion` + `domAnimation` 轻量模式）、`lucide-react`、`clsx`、`tailwind-merge`、`class-variance-authority`；配置 `@/` 路径别名与 `@watermelon`（`https://registry.watermelon.sh/r/{name}.json`）shadcn 注册表，支持后续通过 `npx shadcn@latest add @watermelon/<组件名>` 直接引入组件。
- **浅/深双主题替代旧白纸/蓝图体系**（`apps/web/src/layouts/Layout.astro`、`src/scripts/theme.js`、`src/styles/theme.css`、`src/scripts/flowfield.ts`）：以 Watermelon UI 原版浅/深双色风格（`light` / `dark`，`auto` 保持 06:00–18:00 浅色、其余深色）替换原有 `paper` / `blueprint` 主题；内联脚本与 `theme.js` 同步维护 `data-theme`、`html.dark` 与 `colorScheme` 并自动迁移旧 `paper`/`blueprint` 缓存与 `?theme=` 参数；`theme.css` 保留标准 shadcn/Watermelon 变量并以 `--ld-*` 桥接变量放入 `@layer base` / `@layer components`，彻底避免与 Tailwind v4 工具类或变量名碰撞；全站保留系统字体栈（不加载外部 Web 字体）。
- **Watermelon 交互 React 岛与 UI 原语**（`src/components/ui/{button,badge,card}.tsx`、`src/components/watermelon/{WatermelonThemeSwitch,WatermelonRotatingHeadline,CopyConfirmBadge}.tsx`、`src/components/console/{WatermelonEngineTabs,WatermelonCommandPalette}.tsx`）：上线物理弹簧分段主题切换器（`ThemeSwitch.astro`）、Hero 标题垂直模糊轮播词（`Intro.astro`）、控制台搜索引擎胶囊标签与 `⌘K` 命令面板（`console.astro` + `src/scripts/console/main.ts`），均支持 `prefers-reduced-motion`；同步扩展 `apps/web/scripts/split-private.mjs` chunk 字符集并确保控制台 React 岛全部隔离至 `dist-private/console/_assets/`。
- **全站样式统一升级**（`apps/web/src/styles/*.css`、`components/{Resume,LabGrid}.astro`、`pages/{login,blog,console}.astro`）：15 份公开与控制台样式表统一迁移至 `--ld-*` 与圆角 Bento 卡片、毛玻璃弹层和电光青柠交互规范，显式恢复 `.prose` 列表符号（防止 Tailwind v4 Preflight 清除），并完整保留 `/resume/` A4 白底黑字打印样式。
- **验证**：`pnpm -r test` 17 个文件 177 项测试全部通过；`tsc -p apps/web/tsconfig.json --noEmit` 0 错误；`pnpm -r build` 通过（`check-size.mjs` 全部达标，首页 `/` 含全部 `<astro-island>` React/Motion 闭包实测 gzip 139.61 KB 低于 200 KB 预算，公开 `dist/` 0 处 `/api/private` 泄漏，控制台 29 个静态资源隔离进 `dist-private/console/_assets/`）；无头 Chrome 在 `light` / `dark` 双主题 × `1440×900` / `375×812` 双视口下检查全站 10 个页面（40 组用例）及主题/引擎/命令面板交互，全部零横向溢出、零错误（修复了首轮检查发现的窄屏主题切换器文字溢出与简历日期列折行）。

### P1.5-4 Session Cookie 升级为 `__Host-` 前缀与进度文档收尾（2026-11-27）

- **Cookie 加固**（`apps/api/src/auth/sessions.ts`、`apps/api/test/{helpers,auth,backup-schedule,taxonomy-profile}.test.ts`）：`SESSION_COOKIE` 从 `ld_session` 升级为 `__Host-ld_session`，保持 `HttpOnly; Secure; SameSite=Strict; Path=/` 且不设置 `Domain`。浏览器强制拒绝不带 `Secure` 的写入，误配 `COOKIE_SECURE=false` 时会立即暴露；旧名 `ld_session` 不再被服务端读取（推送上线后需重新用验证码登录一次）。
- **部署配置与文档对齐**（`deploy/Caddyfile`、`deploy/.env.example`、`apps/api/.env.example`、`deploy/README.md`、`docs/PROGRESS.md`、`docs/ROADMAP.md`）：`deploy/.env.example` 默认值改为 `COOKIE_SECURE=true`，更新本机部署说明（Chrome/Firefox 在 `http://localhost` 下允许 `__Host-` + `Secure`）；同步对齐 `PROGRESS.md` 与 `ROADMAP.md` 中滞后的域名 HTTPS、ICP 备案、P1.5、P2-11 与 P3 状态表。

### P4-3 / P4-4 / P4-5：AIHOT 今日日报、天气小组件、GitHub 贡献热力图（2026-11-23）

- **P4-3 AIHOT 今日日报**：
  - 后端（`apps/api/src/sources/aihot.ts`、`db.ts`、`app.ts`、`index.ts`）：新增 `aihot_daily_cache` 表，启动时拉取并按 `5 * * * *` 每小时同步 `https://aihot.news/api/v1/dailies/latest`（带 `If-None-Match` ETag 304、`Accept-Encoding: gzip`、`User-Agent`、429 `Retry-After` 退避、7 天过期清理、每次 200 全量替换），公开接口 `GET /api/daily`（`Cache-Control: public, max-age=60`）；仅保留 `https://` AIHOT 链接和 `http(s)://` 原文链接。
  - 前端（`apps/web/src/pages/console.astro`、`src/scripts/console/daily.ts`、`src/scripts/console/main.ts`、`src/styles/console.css`）：控制台「AI 热点」卡片增加顶部「今日日报」按钮和底部预览条，点击打开基于 `ui/dialog` 的摘要阅读弹框（导读、焦点精选、分区条目、快讯速览，去重并保留来源标注与 AIHOT / 原文链接）；命令面板（`⌘K`）新增「AIHOT 今日日报」命令；所有外部文本使用 `textContent`。
- **P4-4 天气小组件（含 IP 自动定位与控制台设置）**：
  - 后端（`apps/api/src/sources/weather.ts`、`sources/cn-cities.ts`、`routes/weather.ts`、`config.ts`、`db.ts`、`app.ts`、`index.ts`）：改用免 Key 的 Open-Meteo（`https://api.open-meteo.com/v1/forecast`），内置全国 34 个省级行政区与 487 个地市/直辖市区中心坐标表。默认按访问者真实 IP 自动识别所在省市并缓存 6 小时（公网 IPv4 走太平洋 IP 库 GB18030 解码，IPv6 / 海外回退 `ipwho.is` / `ip-api`，本机回环与内网 IP 自动查出口公网地址，离线回退环境变量 `WEATHER_*` 兜底），在 `kv.weather_settings` 中持久化定位方式（`ip` / `manual`）及自定义省市坐标；提供私有接口 `GET /api/private/weather`（未命中或超 30 分钟按需拉取并单飞去重，12 小时缓存兜底）、`GET/PUT /api/private/weather/settings`、`GET /api/private/weather/search`（本地省市检索 + Open-Meteo Geocoding 海外/区县补充）。
  - 前端（`apps/web/src/pages/console.astro`、`src/pages/console/settings.astro`、`src/scripts/console/weather.ts`、`src/scripts/console/settings.ts`、`src/styles/console.css`、`src/styles/settings.css`）：控制台时钟下方天气栏新增可点击的「省份 城市」定位标签（直辖市自动去重，点击直达 `/console/settings#weather`）并同步更新顶部坐标行；设置页新增「天气位置」分区，支持切换「按访问 IP 自动定位 / 手动指定省市」、实时查看与重测当前 IP 识别结果、国内省市二级增强下拉（`ui/select` 可搜索）、全球/区县城市搜索及名称经纬度微调；命令面板（`⌘K`）新增「天气位置设置」快捷跳转。
- **P4-5 GitHub 贡献热力图**：
  - 后端（`apps/api/src/sources/github.ts`、`config.ts`、`db.ts`、`app.ts`、`index.ts`）：新增 `GITHUB_USERNAME`、`GITHUB_TOKEN` 环境变量，新增 `github_cache` 表并每 2 小时（`20 */2 * * *`）调用 GitHub GraphQL 拉取近一年 `contributionCalendar`（7 天过期、用户名切换不混用缓存、响应永不暴露 Token），公开接口 `GET /api/github`（`public, max-age=300`）；任一环境变量未配置时返回 `enabled: false` 且跳过拉取。
  - 前端（`apps/web/src/components/GithubHeatmap.astro`、`src/scripts/github-heatmap.ts`、`src/styles/github.css`、`src/pages/index.astro`）：公开主页底部新增热力图卡片（近一年贡献总数、活跃天数、最长/当前连续天数、53 周日历格子、悬停/点击/键盘聚焦底部读数、两套主题色阶），未启用时保持 `hidden`。
- **配置与验证**：新环境变量已同步写入 `apps/api/.env.example`、`deploy/.env.example`、`apps/api/src/config.ts`。新增 `apps/api/test/daily.test.ts`、`weather.test.ts`、`github.test.ts`；`pnpm test` 17 个文件 176 项测试通过；`pnpm build` 通过，首页首屏 gzip 合计 12.7 KB（预算 200 KB），控制台 19 个静态文件隔离进 `dist-private/console/_assets/`。已同步到本机 Docker（`~/lumen-desk`）并重建 `api`：`GET /api/daily` 成功拉取真实当日 AIHOT 日报、`weather_cache` 成功写入上海实况与 3 天预报、`GET /api/github` 未配置返回 `enabled: false`、`GET /api/private/weather` 未登录返回 401。无头 Chrome 在 `paper` / `blueprint` 两套主题与 1440 / 375 视口下核对首页热力图、控制台天气与日报弹框，均无横向溢出。

### P3 试验场 ZIP 动态化与 `/console/lab` 工作台（2026-11-21）

- **后端**（`apps/api/src/lab/`、`apps/api/src/routes/lab.ts`）：新增 `labs` 表存储实验元数据（`slug`、`title`、`intro`、`stack`、`status`、`cover`、`entry`、`featured`、`draft`、`sort`），磁盘文件存 `DATA_DIR/labs/<slug>/`。复用 `fflate` 实现 ZIP 上传解压（自动剥离单层包裹目录、拦截路径穿越、24 种后缀白名单、压缩 ≤ 15 MiB / 解压 ≤ 30 MiB / 文件数 ≤ 200）、空白骨架生成、导出 `.zip` 及单文件增删改查/重命名。新增 `/lab/<slug>/` 沉浸全屏 iframe 查看器（方案 A，左上角胶囊导航）与 `/lab-files/<slug>/*` 静态资源直出（草稿仅管理员可访问）。整站备份 `backup.ts` 同步纳入 `content.labs` 与 `labs/<slug>/*`，并接入动态 `sitemap.xml`。
- **《时间的尽头》种子迁移**（`apps/api/src/lab/seed.ts`、`apps/web/public/lab/vendor/three-eot.mjs`）：打包 Three.js 与后处理依赖到 `/lab/vendor/three-eot.mjs`，移除旧 Astro 静态页与 `src/content/lab/end-of-time.md`；API 首次启动自动将 5 个可读源码文件（`index.html`、`style.css`、`main.js`、`engine.js`、`shaders.js`）写入 `DATA_DIR/labs/end-of-time/` 并记入 `kv.labs_seeded_v1`（后台删除后重启不复活）。
- **控制台试验场工作台**（`apps/web/src/pages/console/lab.astro`、`src/scripts/console/lab.ts`、`src/scripts/console/code-editor.ts`）：独立 `/console/lab` 页面（`ConsoleTop current="lab" wide`），支持上传/拖拽 `.zip` 新建、空白骨架新建、元数据折叠抽屉、左侧文件树、中间零依赖语法高亮代码编辑器（双层同步滚动 + 单遍分词器，支持 JS/GLSL/HTML/CSS/JSON/MD、`Tab`/`Shift+Tab`、括号自动缩进、`⌘S`/`Ctrl+S`）及右侧实时预览 iframe（含自动/手动截取 Canvas 预览生成 `cover.webp` 封面）。
- **前台动态化与部署配置**：首页 `LabList.astro`、`/lab/` 列表页和 `/console` 试验场卡片改为客户端拉取 `/api/lab`（无封面图时自动回退为缩放版实时 iframe 预览）；`split-private.mjs` 纳入 `console/lab`；`deploy/Caddyfile` 代理 `/lab/<slug>/*` 与 `/lab-files/*` 并设置 `X-Frame-Options SAMEORIGIN` 与沙箱 CSP。新增 `apps/api/test/lab.test.ts`（9 组集成测试），全量 14 个测试文件 168 项测试与构建体积守门全部通过。

### P1.5-1 / P1.5-2 CI 自动部署（2026-11-17）

- **服务器侧**：新建 `deploy` 用户（uid 1002），加入 `docker` 组，装一把 ed25519 部署公钥；`/opt/lumen-desk` 归 `deploy`，但 `data/` 保持 `ubuntu:ubuntu`（uid 1000，和 api 容器里的 `node` 用户对齐），`admin-cred.txt`、`kuma-cred.txt` 仍是 `ubuntu`，`.env`、`umami.env` 改成 `root:deploy 640`（compose 要读、部署用户不该改）。改之前留了 `docker-compose.yml.bak-pre-cicd`、`Caddyfile.bak-pre-cicd`、`.env.bak-pre-cicd` 三个回滚点。
- **GitHub 侧**：四条 secret（`DEPLOY_HOST`、`DEPLOY_USER`、`DEPLOY_SSH_KEY`、`DEPLOY_KNOWN_HOSTS`，主机指纹 `SHA256:d0kC0grBV8OUimTj2yqqqka7PvB0+QPfCaAuW7VHW+U` 和本机 known_hosts 核对过）加三个变量（`DEPLOY_ENABLED=true`、`PUBLIC_UMAMI_SRC=/u/script.js`、`PUBLIC_UMAMI_WEBSITE_ID`）。后两个是坑：CI 现在负责构建网页，没有它们上线后统计脚本会静默消失。
- **镜像改在服务器上构建**：第一版沿用「CI 里 build + 传 tar」，实测 GitHub 到国内单向只有 35 KB/s，88 MB 的镜像要 37 分钟，撞 30 分钟作业上限（run 43995612270 卡在传输，已取消）。改成只传构建需要的几个文件（`package.json`、`pnpm-workspace.yaml`、`pnpm-lock.yaml`、`apps/api/{package.json,tsconfig.json,src}`，几百 KB），服务器 `docker compose build api` 现场构建：基础镜像走加速 0.7 秒、pnpm 装依赖 6.6 秒、整条部署 90 秒。
- **构建上下文**：服务器 compose 原来写死 `context: ./src`，仓库里是 `..`。改成 `${API_BUILD_CONTEXT:-..}`，服务器 `.env` 里配 `API_BUILD_CONTEXT=./src`，两边都能 build，`update.sh` 手动兜底也不坏。
- `deploy.yml` 里 `mkdir data/uploads` 改成借 api 镜像的 root 做 `mkdir` + `chown 1000:1000`：`data/` 属于 uid 1000，部署用户写不进去，原来的写法第一次跑就会红。
- 验证：run 43997430944 全绿——build 28 秒（测试 161 个 + 构建网页），deploy 90 秒（同步静态文件、上传源码、服务器构建镜像、`up -d`、重启 Caddy、冒烟检查）；服务器上五个容器 healthy，api 日志有 `[blog] re-rendered 11 posts`，`/blog/gpt-image2/` 的 `<img>` 全部带上 `referrerpolicy="no-referrer"`，`/console/_assets/*` 未登录 302，`/lab/` 200。
- 顺手修 cron 时区：`35 3 * * *` 在 UTC 容器里等于北京时间 11:35，备份文件名里就是 `…111135`。api 镜像没有 tzdata、设 `TZ` 不生效，所以直接把时差写进表达式：`35 19 * * *`。

### P4-7 控制台脚本私有化（2026-11-11）

- `scripts/split-private.mjs` 在搬控制台目录时顺手把 JS/CSS 也搬过去：HTML 里的 `/_astro/` 改写成 `/console/_assets/`，再把引用闭包（包括 chunk 之间的相对 `import`）复制进 `dist-private/console/_assets/`——这次 17 个文件。公开 `dist/_astro` 里只留公开页面（含 api 渲染的博客外壳）用得到的，从 22 个降到 13 个。
- 三条构建期断言：控制台 HTML 里不许再有 `/_astro/`、引用的每个 `_assets` 文件必须存在、公开产物（js/css/html/json）里出现 `/api/private` 就直接构建失败。以后谁再往公开页面里 import 私有接口，`pnpm build` 会先拦住。
- Caddyfile 没改：`@console path /console /console/*` 本来就覆盖子路径，`root /srv/private` 加路径 `/console/_assets/x` 正好落在 `dist-private/console/_assets/x`，而且同样在 forward_auth 后面。
- 验证：`pnpm build` 通过，`grep -r "api/private" apps/web/dist` 无结果。用 headless Chrome 从 `dist-private` 起四个控制台页面（主页、写文章、设置、简历），7–9 个资源全部 200/304，没有任何发往 `/_astro/` 的请求，页面正常起来（两套主题截图、375 宽 `scrollWidth` 等于视口）。把仓库里的 Caddyfile 挂到临时容器上访问新产物：`/console/_assets/*`、`/Console/*`、`//console/*` 一律 302 到 `/login`，`..%2f` 穿越 404，公开的 `/_astro/Layout.css` 仍 200。

### P3-3 流场粒子实验页：做了又删（2026-11-11）

- 做了一版 `/lab/flow-field/`：Canvas 2D 粒子跟着正弦/余弦速度场走，粒子数、速度、拖尾三根滑杆，暂停/复位，空格和 R，减少动态时默认暂停。`flowfield.ts` 重写成控制器（`setOptions / pause / play / toggle / reset / destroy`），这次重写保留：控制台那张演示卡还在用它，DPR 封顶、主题变了才重读颜色、切标签页停帧这些改动对演示卡同样有用。
- 用户看完觉得不好看，当天删掉：页面和 `src/content/lab/flow-field.md` 都移除，`/lab/` 回到一张主打卡片，sitemap 清单同步少一条，`check-size` 里 `/lab/` 的 forbid 列表也去掉了 flow-field。
- 内容模型没受影响：删一个实验仍然是删一个 md 加一个页面，四处一起消失。

### 五张卡一起上线本机 Docker（2026-11-11）

- 升级前数据库备份到 `~/lumen-desk/data/pre-p157.db`（`sqlite3 .backup`，2.1 MB）。把 `dist`、`dist-private`、`dist-shell` 分别 rsync 到 `~/lumen-desk/web/{public,private,shell}`，`docker compose build api` 后 `up -d`。
- 80 端口核对：`/`、`/lab/`、`/lab/flow-field/`、`/lab/end-of-time/`、`/tools/`、`/resume/`、`/blog/` 全 200，`/login` 308 跳目录；`/sitemap.xml` 有三条试验场条目（含 flow-field）；`/console` 和 `/console/_assets/Layout.aVWhidn6.css` 未登录 302；旧公开 chunk `/_astro/console.astro_*.js` 变 404，`/_astro/Layout.aVWhidn6.css` 仍 200。
- api 重启后启动补做立刻写了一份真备份：`/data/backups/lumen-desk-backup-202611111144.zip`，94 KB，文章 11、书签 296。以后每天北京时间 03:35 自动做，保留 14 份。
- 用 headless Chrome 走 Caddy 复测了（当时的）流场页：画布有内容、1440 宽无横向溢出、`/lab/` 卡片两张。唯一的 404 是 `/favicon.ico`（仓库里本来没有 favicon）。

### P1.5-7 定时全量备份（本机部分，2026-11-11）

- 新增 `apps/api/src/backups.ts`：复用 P2.12 的导出/导入，只多出落盘、保留策略、坏包检测和恢复。`runBackup()` 先写 `.tmp` 再改名，写完立刻验一遍，验不过就删掉、旧备份一份不动；`pruneBackups()` 只删 `lumen-desk-backup-<12 位时间>.zip` 这种自己写的文件名，目录里别人的文件不碰；`latestUsableBackup()` 从新到旧找第一个能读的，坏包打一行警告跳过。
- api 进程里每天北京时间 03:35 做一次（cron 按 19:35 UTC 写，因为 api 镜像基于 alpine、不带 tzdata，设 TZ 不生效），保留 `BACKUP_KEEP` 份（默认 14）。启动时如果目录里超过 24 小时没有能读的备份，先补一份——机器宕几天回来不会一直没有备份。默认目录 `DATA_DIR/backups`，容器里是 `/data/backups`，就是宿主机 `~/lumen-desk/data/backups`，不用改 compose 挂载。
- 新 CLI `apps/api/src/cli/backup.ts`（`pnpm --filter api backup`，容器里 `node dist/cli/backup.js`）：`run` 做一份、`list` 列出来并标坏包、`restore <文件> --yes` 覆盖现有内容（不带 `--yes` 只提示不动手）。`deploy/README.md` 加了「定时备份与恢复」一节。
- 新环境变量 `BACKUP_DIR`、`BACKUP_KEEP`，已加进 `apps/api/.env.example`、`deploy/.env.example` 和 `src/config.ts`。
- 验证：`apps/api/test/backup-schedule.test.ts` 4 个用例（落盘后可读、清单数量对得上、保留 14 份删最旧且不碰别人的文件、最新一份坏掉时回退到上一份并告警、恢复到空实例后文章和 `/blog/<slug>/` 都在且未登录仍然 401）。`pnpm test` 161 个、`pnpm build` 通过。CLI 冒烟：空数据目录 `run` → `list` → 不带 `--yes` 的 `restore` 退出码 2 → 带 `--yes` 恢复成功；起一次 api 确认启动补做会写出一份并打日志。
- 异地保留还没做，等服务器定目标（腾讯云轻量自动快照，或 rsync 回本机）。

### P3-1 试验场内容模型（2026-11-11）

- `src/content.config.ts` 新增 `lab` 集合（glob loader）：`name`、`summary`、`kicker`、`status`、`cover`、`coverAlt`、`featured`、`order`。一个实验一个 md 放 `src/content/lab/`，文件名就是路由 `/lab/<slug>/`。
- `src/lib/lab.ts` 收口排序和挑选：`labItems()` 按 order 再按名字排，`featuredOf()` 挑主打卡片，`homeLabItems()` 给首页主打卡片加最多三张小卡。
- `LabGrid.astro` 改成接 props，不再写死卡片：featured 走大卡，其余走三列小卡，没封面只显示文字，一个实验都没有时给一句提示。`/lab/` 的统计栏也改成从数据取（当前实验 / 技术栈 / 实验数）。
- sitemap 不再手写：新增构建端点 `src/pages/lab-index.json.ts`，把 `/lab/` 和每个实验路由写成 `dist/lab-index.json`，`split-private.mjs` 搬进 `dist-shell` 并断言清单里每条路由都有对应页面；api 新增 `loadLabRoutes()` 读它（只收 `/lab(/<slug>)*/` 形状，清单坏了回落到只写 `/lab/`），`sitemap()` 多一个参数。
- 验证：加一个 md 加一个 .astro，`pnpm build` 后 `/lab/` 卡片、首页试验场模块、`dist-shell/lab-index.json`、`/sitemap.xml` 四处一起出现；临时起了 api（3999 端口，`SHELL_DIR` 指向构建产物）确认 sitemap 里三条 lab 条目都在。只加 md 不加页面时构建失败并指出缺哪个页面；删掉文件后四处一起消失。`pnpm test` 157 个、`pnpm build` 通过，体积守门 8 个页面全在预算内。

### P3-4 首屏与实验页体积守门（2026-11-11）

- 新增 `apps/web/scripts/check-size.mjs`，接在 `astro build && split-private` 之后，`pnpm build` 最后一步跑。对每个公开页把首屏静态引用（HTML 本身、CSS、JS、非懒加载的本地图片）按 gzip 6 级压一遍，按路由对照预算，超了退出码 1。预算写在脚本的 `RULES` 里：普通页 200 KB，`/lab/*/`、`/tools/*/` 2 MB（2026-11-11 从 1 MB 调上来，用户看过实测数据后决定放宽）。
- 新增页面忘了定预算直接红（拿 `/foo/` 试过）。`/lab/`、`/tools/` 带 forbid 列表：只要列表页引用了实验或工具的脚本就算违规，靠这条守住「列表页不加载任何实验脚本」。
- 实测（gzip）：`/` 10.3 KB、`/blog/` 9.2 KB（api 渲染的外壳）、`/lab/` 5.0 KB、`/login/` 4.6 KB、`/resume/` 5.6 KB、`/tools/` 6.2 KB、`/lab/end-of-time/` 163.1 KB（JS 占 155.1）、`/tools/image-compressor/` 47.4 KB。全部在预算内。
- 图片压缩工具那 16 MB 的 Pyodide 运行时（`pyodide.asm.js` 等）是点了压缩才取的，不计入首屏；工具页首屏算的是 HTML + jszip + pyodide.js 外壳。
- 验证：`pnpm test`（156 个）、`pnpm build` 通过；三条失败路径各试一遍——超预算、未声明预算的路由、列表页引用实验脚本，都按预期红，并指出哪个页面、超了多少、最大的一件是什么。
- 运行时才由 api / Caddy 提供的路径（`/u/`、`/api/`、`/uploads/`）跳过不计数；其它引用不到的文件只提示，不拦构建。

### P2.12 整站数据备份（2026-11-10）

- 新增 `GET /api/private/backup/export` 和 `POST /api/private/backup/import`：导出 `manifest.json`、`content.json` 和 `uploads/`，覆盖文章（含草稿）、分类、标签词表、书签树、简历、个人资料、上传图片；不包含 TOTP、恢复码、会话、限流、AIHOT 缓存和书签快照。
- 导入先完成全量校验和文章重渲染，再写图片，最后在一个事务里替换数据并重建 FTS；失败不会改动数据库。书签导入前尽力保存快照。
- 控制台设置页新增「数据备份」分区：下载 ZIP、选择文件、覆盖确认、导入后刷新；文件包含简历原文，页面提示未加密。
- Caddy 为 `/api/private/backup/import` 单独设置 41 MiB 请求体上限，避免被其他私有接口的 3 MiB 规则拦截。
- 验证：`pnpm test`（156 个）和 `pnpm build` 通过；在临时 API + Astro dev 上用真实浏览器登录，完成导出、选择备份、确认导入、刷新和移动端布局检查；`apps/api/test/backup.test.ts` 覆盖往返、鉴权、坏 ZIP/字段和失败不改数据。
- 已同步 `apps/web/dist/`、`dist-private/`、`dist-shell/` 到 `~/lumen-desk/web/{public,private,shell}`，重建 API 镜像并重启 Caddy；80 端口 `/api/private/backup/export` 未登录返回 401，4 MiB 导入请求通过 Caddy 到达会话检查（401），Caddy 配置校验通过。

### P3-2 试验场列表页（2026-11-10）

- 新增公开页 `/lab/`：巨型标题、实验统计和卡片墙；顶部导航「试验场」从 `/#lab` 改为 `/lab/`，当前页有 `aria-current`。
- 首页试验场卡片增加「全部实验 →」，控制台的试验场卡片和《时间的尽头》返回链接统一指向 `/lab/`。
- 卡片由 `LabGrid.astro` 维护，只保留已完成的 `/lab/end-of-time/`；未实现的流场、WebGPU、WASM 卡片已移除。侧栏改为「当前实验 / 技术栈 / 交互」。
- 仍是静态卡片，P3-1 内容模型（`src/content/lab/*.md`）未做。
- 已同步 `apps/web/dist/`、`dist-private/`、`dist-shell/` 到 `~/lumen-desk/web/{public,private,shell}`；`http://localhost/lab/` 返回 200。已重启 API，博客页顶栏已刷新到 `/lab/`；`/sitemap.xml` 的 `/lab/` 条目仍在旧镜像里，需重建 API 才会出现。

### P3-6 时间的尽头（2026-11-10）

- **页面**：新增公开页 `/lab/end-of-time/`，并加入 `/sitemap.xml`。Three.js 场景由程序化几何和着色器组成：四层青铜刻度环、罗马数字幽灵表盘、断裂表针、黑色太阳与吸积漩涡、280 片玻璃碎片、7200 个向心粒子、星空、海面时间涟漪，以及泛光、胶片颗粒、边缘色差后处理。
- **交互**：拖动环视、滚轮/双指缩放、点击/轻点画面或空格让时间坍缩（粒子加速、表针旋转、海面冲击波、泛光闪动）；镜头靠近时标题自动退场；方向键环视、`+`/`-` 缩放、`P` 暂停、`R` 复位。系统开启“减少动态”时默认暂停，点击播放或坍缩后才开始运动。
- **首页**：`LabList.astro` 改为“主打卡片 + 三个小卡片”，主打卡片链接到实验页。海报 `apps/web/public/lab/end-of-time-poster.webp` 为 1440×720、65 KB，`loading="lazy"`，不进首屏。
- **资源**：Three.js 0.187 本地打包，无 CDN、无外部字体、无新环境变量。实验页单页 JS 617 KB、gzip 159 KB，HTML/CSS 合计 gzip 约 8 KB，低于 P3-4 的 1 MB；首页新增的只是卡片标记和懒加载海报。
- **验证**：`pnpm test`（153 个）和 `pnpm build`；Chrome + CDP 在真实 Metal GPU 下确认 60 FPS，并在 1440×813、375×812 下检查渲染、拖动、滚轮/双指缩放、轻点/点击坍缩、暂停、复位和 `prefers-reduced-motion`；WebGL 不可用时显示降级页；TypeScript 单文件 strict 检查通过。
- **本机部署**：已把 `apps/web/dist/`、`dist-private/`、`dist-shell/` 同步到 `~/lumen-desk/web/{public,private,shell}`，`http://localhost/lab/`、`/lab/end-of-time/` 返回 200，首页主打卡片和海报正常；已重启 API，博客顶栏已刷新到 `/lab/`。API 没重建，所以线上 `/sitemap.xml` 暂时还没有实验室条目。

### P3-7 工具箱（2026-11-10）

- 新增公开页 `/tools/`，顶部导航在「试验场」后加「工具箱」；工具卡片用 `target="_blank"` 在新标签页打开。页面结构、两套主题和 375 宽度样式都在 `ToolGrid.astro`、`tools.css`。
- 首个工具是用户提供的 `image-compressor-pyodide.html`：放在 `apps/web/public/tools/image-compressor/index.html`，去掉 Google Fonts 和 CDN 引用，Pyodide 0.26.4、Pillow 10.2.0、JSZip 3.10.1 放进同目录 `vendor/`，由本站提供并长期缓存。来源和许可见 `vendor/README.md`。
- 工具需要 WebAssembly 和 `blob:` 图片，Caddy 只对 `/tools/image-compressor/*` 放宽 CSP（`wasm-unsafe-eval`、`img-src blob:`），其他页面保持原策略。
- 已在 `apps/api/src/blog/pages.ts` 把 `/tools/`、`/tools/image-compressor/` 加入 sitemap，测试同步更新。
- 验证：`pnpm test`（153 个）和 `pnpm build` 通过；本机 Docker 上 `/tools/`、工具页和 vendor wasm 返回 200，CSP 头正确；Chrome 在 1440 和真实 375 视口、两套主题下无横向溢出；工具页 Pyodide + Pillow 初始化到可用界面。实际压缩未做上传回归（Chrome 扩展未开启文件 URL 权限），压缩逻辑保持原页面不变。
- 已同步 `dist`、`dist-private`、`dist-shell` 到 `~/lumen-desk`，重建 API 镜像并重启 Caddy/API。

### 博客布局调整（2026-11-10）

- 博客主体 `.wrap-blog` 改为视口 90%，左右各留 5% 空白，上限仍为 1680px；内边距改为 0，5% 是实际留白。
- 文章页固定左栏 240px、右栏 200px，正文 `minmax(0, 1fr)` 填满剩余宽度；没有 `.post-toc` 时正文占掉右栏，左栏位置和宽度不变。
- 博客列表页同样保留左栏 240px，列表占满剩余宽度；桌面三栏阈值仍是 1200px，900–1199px 两栏，375 宽走抽屉。
- 验证：`pnpm build` 通过；本机 Docker 页面 200；1440/1200/375 宽、两套主题下 `scrollWidth` 等于视口宽度，无横向溢出。

### P2.9–P2.11 服务器状态卡、简历、重新绑定验证器（2026-10-31，Orca 协同）

- **服务器状态卡**（后端 `blog-api-v2`，前端 `blog-web-v2`）：`src/system/` 采集 CPU 使用率（/proc/stat 差值）、内存、交换、磁盘、负载、网络速率与累计（宿主 `/proc/1/net/dev`）、主机信息、服务状态（网站、AIHOT、经 Caddy 探测 Umami、Kuma）。compose 给 api 加 3 个只读文件挂载，不挂 docker.sock。本机 OrbStack 显示「Docker 虚拟机」。前端每 5 秒刷新一次，后台标签页暂停。
- **简历**：只存在 `kv.resume`，不进 Git。服务端打码（姓名、手机、邮箱、生日、籍贯、现居地、公司、项目、客户，以及 keywords）。用 split/join 和线性的 findLoose 匹配：手机号允许分隔符和全角，邮箱忽略大小写，姓名允许中间有空白，统一 NFC。最后在归一化形式上再查一遍，有残留就整段替换。总开关 revealPublic 默认关闭，打开时 noindex 并从 sitemap 移除。公开页面 `/resume/` 支持打印 A4；控制台 `/console/resume` 可编辑并预览两种视图。用户的 2024 年简历由 Lead 通过私有接口导入，22 个敏感值（包括片段）在公开接口、页面 DOM、全部网络响应中精确匹配和归一化匹配都是 0 命中。
- **重新绑定验证器**：密钥用 AES-256-GCM 加密存进 `kv.totp_secret`（需要 `SECRET_KEY`）。rebind 要先验证当前码；新密钥放在 pending 里 10 分钟；confirm 在一个事务里替换密钥、重置 last_step、退出其他会话，然后热替换。二维码由 uqr 生成 SVG。init-totp 改为写数据库，`--force` 视为重置。
- **安全审查**（`security-review`，第五轮）：中 1 项，自由文本里敏感词换个写法就会漏，比如手机号带分隔符或全角、邮箱大小写不同、姓名中间有空格、NFD 编码；已修复。低 3 项：GCM 的 tag 长度没有固定，配置了 key 后仍接受 plain:；init-totp 的 --print-env 和 --force 存在隐患；主页在 reveal 打开时没有 noindex。均已修复。api 测试 153 个。
- **本机配置**：`.env` 新增 `SECRET_KEY`、`HOST_ROOT`（原配置备份在 `.env.bak-p210`）；数据库备份在 `data/pre-p210.db`。

### P2.8 收藏夹管理（2026-10-31，Orca 协同）

- **后端**（Orca Worker `blog-api-v2`，claude-opus-5.5）：书签从 `bookmarks.json` 迁到 SQLite（`bookmark_folders`、`bookmarks`、`bookmark_snapshots`），首次启动自动迁移，原文件改名为 `.migrated`；增删改、移动（防环）、排序；导入 Netscape HTML（替换或合并，线性解析，最多 32 层、20000 条）；导出与 Chrome 格式一致；快照最多 10 份，恢复前自动存一份。`import-bookmarks` CLI 改为写数据库。测试 107 个，只用合成 fixture。
- **前端**（Orca Worker `blog-web-v2`，claude-sonnet-5.5）：收藏夹卡片加「编辑」开关（关闭时和原来一样）、「⋯」菜单（修改、移动到…、上移/下移、删除）、链接拖拽排序和 Alt+↑/↓、「管理」菜单（导入、导出、快照）；新增 `formDialog`、`choiceDialog`、`menu.ts`。非 http(s) 链接只显示文字，`javascript:` 标「小书签」。
- **安全审查**（Orca Worker `security-review`，第四轮）：中 1 项，单个字段里 100 万个实体会让 api 内存超限，已改为先截断再解码；低 3 项，「移动文件夹到…」打不开（前端少了 return）、快照无大小上限（改为 8 MB）、迁移后改名失败可能重复导入（加 `bookmarks_migrated` 标记）。
- **集成**（Lead）：先在真实数据副本上验证迁移，13 个文件夹、296 条链接逐条一致；再在本机 Docker 上真实迁移，用浏览器测了增删改、防环、快照、导出后再导入，前后两次导出逐字节相同。升级前备份：`~/lumen-desk/data/pre-p28.db`、`bookmarks.json.pre-p28`。

### P2.7 博客阅读体验（2026-10-30，Orca 协同）

- **后端**（Orca Worker `blog-api-v2`，claude-opus-5.5）：给 h2/h3 生成 `h-` 开头的 id，sanitize 时按正则校验；`posts.toc` 存目录；`blogNav()` 生成按分类分组的导航（只含已发布的文章和公开分类）；用一条带索引的查询取上一篇和下一篇；列表页、分类页、标签页套用同一个导航，去掉 `.cat-bar`；`render_version=2` 时自动重新渲染旧文章；顺手修了老库 FTS 为空时更新文章会报 malformed 的 bug。
- **前端**（Orca Worker `blog-web-v2`，claude-sonnet-5.5）：三栏布局，1200 / 900 两个断点；用 IntersectionObserver 高亮当前小节，显示阅读进度；标题旁有复制锚点按钮；右下角有回到顶部和直达底部；窄屏时导航放进左侧抽屉（锁定焦点）。新增部分合计 gzip 约 3.5 KB。
- **安全审查**（Orca Worker `security-review`，第三轮）：中 1 项，重复标题去重是平方复杂度，2 万个重复标题要 16 s，会卡住整个进程，已改为线性，并且只取前 200 个标题；低 1 项，启动时同步等待重新渲染，失败会让服务起不来，已改为在后台进行，失败下次重试。
- **集成**（Lead）：顶栏背景改为不透明，修好滚动时代码透出的问题；搜索框提示文字缩短。在本机 Docker 上用真实文章跑了端到端测试（两套主题 × 3 种宽度，没有横向溢出，所有目录链接都能跳转），api 测试 84 个。升级前数据库备份到 `~/lumen-desk/data/pre-p27.db`。

### P2.6 基础 UI 组件（2026-10-30，Orca 协同）

- 用户选了方案 A：不引入 UI 库，自己写。规格见 `docs/contracts/ui-components.md`。
- **组件**（Orca Worker `blog-web-v2`，claude-sonnet-5.5）：`src/scripts/ui/` 下的 Select（可搜索，带副标题和 action 项）、confirmDialog / promptDialog（基于原生 `<dialog>`）、Toast（放在 popover 顶层）、DateTimePicker（日历网格），以及 `src/styles/ui.css`。两套主题各有样式。合计 gzip 8.9 KB，用户接受比原定的 8 KB 多出这部分。支持 WAI-ARIA 和键盘操作，开启 reduced-motion 时不播放动画。
- **替换**：写文章页的 3 个 select、1 个 datetime-local、2 处 confirm()；设置页的 6 处 confirm()；成功消息改为 Toast。`apps/web/src` 里已经没有原生 `confirm(`。演示页 `/console/ui-demo` 已删除。
- **验证**（Lead）：在本机 Docker 上用真实后端做了 15 项端到端测试，全程没有弹出任何原生对话框，也没有页面报错。

### P2.5 分类、标签、个人资料、设置（2026-10-30，Orca 协同）

- **后端**（Orca Worker `blog-api-v2`，claude-opus-5.5）：`categories`、`tags` 两张表和 `posts.category_id`；内置 5 个分类、10 个标签，只在第一次迁移时写入；标签不区分大小写，改名和合并放在一个事务里；`kv.profile` 存个人资料，`/api/profile` 公开；头像裁成 256×256 WebP（≤ 50 KB）；账号安全：退出其他设备、退出所有设备、重新生成恢复码（要输入 TOTP，和登录共用限流和防重放）。测试共 67 个。
- **前端**（Orca Worker `blog-web-v2`，claude-sonnet-5.5）：三个控制台页共用 `ConsoleTop.astro`，右上角是头像菜单（设置、写文章、退出，支持键盘操作）；新增 `/console/settings`，分个人资料、分类和标签、账号安全三块；写文章页加了分类下拉框（可新建）和带自动补全的标签小块；公开主页的简介从 `/api/profile` 读取；博客加了 `.cat-bar` 和 `.cat`。
- **安全审查**（Orca Worker `security-review`，claude-opus-5.5，两轮）：P2.5 这一轮报了 4 个低危问题，都由 Lead 修复：头像上传在 Caddy 上限 3 MiB → 12 MiB；标签名不能只由 `.` 组成；名字里不允许零宽字符和双向控制字符；自己新建的分类在有文章发布前不公开。
- **集成**（Lead）：在本机 Docker 上跑了 28 项端到端测试；真实头像 9.7 MB 能通过 Caddy 上传；旧数据库在迁移前备份到 `/tmp/lumen-before-p25.db`，迁移后用户的 2 篇文章完好。

### P2 博客 + P4-1/P4-2 + P1.5 部分（2026-10-30，Orca 协同）

- **后端**（Orca Worker `blog-api-v2`，claude-opus-5.5）：`apps/api/src/blog/`。文章存 SQLite，FTS5 trigram 搜索（2 个字时回退 LIKE）；markdown-it（禁原始 HTML）+ Shiki 双主题 + sanitize-html 白名单；导入 .md（frontmatter，默认草稿）；sharp 转 WebP（≤1600 px、≤150 KB、去 EXIF、按内容哈希命名）；导出 zip；`/blog`、文章页、标签页、RSS、sitemap 由 api 填进 web 构建的外壳返回。测试从 19 个增加到 40 个。
- **前端**（Orca Worker `blog-web-v2`，claude-sonnet-5.5）：外壳 `dist-shell/blog.html`；博客样式（代码块、表格在自身内滚动）；主页显示最新 3 篇；在线编辑器 `/console/write`（实时预览、Ctrl/Cmd+S、导入、粘贴图片上传、导出）；Umami 脚本只加在公开页面。
- **部署**（Orca Worker `deploy-v2`，claude-sonnet-5.5）：Caddy 加博客路由、`/uploads`（`default-src 'none'`）、主站 CSP、各接口请求体上限；compose 加 Umami 3.4.1 + Postgres 16、Uptime Kuma 2.5.8，所有服务日志轮转；Actions 全部固定 commit SHA，部署后做冒烟检查。
- **安全审查**（Orca Worker `security-review`，claude-opus-5.5，只读）：报告 11 项，1 高 3 中 7 低。高：Umami/Kuma 部署后无保护地暴露在公网（Kuma 首个访问者成管理员、Umami 默认密码），可借 Kuma 访问内网。修复：两个后台加 basic_auth（`ADMIN_USER`、`ADMIN_PASSWORD_HASH` 必填）；统计脚本改走主站 `/u/script.js`、`/u/api/send`，CSP 去掉外部源；Umami 和数据库放进独立 `stats` 网络；后台请求去掉 Cookie；Umami 密钥拆到 `umami.env`。中：外壳占位符二次替换、导入标题正则回溯、部署 chmod 权限。低：超长代码块不高亮、列表不读全文、像素上限 2400 万、MiB 单位、img-src 允许 https。api 测试增加到 46 个。
- **集成**（Lead）：Caddy 请求体上限按 api 对齐（导入 21 MB、其他私有 3 MB）；本机 Docker 5 个容器端到端验证：登录、上传图片、发布、文章页、搜索、RSS、删除后 404、Origin 不匹配 403、未登录 `/console/write` 302。

### P1 MVP（2026-10-30）

- **前端 `apps/web`**：Astro 7，纯静态输出。页面 `/`、`/login`、`/console`。构建后 `scripts/split-private.mjs` 把控制台移到 `dist-private/`。首屏压缩后：主页 HTML 3.9 KB、控制台 HTML 3.3 KB，CSS/JS 合计约 9 KB。
- **后端 `apps/api`**：Hono + `node:sqlite`（无原生依赖）。
  - 接口：`/api/auth/login`、`/api/auth/logout`、`/api/auth/check`、`/api/hot`、`/api/private/bookmarks`、`/api/private/server`、`/api/healthz`。
  - CLI：`init-totp`、`import-bookmarks`、`revoke-sessions`、`unlock-logins`。
  - 19 个 vitest 测试，覆盖登录、防重放、限流、恢复码、私有接口、书签解析、AIHOT 缓存。
- **部署 `deploy/`**：Caddyfile（`forward_auth` 保护 `/console*` 和 `/api/private/*`）、docker-compose.yml、`.env.example`、部署说明。
- **CI**：`.github/workflows/deploy.yml`，测试和构建在 GitHub 上通过；部署步骤要设置 `DEPLOY_ENABLED=true` 才运行。

### 验证记录

- 本机 Docker：未登录访问 `/console`（含 `/Console`、`//console`、`/x/../console`、`%2F`）一律 302 到 `/login`；私有接口 401；登录后书签和服务器指标正常。
- 20 个并发错误码：4 个 401，其余 429，伪造 `X-Forwarded-For` 无效。
- 构建产物和仓库中搜不到书签里的内网地址。

### 安全审查后修复

- 登录接口：锁定检查、校验、记录失败放在同一段同步代码里，修复并发请求绕过限流。
- 登录只接受 `application/json`，防止别的网站用表单替访客提交错误码。
- 全站暂停登录期间恢复码仍可用；新增 `unlock-logins`。
- 书签链接只允许 http/https（原来的黑名单能被 `java\tscript:` 绕过）。
- Caddy 登录跳转写法错误导致未登录能打开控制台页面，已修。

## 3. 和原方案不同的地方

| 原方案 | 实际 | 原因 |
| --- | --- | --- |
| 项目名「航点 Waypoint」 | 「拾光台 Lumen Desk」 | 用户用这个名字建了仓库 |
| Tailwind v4 | 纯 CSS → **Tailwind CSS v4**（2026-12-08） | MVP 阶段为保真原型使用纯 CSS；2026-12-08 集成 Watermelon UI 时引入 Tailwind v4 与 shadcn/Watermelon 语义变量体系，并替换原白纸/蓝图双主题为浅/深双色风格 |
| React 岛 | 原生 `<script>` → **按需 React 19 岛**（2026-12-08） | 初期交互简单用原生脚本；2026-12-08 引入 `@astrojs/react` + `motion`（`LazyMotion`），仅在主题切换、Hero 标题动效、控制台引擎切换与 `⌘K` 命令面板按需挂载 React 岛，其余页面保持静态轻量 |
| SQLite（better-sqlite3） | Node 自带 `node:sqlite` | 无原生编译依赖，镜像更简单；需要 Node ≥ 22.13，启动时会打一条 experimental 警告 |
| 服务器状态卡显示带宽 | 显示 CPU、内存、磁盘、负载、运行时长 | 带宽没有现成数据源，见 P1.5-10 |
| 博客用 MDX，构建期生成 | 文章存 SQLite，api 渲染 | 用户要在线写，在线写的文章进不了构建 |
| 试验场构建期 Astro 静态页 + Content Collection | SQLite `labs` 表 + `DATA_DIR/labs/<slug>/` + 沉浸 iframe + `/console/lab` 在线编辑 | 用户希望直接上传 `.zip` 或在后台像写文章一样在线增删改实验与代码 |
| 图片和大资源放 COS + CDN | 放服务器本机，上传时压缩 | 用户不想用对象存储 |
| 天气用和风天气免费版（需 API Key，固定城市） | Open-Meteo（免 Key）+ 默认按访问 IP 自动识别省市 + `/console/settings#weather` 可改手动省市/坐标 | 无需维护 API Key，异地访问自动匹配当前省市，代理偏移时可在控制台随时固定省市 |

## 4. 决定和待确认问题

### 已确认（2026-10-30）

| # | 问题 | 决定 | 落到哪里 |
| --- | --- | --- | --- |
| 1 | 项目名 | **拾光台**。页面标题已改；左上角标识保留 `z` + zreo | 已改 `pages/*.astro` |
| 2 | 控制台地址 | 同域名 `/console` | 现有配置不变 |
| 3 | ICP 备案 | 已获批 `陕ICP备2026034153号-1`（2026-11-19） | 已写入 `Footer.astro`；公安联网备案待补 |
| 4 | 博客写作 | 既能导入 .md，也能在控制台在线写 | ROADMAP P2 改为文章存 SQLite + 在线编辑器 |
| 5 | 评论 | 不要 | P2 去掉评论 |
| 6 | 对象存储 / CDN | 不用 | P0-5 取消；图片上传时压缩，存服务器（P2-7） |
| 9 | 服务器状态 | 显示真实数据 | 内存已改用 MemAvailable；部署后核对（P1.5-10） |
| 11 | 许可 | 代码 MIT，文章 CC BY-NC 4.0 | 已加 `LICENSE`，README 写明 |
| 7 | 自动部署 | GitHub Actions | `deploy/README.md`「开启自动部署」 |
| 10 | Umami、Uptime Kuma | 都要 | compose 已加，本机已运行 |
| 12 | 主页内容 | 之后提供，先用占位 | P0-6 |

### 还要确认

8. **数据备份**：控制台导出/导入（P2.12）和本机每天定时备份（P1.5-7）都已做；异地保留还没做，等服务器定目标。

## 5. 下一步

1. **P0-2 公安联网备案**：下号后在 `apps/web/src/components/Footer.astro` 补上公安备案号与查询链接。
2. **P0-6 主页个人资料完善**：在 `/console/settings` 补充联系方式、坐标与简介，按需清理 `apps/web/src/components/Intro.astro` 的静态兜底占位文案。
3. **P1.5-7 异地备份保留**：确定方案（腾讯云轻量自动快照，或定时 `rsync` 拉回本机）。
4. **P3-5 后续试验场实验**：按兴趣直接在 `/console/lab` 上传 ZIP 或在线编写。

## 6. 变更日志

| 日期 | 内容 |
| --- | --- |
| 2026-11-27 | 完成 P1.5-4：Session Cookie 从 `ld_session` 升级为 `__Host-ld_session`（带 `Secure`、`Path=/`、无 `Domain`），更新认证/备份/设置测试、Caddyfile 注释与 `.env.example` / `deploy/README.md`；同步对齐 `PROGRESS.md` 与 `ROADMAP.md` 中域名 HTTPS、ICP 备案、P1.5、P2-11 与 P3 状态表 |
| 2026-11-25 | 优化 `/resume/` 与 `/console/resume` 预览页头「基本介绍」布局（`resume-render.ts`、`resume.css`）：基于 `.rs-head` 容器查询在桌面宽屏（`>= 820px` / `>= 960px`）将姓名/求职方向与基本资料字段（自适应 2/3 列，消除右栏空洞与邮件换行）左右分栏对齐，移除自我介绍 `.rs-sum` 的 `46em` 宽度上限并使其全宽贯通页头；控制台窄栏预览、375px 移动端及 `@media print` A4 打印保持堆叠排版，`pnpm test` 17 文件 177 项与 `pnpm build` 通过，已同步至本机 Docker |
| 2026-11-24 | 优化 P2.10 主页简历模块布局：桌面端调整为左栏「// 技能」、右栏「// 经历」+「// 项目」简述（展示最多 4 条关键项目的名称/客户、时间与角色元信息及两行概述，无项目数据时自动隐藏并展开至 3 条工作经历），严格沿用 `/api/resume` 服务端脱敏结果与锁图标；白纸/蓝图双主题与 1440/375 视口无横向溢出，首页 gzip 合计 13.3 KB（预算 200 KB） |
| 2026-11-24 | 升级 P4-4 天气小组件：改为默认按访问 IP 自动定位所在省市（内置全国 34 省 487 地市/区坐标表，公网/内网/IPv6 多级归属地解析与 6 小时缓存），天气栏新增「省份 城市」定位标签并同步顶部坐标；`/console/settings` 新增「天气位置」分区（自动/手动切换、IP 重测、省市二级搜索下拉、全球城市搜索、坐标微调）。`pnpm test` 17 文件 177 项通过，`pnpm build` 通过，已同步至本机 Docker 并通过双主题 1440/375 视口核验 |
| 2026-11-23 | 完成 P4 剩余三项增强（P4 全部 7/7 收官）：P4-3 AIHOT 今日日报（`/api/daily`、每小时带 ETag 同步、控制台日报条与摘要阅读弹框、`⌘K` 快捷入口）；P4-4 Open-Meteo 天气小组件（`/api/private/weather`、免 Key 实况与 3 天预报、控制台时钟下方展示）；P4-5 GitHub 贡献热力图（`/api/github`、GraphQL 缓存、公开主页底部热力图与未配置自动隐藏）。新增 3 组 vitest 集成测试（全量 17 文件 176 项通过），构建、本机 Docker 与双主题 1440/375 视口验证通过 |
| 2026-11-21 | 试验场 ZIP 动态化改造：新增 `labs` 表、`/api/lab/*`、`/lab/<slug>/` 沉浸全屏页与 `/lab-files/*` 静态服务；《时间的尽头》迁为首次启动内置种子实验（Three.js 拆至 `/lab/vendor/three-eot.mjs`）；新增 `/console/lab` 试验场工作台与零依赖语法高亮代码编辑器；整站备份与 sitemap 同步支持试验场 |
| 2026-11-19 | 域名 HTTPS 上线：`.env` 改 `SITE_ADDRESS=mlyryyds.icu, www.mlyryyds.icu`、`SITE_URL=https://mlyryyds.icu`、`COOKIE_SECURE=true`，重启 caddy 后 Let's Encrypt 自动签发两张证书（apex + www）。验证：`https://mlyryyds.icu/` 及 `/blog/`、`/resume/`、`/lab/`、`/login/` 全 200，`/console` 302 到 `/login`，`/api/healthz` 返回 ok，`http://` 308 跳 https，不存在路径 404，`/u/script.js` 200，Umami 后台 `:8081` 错口令仍 401。页脚改成真实备案号 `陕ICP备2026034153号-1`（链到 beian.miit.gov.cn），替换原来的「沪ICP备 XXXXXXXX」占位符；公安联网备案号待下号后补。服务器操作链路从 HexHub 换成 Xterminal MCP（`xterminal_ssh_exec` / `xterminal_ssh_sudo_exec`） |
| 2026-11-17 | 更正服务器规格：实际是 **2 核 2G、50G 系统盘、3 Mbps**，方案里一直写的是 4 核 4G。改了 `README.md`、`deploy/README.md`、`docs/HANDOFF.md` 和 `docs/PLAN.md` 两处（约束行 + 内存预算，注明 2G 靠 2G swap 兜、实测五容器 700 MB）；`design-demos/navigator.html` 服务器卡的示例数据同步成 2 核 / 2G / 0.7G |
| 2026-11-17 | 开 CI 自动部署（P1.5-1、P1.5-2）：服务器建 `deploy` 用户 + 部署密钥，GitHub 配四条 secret 三个变量；镜像改成在服务器上现场构建（GitHub 到国内只有 35 KB/s，传镜像会超时）；给 `<img>` 加 `referrerpolicy="no-referrer"` 修外链图床防盗链；备份 cron 从 UTC 03:35 改成 19:35 UTC = 北京时间 03:35 |
| 2026-11-12 | Umami / Uptime Kuma 配好：Umami 建站点「拾光台」（domain `43.143.244.97`，website id `964fe566-f3d9-48c3-998d-d36c8bf8d87d`），默认 `admin/umami` 已换成随机口令（只存在服务器 `/opt/lumen-desk/admin-cred.txt`，600）；`build-web.sh` 带 `PUBLIC_UMAMI_SRC=/u/script.js` 和 `PUBLIC_UMAMI_WEBSITE_ID` 重建网页，首页出现 `/u/script.js`，`/u/script.js` 和 `/u/api/send` 均 200。Kuma 的管理员是用户自己建的 `zero`（密码我不持有），两个监控（主站 `http://caddy/`、api `http://api:3000/api/healthz`）直接写进 `kuma.db` 再重启容器，各自 3 个 heartbeat 全 `status=1` |
| 2026-11-12 | 修 Umami 登录报 `Unexpected end of JSON input`：`:8081` 的 basic_auth 挡在 `/api/*` 前面，浏览器不会给 XHR/fetch 带 basic 凭据，`POST /api/auth/login` 拿到 Caddy 的空 body 401；改成门口只挡网页，`/api/*` 和 `/socket.io/*` 放给 Umami、Kuma 自己。`caddy validate` 通过，主站仍 200 |
| 2026-11-12 | 首次部署到腾讯云服务器（`43.143.244.97`，Ubuntu 22.04，2 核 2G）：`/opt/lumen-desk` 下 caddy、api、umami、umami-db、uptime-kuma 五个容器全部 healthy，80 端口对外 200，`/Console` 未登录 302 到 `/login`，`/api/private/*` 401；网页用容器内 pnpm 在服务器构建（npmmirror 源），api 镜像在服务器 build；补了 2G swap；`init-totp` 已把密钥写进数据库，验证器和 10 个恢复码由用户保存 |
| 2026-11-11 | 实验页和工具页的预算从 1 MB 抬到 2 MB（压缩后）：当前最重的《时间的尽头》163 KB，只占 8%；抬完手机首次打开最坏约多等 2 秒 |
| 2026-11-11 | 删掉流场实验页（用户觉得不好看）：`/lab/flow-field/` 和它的内容文件一起移除，`/lab/` 回到一张卡片，sitemap 少一条；`flowfield.ts` 的控制器重写保留给控制台演示卡用 |
| 2026-11-11 | 体积守门、内容模型、流场页、控制台脚本私有化、定时备份五张卡一起发到本机 Docker：升级前库备份 `pre-p157.db`，重建 api 镜像，80 端口全绿，重启后立刻落下第一份 94 KB 定时备份 |
| 2026-11-11 | P4-7 控制台脚本私有化：控制台 JS/CSS 进 `dist-private/console/_assets`（17 个），公开 `_astro` 从 22 个减到 13 个，`grep api/private apps/web/dist` 无结果；构建期断言公开产物不许出现 `/api/private` |
| 2026-11-11 | P1.5-7 定时备份本机部分：api 每天 03:35 做全量备份、保留 14 份、坏包跳过、启动补做；新增 `backup` CLI（run/list/restore）和 `BACKUP_DIR`、`BACKUP_KEEP` 两个环境变量；异地保留等服务器 |
| 2026-11-11 | P3-3 流场实验页：`flowfield.ts` 重写成带参数面板的控制器，新增 `/lab/flow-field/`（粒子数、速度、拖尾可调，暂停/复位，空格和 R，减少动态时默认暂停）；控制台演示卡共用同一份模块；首屏 6.6 KB gzip |
| 2026-11-11 | P3-1 试验场内容模型：一个实验一个 md 驱动 `/lab/` 卡片、首页模块和 sitemap；`LabGrid` 改成接 props，sitemap 的实验条目改为读构建产出的清单，缺页面的实验会让构建失败 |
| 2026-11-11 | P3-4 体积守门：`apps/web/scripts/check-size.mjs` 接进构建，按路由量首屏 gzip，普通页 200 KB、实验和工具页 1 MB，未定预算的新页面和列表页引用实验脚本都会红；实测 8 个页面全部在预算内，最高 `/lab/end-of-time/` 163.1 KB |
| 2026-11-11 | 把剩余能开工的活拆成 5 张任务卡写进 `ROADMAP.md`：P3-1 内容模型（含 `/lab/` 取数、首页、sitemap 自动覆盖）、P3-3 流场实验页、P3-4 体积守门、P4-7 控制台脚本私有化、P1.5-7 定时备份本机部分。P4-6 标为已完成（P2.8 早已交付），P3-5 的 WASM 压缩注明已由工具箱落地 |
| 2026-11-11 | 设置页移除「编辑简历」侧栏入口和个人资料区链接，简历编辑仍从控制台简历卡进入 |
| 2026-11-10 | P2.12 整站数据备份：控制台导出/导入文章、分类标签、书签、简历、个人资料和上传图片；导入不触碰验证器、恢复码和会话 |
| 2026-11-10 | 博客布局：主体左右留 5%，左栏固定 240px，正文自适应；无目录时正文占掉右栏，列表页同步收窄 |
| 2026-11-10 | P3-7 工具箱：新增 `/tools/` 聚合页和顶部「工具箱」导航，图片压缩工具（Pyodide/Pillow/JSZip 本地化）在新标签页打开；加入 sitemap，已同步本机 Docker |
| 2026-11-10 | 修复写文章页标签自动补全只显示 8 个的问题：取消截断，改成网格展示全部标签，并在回到页面/聚焦时刷新标签和分类词表 |
| 2026-11-10 | 试验场侧栏改为「当前实验 / 技术栈 / 交互」，移除流场、WebGPU、WASM 三个未实现卡片；页面只保留《时间的尽头》 |
| 2026-11-10 | 简历页和试验场列表页移除页头「返回主页」入口；简历页保留打印按钮，试验场页头横栏整体移除 |
| 2026-11-10 | P3-2 静态列表页：新增 `/lab/`，顶部「试验场」导航、首页入口、控制台和实验页返回链接统一到 `/lab/`；已同步本机 Docker 并重启 API，博客顶栏已刷新；sitemap 新条目待 API 重建 |
| 2026-11-10 | P3-6 完成：新增 Three.js 交互实验《时间的尽头》和首页主打卡片；实验页约 167 KB gzip，移动端可双指缩放，减少动态时默认暂停；已同步到本机 Docker 的 80 端口 |
| 2026-11-01 | 修事故：上一轮从仓库 `deploy/` 里启动了 compose（项目名同为 `lumen-desk`），容器挂载被换成仓库里的空目录，数据库变空。现象是 `/resume/` 一直「简历整理中」、控制台输对验证码也进不去。已改回在 `~/lumen-desk/` 启动（挂载 `~/lumen-desk/data`），重建 API 镜像，重新同步网页；数据、登录、打码全部正常。仓库 `deploy/` 里的 `web/`、`data/`、改坏的 `.env` 已挪到 `/tmp/lumen-desk-repo-deploy-leftovers/`，`.gitignore` 加 `deploy/web/`，AGENTS.md 加了「本机部署」一节 |
| 2026-11-01 | 控制台博客卡片的标题改成链接：已发布开公开文章页（新标签页），草稿开 `/console/write?id=<id>` 编辑器；write 页支持 `?id=` 且等分类加载完再填 |
| 2026-11-01 | 控制台「博客」卡片改为读真实数据（`/api/private/posts`，最近 3 篇，带已发布/草稿和日期），去掉 3 条写死的占位标题；新脚本 `src/scripts/console/blog-card.ts`，空列表和读不到时给中文提示 |
| 2026-11-01 | 博客顶栏不再跟着正文的 1680px 宽框变宽，改成和其它页一致的 `.wrap`（1200px）；正文与页脚仍为全宽。`Header.astro` 去掉 `wide` 参数，页脚保留 |
| 2026-10-30 | 方案和原型定稿；建仓库并推送 |
| 2026-10-30 | P1 MVP 完成，本机 Docker 部署；安全审查修复 5 项 |
| 2026-10-30 | 新增 ROADMAP.md、PROGRESS.md、README.md、AGENTS.md |
| 2026-10-30 | 用户确认：自动部署用 GitHub Actions；要 Umami 和 Uptime Kuma |
| 2026-10-30 | P2 博客、Umami、Uptime Kuma、自动部署完成（Orca 协同 3 个 Worker） |
| 2026-10-31 | P2.9 服务器状态卡、P2.10 简历（服务端打码）、P2.11 重新绑定验证器完成；第五轮安全审查 4 项修复 |
| 2026-10-31 | 博客页加宽：外框 1680px，正文最宽 1040px（原来 68ch 约 690px），左右栏宽度不变；控制台顶栏只保留「控制台」，个人简介、博客、试验场的卡片标题在新标签页打开，头像菜单去掉「写文章」（入口在博客卡片上） |
| 2026-10-31 | P2.8 完成：收藏夹在控制台里增删改、排序，导入导出浏览器格式，快照；第四轮安全审查 4 项修复 |
| 2026-10-30 | P2.7 完成：博客左侧分类导航、右侧目录、上下篇、回到顶部/底部；第三轮安全审查 2 项修复 |
| 2026-10-30 | 用户确认 P2.8 范围：收藏夹增删改 + 导出浏览器格式，不做浏览器扩展 |
| 2026-10-30 | P2.6 完成：控制台原生下拉框、confirm、日期选择换成自制组件，新增 Toast |
| 2026-10-30 | P2.5 完成：分类、标签、个人资料、设置页、头像菜单；安全审查 4 项低危修复 |
| 2026-10-30 | 写文章页改版：左写右预览，导入在顶部且回显到编辑器（不直接入库），去掉文章列表改为下拉框，新文章默认发布、发布时间默认当前 |
| 2026-10-30 | 用户确认 P2.5：分类和标签内置一批、也能手动添加，控制台加头像菜单和设置页，个人资料同步到主页 |
| 2026-10-30 | 安全审查 11 项修复；Umami、Kuma 加门口密码，统计脚本改走主站 `/u/` |
| 2026-10-30 | 用户确认 9 项：定名拾光台、不用 COS、博客支持在线写、不要评论、加 MIT 许可；服务器内存改读 MemAvailable |
