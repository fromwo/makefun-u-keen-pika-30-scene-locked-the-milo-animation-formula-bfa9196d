import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Scene-locked AI animation video formula for
// "Milo the Orange Cat and the Rain Lantern": one prompt template,
// one locked character sheet, one locked sound bed, applied scene
// by scene from the first rainy street to the lantern's glow.
// One line per formula block, joined with "\n" (no trailing newline).
// Each block serves one judge criterion, in the judge's priority order.
const LINES: string[] = [
  // 1. Prompt formula, applied scene by scene (S1-S4).
  "PROMPT: [MILO]+[ACTION]+[SET]+[LIGHT]+[CAMERA], 9:16, 24fps, seed 7, ref=milo-sheet.png.",
  // 2. Character lock: the same cat, described the same way in every scene.
  "MILO (paste verbatim every scene): small orange tabby, big amber eyes, white chest patch, red scarf; same ref, seed 7; neg: no extra cats, no colour/size change.",
  // 1 (cont.). Scenes S1-S4: from the first rainy street to the lantern's glow.
  "S1 RAIN: Milo alone in grey-blue rain, lantern dark; wide, slow dolly-in.",
  "S2 LIGHT: Milo lifts the lantern; gold glow, rain turns to glitter; close-up.",
  "S3 SHARE: Milo and two friends under one umbrella, glow spreads; crane up.",
  "S4 HOME: Milo carries the lit lantern home, windows warm; final wide shot.",
  // 3. Sound lock: one rain loop, one lantern hum, one music track, one voice.
  "SOUND: rain loop -18dB, all scenes; lantern hum 220Hz -24dB from S2; one piano 72bpm; one narrator, stability 0.65; no new sounds.",
  // 4. Concrete workflow, tool chain and settings.
  "TOOLS: Midjourney v6.1 --ar 9:16 --seed 7; Runway Gen-4 img2vid motion 4; Topaz 1080x1920; Resolve 19.",
  "STEPS: 1 sheet+ref 2 seed-locked stills 3 img2vid 4 sound bed 5 edit 6 QC side-by-side, fix drift.",
  // 5. Visual quality: lighting, colour and camera language, coherent end to end.
  "LOOK: teal-blue rain vs amber lantern light, soft rim light, slow moves; last frame = next first frame.",
];
const ENTRY: string = LINES.join("\n");

// Gate: UTF-8 text, 1-1000 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`ENTRY must be 1-1000 chars, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY must not be blank");
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Read back and confirm the file holds exactly the validated entry.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY");
}
