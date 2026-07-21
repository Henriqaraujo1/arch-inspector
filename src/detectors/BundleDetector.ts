import type { PackageInfo } from "../core/models/PackageInfo";

export class BundlerDetector {

    detect(pkg: PackageInfo | null): string {

        if (!pkg) return "Unknown";

        const deps = {
            ...pkg.dependencies,
            ...pkg.devDependencies
        };

        if ("vite" in deps) return "Vite";

        if ("webpack" in deps) return "Webpack";

        if ("parcel" in deps) return "Parcel";

        if ("rspack" in deps) return "Rspack";

        return "Unknown";

    }

}