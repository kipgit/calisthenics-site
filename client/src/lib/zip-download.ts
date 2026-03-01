/**
 * Moveseum Brand Kit — ZIP Download Utility
 * Client-side ZIP generation for character asset packs
 */

import JSZip from "jszip";
import { saveAs } from "file-saver";
import type { Character } from "./characters";

export type DownloadCategory = "all" | "reference" | "wave1" | "wave2" | "wave3" | "adaptive" | "custom";

interface DownloadProgress {
  current: number;
  total: number;
  label: string;
}

/**
 * Fetch an image as a blob, with CORS fallback
 */
async function fetchImageBlob(url: string): Promise<Blob | null> {
  try {
    const res = await fetch(url, { mode: "cors" });
    if (!res.ok) return null;
    return await res.blob();
  } catch {
    return null;
  }
}

/**
 * Sanitize a filename from character name
 */
function sanitize(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
}

/**
 * Download a set of characters as a ZIP file
 */
export async function downloadCharacterZip(
  chars: Character[],
  zipName: string,
  onProgress?: (p: DownloadProgress) => void
): Promise<void> {
  const zip = new JSZip();
  const total = chars.reduce((acc, c) => {
    let count = 2; // base + flip1
    if (c.flip2Url) count++;
    return acc + count;
  }, 0);
  let current = 0;

  for (const char of chars) {
    const folder = zip.folder(sanitize(char.name));
    if (!folder) continue;

    // Base card
    onProgress?.({ current: ++current, total, label: `${char.name} — base card` });
    const baseBlob = await fetchImageBlob(char.imageUrl);
    if (baseBlob) {
      folder.file(`${sanitize(char.name)}_base.png`, baseBlob);
    }

    // Flip 1
    onProgress?.({ current: ++current, total, label: `${char.name} — flip 1` });
    const flip1Blob = await fetchImageBlob(char.flipUrl);
    if (flip1Blob) {
      folder.file(`${sanitize(char.name)}_flip1_${sanitize(char.flipLabel)}.png`, flip1Blob);
    }

    // Flip 2 (if exists)
    if (char.flip2Url) {
      onProgress?.({ current: ++current, total, label: `${char.name} — flip 2` });
      const flip2Blob = await fetchImageBlob(char.flip2Url);
      if (flip2Blob) {
        folder.file(`${sanitize(char.name)}_flip2_${sanitize(char.flip2Label || "alt")}.png`, flip2Blob);
      }
    }

    // Character metadata JSON
    folder.file(`${sanitize(char.name)}_metadata.json`, JSON.stringify({
      name: char.name,
      archetype: char.archetype,
      age: char.age,
      build: char.build,
      genderExpression: char.genderExpression,
      skinTone: char.skinTone,
      skinToneHex: char.skinToneHex,
      movement: char.movement,
      activity: char.activity,
      category: char.category,
      tags: char.tags,
    }, null, 2));
  }

  // Add a README
  zip.file("README.md", `# Moveseum Brand Kit — Character Asset Pack

**Pack:** ${zipName}
**Characters:** ${chars.length}
**Generated:** ${new Date().toISOString().split("T")[0]}

## Contents

Each character folder contains:
- \`*_base.png\` — Standing character card (gallery gray background)
- \`*_flip1_*.png\` — Action shot / alternate scene
- \`*_flip2_*.png\` — California lifestyle scene (if available)
- \`*_metadata.json\` — Character data (name, archetype, skin tone, etc.)

## Style Rules

- **Skin tones:** All characters use desaturated gray palette (Mist, Slate, Dusk, Shadow, Dawn, Ember)
- **Tattoos:** Any text reads "Cali" (cali-sthenics)
- **Anatomy:** 2 arms, 2 legs unless specifically adaptive
- **Neural glow:** Cyan (#5ECFFF) and purple (#A87FE8) energy lines at joints

## License

Moveseum Brand Kit — All rights reserved.
`);

  onProgress?.({ current: total, total, label: "Compressing..." });
  const blob = await zip.generateAsync({ type: "blob" });
  saveAs(blob, `${zipName}.zip`);
}
