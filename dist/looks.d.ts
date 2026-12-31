import type { Look } from './engine.js';
/**
 * The ready-made looks from cmein.com/makeup, quietest (Everyday) to heaviest (Red carpet).
 *
 * Each one starts from the person's own defaults, so skin tone and lip match stay theirs:
 * `LOOK_PRESETS[i].make(defaultLook(tone, naturalLip))`.
 */
export declare const LOOK_PRESETS: {
    name: string;
    note: string;
    make: (b: Look) => Look;
}[];
