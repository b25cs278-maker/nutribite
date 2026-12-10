import { copyFileSync, cpSync, mkdirSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const outputDirectory = resolve("dist");

rmSync(outputDirectory, { recursive: true, force: true });
mkdirSync(outputDirectory, { recursive: true });
cpSync("public", outputDirectory, { recursive: true });

for (const file of ["index.html", "app.js", "styles.css"]) {
  copyFileSync(file, resolve(outputDirectory, file));
}
