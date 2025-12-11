import fs from "node:fs";
import path from "path";

import { preRenderApp } from "./pre-render";

const dist = path.join(process.cwd(), "./dist");

/**
 * 生成静态页面
 * 在构建时预渲染所有路由的 HTML，生成静态 HTML 文件
 */
export const generateStaticPages = async () => {
  console.log("正在生成静态页面...");
  const html = fs.readFileSync(path.join(dist, "index.html")).toString();

  const indexHtml = await preRenderApp(html, "/");
  const loginHtml = await preRenderApp(html, "/login");
  const settingsHtml = await preRenderApp(html, "/settings");

  fs.writeFileSync(path.join(dist, "index.html"), indexHtml);
  fs.writeFileSync(path.join(dist, "login.html"), loginHtml);
  fs.writeFileSync(path.join(dist, "settings.html"), settingsHtml);
  
  console.log("静态页面生成完成");
};

generateStaticPages().then(() => {
  console.log("所有静态页面已生成");
  process.exit(0);
});

