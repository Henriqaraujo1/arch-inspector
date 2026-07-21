import { ReactFile } from "../core/models/ReactFile";

export class FunctionsAnalyzer {

    analyze(file: ReactFile) {

        return file.source
            .getFunctions()
            .map(fn => ({

                name: fn.getName(),

                start: fn.getStartLineNumber(),

                end: fn.getEndLineNumber()

            }));

    }

}