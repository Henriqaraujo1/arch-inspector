import type { FileInfo } from "./FileInfo";
import type { FrameworkType } from "../../types";
import type { PackageInfo } from "./PackageInfo";
import type { ProjectStructure } from "./ProjectStructure";
import type { ReactAnalysis } from "./ReactAnalysis";

export interface Project {
  name: string;

  root: string;

  framework: FrameworkType;

  package?: PackageInfo | null;

  files: FileInfo[];

  structure?: ProjectStructure;

  reactAnalysis?: ReactAnalysis;
}
