// part 1
// identify the three most common id in a list
import * as fs from "fs";
const input = fs.readFileSync("./input", "utf-8").split("\n");
const counts = new Map();
input.forEach((n) => {
  if (counts.has(n)) {
    counts.set(n, counts.get(n) + 1);
  } else {
    counts.set(n, 1);
  }
});
const sortedVals = counts
  .entries()
  .toArray()
  .sort(([, a], [, b]) => a - b)
  .reverse()
  .map(([a, b]) => parseInt(a));

const product = sortedVals[0] * sortedVals[1] * sortedVals[2];
console.log(product);
