import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5051, // Порт для dev сервера
    open: false, // Автоматически открывать браузер
    host: "0.0.0.0", // Доступ с хостов
  },
  resolve: {
    alias: {
      "@": "/src", // Алиас для папки src
      "@components": "/src/components", // Алиас для папки components
    },
  },
  build: {
    outDir: "dist", // Папка для сборки
    sourcemap: true, // Генерировать source maps
    minify: "terser", // Минификация
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@import "@/styles/variables.scss";`,
      },
    },
  },
  define: {
    SOME_ENV_VAR: true,
  },
});
