import { Badge } from "../widgets/badge";
import {
  CollapsibleSubgroupRight,
  NavigationGroup,
} from "../widgets/sidebar/navigation-groups";
import { SidebarRegularItem } from "../widgets/sidebar/navigation-items";
import { TaskIcon } from "../icons/task-icon";
import { FileIcon } from "../icons/file-icon";
import { HomeIcon } from "../icons/home-icon";
import { SettingsIcon } from "../icons/settings-icon";

export const PrimarySidebarPrimaryGroup = ({ ...props }) => {
  return (
    <NavigationGroup header="通用" {...props}>
      <SidebarRegularItem
        href="/"
        before={<HomeIcon className="w-8 h-8 sm:w-6 sm:h-6" />}
      >
        首页
      </SidebarRegularItem>
      <CollapsibleSubgroupRight
        text="任务分类"
        icon={<TaskIcon className="w-8 h-8 sm:w-6 sm:h-6" />}
      >
        <SidebarRegularItem
          href="#"
          className="pl-12"
          after={<Badge text="1" size="small" />}
        >
          待办
        </SidebarRegularItem>
        <SidebarRegularItem
          href="#"
          className="pl-12"
          after={<Badge text="11" size="small" />}
        >
          进行中
        </SidebarRegularItem>
        <SidebarRegularItem
          href="#"
          className="pl-12"
          after={<Badge text="56" size="small" />}
        >
          已完成
        </SidebarRegularItem>
      </CollapsibleSubgroupRight>
      <SidebarRegularItem
        href="#"
        before={<FileIcon className="w-8 h-8 sm:w-6 sm:h-6" />}
      >
        项目
      </SidebarRegularItem>
      <SidebarRegularItem
        href="/settings"
        before={<SettingsIcon className="w-8 h-8 sm:w-6 sm:h-6" />}
      >
        设置
      </SidebarRegularItem>
    </NavigationGroup>
  );
};

