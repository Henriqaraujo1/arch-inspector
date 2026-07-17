import { ImportsAnalyzer } from "../analyzers/imports";
import { FunctionsAnalyzer } from "../analyzers/functions";

export class AnalyzerEngine {

    analyzers = [

        new ImportsAnalyzer(),

        new FunctionsAnalyzer()

    ];

}