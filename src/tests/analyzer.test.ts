import { Project } from "ts-morph";
import { AnalyzerEngine } from "../engine/AnalyzerEngine";


const project = new Project();


const file =
project.addSourceFileAtPath(
"D:/git/meu-valor/meu-valor/src/meu-valor.tsx"
);


const analyzer =
new AnalyzerEngine();


const result =
analyzer.analyze(file);


console.log(
JSON.stringify(
result,
null,
2
)
);