import { WideToggleNormal } from "../widgets/toggle";

const notificationSettings = [
  {
    id: "email-tasks",
    label: "任务分配通知",
    description: "当有新任务分配给你时发送邮件通知",
  },
  {
    id: "email-comments",
    label: "评论通知",
    description: "当有人在你的任务上评论时发送通知",
  },
  {
    id: "email-mentions",
    label: "@提及通知",
    description: "当有人在评论中提及你时发送通知",
  },
  {
    id: "email-deadlines",
    label: "截止日期提醒",
    description: "在任务截止日期前发送提醒",
  },
  {
    id: "email-weekly",
    label: "每周摘要",
    description: "每周发送任务进度摘要邮件",
  },
];

export const SettingsNotificationsTable = () => {
  return (
    <div className="space-y-1">
      <h3 className="text-lg font-medium blink-text-primary mb-4">
        邮件通知设置
      </h3>
      <div className="divide-y divide-blinkGray200 dark:divide-blinkNeutral700 border border-blinkGray200 dark:border-blinkNeutral700 rounded-lg overflow-hidden">
        {notificationSettings.map((setting) => (
          <div
            key={setting.id}
            className="flex items-center justify-between p-4 bg-white dark:bg-blinkNeutral800"
          >
            <div className="flex-1">
              <p className="font-medium blink-text-primary">{setting.label}</p>
              <p className="text-sm blink-text-secondary mt-0.5">
                {setting.description}
              </p>
            </div>
            <WideToggleNormal defaultChecked={setting.id !== "email-weekly"} />
          </div>
        ))}
      </div>
    </div>
  );
};

