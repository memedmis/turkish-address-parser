// Copies the ESM build into docs/ so the GitHub Pages demo runs the real library.
import { copyFileSync } from "node:fs";
copyFileSync("dist/index.js", "docs/adres.js");
