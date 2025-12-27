import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// eslint-disable-next-line react-refresh/only-export-components
export default defineConfig({
  plugins: [react()],
  define: {
    global: "window", // shim global for sockjs-client
  },
});