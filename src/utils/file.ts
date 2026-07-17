import fs from "fs-extra";

export async function readText(path: string) {
  return fs.readFile(path, "utf8");
}

export async function exists(path: string) {
  return fs.pathExists(path);
}