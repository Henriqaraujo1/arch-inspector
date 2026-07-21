import path from "path";
import { readText } from "../utils/file";
import { FileInfo } from "../core/models/FileInfo";

export class Inventory {

  async build(files: string[]): Promise<FileInfo[]> {

    const inventory: FileInfo[] = [];

    for (const file of files) {

      const text = await readText(file);

      inventory.push({

        name: path.basename(file),

        path: file,

        extension: path.extname(file),

        lines: text.split("\n").length,

        size: text.length

      });

    }

    return inventory;

  }

}