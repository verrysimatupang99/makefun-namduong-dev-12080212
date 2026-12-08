import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { diaryLine } from "./src/diary-line.ts";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), diaryLine, "utf8");
