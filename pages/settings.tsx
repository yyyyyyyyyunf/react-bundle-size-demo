import { useEffect, useState } from "react";

import { TabButton, TabContent, TabsList, TabsRoot } from "../widgets/tabs";
import { FixedWidthPrimarySidebar } from "../components/fixed-width-primary-sidebar";
import {
  Content,
  ContentBody,
  ContentHeading,
} from "../components/layout-components";
import { SettingsNotificationsTable } from "../components/settings-notifications-table";
import { TopbarForSidebarContentLayout } from "../components/topbar-for-sidebar-content-layout";
import { updateTitle } from "../utils/update-title";

export const SettingsPage = () => {
  const [search, setSearch] = useState("");

  useEffect(() => {
    updateTitle("TaskFlow - 设置");
  }, []);

  return (
    <div className="blink-text-primary flex flex-col lg:flex-row h-screen bg-blinkGray50 dark:bg-blinkNeutral900 gap-0.5">
      <FixedWidthPrimarySidebar />

      <div className="flex flex-1 h-full flex-col">
        <TopbarForSidebarContentLayout search={search} setSearch={setSearch} />

        <div className="w-full h-full flex flex-col lg:flex-row">
          <Content>
            <ContentHeading>
              <h1 className="text-5xl blink-text-primary italic font-blink-title">
                设置
              </h1>
            </ContentHeading>
            <ContentBody>
              <TabsRoot defaultValue="notifications">
                <TabsList className="mb-6">
                  <TabButton value="account-details">账户设置</TabButton>
                  <TabButton value="notifications">通知偏好</TabButton>
                  <TabButton value="task-defaults">任务默认设置</TabButton>
                </TabsList>
                <div className="py-4">
                  <TabContent value="account-details">
                    账户设置内容
                  </TabContent>
                  <TabContent value="notifications">
                    <SettingsNotificationsTable />
                  </TabContent>
                  <TabContent value="task-defaults">
                    任务默认设置内容
                  </TabContent>
                </div>
              </TabsRoot>
            </ContentBody>
          </Content>
        </div>
      </div>
    </div>
  );
};

