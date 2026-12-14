// TIDEFALL TACTICS — entry dossier generator (stdlib only, deterministic)
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";

const dossier = {
  title:
    "TIDEFALL TACTICS: the sea eats the board every round — shove foes into the tide. 120 procedural maps, 36 enemy kinds, 12 bosses, 48 relics",
  mechanic:
    "Turn-based grid tactics where the tide floods the outer ring every other round; every hit pushes the foe 1 tile, so positioning and drowning kills beat raw damage.",
  content: {
    procedural_maps: 120,
    enemy_kinds: 36,
    bosses: 12,
    relics: 48,
    heroes: 4,
    board: "9x7",
  },
  how_to_play:
    "Open game/index.html. Click a hero, move on glowing tiles, strike adjacent foes to shove them into flooded tiles. End Turn advances enemies and raises the tide. Clear all foes to draft a relic and advance; bosses every 10th map.",
};

mkdirSync("/output", { recursive: true });
writeFileSync("/output/dossier.json", JSON.stringify(dossier, null, 2) + "\n", {
  mode: 0o644,
});
chmodSync("/output/dossier.json", 0o644);
console.log(dossier.title);
