import React, { useEffect, useState } from "react";

import { Button, NormalToLargeButton } from "../widgets/button";
import { Drawer } from "../widgets/drawer";
import { InputWithIconsNormalToLarge } from "../widgets/input/input-with-icons";
import { WideToggleLarge } from "../widgets/toggle";
import { DotsVerticalIcon } from "../icons/dots-vertical-icon";
import { DownloadIcon } from "../icons/download-icon";
import { PlusIcon } from "../icons/plus-icon";
import { SearchIcon } from "../icons/search-icon";

export const TopbarForSidebarContentLayout = ({
  search,
  setSearch,
}: {
  search: string;
  setSearch: (val: string) => void;
}) => {
  const [isLight, setIsLight] = useState(true);

  useEffect(() => {
    // 初始化主题：检查 localStorage 或系统偏好
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      document.documentElement.classList.add("dark");
      setIsLight(false);
    } else {
      document.documentElement.classList.remove("dark");
      setIsLight(true);
    }
  }, []);

  const handleThemeToggle = (checked: boolean) => {
    // 添加计算密集型操作来增加 INP
    const startTime = performance.now();
    
    // 模拟一些同步阻塞操作
    let sum = 0;
    for (let i = 0; i < 1000000; i++) {
      sum += Math.sqrt(i) * Math.sin(i);
    }
    
    // 强制重排/重绘
    void document.body.offsetHeight;
    
    // 继续执行主题切换
    setIsLight(!checked);
    if (checked) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
    
    // 添加更多延迟来增加 INP
    const endTime = performance.now();
    const elapsed = endTime - startTime;
    if (elapsed < 100) {
      // 如果执行时间少于 100ms，添加额外延迟
      const delay = 100 - elapsed;
      const start = performance.now();
      while (performance.now() - start < delay) {
        // 阻塞主线程
      }
    }
  };

  return (
    <div className="lg:bg-blinkNeutral50 lg:dark:bg-blinkNeutral800">
      <nav
        aria-label="主导航"
        className="h-auto lg:h-16 px-6 flex items-center justify-between absolute top-3 lg:top-0 right-0 lg:right-0 left-12 lg:left-0 lg:relative"
      >
        <div className="text-3xl blink-text-primary italic font-blink-title">
          <a href="#">我的任务</a>
        </div>
        <div className="gap-3 hidden lg:flex">
          <InputWithIconsNormalToLarge
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索任务..."
            before={<SearchIcon className="w-6 h-6 lg:w-4 lg:h-4" />}
          />
          <Button
            appearance="secondary"
            after={<PlusIcon className="w-6 h-6 lg:w-4 lg:h-4" />}
          >
            新建任务
          </Button>
          <div className="flex gap-2 items-center">
            <WideToggleLarge 
              id="larger-toggle2" 
              checked={!isLight}
              onCheckedChange={handleThemeToggle}
            />

            <label className="Label whitespace-nowrap flex-shrink-0 min-w-[2.5rem]" htmlFor="larger-toggle2">
              {isLight ? "浅色" : "深色"}
            </label>
          </div>
        </div>
        <div className="block lg:hidden">
          <Drawer
            position="right"
            trigger={
              <Button appearance="text" className="w-12 h-12 lg:w-10 lg:h-10">
                <DotsVerticalIcon className="w-8 h-8 lg:w-6 lg:h-6 shrink-0" />
              </Button>
            }
          >
            <div className="p-8 flex flex-col gap-3">
              <InputWithIconsNormalToLarge
                placeholder="搜索任务..."
                before={<SearchIcon className="w-6 h-6 lg:w-4 lg:h-4" />}
              />

              <NormalToLargeButton
                appearance="secondary"
                after={<DownloadIcon className="w-6 h-6 lg:w-4 lg:h-4" />}
              >
                导出
              </NormalToLargeButton>
              <NormalToLargeButton
                appearance="primary"
                after={<PlusIcon className="w-6 h-6 lg:w-4 lg:h-4" />}
              >
                创建
              </NormalToLargeButton>
            </div>
          </Drawer>
        </div>
      </nav>
    </div>
  );
};

