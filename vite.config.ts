import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { visualizer } from "rollup-plugin-visualizer";

// https://vite.dev/config/
export default defineConfig({
  // ssr: {
  //   noExternal: [
  //     "@mui/system",
  //     "@mui/utils",
  //     "@mui/material",
  //     "@mui/icons-material",
  //     "@mui/styled-engine",
  //   ],
  // },
  server: {
    port: 1234,
    watch: {
      ignored: ['**/*.timestamp-*.mjs', '**/node_modules/**', '**/dist/**'],
    },
  },
  define: {
    process: {
      env: {
        NODE_ENV: JSON.stringify("development"),
        VITE_APP_VERSION: JSON.stringify("1.0.0"),
      },
    },
  },
  preview: {
    headers: {
      "Cache-Control": "max-age=9000000",
    },
  },
  plugins: [react(), visualizer({
    filename: 'stats.html',
    emitFile: true,
    template:'treemap'
  })],
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // if (id.includes("node_modules")) {
          //   return "vendor";
          // }
        
          return null;
        },
      },
    },
  },
});

