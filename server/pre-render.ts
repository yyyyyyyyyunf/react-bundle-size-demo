import p from "path";

import React from "react";

import { renderToString } from "react-dom/server";

/**
 * 预渲染应用
 * 从构建后的服务器文件导入 App 组件，然后使用 renderToString 将 React 组件渲染为 HTML 字符串
 */
export const preRenderApp = async (html: string, path: string) => {
  const { default: App } = await import(
    `${p.join(process.cwd(), "./dist/server")}/App.js`
  );

  const reactHtml = renderToString(React.createElement(App, { ssrPath: path }));

  const finalHtml = html.replace(
    '<div id="root"></div>',
    `<div id="root">${reactHtml}</div>`,
  );

  return finalHtml;
};

