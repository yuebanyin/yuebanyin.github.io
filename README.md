# yuebanyin.github.io

请你作为一名一线前端架构师与高级数字产品设计师，在当前空项目中为我从零搭建一个高审美、具有克制未来感与科技感的个人网站。

### 一、项目定位与内容

- 网站主人：Danni Yin（殷丹玲），GitHub 用户名 `yuebanyin`。
- 个人定位：具备 6+ 年软件研发与前端工程背景，同时关注 AI 工作流落地、产品交付与跨团队协作的复合型 Builder。整体文案保持自然、克制、真诚，**严禁**使用“赋能、抓手、闭环、生态、颠覆、引领”等空洞的互联网黑话或 AI 腔。
- 默认语言：中文为主，英文技术名词/品牌名自然混排（数据结构需预留后续中英文切换能力）。
- 首批预置代表项目（写入 `src/data/projects.ts`）：
  1. `StreamChat` — https://github.com/yuebanyin/stream-chat-agent
  2. `evallens` — https://github.com/yuebanyin/evallens
  3. `Engineering Notes`（工程笔记与方法论沉淀，支持占位与后续扩展）
- 注意：不要在公开代码中硬编码任何真实手机号、家庭住址或敏感个人隐私；联系方式仅预留 GitHub 与邮箱占位变量（从 `src/data/site.config.ts` 读取）。

### 二、技术栈与工程规范

- 核心栈：Vite + React 18+ + TypeScript（开启 `strict: true`）+ Tailwind CSS + Framer Motion + Lucide React。
- 路径别名：配置 `@/` 指向 `src/`。
- 代码规范：配置 ESLint + Prettier（保持统一缩进、引号、import 排序）。
- 可扩展性要求：严格执行“视图组件与数据配置解耦”，所有个人简介、项目数据、能力标签、导航、社交链接、SEO 信息必须抽离到 `src/data/`，并通过清晰的 TypeScript Interface 约束。
- 部署适配：在 `vite.config.ts` 中兼容 GitHub Pages（可通过环境变量或清晰注释控制 `base` 路径），并提供 `gh-pages` 或 GitHub Actions 自动部署配置文件 `.github/workflows/deploy.yml`。

### 三、视觉与设计系统（Quiet Futuristic / Architectural Dark Tech）

参考 Linear、Vercel、Raycast 的高级克制美学，**严禁**赛博朋克霓虹紫蓝渐变、廉价发光边框、过度花哨的 3D 特效或密集的文字墙。

1. **Design Tokens（写入 `src/styles/globals.css` 的 `:root` 变量）**：
   - 背景色：`#09090B`
   - 卡片表面：`#111114`（半透明叠加需控制层级以保证 Safari 性能）
   - 细边框：`rgba(255, 255, 255, 0.08)`（Hover：`rgba(255, 255, 255, 0.18)`）
   - 主文字：`#F4F4F5`；次级文字：`#A1A1AA`；弱辅助文字：`#71717A`
   - 唯一强调色：冰川青 `#38BDF8`（极度克制，仅用于细微光晕、状态指示点、关键交互态）
   - 纹理：极低透明度（2%~3%）的细微噪点或点阵背景，增加空间质感。

2. **字体排印**：
   - 标题/英文展示：`Space Grotesk`（或 `Inter`）
   - 正文：`Inter`, `"PingFang SC"`, `"Noto Sans SC"`, sans-serif
   - 编号/日期/标签/代码：`JetBrains Mono`

3. **动效规范**：
   - 使用 Framer Motion 实现有物理阻尼感的克制动效：首屏错落淡入、Scroll 触发的轻量 reveal、项目卡片鼠标跟随的微弱边框高光（Spotlight 效果）。
   - 仅使用 `transform` 和 `opacity` 做动画，并尊重 `prefers-reduced-motion`。

### 四、目录结构

请严格按照以下可扩展架构创建文件：

- `src/app/`（App.tsx, main.tsx）
- `src/components/ui/`（Button, Badge, SpotlightCard, SectionHeader 等可复用原子组件）
- `src/components/layout/`（Navbar, Footer, AmbientBackground）
- `src/features/hero/`（极简首屏：姓名标识、核心定位一句话、状态徽章、主次 CTA）
- `src/features/bento/`（Bento Grid 核心概览：工程与 AI 工作流能力、精选数据/里程碑、常用工具栈、所在地/状态卡，大面积留白呼吸感）
- `src/features/projects/`（精选项目卡片网格 + 点击可打开的右侧/居中详情抽屉 Modal，展示背景、角色、技术栈、核心亮点、GitHub 链接）
- `src/features/notes/`（Engineering Notes 精选列表预览，预留后续接入 MDX 文章详情页的扩展接口）
- `src/features/contact/`（简洁克制的联系模块：一键复制邮箱反馈 + GitHub 入口）
- `src/data/`（site.config.ts, navigation.ts, capabilities.ts, projects.ts, notes.ts）
- `src/hooks/`、`src/lib/`、`src/styles/`

### 五、细节与质量底线

1. **移动端优先与响应式**：在 375px 手机、768px 平板、1280px+ 桌面端均保持良好的栅格比例与留白，不能出现文字溢出或卡片拥挤。
2. **SEO 与社交分享**：在 `index.html` 中配置完整的 `<title>`、`<meta name="description">`、Open Graph（`og:title`, `og:description`, `og:type`）及简洁的 SVG Favicon。
3. **无障碍与性能**：保证语义化 HTML（`header`, `main`, `section`, `footer`, `nav`）、键盘可访问性、合理的 Focus 环以及图片懒加载。
4. **交付要求**：完成代码编写后，运行 `npm run build` 验证无 TypeScript 和打包报错，并简要说明如何在本地预览、修改 `src/data/` 替换个人文案，以及如何一键推送到 GitHub Pages。
