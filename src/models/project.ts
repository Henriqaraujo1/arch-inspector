import { FileInfo } from "./FileInfo";
import { FrameworkType } from "../types";

export interface Project {

  name: string;

  root: string;

  framework: FrameworkType;

  files: FileInfo[];

}