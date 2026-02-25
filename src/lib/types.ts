export interface ProjectFile {
  path: string;
  content: string;
  language: string;
}

export interface ProjectState {
  files: ProjectFile[];
  activeFilePath: string | null;
}