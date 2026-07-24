import { StateInfo } from "./StateInfo";
import { ModuleInfo } from "./ModuleInfo";

export interface ReactAnalysis {
  file: string;

  lines: number;

  imports: {
    module: string;
    names: string[];
  }[];

  functions: {
    name: string;
    start: number;
    end: number;
    type: "function" | "arrow";
  }[];

  hooks: {
    useState: number;
    useEffect: number;
    useMemo: number;
    useCallback: number;
  };

  states: StateInfo[];

  modules: ModuleInfo[];
}
