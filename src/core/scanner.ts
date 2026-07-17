import fg from "fast-glob";

export class Scanner {

  async scan(root: string) {

    return fg(
      [
        "**/*.ts",
        "**/*.tsx",
        "**/*.js",
        "**/*.jsx"
      ],
      {
        cwd: root,
        absolute: true,
        ignore: [
          "**/node_modules/**",
          "**/dist/**",
          "**/build/**"
        ]
      }
    );

  }

}