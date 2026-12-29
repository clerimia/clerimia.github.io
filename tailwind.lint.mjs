// @ts-check
// Tailwind CSS 类名检查：未知类名、冲突与重复类名。
// 入口必须是包含 `@import 'tailwindcss'` 和项目主题的完整 CSS 文件。
import { tailwindcss } from '@bassist/lint/tailwindcss'

export default tailwindcss({
  entryPoint: './src/styles/global.css'
})
