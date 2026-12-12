import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Six hours after payday I went from holding your whole salary to guarding Rp12.500, because rent, your cousin's wedding envelope, and a 'basically free' Steam sale ate first.";

if (line.length > 200) throw new Error(`entry too long: ${line.length}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
