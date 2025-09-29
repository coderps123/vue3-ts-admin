import { fileURLToPath, URL } from 'node:url'
import path from 'path'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
// import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
// import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    // AutoImport({
    //   resolvers: [ElementPlusResolver()]
    // }),
    // 默认会将项目中 components 文件夹下所有的vue后缀文件作为匹配项，需要去除。
    Components({
      dts: true,
      dirs: [],
      extensions: ['vue', 'jsx', 'tsx', 'ts', 'js']
      // resolvers: [ElementPlusResolver()]
    }),
    createSvgIconsPlugin({
      iconDirs: [path.resolve(process.cwd(), 'src/icons')],
      symbolId: 'icon-[dir]-[name]' // 指定sumbolId格式
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    host: 'localhost',
    port: 9090,
    hmr: true,
    proxy: {
      '^/api': {
        target: 'http://localhost:60000',
        changeOrigin: true
      }
    }
  }
})
