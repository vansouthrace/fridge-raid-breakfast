// Fridge Raid Breakfast: The $5 Student Recipe Contest
// Writes a 10-minute, high-protein, one-pan student breakfast recipe
// (catchy name, ingredients with amounts, numbered steps, protein per
// serving) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Raid-Ready Beans & Eggs on Cheesy Toast — 10 minutes, one pan, ~36g protein.
Ingredients (1 serving): 2 eggs, 1/2 tin (200g) baked beans, 30g grated cheddar, 2 slices bread, 1 tsp butter, salt, pepper, hot sauce (optional).
1. Melt the butter in a pan over medium heat; put the bread in the toaster.
2. Crack in the eggs and scramble gently for 60 seconds until just set, then push to one side.
3. Pour in the beans and heat for 2 minutes, stirring, until bubbling.
4. Top the toast with beans, then eggs, then cheddar; season and add hot sauce.
5. Eat straight away — washing up is one pan and a fork.
Protein: ~36g per serving (eggs 12g, beans 9g, cheddar 7g, bread 8g). Cost: under $2.`;

if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`Entry must be 1-1000 characters, got ${entry.length}.`);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
// A complete recipe needs a name, an ingredient list, numbered steps
// and a protein figure — check each part is present before writing.
if (!entry.includes("Ingredients")) {
  throw new Error("Entry must include an ingredient list.");
}
const steps = entry.split("\n").filter((line) => /^\d+\./.test(line));
if (steps.length < 3) {
  throw new Error(`Entry must include numbered steps, got ${steps.length}.`);
}
if (!/protein/i.test(entry)) {
  throw new Error("Entry must state the protein per serving.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`Wrote entry (${entry.length} chars).`);
