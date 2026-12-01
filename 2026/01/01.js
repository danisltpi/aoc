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
  .sort(([, a], [, b]) => a - b);

const mostCommonNumber = sortedVals.reverse().map(([a, b]) => parseInt(a));

const product1 =
  mostCommonNumber[0] * mostCommonNumber[1] * mostCommonNumber[2];
console.log({ part1: product1 });

// part2
// product of least often appearing id
const leastCommon = sortedVals.reverse().map(([a, b]) => parseInt(a));
const product2 = leastCommon[0] * leastCommon[1] * leastCommon[2];

console.log({ part2: product2 });
