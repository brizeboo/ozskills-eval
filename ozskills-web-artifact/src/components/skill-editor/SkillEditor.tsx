import React, { useState, useEffect } from 'react';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { FileTree } from './FileTree';
import { CodeEditor } from './CodeEditor';
import { EditorTabs } from './EditorTabs';
import { FileNode, EditorTab } from './types';
import { api } from '@/lib/api';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

interface SkillEditorProps {
  skillId: string;
}

export const SkillEditor: React.FC<SkillEditorProps> = ({ skillId }) => {
  const { toast } = useToast();
  const [files, setFiles] = useState<FileNode[]>([]);
  const [tabs, setTabs] = useState<EditorTab[]>([]);
  const [activeTabId, setActiveTabId] = useState<string | null>(null);
  const [fileContents, setFileContents] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFiles();
  }, [skillId]);

  const loadFiles = async () => {
    setLoading(true);
    try {
      const tree = await api.skills.files(skillId);
      setFiles(tree);
    } catch (error) {
      console.error("Failed to load files", error);
      toast({ title: "Failed to load files", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleFileSelect = async (file: FileNode) => {
    if (file.type === 'folder') return; // Don't open folders as tabs
    
    const existingTab = tabs.find(t => t.fileId === file.id);
    if (existingTab) {
      setActiveTabId(existingTab.id);
    } else {
      const newTab: EditorTab = {
        id: `tab-${file.id}`,
        fileId: file.id,
        title: file.name,
      };
      setTabs([...tabs, newTab]);
      setActiveTabId(newTab.id);

      // Load content if not already loaded
      if (!fileContents[file.id]) {
        try {
            // Using file.id as path because my backend returns path as id.
            // In a real app, id might be different from path.
          const { content } = await api.skills.fileContent(skillId, file.id);
          setFileContents(prev => ({ ...prev, [file.id]: content }));
        } catch (error) {
          console.error("Failed to load file content", error);
          toast({ title: "Failed to load file content", variant: "destructive" });
        }
      }
    }
  };

  const handleTabClose = (tabId: string) => {
    const newTabs = tabs.filter(t => t.id !== tabId);
    setTabs(newTabs);
    
    if (activeTabId === tabId) {
      if (newTabs.length > 0) {
        setActiveTabId(newTabs[newTabs.length - 1].id);
      } else {
        setActiveTabId(null);
      }
    }
  };

  const activeTab = tabs.find(t => t.id === activeTabId);
  
  // Helper to find file by ID (recursive)
  const getFileById = (id: string, nodes: FileNode[]): FileNode | undefined => {
      for (const node of nodes) {
          if (node.id === id) return node;
          if (node.children) {
              const found = getFileById(id, node.children);
              if (found) return found;
          }
      }
      return undefined;
  };

  const activeFile = activeTab ? getFileById(activeTab.fileId, files) : undefined;

  const handleEditorChange = (value: string | undefined) => {
    if (activeTab && value !== undefined) {
      setFileContents(prev => ({
        ...prev,
        [activeTab.fileId]: value
      }));
    }
  };
  
  const handleSave = async () => {
      if (!activeTab || !activeFile) return;
      try {
          await api.skills.saveFile(skillId, activeFile.id, fileContents[activeTab.fileId]);
          toast({ title: "File saved" });
      } catch (error) {
          toast({ title: "Save failed", variant: "destructive" });
      }
  };

  // Add Ctrl+S listener
  useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
          if ((e.ctrlKey || e.metaKey) && e.key === 's') {
              e.preventDefault();
              handleSave();
          }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, activeFile, fileContents, skillId]);

  if (loading) {
      return <div className="h-full flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  return (
    <div className="h-full border rounded-md overflow-hidden bg-background flex flex-col">
      <div className="flex-1 overflow-hidden">
        <ResizablePanelGroup direction="horizontal">
          <ResizablePanel defaultSize={20} minSize={15} maxSize={30} className="bg-muted/10 border-r">
            <div className="h-full flex flex-col">
              <div className="p-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Explorer</div>
              <div className="flex-1 overflow-hidden">
                <FileTree 
                  data={files} 
                  onSelect={handleFileSelect} 
                  selectedFileId={activeFile?.id} 
                />
              </div>
            </div>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize={80}>
            <div className="h-full flex flex-col">
              <EditorTabs 
                tabs={tabs} 
                activeTabId={activeTabId} 
                onTabClick={setActiveTabId} 
                onTabClose={handleTabClose} 
              />
              <div className="flex-1 overflow-hidden relative h-full">
                {activeTab && activeFile ? (
                  <CodeEditor 
                    key={activeTab.id} // Re-mount editor when tab changes to ensure clean state
                    value={fileContents[activeTab.fileId]} 
                    language={activeFile.name.split('.').pop() || 'plaintext'} 
                    onChange={handleEditorChange}
                  />
                ) : (
                  <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
                    Select a file to edit
                  </div>
                )}
              </div>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
};
