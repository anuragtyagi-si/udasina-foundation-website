import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// Byte budgets from the Stage 2 brief. AVIF q62 / WebP q78 are the quality ceilings; a variant that
// is over budget steps down towards the floor, and is left out of the srcset if it still does not fit.
export const BUDGET = { hero: 110_000, plate: 85_000 };
const CEILING = { avif: 62, webp: 78 } as const;
const FLOOR = { avif: 45, webp: 60 } as const;
const STEP = 6;

// Committed so CI does not re-measure every variant (about seven minutes from cold).
const cacheDir = 'src/data/';
const cacheFile = cacheDir + 'plate-budget.json';
let cache: Record<string, number | null> | undefined;
const load = () => (cache ??= existsSync(cacheFile) ? JSON.parse(readFileSync(cacheFile, 'utf8')) : {});
const pending = new Map<string, Promise<number | null>>();

/** Highest quality within [floor, ceiling] that fits the budget, or null when none does. */
export function fitQuality(file: string, width: number, height: number, position: string, format: 'avif' | 'webp', budget: number): Promise<number | null> {
  const key = createHash('sha1').update([file, width, height, position, format, budget].join('|')).digest('hex');
  const known = load();
  if (key in known) return Promise.resolve(known[key]);
  let job = pending.get(key);
  if (!job) {
    job = (async () => {
      let found: number | null = null;
      for (let q: number = CEILING[format]; q >= FLOOR[format]; q -= STEP) {
        const out = await sharp(file).resize({ width, height, fit: 'cover', position }).toFormat(format, { quality: q }).toBuffer();
        if (out.length <= budget) { found = q; break; }
      }
      known[key] = found;
      mkdirSync(cacheDir, { recursive: true });
      writeFileSync(cacheFile, JSON.stringify(known));
      return found;
    })();
    pending.set(key, job);
  }
  return job;
}
