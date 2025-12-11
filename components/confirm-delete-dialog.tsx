import { ReactNode, useState } from "react";

import styled from "@emotion/styled";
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

const Center = styled.div`
  text-align: center;
`;

export const ConfirmDeleteDialog = ({
  trigger,
  onConfirm,
}: {
  trigger: ReactNode;
  onConfirm: () => void;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog size="small" trigger={trigger} open={open} onOpenChange={setOpen}>
      <DialogBody>
        <div className="flex justify-center w-full mt-8 mb-5">
          <Icons.ConfirmIcon className="w-20 h-20" />
        </div>
        <DialogTitle className="mb-4 justify-center">
          删除任务
        </DialogTitle>

        <DialogDescription className="px-8">
          <Center>
            确定要删除这个任务吗？删除后将无法恢复。
          </Center>
        </DialogDescription>
      </DialogBody>
      <DialogFooter className="flex flex-col-reverse sm:flex-row gap-2 justify-between">
        <NormalToLargeButton appearance="text" onClick={() => setOpen(false)}>
          取消
        </NormalToLargeButton>
        <NormalToLargeButton
          onClick={() => {
            setOpen(false);
            onConfirm();
          }}
        >
          确定删除
        </NormalToLargeButton>
      </DialogFooter>
      <DialogClose />
    </Dialog>
  );
};

