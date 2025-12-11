import { ReactNode } from "react";

import { NormalToLargeButton } from "../widgets/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "../widgets/dialog";
import { Icons } from "../icons";

export const ConfirmArchiveDialog = ({ trigger }: { trigger: ReactNode }) => {
  return (
    <Dialog size="small" trigger={trigger}>
      <DialogBody>
        <div className="flex justify-center w-full mt-8 mb-5">
          <Icons.ConfirmIcon className="w-20 h-20" />
        </div>
        <DialogTitle className="mb-4 justify-center">确定要归档吗？</DialogTitle>

        <DialogDescription className="text-center px-8">
          任务将被归档，之后将无法在列表中看到。
        </DialogDescription>
      </DialogBody>
      <DialogFooter className="flex flex-col-reverse sm:flex-row gap-2 justify-between">
        <NormalToLargeButton appearance="text">取消</NormalToLargeButton>
        <NormalToLargeButton>确定归档</NormalToLargeButton>
      </DialogFooter>
      <DialogClose />
    </Dialog>
  );
};

