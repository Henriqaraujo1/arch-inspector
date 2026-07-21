import path from "path";

import { Scanner } from "../core/scanner";
import { Inventory } from "../core/inventory";
import { Project } from "../core/models/Project";
import { PackageDetector } from "../detectors/PackageDetector";
import { FrameworkDetector } from "../detectors/FrameworkDetector";
import { StructureDetector } from "../detectors/StructureDetector";
import { ReactParser } from "../core/parser/ReactParser";
import { ReactAnalyzer } from "../analyzers/ReactAnalyzer";

export class ProjectService {
  async load(root: string): Promise<Project> {
    const scanner = new Scanner();

    const inventory = new Inventory();

    const files = await scanner.scan(root);

    const packageDetector = new PackageDetector();

    const packageInfo = await packageDetector.detect(root);

    const frameworkDetector = new FrameworkDetector();

    const framework = frameworkDetector.detect(packageInfo);

    const structureDetector = new StructureDetector();

    const structure = await structureDetector.detect(root);

    const mainFile = files.find((file) => file.endsWith(".tsx"));

    let reactAnalysis;

    if (mainFile) {
      const parser = new ReactParser();

      const analyzer = new ReactAnalyzer();

      const source = parser.load(mainFile);

      reactAnalysis = analyzer.analyze(source);
    }

    return {
      name: packageInfo?.name || path.basename(root),

      root,

      framework: framework,

      structure,

      reactAnalysis,

      package: packageInfo,

      files: await inventory.build(files),
    };
  }
}
