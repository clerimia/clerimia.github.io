// @ts-check
import { getViteConfig } from 'astro/config'
import { defineConfig } from 'vitest/config'

// 复用 Astro 的 Vite 配置，测试里才能解析 astro:content 虚拟模块与 @/ 别名。
export default defineConfig(
  getViteConfig({
    test: {
      include: ['src/**/*.test.ts'],
      environment: 'node'
    }
  })
)
