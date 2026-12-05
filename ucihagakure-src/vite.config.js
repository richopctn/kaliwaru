import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Website ini disajikan dari subfolder repo kaliwaru:
// https://kaliwarunet.my.id/ucihagakure/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/ucihagakure/",
  build: {
    outDir: "dist",
    assetsDir: "assets",
  },
});
