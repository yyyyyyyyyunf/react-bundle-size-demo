import { AvatarImage } from "../widgets/avatar";
import { NormalToLargeButton } from "../widgets/button";
import { NavigationGroup } from "../widgets/sidebar/navigation-groups";
import { SidebarRegularItem } from "../widgets/sidebar/navigation-items";
import { Tooltip } from "../widgets/tooltip";
import { HelpCircleIcon } from "../icons/help-circle-icon";
import { LogOutIcon } from "../icons/log-out-icon";

export const PrimarySidebarBottomGroup = () => {
  return (
    <NavigationGroup divider="top">
      <SidebarRegularItem
        href="#"
        before={<HelpCircleIcon className="w-8 h-8 sm:w-6 sm:h-6" />}
      >
        帮助
      </SidebarRegularItem>
      <SidebarRegularItem
        before={
          <AvatarImage
            className="w-8 h-8 sm:w-6 sm:h-6 shrink-0 rounded-full"
            src="https://images.unsplash.com/photo-1694239400333-0051c92d420f?q=80&w=128&h=128&auto=format&fit=crop"
            alt="用户头像"
          />
        }
        after={
          <Tooltip text="退出登录" position="right">
            <NormalToLargeButton
              appearance="text"
              className="w-14 sm:w-10"
              title="退出登录"
            >
              <LogOutIcon className="w-10 h-10 sm:w-5 sm:h-5 shrink-0" />
            </NormalToLargeButton>
          </Tooltip>
        }
      >
        张三
      </SidebarRegularItem>
    </NavigationGroup>
  );
};

