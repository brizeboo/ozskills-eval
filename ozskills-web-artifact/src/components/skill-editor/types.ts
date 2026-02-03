export interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
  content?: string;
  language?: string;
}

export interface EditorTab {
  id: string;
  fileId: string;
  title: string;
  isDirty?: boolean;
}
