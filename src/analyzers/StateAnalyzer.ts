import { SourceFile, SyntaxKind } from "ts-morph";
import { StateInfo } from "../core/models/StateInfo";


export class StateAnalyzer {


    analyze(source: SourceFile): StateInfo[] {


        const states: StateInfo[] = [];


        const variableDeclarations =
            source
            .getDescendantsOfKind(
                SyntaxKind.VariableDeclaration
            );



        for (const variable of variableDeclarations) {


            const initializer =
                variable.getInitializer();



            if (!initializer) continue;



            if (
                !initializer
                .isKind(SyntaxKind.CallExpression)
            ) {
                continue;
            }



            const call =
                initializer.asKind(
                    SyntaxKind.CallExpression
                );



            if (!call) continue;



            const name =
                call
                .getExpression()
                .getText();



            if(name !== "useState") {
                continue;
            }



            const declaration =
                variable.getParent();



            const text =
                declaration.getText();



            const match =
                text.match(
                    /\[(.*?),(.*?)\]\s*=\s*useState/
                );



            if(!match){
                continue;
            }



            states.push({

                name:
                    match[1].trim(),


                setter:
                    match[2].trim(),


                line:
                    variable.getStartLineNumber(),


                initialValue:
                    call
                    .getArguments()[0]
                    ?.getText()
                    ??
                    "undefined"

            });


        }


        return states;


    }

}