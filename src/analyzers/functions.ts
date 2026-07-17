import { Analyzer } from "../models/Analyzer";

export class FunctionsAnalyzer implements Analyzer {

    name = "Functions";

    analyze(file) {

        const functions = file.getFunctions();

        return {

            analyzer: this.name,

            file: file.getFilePath(),

            data: functions.map(f => ({

                name: f.getName(),

                lines:

                    f.getEndLineNumber() -

                    f.getStartLineNumber()

            }))

        };

    }

}