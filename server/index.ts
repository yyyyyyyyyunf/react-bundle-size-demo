import * as fs from "node:fs";
import path from "path";

import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { compress } from "hono/compress";

import { preRenderApp } from "./pre-render";

const app = new Hono();
// app.use(compress());
const dist = path.join(process.cwd(), "./dist/client");

// 静态资源服务
app.get("/assets/*", async (c) => {
  const resourcePath = path.join(dist, c.req.path);
  const resourceContent = fs.readFileSync(resourcePath).toString();

  // 设置缓存头
  c.header("Cache-Control", "max-age=9000000");

  // 设置 MIME 类型
  if (resourcePath.endsWith(".css")) {
    c.header("Content-Type", "text/css");
  } else if (resourcePath.endsWith(".js")) {
    c.header("Content-Type", "application/javascript");
  }

  return c.body(resourceContent, 200);
});

// SSR 路由处理
app.get("/*", async (c) => {
  const html = fs.readFileSync(path.join(dist, "index.html")).toString();

  // const originalHtml = fs.readFileSync(path.join(dist, "index.html")).toString();
  // const html = originalHtml.replace('TaskFlow - SSR 演示', `TaskFlow - 设置`);


  // 取消注释下面这行来启用 SSR
  // return c.html(preRenderApp(html, c.req.path));

  // 默认返回静态 HTML（客户端渲染）
  return c.html(html);
});

const cliPort = process.argv
  .find((arg) => arg.startsWith("port="))
  ?.replace("port=", "");

const port = Number(cliPort) || 3000;
console.log(`服务器运行在 http://localhost:${port}`);

serve({
  fetch: app.fetch,
  port,
});

