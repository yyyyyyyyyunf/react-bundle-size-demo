/**
 * 更新页面标题
 * 用于在客户端路由切换时更新浏览器标签页标题
 */
export const updateTitle = (text: string) => {
  if (typeof document !== "undefined") {
    document.title = text;
  }
};

