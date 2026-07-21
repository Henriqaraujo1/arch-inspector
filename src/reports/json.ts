import fs from "fs-extra";

export class JsonReport {
  async generate(data: any) {
    await fs.ensureDir("output/json");

    await fs.writeJson(
      "output/json/architecture.json",

      data,

      {
        spaces: 2,
      },
    );
  }
}
