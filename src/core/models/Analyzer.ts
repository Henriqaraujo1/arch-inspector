import { SourceFile } from "ts-morph";
import { AnalysisResult } from "./AnalysisResult";

export interface Analyzer {

    name: string;

    analyze(file: SourceFile): AnalysisResult;

}