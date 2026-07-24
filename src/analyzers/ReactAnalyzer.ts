import { SourceFile } from "ts-morph";
import { ReactAnalysis } from "../core/models/ReactAnalysis";
import { StateAnalyzer } from "./StateAnalyzer";
import { AnalyzerEngine } from "../core/engine/AnalyzerEngine";

export class ReactAnalyzer {
  analyze(source: SourceFile): ReactAnalysis {
    const engine = new AnalyzerEngine();

    const text = source.getFullText();
    const analysis = engine.analyze(source);

    const imports = source.getImportDeclarations().map((item) => ({
      module: item.getModuleSpecifierValue(),

      names: item.getNamedImports().map((n) => n.getName()),
    }));

    const functions = [
      ...source.getFunctions().map((fn) => ({
        name: fn.getName() ?? "anonymous",

        start: fn.getStartLineNumber(),

        end: fn.getEndLineNumber(),

        type: "function" as const,
      })),

      ...source
        .getVariableDeclarations()
        .filter((variable) => {
          const initializer = variable.getInitializer();

          return initializer?.getKindName() === "ArrowFunction";
        })
        .map((variable) => {
          const fn = variable.getInitializerOrThrow();

          return {
            name: variable.getName(),

            start: fn.getStartLineNumber(),

            end: fn.getEndLineNumber(),

            type: "arrow" as const,
          };
        }),
    ];

    return {
      file: source.getFilePath(),

      lines: text.split("\n").length,

      imports,

      functions,

      hooks: {
        useState: text.match(/useState/g)?.length ?? 0,

        useEffect: text.match(/useEffect/g)?.length ?? 0,

        useMemo: text.match(/useMemo/g)?.length ?? 0,

        useCallback: text.match(/useCallback/g)?.length ?? 0,
      },
      states: analysis.states,

      modules: analysis.modules,
    };
  }
}
