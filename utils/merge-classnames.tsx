// 合并 Tailwind CSS 类名的工具函数
export function merge(...cls: (string | undefined | boolean)[]) {
  return cls.filter(Boolean).join(" ");
}

