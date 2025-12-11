import { useCallback, useEffect, useState } from "react";

// SPA 客户端路由 Hook
// 使用浏览器 History API 实现页面切换，无需整页刷新
export const usePath = (initialPath?: string) => {
  const pathname =
    typeof window !== "undefined"
      ? window.location.pathname
      : (initialPath ?? "/");
  const [path, setPath] = useState(pathname);

  useEffect(() => {
    // 监听浏览器前进/后退事件
    const handlePopState = () => {
      setPath(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  return path;
};

// 导航 Hook
export const useNavigate = () => {
  const navigate = useCallback((newPath: string) => {
    // 使用 pushState 更新 URL，不触发页面刷新
    window.history.pushState({}, "", newPath);
    // 手动触发 popstate 事件以更新组件状态
    const popStateEvent = new PopStateEvent("popstate", { state: {} });
    dispatchEvent(popStateEvent);
  }, []);

  return navigate;
};

