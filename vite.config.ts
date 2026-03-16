/** 本文件定义 Vite 构建配置，并显式使用 esbuild 压缩 CSS 以规避损坏的 lightningcss 绑定。 */

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    cssMinify: "esbuild",
  },
});
