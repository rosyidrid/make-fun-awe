import { mkdir, writeFile } from "node:fs/promises";

const entry =
  "Before you, darkness spent fourteen billion years learning how to become a pair of eyes. It borrowed dust from dead stars, gave it a name, then let it look back at the sky. For one small moment, the universe is awake enough to admire itself.";
const outputDir = process.env.OUTPUT_DIR ?? "/output";

await mkdir(outputDir, { recursive: true });
await writeFile(`${outputDir}/entry.txt`, entry, { encoding: "utf8", mode: 0o644 });
