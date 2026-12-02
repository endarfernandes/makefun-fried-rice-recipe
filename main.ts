// The Seriously Upgraded Fried Rice Recipe
// Writes the complete recipe to /output/entry.txt (UTF-8, 1-1000 chars).
// Deterministic: fixed text, no network, no randomness, no timestamps.
// Concept: tamarind-palm-sugar glaze + toasted coconut (serundeng) +
// crispy shallot fried rice. No miso / brown butter / chilli crisp /
// salted egg — a genuinely different flavour idea from plain rice.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Tamarind & Toasted-Coconut Fried Rice.
Sauce, mixed first: kecap manis 1 tbsp, tamarind paste 1 tsp, fish sauce 1 tsp, palm sugar 1 tsp, chilli ½ tsp.
Base: 2 cups day-old rice; 150 g diced chicken thigh; ½ cup peas, ½ cup grated carrot; 2 eggs; 3 garlic cloves, 2 shallots, 1 spring onion, 1 tsp grated ginger.
1. Smoking-hot wok, oil shimmering; fry aromatics 30 sec on high.
2. Add chicken; sear 3 min on high until browned.
3. Push aside; ribbon eggs 45 sec on medium-high, set aside.
4. Rice in one layer; press, leave undisturbed 2 min on high — smoky char.
5. Splash sauce at the wok edge; toss 1 min on high until glossy.
6. Return peas, carrot, egg; toss 1 min on high. Off heat, fold in 2 tbsp serundeng, crispy shallots.
Variations: 1) Vegetarian — smoked tofu + a third egg. 2) Breakfast — crispy fried egg + pickled chilli.
Tips: 1) Cold day-old rice, grains separated. 2) Wok smoking hot; don't stir 2 min — char is smoke. 3) Splash sauce at the edge, never over the rice.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
