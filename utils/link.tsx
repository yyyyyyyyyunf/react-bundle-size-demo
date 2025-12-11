import { AnchorHTMLAttributes } from "react";

import { useNavigate } from "./use-client-router";

// SPA 链接组件
// 拦截默认的页面跳转行为，使用客户端路由进行导航
export const Link = ({
  href,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) => {
  const navigate = useNavigate();

  return href ? (
    <a
      {...props}
      href={href}
      onClick={(e) => {
        e.preventDefault();
        navigate(href);
      }}
    >
      {children}
    </a>
  ) : (
    <a {...props}>{children}</a>
  );
};

