# BUILD REPORT — The Seriously Upgraded Fried Rice Recipe

- Slug: `u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e`
- Built: 3 Dec 2026 ~00:52 WIB, one session, from ENGINE15-BRIEF.md + ENGINE14-RESEARCH.md + fresh kit (RULES.txt, competition.yaml; kit has no skill.md — `skills: []`).
- Concept (per brief, unchanged): tamarind–palm-sugar glaze + toasted coconut (serundeng) + crispy shallot fried rice. Saturated miso / brown-butter / chilli-crisp / salted-egg cluster avoided; no house anchor text copied (recipe written from scratch).

## Files

- `main.ts` — deterministic program, writes recipe to `/output/entry.txt`.
- `README.md` — make.fun badges + run instructions.
- `LICENSE` — MIT (OSI-approved).

## Verification (run 3 Dec 2026 ~00:52 WIB)

- Run 1: exit 0; run 2: exit 0; `sha256` identical across both runs:
  `73341e803d155457595c80351e7cdeb342f202c311190a50c65c4b5b0c79f739`
- `wc -m /output/entry.txt` = **990**; true Unicode character count (Python `len()`) = **979**; byte count = **990** (3× `½`, 4× `—`). Both character measures are ≤ 1000, inside the 950–990 target band.
- Components present: sauce with exact amounts (kecap manis 1 tbsp, tamarind paste 1 tsp, fish sauce 1 tsp, palm sugar 1 tsp, chilli ½ tsp); protein 150 g diced chicken thigh (one protein only); veg ½ cup peas + ½ cup carrot; egg 2; aromatics 3 garlic cloves, 2 shallots, 1 spring onion, 1 tsp grated ginger.
- Steps: 6 numbered steps, each with heat + time (30 sec high; 3 min high; 45 sec medium-high; 2 min high undisturbed; 1 min high; 1 min high).
- Variations: exactly 2 (vegetarian smoked tofu; breakfast crispy fried egg + pickled chilli).
- Tips: exactly 3 (separate — cold day-old rice, grains separated; smoky — wok smoking hot, don't stir 2 min, char is smoke; never soggy — sauce in small splashes at the edge, never over the rice).
- Saturated-cluster words (miso / brown butter / chilli crisp / salted egg): none found.
- Optional judge-address clause from the brief was dropped: the full recipe did not fit under 1000 chars with it intact; the distinct angle is carried by the recipe itself (tamarind, serundeng, crispy shallots).

## Not done (parent's steps)

- No commit, no push, no bundle, no submit performed.
- No git commands run in the entry dir.

## ENGINE 18 REVISION (parent, 00:57 WIB 3 Des 2026)
- Critic (E16, independent): Creative Gate PASS conditional on one-word fix — raw diced carrot in a 60-second final toss is a technique error (needs 3–4 min); fix: "grated carrot".
- Applied: Base line `½ cup carrot` → `½ cup grated carrot` (step 6 "carrot" refers back to the same grated carrot; adding "grated" there too would push bytes to 1004 — not applied).
- Re-verified by parent: two runs exit 0, sha256 identical `67198245b6f663b48a7ff62d5143fb7f4409293822dc3ea4d493b5e3173c23b1`, 986 true chars / 997 bytes / 801 non-whitespace — all ≤1000. Matches critic's verified numbers exactly.
- Secondary critic notes (oil amount, chilli flakes, shallot/spring-onion placement) NOT applied: E18 applies only the critic's specified revision; entry already PASS-conditional on the carrot fix.
