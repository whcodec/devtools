import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ mode, command }) => {
    // 加载环境变量
    const env = loadEnv(mode, process.cwd(), '')
    return {
        plugins: [vue()],
        resolve: {
            alias: {
                '@': fileURLToPath(new URL('./src', import.meta.url))
            },
        },
        server: {
            port: 6173, // 设置开发服务器端口
            host: '0.0.0.0', // 允许外部访问
            open: false, // 启动时自动打开浏览器
            proxy: {
                '/api': {
                    target: 'http://gr49e627-9999-default-10.40.92.109.nip.io',
                    changeOrigin: true,
                    rewrite: path => path.replace(/^\/api/, '')
                }
            }
        },
        // 新增打包配置
        build: {
            // 打包输出目录
            outDir: 'dist',
            // 静态资源存放目录
            assetsDir: 'assets',
            // 小于此阈值的导入或引用资源将内联为 base64 URL
            assetsInlineLimit: 4096,
            // 启用/禁用 CSS 代码拆分
            cssCodeSplit: true,
            // 构建后是否生成 source map 文件
            sourcemap: mode !== 'production',
            // 打包文件大小警告限制 (单位: kbs)
            chunkSizeWarningLimit: 1500,
            // 压缩配置
            minify: 'esbuild',
            // 自定义底层的 Rollup 打包配置
            rollupOptions: {
                output: {
                    // 代码分割配置
                    manualChunks: (id) => {
                        // 将 node_modules 中的依赖单独打包
                        if (id.includes('node_modules')) {
                            if (id.includes('vue') || id.includes('@vue') || id.includes('pinia') || id.includes('vue-router')) {
                                return 'vue-vendor'
                            }
                            if (id.includes('element-plus')) {
                                return 'element-plus'
                            }
                            if (id.includes('axios') || id.includes('lodash') || id.includes('dayjs')) {
                                return 'common-utils'
                            }
                            return 'vendor'
                        }
                    },
                    // 入口文件名
                    entryFileNames: 'js/[name]-[hash].js',
                    // 块文件名
                    chunkFileNames: 'js/[name]-[hash].js',
                    // 资源文件名
                    assetFileNames: (assetInfo) => {
                        const extType = assetInfo.name.split('.')[1]
                        if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(extType)) {
                            return 'images/[name]-[hash][extname]'
                        }
                        if (/woff|woff2|eot|ttf|otf/i.test(extType)) {
                            return 'fonts/[name]-[hash][extname]'
                        }
                        if (/css/i.test(extType)) {
                            return 'css/[name]-[hash][extname]'
                        }
                        return 'assets/[name]-[hash][extname]'
                    }
                }
            },
            // 启用/禁用 gzip 压缩大小报告
            reportCompressedSize: false,
            // 构建时清空输出目录
            emptyOutDir: true
        },
        // 公共路径配置
        base: mode === 'production' ? './' : '/',
        // 预览服务器配置
        preview: {
            port: 4173,
            host: '0.0.0.0',
            open: true
        },
        // 环境变量配置
        define: {
            __APP_ENV__: JSON.stringify(env.APP_ENV || mode)
        }
    }
})
