# AGENTS.md

本文件是人和编码代理进入仓库的入口。仓库只保留两份文档：本文件与 [DESIGN.md](DESIGN.md)。

## 设计文档：先理解方向，再使用规范

- **[DESIGN.md](DESIGN.md) · 设计系统**：记录博客的定位、灵感、主题气质、完整令牌表（颜色、排版、尺度、组件语言）和判断标准，回答「为什么这样设计」与「具体如何实现」。修改 UI 前先读它。

`DESIGN.md` 顶部的 frontmatter 与「色彩与信息职责」一节由 `src/styles/tokens.css` 生成；改动色值后运行 `node scripts/sync-color-docs.mjs` 更新，不要手改这两处。

发生冲突时，先遵从用户当前明确要求，并结合 DESIGN.md 的方向判断；不要把旧代码自动视为已验证结论。

修改设计方向、主题气质或长期判断标准时更新 DESIGN.md 的叙述部分；修改具体系统规则、色值、尺度或组件约定时同步更新对应章节，并标明提案、实现与验证状态。普通 UI 实现如果没有改变规范，不必为了记录实现而改写设计文档。需要突破规范时，记录场景、理由与验证方式。

## 交互语言：先复用，再新增

界面问题很少是「不够显眼」，更多是同一个意思说了两遍。注意力有预算，花在一处就少一处；组件的样式、位置和反馈强度，都应该按它在这屏里该占多少注意力来定。新增或修改可交互元素时按顺序判断：

1. **找同类。** 先 grep `src/styles/` 与 `src/components/` 里的现有组件，再查 DESIGN.md 的同名约定。同样的动作已经有表达就复用：带箭头的次级跳转用 `TextArrowLink` 的「辅助色 → 操作色」，当前页用 `aria-current`，浮层入口用 `data-terminal-trigger`。
2. **定语义。** 先说出这个控件是什么：会离开当前页的链接、打开浮层的按钮、还是切换状态的开关。形式跟着语义走——下划线属于链接；按钮和浮层入口用颜色、字形或图标表示可交互。
3. **一个状态只用一个通道。** 层级从字重、颜色、位置里选一个承担，不靠叠加（颜色 + 下划线 + 背景）把它变响。颜色已经说清楚的地方，就停在这里。
4. **强度匹配稀有度。** 常驻状态（终端输入框聚焦）用低强度局部信号——光标、`1px` 边线；一次性事件（浮层打开）才配完整焦点环。
5. **别把实现副作用当设计。** `text-decoration` 由每个 inline 盒各自绘制，`inline-flex` 隔着 gap 就会断开；线断了不是风格，是表达该换的信号。

**完成判据**：同一页面里，同一动作在同一层级只出现一种表达；新增控件要么能在现有组件里找到同类，要么在 DESIGN.md 记录了场景、理由与验证方式。

## 页面框架：返回入口与内容对齐

- 带返回入口的内页通过 `BaseLayout` 的 `back` 参数指定目的地；文章等内容页使用 `ContentLayout` 的 `back` 参数。不要在页面里另拼一个返回按钮。
- 内容页的 `<main>` 使用 `.site-page-main`，由它统一返回入口到内容的 `24px` 间距；入口、内容页头和页框共用左基线。阅读列限宽时也保持左对齐，不在页框内自行居中。标题若是页头首项，不再叠加顶部 margin；文章日期、封面等在标题之前时保留自身层级。
- 确需例外时，在 DESIGN.md 中说明场景、理由和验证方式。改动页框或返回入口时，构建后用浏览器比较 About、Links、Blog、Notes、Musings 与文章详情在宽屏和 390px 的位置、返回目标和两套主题。

## 开发约定

- **样式与设计**：使用 Tailwind CSS 4 + `src/styles/`（入口 `global.css`，token 在 `tokens.css` 的 `:root` / `.dark`）。设计系统按三层组织：原语（`--primitive-*`）→ 语义（shadcn/ui 命名，如 `--background`、`--primary`）→ 组件（只消费 `bg-*` / `text-*` 等语义工具类）。基础原语在 `src/components/ui/`，根节点带 `data-slot`；浏览器画板在 `/design`。先检查设计系统和已有 token、组件；符合目标的优先复用，不符合规范的按任务范围逐步调整。新增视觉规则要说明用途，不随意引入缺少职责的渐变、阴影、装饰或新配色。
- **组件与交互**：站点外壳用 Astro 组件（`src/components/site/` 等）；shadcn/ui 组件源码放在 `src/components/ui/`，需要时用 `npx shadcn@latest add <组件>` 从官方 registry 添加并按本站 token 调整，**不手写已有组件的外壳**；表单优先用 `FieldGroup + Field`，输入框内按钮用 `InputGroup`。按钮型行动用 `Button`；`.astro` 里的链接型行动用 `buttonVariants` 套原生 `<a>` 并加 `data-slot='button'`，不要在 Astro 模板中给 React `Button` 用 `asChild`（Astro slot 不是可合并的 React 元素）。标签用 `Badge`，面板用 `Card`，分隔线用 `Separator`，分页用 `Pagination`。只有确实需要复杂交互时才写 React island（`src/components/islands/`），文章正文保持静态渲染。
- **主题**：若叶睦（日间）安静、轻盈、柔和；墨提斯（夜间）开放、活力、戏剧性。绿色是跨主题的共同身份；行动色日间为绿、夜间为酒红，强调发生在合适的操作反馈中，酒红不等同错误。两主题共用信息架构、布局、排版与组件语言；修改相关 UI 时检查两套主题。
- **内容**：博客 `src/content/blog/`，笔记 `src/content/notes/`，短随笔 `src/content/musings/`；schema 在 `src/content.config.ts`。
- **依赖与构建**：`package.json` 的 `overrides.vite` 必须保留 `"^7"`（Astro 6 需要 Vite 7），`@astrojs/react` 固定 5.x（6.x 要求 Vite 8）；升级 Astro 时三者一起升。
- **代码检查**：`npm run lint` 是唯一的检查入口（Oxlint 代码与类型感知检查、目录分层插件、Tailwind 类名检查、Oxfmt 格式、中文排版、JSON 排序与查重）；全量检查与单文件检查是同一个命令，改完代码只跑其中一半不算完成。规则取舍见 `oxlint.config.mjs` 与 README「工具链」一节，不要另起一套 ESLint/Prettier。跑过 `npm run lint:fix` 后必须再跑 `npm run build`：Oxlint 的自动修复可能删掉必要的类型断言，类型是否还成立只有构建说了算。
- **验证**：UI 改动跑 `npm run check`、`npm run lint`、`npm test` 与 `npm run build`，并在桌面宽屏与 390px 宽、日夜两套主题下各走一遍关键页面（首页、列表、文章详情、搜索）。改动令牌、基础原语或设计系统时，同时检查 `/design`。改动路由或正文渲染时运行 `npm run verify:build`：它对照仓库根目录的 `urls.txt` 黄金清单确认历史地址没有丢失，并确认文章正文仍是服务端渲染。记录未完成的检查与待验证假设。

设计取舍按 [DESIGN.md 的「设计判断标准」](DESIGN.md#九设计判断标准) 评估：清晰、舒适、一致、有我自己的声音。
