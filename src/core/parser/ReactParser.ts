import { Project, SourceFile } from "ts-morph";


export class ReactParser {


    private project: Project;


    constructor(){

        this.project = new Project({

            skipAddingFilesFromTsConfig:true

        });

    }


    load(file:string):SourceFile{


        return this.project.addSourceFileAtPath(file);


    }


}