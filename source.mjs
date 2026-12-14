// Readable run-length encoder for Node 22.
// Input format: the first line is T, followed by T uppercase strings.
// Output format: one encoded line per input string, e.g. AAABBC -> 3A2B1C.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, extname, join } from "node:path";

// Collapse each maximal run of the same character into "<count><char>".
function encodeRunLength(text) {
  let encoded = "";
  let runCharacter = "";
  let runLength = 0;
  for (const character of text) {
    if (character === runCharacter) {
      runLength += 1;
    } else {
      if (runLength > 0) encoded += `${runLength}${runCharacter}`;
      runCharacter = character;
      runLength = 1;
    }
  }
  if (runLength > 0) encoded += `${runLength}${runCharacter}`;
  return encoded;
}

// The task provides exactly one file under /input; fail loudly if it is absent
// rather than crashing later with an unclear path error.
const inputDirectory = "/input";
const outputDirectory = "/output";
const [inputFileName] = readdirSync(inputDirectory).sort();
if (!inputFileName) throw new Error(`No input file found in ${inputDirectory}`);
const inputText = readFileSync(join(inputDirectory, inputFileName), "utf8");

// Split into lines, tolerating CRLF endings and a trailing newline.
const lines = inputText.split(/\r?\n/);
const testCaseCount = Number.parseInt(lines[0], 10) || 0;
const sourceStrings = lines.slice(1, 1 + testCaseCount);

// Encode every requested string, preserving their original order.
const encodedLines = sourceStrings.map((line) => encodeRunLength(line.trim()));

// Write to /output using the same base name with an .out extension.
const outputFileName = `${basename(inputFileName, extname(inputFileName))}.out`;
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, outputFileName), `${encodedLines.join("\n")}\n`);
