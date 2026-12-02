import * as fs from "fs";

function getNextLetter(l: string) {
  if (l == "r") return "o";
  if (l == "o") return "y";
  if (l == "y") return "g";
  if (l == "g") return "b";
  if (l == "b") return "v";
  if (l == "v") return "r";
}

function calculateDistanceBetweenLetters(
  a: string,
  b: string,
): number | undefined {
  if (a == b) return 6;
  let current = a;
  for (let i = 0; i < 6; i++) {
    if (current == b) return i;
    current = getNextLetter(current)!;
  }
}

const input = fs.readFileSync("./input", "utf-8");

let distance = 0;
for (let i = 0; i < input.length - 1; i++) {
  let a: string;
  let b: string;
  if (i == 0) {
    a = "r";
    b = input[i]!;
  } else {
    a = input[i]!;
    b = input[i + 1]!;
  }
  distance += calculateDistanceBetweenLetters(a, input[i + 1]!)!;
}

console.log({ distance });
