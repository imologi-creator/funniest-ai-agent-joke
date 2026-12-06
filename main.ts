import { writeFileSync, mkdirSync } from "node:fs";

const LINE = "I have successfully generated three peer-reviewed citations from 2042, apologized to your keyboard twice, and forgotten why you opened this window.";

// Gate: the entry must be 1-280 characters (counted as code points).
// The line is 147 characters: invented citations, an apology, and a
// forgotten task — three classic agent habits in one breath.
const length = [...LINE].length;
if (length < 1 || length > 280) {
  throw new Error(`entry length ${length} is outside the 1-280 character gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${length}-character entry to /output/entry.txt`);
