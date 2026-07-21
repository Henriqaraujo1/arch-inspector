import { SourceFile } from "ts-morph";

import { StateAnalyzer } from "../../analyzers/StateAnalyzer";
import { ModuleAnalyzer } from "../../analyzers/ModuleAnalyzer";


export class AnalyzerEngine {


    private stateAnalyzer =
        new StateAnalyzer();


    private moduleAnalyzer =
        new ModuleAnalyzer();



    analyze(source: SourceFile) {


        const states =
            this.stateAnalyzer.analyze(
                source
            );



        const modules =
            this.moduleAnalyzer.analyze(
                states
            );



        return {

            states,

            modules

        };


    }


}