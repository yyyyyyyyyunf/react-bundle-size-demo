import { useState } from "react";

import { Checkbox } from "../widgets/checkbox";
import { taskData } from "../data/tasks-data";
import { Icons } from "../icons";
import { ConfirmArchiveDialog } from "./confirm-archive-dialog";
import { ConfirmDeleteDialog } from "./confirm-delete-dialog";
import { TaskDetailEditor } from "./task-detail-editor";
import { merge } from "../utils/merge-classnames";
import { UI } from "../utils/ui-wrappers";
import moment from "moment";
import { PillLightCoral, PillLightBlue } from "../widgets/pill/colorful";

export const TaskList = () => {
  const [hoveredTask, setHoveredTask] = useState<string | null>(null);
  const [clickedTask, setClickedTask] = useState<string | null>(null);
  const [openSnackbar, setOpenSnackbar] = useState(false);

  return (
    <div className="flex flex-col w-full">
      {clickedTask ? (
        <TaskDetailEditor
          onClose={() => {
            setClickedTask(null);
          }}
        />
      ) : null}
      {taskData.map((task) => (
        <div
          key={task.id}
          className={merge(
            `px-6 py-4 border-b border-blinkGray100 dark:border-0 last:border-b-0 hover:bg-blinkGreen50 relative`,
            task.status === "已完成" ? "bg-blinkGray50/70" : "bg-transparent",
          )}
          onMouseEnter={() => setHoveredTask(task.id)}
          onMouseLeave={() => setHoveredTask(null)}
        >
          <div className="flex gap-4 items-center">
            <Checkbox />
            <Icons.Star className="text-blinkGold400 w-8 h-8" />

            <div
              className="flex flex-col w-full cursor-pointer"
              tabIndex={1}
              onClick={() => setClickedTask(task.id)}
            >
              <div className="flex justify-between">
                <span className="block text-base blink-text-secondary">
                  任务: {task.title}
                </span>
                <span className="text-sm blink-text-secondary">
                  {moment(new Date(task.dueDate).getTime()).format("MMMM Do, YYYY")}
                </span>
              </div>
              <div className="text-lg">{task.title}</div>
              <div className="flex items-center gap-2">
                <span className="text-base blink-text-subdued">
                  负责人: {task.assignee}
                </span>
                <span className="text-sm blink-text-subdued">
                  优先级: {task.priority}
                </span>
                {task.status === "已完成" ? (
                  <PillLightBlue>{task.statusText}</PillLightBlue>
                ) : task.status === "逾期" ? (
                  <PillLightCoral>{task.statusText}</PillLightCoral>
                ) : (
                  <span className="text-sm">{task.statusText}</span>
                )}
              </div>
            </div>
            {hoveredTask === task.id ? (
              <div className="flex gap-2 absolute top-0 right-0 p-4 bg-blinkGreen50">
                <ConfirmDeleteDialog
                  trigger={
                    <button className="text-sm bg-blinkOrange50 border-blinkOrange100 dark:text-blinkNeutral900 dark:bg-blinkOrange100 dark:border-blinkOrange100 cursor-pointer rounded py-1 px-2">
                      删除
                    </button>
                  }
                  onConfirm={() => {
                    setOpenSnackbar(true);
                  }}
                />
                <ConfirmArchiveDialog
                  trigger={
                    <button className="text-sm bg-blinkPink50 border-blinkPink300 dark:text-blinkNeutral900 dark:bg-blinkPink200 dark:border-blinkPink300 cursor-pointer rounded py-1 px-2">
                      归档
                    </button>
                  }
                />
                <button className="text-sm bg-blinkGreen100 border-blinkGreen500 dark:text-blinkNeutral900 dark:bg-blinkGreen400 dark:border-blinkGreen500 rounded py-1 px-2 cursor-pointer">
                  标记为已完成
                </button>
                <button className="text-sm bg-blinkBlue50 border-blinkBlue400 dark:text-blinkNeutral900 dark:bg-blinkBlue100 dark:border-blinkBlue400 rounded py-1 px-2 cursor-pointer">
                  延期
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ))}

      <UI.Base.Snackbar
        open={openSnackbar}
        onClose={() => setOpenSnackbar(false)}
        message="任务已删除！"
        autoHideDuration={3000}
      />
    </div>
  );
};

