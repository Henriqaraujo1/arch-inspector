import { Project, SourceFile } from "ts-morph";
import { AnalyzerEngine } from "./engine/AnalyzerEngine";


export class ProjectParser {


    private engine =
        new AnalyzerEngine();



    analyzeFile(filePath:string){


        const project =
            new Project();



        const source =
            project.addSourceFileAtPath(
                filePath
            );



        return this.engine.analyze(
            source
        );


    }


}