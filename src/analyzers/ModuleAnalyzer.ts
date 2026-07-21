import { StateInfo } from "../core/models/StateInfo";
import { ModuleInfo } from "../core/models/ModuleInfo";


export class ModuleAnalyzer {


    analyze(states: StateInfo[]): ModuleInfo[] {


        const groups: Record<string, string[]> = {};



        for (const state of states) {


            const prefix =
                state.name
                    .replace(
                        /[A-Z].*/,
                        ""
                    )
                    .toLowerCase();



            if (!groups[prefix]) {

                groups[prefix] = [];

            }



            groups[prefix].push(
                state.name
            );


        }



        return Object.keys(groups)

            .filter(
                key =>
                    groups[key].length > 1
            )

            .map(key => ({


                name:
                    this.capitalize(key),


                states:
                    groups[key],


                confidence:
                    groups[key].length * 10


            }));


    }



    private capitalize(value: string) {


        return (
            value.charAt(0)
            .toUpperCase()
            +
            value.slice(1)
        );


    }


}