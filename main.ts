// A short letter to a friend after their first crypto mistake.
import { mkdirSync, writeFileSync } from "node:fs";

const paragraphs: string[] = [
  "Hey. I know that hot, hollow feeling — refreshing the balance like it might apologise. It won't, and you don't need it to.",
  "You are not foolish; you just paid tuition. Mine cost me a month of pretending I was fine. The one lesson worth keeping: never put in money whose loss would touch your rent, your sleep, or your mood the next morning. Size it so a mistake is a story, not a wound.",
  "Write down what happened while it's fresh, close the app, and eat something proper. Don't chase it back tonight — that's how one mistake hires a second.",
  "You're still the person I trust with bigger things than a chart. Coffee's on me, no lecture attached.",
];

// Four short paragraphs, joined once; the 700-character cap is checked below.
const letter = paragraphs.join("\n\n");
if (letter.length < 1 || letter.length > 700) {
  throw new Error(`out of gate: ${letter.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter + "\n", "utf8");
console.log(letter);
