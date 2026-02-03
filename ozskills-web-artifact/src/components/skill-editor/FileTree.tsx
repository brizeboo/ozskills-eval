import React from 'react';
import { FileNode } from './types';
import { Folder, FolderOpen, File, ChevronRight, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

interface FileTreeProps {
  data: FileNode[];
  onSelect: (file: FileNode) => void;
  selectedFileId?: string;
}

const FileTreeNode: React.FC<{ node: FileNode; level: number; onSelect: (file: FileNode) => void; selectedFileId?: string }> = ({ node, level, onSelect, selectedFileId }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const isFolder = node.type === 'folder';

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFolder) {
      setIsOpen(!isOpen);
    } else {
      onSelect(node);
    }
  };

  return (
    <div className="select-none">
      <div
        className={cn(
          "flex items-center py-1 px-2 hover:bg-accent hover:text-accent-foreground cursor-pointer text-sm",
          selectedFileId === node.id && !isFolder && "bg-accent text-accent-foreground font-medium"
        )}
        style={{ paddingLeft: `${level * 12 + 4}px` }}
        onClick={handleClick}
      >
        <span className="mr-1 w-4 h-4 flex items-center justify-center shrink-0">
          {isFolder && (
             isOpen ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />
          )}
        </span>
        <span className="mr-2 text-muted-foreground shrink-0">
          {isFolder ? (
            isOpen ? <FolderOpen className="h-4 w-4 text-blue-400" /> : <Folder className="h-4 w-4 text-blue-400" />
          ) : (
            <File className="h-4 w-4" />
          )}
        </span>
        <span className="truncate">{node.name}</span>
      </div>
      {isFolder && isOpen && node.children && (
        <div>
          {node.children.map((child) => (
            <FileTreeNode key={child.id} node={child} level={level + 1} onSelect={onSelect} selectedFileId={selectedFileId} />
          ))}
        </div>
      )}
    </div>
  );
};

export const FileTree: React.FC<FileTreeProps> = ({ data, onSelect, selectedFileId }) => {
  return (
    <ScrollArea className="h-full w-full">
      <div className="py-2">
        {data.map((node) => (
          <FileTreeNode key={node.id} node={node} level={0} onSelect={onSelect} selectedFileId={selectedFileId} />
        ))}
      </div>
    </ScrollArea>
  );
};
