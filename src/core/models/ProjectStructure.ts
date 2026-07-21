export interface FolderInfo {
    name: string;
    path: string;
    files: number;
}

export interface ProjectStructure {
    folders: FolderInfo[];
}