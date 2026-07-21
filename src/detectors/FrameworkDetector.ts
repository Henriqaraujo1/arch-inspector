import type { PackageInfo } from "../core/models/PackageInfo";
import type { FrameworkType } from "../types";


export class FrameworkDetector {

    detect(pkg: PackageInfo | null): FrameworkType {


        if (!pkg) {
            return "Unknown";
        }


        const deps = {
            ...pkg.dependencies,
            ...pkg.devDependencies
        };


        if ("next" in deps) return "Next.js";

        if ("react" in deps) return "React";

        if ("vue" in deps) return "Vue";

        if ("@angular/core" in deps) return "Angular";

        if ("express" in deps) return "Express";

        if ("@nestjs/core" in deps) return "NestJS";


        return "Unknown";

    }

}