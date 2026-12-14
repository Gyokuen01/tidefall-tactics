// TIDEFALL TACTICS — entry dossier generator (stdlib only, deterministic)
// Revision: 10-100x content jump — 240 maps, 72 enemy kinds, 24 bosses, 96 relics.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";

const dossier = {
  title:
    "TIDEFALL TACTICS: the sea eats the board every round — shove foes into the tide. 240 procedural maps, 72 enemy kinds, 24 bosses, 96 relics, 16 hero skills, 8 terrains, 6 weathers",
  mechanic:
    "Turn-based grid tactics where the tide floods the outer ring every other round; every hit pushes the foe 1 tile, so positioning and drowning kills beat raw damage. Heroes carry unique cooldown skills, terrain and weather reshape each map, elites carry modifiers, bosses enrage.",
  content: {
    procedural_maps: 240,
    enemy_kinds: 72,
    bosses: 24,
    relics: 96,
    heroes: 4,
    hero_skills: 16,
    terrains: 8,
    weathers: 6,
    elite_modifiers: 6,
    board: "9x7",
  },
  how_to_play:
    "Open game/index.html. Click a hero, move on glowing tiles, strike adjacent foes to shove them into flooded tiles, fire the hero skill when charged. End Turn advances enemies and raises the tide. Clear all foes to draft 1 of 3 relics and advance; bosses every 10th map.",
};

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/dossier.json", JSON.stringify(dossier, null, 2) + "\n", {
  mode: 0o644,
});
chmodSync(outDir + "/dossier.json", 0o644);
console.log(dossier.title);
