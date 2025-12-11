import { useEffect, useState } from "react";

import { Button } from "../widgets/button";
import { Card, CardContent } from "../widgets/card/simple-card";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "../widgets/dropdown-menu";
import { PillLightCoral, PillLightBlue } from "../widgets/pill/colorful";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "../widgets/table";
import { taskData } from "../data/tasks-data";
import { DotsVerticalIcon } from "../icons/dots-vertical-icon";
import { TaskIcon } from "../icons/task-icon";
import { FixedWidthPrimarySidebar } from "../components/fixed-width-primary-sidebar";
import { TopbarForSidebarContentLayout } from "../components/topbar-for-sidebar-content-layout";
import { updateTitle } from "../utils/update-title";
import { Link } from "../utils/link";
import { useNavigate } from "../utils/use-client-router";

export const TasksPage = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    updateTitle("TaskFlow - 任务列表");
  }, []);

  // 计算任务统计
  const todoCount = taskData.filter((task) => task.status === "待办").length;
  const inProgressCount = taskData.filter(
    (task) => task.status === "进行中",
  ).length;
  const completedCount = taskData.filter(
    (task) => task.status === "已完成",
  ).length;
  const overdueCount = taskData.filter((task) => task.status === "逾期").length;

  return (
    <div className="blink-text-primary flex flex-col lg:flex-row h-screen bg-blinkGray50 dark:bg-blinkNeutral900 gap-0.5">
      <FixedWidthPrimarySidebar />

      <div className="flex flex-1 h-full flex-col">
        <TopbarForSidebarContentLayout setSearch={setSearch} search={search} />

        <div className="w-full h-full flex flex-col lg:flex-row">
          <div className="flex flex-1 h-full overflow-y-auto flex-col p-6 gap-6">
            <div className="grid gap-6 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2">
              <Card role="region" aria-labelledby="todo-card-title">
                <CardContent>
                  <div className="blink-surface-light p-2 rounded-full inline-block">
                    <TaskIcon className="w-8 h-8 rounded-full" />
                  </div>
                  <h3
                    id="todo-card-title"
                    className="text-xl blink-text-primary my-2"
                  >
                    {todoCount}
                  </h3>
                  <div className="flex justify-between items-center">
                    <p className="text-sm blink-text-subdued">待办任务</p>
                  </div>
                </CardContent>
              </Card>

              <Card role="region" aria-labelledby="in-progress-card-title">
                <CardContent>
                  <div className="blink-surface-light p-2 rounded-full inline-block">
                    <TaskIcon className="w-8 h-8 rounded-full" />
                  </div>
                  <h3
                    id="in-progress-card-title"
                    className="text-xl blink-text-primary my-2"
                  >
                    {inProgressCount}
                  </h3>
                  <div className="flex justify-between items-center">
                    <p className="text-sm blink-text-subdued">进行中</p>
                  </div>
                </CardContent>
              </Card>

              <Card role="region" aria-labelledby="completed-card-title">
                <CardContent>
                  <div className="blink-surface-light p-2 rounded-full inline-block">
                    <TaskIcon className="w-8 h-8 rounded-full" />
                  </div>
                  <h3
                    id="completed-card-title"
                    className="text-xl blink-text-primary my-2"
                  >
                    {completedCount}
                  </h3>
                  <div className="flex justify-between items-center">
                    <p className="text-sm blink-text-subdued">已完成</p>
                  </div>
                </CardContent>
              </Card>

              <Card role="region" aria-labelledby="overdue-card-title">
                <CardContent>
                  <div className="blink-surface-light p-2 rounded-full inline-block">
                    <TaskIcon className="w-8 h-8 rounded-full" />
                  </div>
                  <h3
                    id="overdue-card-title"
                    className="text-xl blink-text-primary my-2"
                  >
                    {overdueCount}
                  </h3>
                  <div className="flex justify-between items-center">
                    <p className="text-sm blink-text-subdued">逾期</p>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="blink-surface-default border blink-border-container-white rounded-lg p-4">
              <h3 className="text-xl bold pb-6 px-2">任务列表</h3>
              <div className="w-full overflow-auto">
                <Table className="min-w-[44rem]">
                  <TableHead>
                    <TableRow>
                      <TableHeadCell>任务名称</TableHeadCell>
                      <TableHeadCell>负责人</TableHeadCell>
                      <TableHeadCell>优先级</TableHeadCell>
                      <TableHeadCell>状态</TableHeadCell>
                      <TableHeadCell>截止日期</TableHeadCell>
                      <TableHeadCell>操作</TableHeadCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {taskData.map((task) => (
                      <TableRow 
                        key={task.id}
                        className="cursor-pointer hover:bg-blinkGray100 dark:hover:bg-blinkGray800"
                        onClick={() => {
                          navigate(`/task-detail?id=${task.id}`);
                        }}
                      >
                        <TableCell>{task.title}</TableCell>
                        <TableCell>{task.assignee}</TableCell>
                        <TableCell>{task.priority}</TableCell>
                        <TableCell>
                          {task.status === "已完成" ? (
                            <PillLightBlue>{task.statusText}</PillLightBlue>
                          ) : task.status === "逾期" ? (
                            <PillLightCoral>{task.statusText}</PillLightCoral>
                          ) : (
                            <span className="text-sm">{task.statusText}</span>
                          )}
                        </TableCell>
                        <TableCell>{task.dueDate}</TableCell>
                        <TableCell onClick={(e) => e.stopPropagation()}>
                          <DropdownMenu
                            trigger={
                              <DropdownMenuTrigger>
                                <Button appearance="text" className="w-10">
                                  <DotsVerticalIcon className="w-8 h-8 shrink-0" />
                                </Button>
                              </DropdownMenuTrigger>
                            }
                          >
                            <DropdownMenuContent>
                              <DropdownMenuItem
                                onClick={() => {
                                  navigate(`/task-detail?id=${task.id}`);
                                }}
                              >
                                查看详情
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => {
                                  navigate(`/task-detail?id=${task.id}`);
                                }}
                              >
                                编辑任务
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

