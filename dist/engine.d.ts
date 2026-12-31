/**
 * On-device makeup: find the face, read the skin tone, and paint each product onto the photo.
 *
 * Everything here runs in the browser. The face is located by MediaPipe's Face Landmarker (478
 * points, loaded from the CDN the first time it is needed), and every product is a colour laid over the original pixels through a soft mask
 * built from those points. Nothing is redrawn, so the face underneath is the visitor's own: the
 * shape of the lips, eyes and nose cannot change except where a product says so (fuller lips, up to
 * 7%, is the one deliberate exception).
 *
 * Landmarks are kept normalised (0..1) so one detection serves the small preview and the full-size
 * download alike.
 */
export type Pt = {
    x: number;
    y: number;
};
/** Load the landmarker once per page. A failure is not cached, so a second try can succeed. */
export declare function loadLandmarker(): Promise<any>;
export type Detection = {
    ok: true;
    points: Pt[];
} | {
    ok: false;
    reason: 'none' | 'several' | 'small';
};
type Img = CanvasImageSource & {
    width: number;
    height: number;
};
/**
 * Find the face to make up.
 *
 * Several faces is not a refusal: in a scene the person the photo is of is the largest face, and
 * the rest are passers-by. Only two faces of about the same size are ambiguous enough to refuse.
 */
export declare function detectFace(image: Img): Promise<Detection>;
/** Ten tones from very light to very deep. Foundation, concealer and contour are derived from these. */
export declare const SKIN_TONES: {
    name: string;
    hex: string;
}[];
type RGB = [number, number, number];
export declare function hexToRgb(hex: string): RGB;
export declare function rgbToHex([r, g, b]: RGB): string;
/** Linear blend of two colours, t from 0 (a) to 1 (b). */
export declare function mix(a: string, b: string, t: number): string;
/**
 * Read the skin from the photo and pick the nearest of the ten tones.
 *
 * Each sample is the median of a small patch rather than one pixel, so a freckle, a pore or a
 * reflection does not decide the tone, and the brightest and darkest samples are dropped before
 * averaging, because one cheek is usually in more light than the other.
 */
export declare function detectSkinTone(image: CanvasImageSource & {
    width: number;
    height: number;
}, points: Pt[]): {
    index: number;
    measured: string;
};
/** The complexion shades that follow the chosen skin tone. */
export declare function toneShades(toneHex: string): {
    foundation: string;
    concealer: string;
    contour: string;
    bronzer: string;
    highlighter: string;
    tan: string;
};
export type LipMode = 'none' | 'tint' | 'bold';
export type Coverage = 'sheer' | 'light' | 'medium';
export type Look = {
    tone: number;
    lips: {
        mode: LipMode;
        color: string;
        liner: boolean;
        gloss: boolean;
        plump: number;
        strength: number;
    };
    eyes: {
        on: boolean;
        color: string;
        crease: boolean;
        wing: boolean;
        lashLine: boolean;
        oneEye: boolean;
        strength: number;
    };
    lashes: {
        on: boolean;
        mascara: string;
        liner: boolean;
        falseLashes: boolean;
        brows: boolean;
        brow: string;
        strength: number;
    };
    skin: {
        on: boolean;
        coverage: Coverage;
        underEye: boolean;
        blemishes: boolean;
        strength: number;
    };
    sculpt: {
        on: boolean;
        contour: boolean;
        bronzer: boolean;
        highlighter: boolean;
        strength: number;
    };
    glow: {
        on: boolean;
        blush: string;
        healthyGlow: boolean;
        tan: boolean;
        strength: number;
    };
};
export declare function defaultLook(tone: number, naturalLip: string): Look;
/** Lip shades on offer. Not tied to skin tone, so there are more than ten. */
export declare const LIP_SHADES: string[];
export declare const EYE_SHADES: string[];
export declare const BLUSH_SHADES: string[];
export declare const MASCARA_SHADES: string[];
export declare const BROW_SHADES: string[];
/** Read the visitor's own lip colour, so the sheer tint starts close to it. */
export declare function detectLipColor(image: CanvasImageSource & {
    width: number;
    height: number;
}, points: Pt[]): string;
/**
 * Paint a look onto a canvas that already holds the photo at its working size.
 *
 * @param out     canvas holding the original photo, drawn at width × height
 * @param points  normalised landmarks from {@link detectFace}
 */
export declare function renderLook(out: HTMLCanvasElement, points: Pt[], look: Look): void;
/**
 * Draw `other` (another picture of the same face, e.g. the AI version) onto a canvas framed like
 * the original, by matching the centres of the two eyes. The AI may return a different crop or
 * size; without this the two halves of a before/after slider do not line up.
 */
export declare function alignTo(original: Pt[], width: number, height: number, other: CanvasImageSource & {
    width: number;
    height: number;
}, under?: CanvasImageSource): Promise<HTMLCanvasElement | null>;
export {};
