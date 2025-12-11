// 任务数据类型定义
export type TaskData = {
  id: string;
  title: string;
  assignee: string;
  priority: string;
  status: "待办" | "进行中" | "已完成" | "逾期";
  dueDate: string;
  statusText: string;
};

// 任务列表数据
export const taskData: TaskData[] = [
  {
    id: "1",
    title: "完成项目需求文档",
    assignee: "张三",
    priority: "高",
    status: "进行中",
    dueDate: "2026-01-15",
    statusText: "进行中",
  },
  {
    id: "2",
    title: "设计用户界面原型",
    assignee: "李四",
    priority: "中",
    status: "待办",
    dueDate: "2026-01-20",
    statusText: "待办",
  },
  {
    id: "3",
    title: "开发登录功能",
    assignee: "王五",
    priority: "高",
    status: "已完成",
    dueDate: "2026-01-10",
    statusText: "已完成",
  },
  {
    id: "4",
    title: "编写单元测试",
    assignee: "赵六",
    priority: "中",
    status: "进行中",
    dueDate: "2026-01-18",
    statusText: "进行中",
  },
  {
    id: "5",
    title: "代码审查",
    assignee: "孙七",
    priority: "高",
    status: "逾期",
    dueDate: "2026-01-12",
    statusText: "逾期",
  },
  {
    id: "6",
    title: "部署到测试环境",
    assignee: "周八",
    priority: "中",
    status: "待办",
    dueDate: "2026-01-22",
    statusText: "待办",
  },
  {
    id: "7",
    title: "优化数据库查询",
    assignee: "吴九",
    priority: "低",
    status: "已完成",
    dueDate: "2026-01-08",
    statusText: "已完成",
  },
  {
    id: "8",
    title: "修复登录 bug",
    assignee: "郑十",
    priority: "高",
    status: "进行中",
    dueDate: "2026-01-16",
    statusText: "进行中",
  },
  {
    id: "9",
    title: "更新用户手册",
    assignee: "钱一",
    priority: "低",
    status: "待办",
    dueDate: "2026-01-25",
    statusText: "待办",
  },
  {
    id: "10",
    title: "准备技术分享材料",
    assignee: "孙二",
    priority: "中",
    status: "已完成",
    dueDate: "2026-01-14",
    statusText: "已完成",
  },
  {
    id: "11",
    title: "配置 CI/CD 流水线",
    assignee: "李三",
    priority: "高",
    status: "进行中",
    dueDate: "2026-01-19",
    statusText: "进行中",
  },
  {
    id: "12",
    title: "性能优化",
    assignee: "王四",
    priority: "中",
    status: "待办",
    dueDate: "2026-01-23",
    statusText: "待办",
  },
  {
    id: "13",
    title: "安全审计",
    assignee: "赵五",
    priority: "高",
    status: "逾期",
    dueDate: "2026-01-11",
    statusText: "逾期",
  },
  {
    id: "14",
    title: "用户反馈收集",
    assignee: "孙六",
    priority: "低",
    status: "已完成",
    dueDate: "2026-01-09",
    statusText: "已完成",
  },
  {
    id: "15",
    title: "API 文档更新",
    assignee: "周七",
    priority: "中",
    status: "进行中",
    dueDate: "2026-01-17",
    statusText: "进行中",
  },
];

