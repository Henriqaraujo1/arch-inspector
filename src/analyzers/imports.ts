import { Analyzer } from "../models/Analyzer";

export class ImportsAnalyzer implements Analyzer {

    name = "Imports";

    analyze(file) {

        const imports = file.getImportDeclarations();

        return {

            analyzer: this.name,

            file: file.getFilePath(),

            data: imports.map(i => ({

                module: i.getModuleSpecifierValue(),

                named: i.getNamedImports().map(n => n.getName())

            }))

        };

    }

}