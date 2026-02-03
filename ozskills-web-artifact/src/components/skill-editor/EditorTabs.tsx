import React from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { EditorTab } from './types';

interface EditorTabsProps {
  tabs: EditorTab[];
  activeTabId: string | null;
  onTabClick: (tabId: string) => void;
  onTabClose: (tabId: string) => void;
}

export const EditorTabs: React.FC<EditorTabsProps> = ({ tabs, activeTabId, onTabClick, onTabClose }) => {
  return (
    <div className="flex items-center bg-muted/50 border-b overflow-x-auto no-scrollbar h-9">
      {tabs.map((tab) => (
        <div
          key={tab.id}
          className={cn(
            "group flex items-center h-full px-3 text-sm border-r border-border/50 cursor-pointer min-w-[120px] max-w-[200px] select-none hover:bg-muted",
            activeTabId === tab.id ? "bg-background font-medium border-t-2 border-t-primary" : "text-muted-foreground"
          )}
          onClick={() => onTabClick(tab.id)}
        >
          <span className="truncate flex-1 mr-2">{tab.title}</span>
          <button
            className={cn(
              "opacity-0 group-hover:opacity-100 hover:bg-muted-foreground/20 rounded-sm p-0.5 transition-opacity",
              activeTabId === tab.id && "opacity-100"
            )}
            onClick={(e) => {
              e.stopPropagation();
              onTabClose(tab.id);
            }}
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      ))}
    </div>
  );
};
