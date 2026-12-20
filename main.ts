import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "You gave the new succulent the sunny spot and your soft voice; I got moved behind it and stopped trying.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
