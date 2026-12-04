import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6
 * Fridge Raid Breakfast: The $5 Student Recipe Contest.
 * Gate: /output/entry.txt, UTF-8, one complete recipe under ~1000 characters.
 */
const entry: string = [
  "Fridge Raid Scramble: the 10-minute egg-and-oat power plate",
  "Serves 1 - about 31 g protein - about $1.80.",
  "You need: 2 eggs, 40 g rolled oats, 3 tbsp plain yogurt, 1 tbsp any oil,",
  "50 g frozen spinach or peas, salt, pepper, chilli flakes.",
  "1. Heat the oil in a small non-stick pan over medium. Tip in the oats and the",
  "frozen veg, stir two minutes, until the oats smell nutty and the pan is hot.",
  "2. Beat the eggs with a pinch of salt and pour them over the oats. Stir slowly",
  "for about 90 seconds, until the eggs are just set and still glossy.",
  "3. Slide it onto a plate, spoon the yogurt across the top in a thick line,",
  "then grind over pepper and shake on chilli flakes.",
  "4. Eat it hot. The pan rinses clean in 20 seconds.",
  "Why it works: the oats drink the egg, so the plate tastes creamy with no cream",
  "in it, and the fat and protein hold a student through a 10 a.m. lecture.",
].join("\n");

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
