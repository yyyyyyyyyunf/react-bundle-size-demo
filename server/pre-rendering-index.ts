import * as fs from "node:fs";
import path from "path";

import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { Hono } from "hono";

const app = new Hono();

const dist = path.join(process.cwd(), "./dist");
app.use("/static/*", serveStatic({ root: dist }));

/**
 * 根据路径获取页面标题
 */
const getTitleFromPath = (pathname: string) => {
  let title = "TaskFlow - 任务管理系统";

  if (pathname.startsWith("/settings")) {
    title = "TaskFlow - 设置";
  } else if (pathname === "/login") {
    title = "TaskFlow - 登录";
  }

  return title;
};

/**
 * 预渲染索引服务器
 * 动态替换 HTML 中的标题占位符
 */
app.get("/*", async (c) => {
  const html = fs.readFileSync(path.join(dist, "index.html")).toString();
  const pathname = c.req.path;

  const title = getTitleFromPath(pathname);

  const modifiedHTML = html.replace("{{title}}", title);

  return c.html(modifiedHTML);
});

const port = 3000;
console.log(`服务器运行在 http://localhost:${port}`);

serve({
  fetch: app.fetch,
  port,
});

