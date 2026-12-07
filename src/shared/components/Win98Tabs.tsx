import type { ReactNode } from "react";
import { cn } from "@/shared/utils";

export interface IWin98TabsProps<T extends string> {
  tabs: Array<{ id: T; label: string; badge?: string | number }>;
  activeTab: T;
  onChange: (tab: T) => void;
  className?: string;
  children: ReactNode;
}

export function Win98Tabs<T extends string>({
  tabs,
  activeTab,
  onChange,
  className,
  children,
}: IWin98TabsProps<T>) {
  return (
    <div className={cn("flex flex-col min-h-0 flex-1", className)}>
      <div
        role="tablist"
        className="flex items-end gap-0.5 px-1 pt-1 shrink-0 overflow-x-auto"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(tab.id)}
              className={cn(
                "px-3 py-1 text-xs cursor-pointer select-none whitespace-nowrap transition-none border-t-2 border-l-2 border-r-2",
                isActive
                  ? "bg-[#c0c0c0] border-t-white border-l-white border-r-[#404040] font-semibold text-black -mb-[2px] pb-1.5 z-10"
                  : "bg-[#b0b0b0] border-t-[#dfdfdf] border-l-[#dfdfdf] border-r-[#606060] text-[#222] hover:bg-[#bcbcbc]",
              )}
            >
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span className="ml-1.5 px-1 py-0.2 bg-[#000080] text-white text-[10px] font-mono-retro">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="win98-raised p-3 flex-1 min-h-0 overflow-auto win98-scroll">
        {children}
      </div>
    </div>
  );
}
