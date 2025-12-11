import { Badge } from "../widgets/badge";
import {
  CollapsibleSubgroupLeft,
  NavigationGroup,
} from "../widgets/sidebar/navigation-groups";
import { SidebarRegularItem } from "../widgets/sidebar/navigation-items";

export const PrimarySidebarSecondaryGroup = () => {
  return (
    <NavigationGroup header="我的团队">
      <CollapsibleSubgroupLeft text="第一团队">
        <SidebarRegularItem
          className="pl-12"
          href="#"
          after={<Badge text="24" size="small" />}
        >
          故事
        </SidebarRegularItem>
        <SidebarRegularItem
          className="pl-12"
          href="#"
          after={<Badge text="11" size="small" />}
        >
          任务
        </SidebarRegularItem>
        <SidebarRegularItem className="pl-12" href="#">
          资源
        </SidebarRegularItem>
      </CollapsibleSubgroupLeft>

      <CollapsibleSubgroupLeft text="第二团队">
        <SidebarRegularItem className="pl-12" href="#">
          故事
        </SidebarRegularItem>
        <SidebarRegularItem className="pl-12" href="#">
          任务
        </SidebarRegularItem>
        <SidebarRegularItem
          className="pl-12"
          href="#"
          after={<Badge text="42" size="small" />}
        >
          资源
        </SidebarRegularItem>
      </CollapsibleSubgroupLeft>
    </NavigationGroup>
  );
};

