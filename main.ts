import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const file = join(dir, "entry.txt");

let data: Buffer;
try {
  data = readFileSync(file);
} catch {
  console.error(`error: entry.txt is missing (expected at ${file})`);
  process.exit(1);
}

if (!data || data.length === 0) {
  console.error("error: entry.txt is empty");
  process.exit(1);
}

process.stdout.write(data);
