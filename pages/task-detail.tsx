import { useState } from "react";

import { FixedWidthPrimarySidebar } from "../components/fixed-width-primary-sidebar";
import {
  Content,
  ContentBody,
  ContentHeading,
} from "../components/layout-components";
import { TaskList } from "../components/task-list";
import { TopbarForSidebarContentLayout } from "../components/topbar-for-sidebar-content-layout";
import { usePath } from "../utils/use-client-router";
import _ from "lodash";

export const TaskDetailPage = () => {
  const [search, setSearch] = useState("");

  const onChange = (val: string) => {
    const cleanValue = _.trim(_.lowerCase(val));
    // 发送清理后的值到服务器
    console.info(cleanValue);
  };

  return (
    <div className="blink-text-primary flex flex-col lg:flex-row h-screen bg-blinkGray50 dark:bg-blinkNeutral900 gap-0.5">
      <FixedWidthPrimarySidebar />

      <div className="flex flex-1 h-full flex-col">
        <TopbarForSidebarContentLayout
          search={search}
          setSearch={(val) => {
            setSearch(val);
            onChange(val);
          }}
        />

        <div className="w-full h-full flex flex-col lg:flex-row">
          <Content>
            <ContentHeading>
              <h1 className="text-5xl blink-text-primary italic font-blink-title">
                任务详情
              </h1>
            </ContentHeading>
            <ContentBody>
              <TaskList />
            </ContentBody>
          </Content>
        </div>
      </div>
    </div>
  );
};

