import { ReactFile } from "../core/models/ReactFile";

export class ImportsAnalyzer {

    analyze(file: ReactFile) {

        return file.source
            .getImportDeclarations()
            .map(i => ({

                module: i.getModuleSpecifierValue(),

                named: i.getNamedImports().map(n => n.getName())

            }));

    }

}