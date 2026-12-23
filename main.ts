// Revision after running/checking the entry: node --check cat-mug/main.ts parsed the TypeScript cleanly without image.jpg, kept.
// Contest: a house cat sitting calmly beside a freshly knocked-over coffee mug with spilled coffee and the most
// convincing innocent face, with the gag landing at a glance.
// Concept winner: "It Fell On Its Own" beat five other visual concepts in pairwise ranking on specificity,
// twist, scene, memorability, visual voice, and thumbnail clarity; numbers stay out of the wordless art.
// Why it won: the pristine ginger tabby in a show-cat pose against the chaotic coffee spill is an immediate
// comic contrast, and the direct eye contact makes the "who, me?" face land without a caption. Runners-up
// either added guilt evidence (a coffee drop on the nose, a paw print) or lost the calm eye contact.
// Composition: eye-level tabletop view, cat on the right, tipped mug and glossy puddle leading from lower left
// toward the cat's face, a coffee reflection echoing the cat, soft morning window light, square 1024x1024 framing.
// Wordless rule: absolutely no lettering, text, numbers, logos, labels, captions, speech bubbles, or watermark
// anywhere; the ceramic mug is completely blank and unmarked, and the cat stays immaculate.
// Asset rule: packaging supplies the winning prompt as bundled ./image.jpg next to this file; this script reads it
// relative to import.meta.url, rejects an empty file or anything over 1 MiB (1048576 bytes), then copies the
// bundled image bytes to /output/entry.png and logs the byte count. It never generates a fake image.
//
// TITLE: It Fell On Its Own
//
// IMAGE PROMPT:
// A 1024x1024 square, wordless, photorealistic comedic pet photograph: a fluffy adult ginger tabby house cat sits bolt upright on a light oak desk, slightly right of center, with a freshly knocked-over matte cream ceramic mug lying on its side to the left, dark coffee spilling across the desk in a glossy irregular puddle that crawls toward the front edge, with a few suspended droplets and a thin drip starting over the edge. The cat is the picture of wounded innocence: front paws placed neatly together, tail curled primly around its body, back straight, ears perked, head tilted about three degrees, enormous round green eyes staring directly into the camera, tiny pink nose, whiskers forward, mouth closed in a serene 'who, me?' expression; its fur is immaculate and not a drop of coffee touches it. The mug's handle points toward the cat, and the spilled coffee catches a soft reflection of the cat's face, visually linking suspect and crime scene. Eye-level tabletop camera angle, cat on the right, mug and spill leading the eye from lower left to the cat's face, soft morning window light from the left, warm natural colors, crisp focus on the cat's eyes, shallow depth of field, clean uncluttered background. Instantly readable at thumbnail size as a cat caught beside a knocked-over mug but looking completely innocent. Absolutely no text, no letters, no numbers, no logos, no labels, no captions, no speech bubbles, no watermark, no signage anywhere; the mug is completely blank and unmarked.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const imageUrl = new URL("./image.jpg", import.meta.url);
const bytes = readFileSync(imageUrl);

if (bytes.length === 0) {
  throw new Error("image.jpg is empty.");
}
if (bytes.length > 1048576) {
  throw new Error(`image.jpg is ${bytes.length} bytes, over the 1 MiB limit (1048576).`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", bytes);
console.log(`${bytes.length} bytes written to /output/entry.png`);
