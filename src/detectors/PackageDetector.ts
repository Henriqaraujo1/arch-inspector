import fs from "fs-extra";
import path from "path";
import type { PackageInfo } from "../core/models/PackageInfo";

export class PackageDetector {

  async detect(root: string): Promise<PackageInfo | null> {

    const packagePath = path.join(root, "package.json");

    const exists = await fs.pathExists(packagePath);

    if (!exists) {
      return null;
    }

    const json = await fs.readJson(packagePath);

    return {
      name: json.name ?? "",
      version: json.version ?? "",
      dependencies: json.dependencies ?? {},
      devDependencies: json.devDependencies ?? {}
    };

  }

}