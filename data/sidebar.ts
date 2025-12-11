export type SidebarLinkItem = {
  type: "link";
  href: string;
  text: string;
  icon: string;
  badge: string | undefined;
};

export type SidebarCollapsibleItem = {
  type: "collapsible";
  text: string;
  icon: string;
  children: {
    type: "link";
    href: string;
    text: string;
    badge: string;
  }[];
};

export type SidebarItem = SidebarLinkItem | SidebarCollapsibleItem;

export type SidebarData = {
  header: string;
  items: SidebarItem[];
};

export const sidebarData: SidebarData = {
  header: "通用",
  items: [
    {
      type: "link",
      href: "/",
      text: "首页",
      icon: "home",
      badge: undefined,
    },
    {
      type: "link",
      href: "/",
      text: "任务列表",
      icon: "clipboard",
      badge: undefined,
    },
    {
      type: "collapsible",
      text: "任务分类",
      icon: "clipboard",
      children: [
        {
          type: "link",
          href: "#",
          text: "待办",
          badge: "4",
        },
        {
          type: "link",
          href: "#",
          text: "进行中",
          badge: "5",
        },
        {
          type: "link",
          href: "#",
          text: "已完成",
          badge: "4",
        },
        {
          type: "link",
          href: "#",
          text: "逾期",
          badge: "2",
        },
      ],
    },
    {
      type: "link",
      href: "#",
      text: "项目",
      icon: "file",
      badge: undefined,
    },
    {
      type: "link",
      href: "/settings",
      text: "设置",
      icon: "settings",
      badge: undefined,
    },
  ],
};

