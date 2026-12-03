import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "Nek, make.fun itu lomba karya zaman sekarang: orang bersama asisten AI-nya membuat program, permainan, atau tulisan, ikut sayembara berhadiah, nilainya dibuka untuk semua, dan karya terbaik dibayar—tanpa bisik-bisik di dapur.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
