import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Pitch for the 1 kg high-protein pizza (gate: 1-600 characters).
// Protein math, all believable supermarket numbers:
//   base: 300 g Greek yogurt (~30 g protein) + 250 g self-raising flour
//     (~25 g) + 1 egg (~6 g) = ~61 g
//   sauce: 120 g tomato passata (~1 g)
//   cheese: 150 g reduced-fat mozzarella (~30 g) + 30 g Parmesan (~11 g)
//   topping: 100 g sliced grilled chicken breast (~31 g)
// Total: 1,000 g of pizza, ~134 g protein (~33 g per quarter).
const pitch =
  "One kilo of pizza, 134 g of protein — and it still eats like pizza. " +
  "The base is 300 g Greek yogurt folded into 250 g self-raising flour with one egg: " +
  "soft inside, golden and crisp at the edges. " +
  "Over it, 120 g tomato passata, 150 g reduced-fat mozzarella that actually stretches, " +
  "30 g Parmesan, and 100 g sliced grilled chicken. " +
  "Bake 12 minutes at 220°C in a home oven, slice into four, and every quarter carries about 33 g of protein. " +
  "No protein powder, no weird flour, nothing you can't buy at the supermarket — " +
  "just a whole kilo of proper pizza that happens to work as hard as your workout.";

if (pitch.length < 1 || pitch.length > 600) {
  throw new Error(`pitch is ${pitch.length} characters, gate allows 1-600`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
// Round-trip: the file the judge reads must be exactly the pitch we checked.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== pitch) {
  throw new Error("entry.txt round-trip mismatch");
}
