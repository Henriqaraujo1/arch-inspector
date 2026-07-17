import { Project } from "ts-morph";

export class ProjectParser {

    load(root: string) {

        const project = new Project({

            skipAddingFilesFromTsConfig: true

        });

        project.addSourceFilesAtPaths([
            `${root}/**/*.ts`,
            `${root}/**/*.tsx`,
            `${root}/**/*.js`,
            `${root}/**/*.jsx`
        ]);

        return project;

    }

}