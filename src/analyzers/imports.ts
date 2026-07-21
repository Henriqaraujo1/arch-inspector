import { SourceFile } from "ts-morph";
import { Analyzer } from "../core/models/Analyzer";

export class ImportsAnalyzer implements Analyzer {

    name = "Imports";

    analyze(file: SourceFile) {

        const imports = file.getImportDeclarations();

        return {

            analyzer: this.name,

            file: file.getFilePath(),

            data: imports.map((i) => ({

                module: i.getModuleSpecifierValue(),

                named: i.getNamedImports().map((n) => n.getName())

            }))

        };

    }

}