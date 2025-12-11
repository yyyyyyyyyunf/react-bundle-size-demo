import { PrimarySidebar } from "../widgets/sidebar/sidebar-layouts";
import { PrimarySidebarBottomGroup } from "./primary-sidebar-bottom-group";
import { PrimarySidebarHeading } from "./primary-sidebar-heading";
import { PrimarySidebarPrimaryGroup } from "./primary-sidebar-primary-group";
import { PrimarySidebarSecondaryGroup } from "./primary-sidebar-secondary-group";

export const FixedWidthPrimarySidebar = () => {
  return (
    <PrimarySidebar>
      <PrimarySidebarHeading />

      <PrimarySidebarPrimaryGroup />

      <PrimarySidebarSecondaryGroup />

      <div className="flex-grow" />

      <PrimarySidebarBottomGroup />
    </PrimarySidebar>
  );
};

