import fs from "fs-extra";
import path from "path";
import type { ProjectStructure, FolderInfo } from "../core/models/ProjectStructure";

export class StructureDetector {

    async detect(root: string): Promise<ProjectStructure> {

        const src = path.join(root, "src");

        const folders: FolderInfo[] = [];

        const exists = await fs.pathExists(src);

        if (!exists) {
            return { folders };
        }

        const entries = await fs.readdir(src, {
            withFileTypes: true
        });

        for (const entry of entries) {

            if (!entry.isDirectory()) continue;

            const folder = path.join(src, entry.name);

            const files = await fs.readdir(folder);

            folders.push({

                name: entry.name,

                path: folder,

                files: files.length

            });

        }

        return {

            folders

        };

    }

}