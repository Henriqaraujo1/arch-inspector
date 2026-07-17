import fs from "fs-extra";

import { Project } from "../models/project";

export class JsonReport {

  async generate(project: Project) {

    await fs.ensureDir("output/json");

    await fs.writeJson(

      "output/json/project.json",

      project,

      {
        spaces: 2
      }

    );

  }

}