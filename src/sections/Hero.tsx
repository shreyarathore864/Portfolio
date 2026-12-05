import * as React from "react"
import "./Hero.css"
import { HERO_SLIDES, HERO_TONES } from "../data/hero"

/**
 * MIN — Portfolio hero (ported from the Framer code component, no Framer runtime)
 *
 * The whole poster is ONE SVG scene with ONE coordinate system:
 *   - desktop / landscape: viewBox 1200 x 675  (16:9)
 *   - portrait / square  : viewBox 600 x (600 / aspect)
 * The root fills its Framer frame (width/height 100%), the SVG fills the root,
 * and every letter, rule, label, the character and the stamp are positioned in
 * that same coordinate space — so nothing depends on font metrics, viewport
 * media queries or percentage boxes any more.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 675
 */

// ─────────────────────────────────────────────────────────────────────────────
// #region glyphs — monoline condensed capitals (from the original reference)
// Centre-line paths stroked with square caps: every letter fills its
// [0,w] x [0,h] box exactly at any stroke weight.
// ─────────────────────────────────────────────────────────────────────────────
const WIDE: Record<string, number> = {
    A: 1.04,
    M: 1.3,
    N: 1.04,
    Q: 1.02,
    V: 1.04,
    W: 1.44,
    X: 1.02,
}

function glyphWidth(ch: string, w: number, s: number): number {
    if (ch === "I") return s
    if (ch === " ") return w * 0.5
    return w * (WIDE[ch] ?? 1)
}

function glyphPath(ch: string, w: number, h: number, s: number): string {
    const i = s / 2
    const x0 = i
    const x1 = w - i
    const y0 = i
    const y1 = h - i
    const xm = w / 2
    const ym = h / 2
    const bw = x1 - x0
    const bh = y1 - y0
    const r = bw / 2
    const c = Math.min(bw * 0.62, bh / 4)
    const q = (...parts: (string | number)[]) =>
        parts
            .map((p) =>
                typeof p === "number" ? String(Math.round(p * 10) / 10) : p
            )
            .join(" ")
    const arc = (rad: number, sweep: 0 | 1, x: number, y: number) =>
        q("A", rad, rad, 0, 0, sweep, x, y)
    const stadium =
        q("M", x0, y0 + r) +
        arc(r, 1, x1, y0 + r) +
        q("L", x1, y1 - r) +
        arc(r, 1, x0, y1 - r) +
        "Z"
    const open =
        q("M", x1, y0 + r) +
        arc(r, 0, x0, y0 + r) +
        q("L", x0, y1 - r) +
        arc(r, 0, x1, y1 - r)
    const bowl = (yb: number) => {
        const k = Math.min(c, (yb - y0) / 2)
        return (
            q("M", x0, y1, "L", x0, y0, "L", x1 - k, y0) +
            arc(k, 1, x1, y0 + k) +
            q("L", x1, yb - k) +
            arc(k, 1, x1 - k, yb) +
            q("L", x0, yb)
        )
    }
    switch (ch) {
        case "A": {
            const ay = y0 + bh * 0.64
            const t = (y1 - ay) / bh
            return q(
                "M",
                x0,
                y1,
                "L",
                xm,
                y0,
                "L",
                x1,
                y1,
                "M",
                x0 + (xm - x0) * t,
                ay,
                "L",
                x1 - (x1 - xm) * t,
                ay
            )
        }
        case "B": {
            const yb = y0 + bh * 0.47
            const xt = x1 - s * 0.4
            const ct = Math.min(c, (yb - y0) / 2, xt - x0)
            const cb = Math.min(c, (y1 - yb) / 2, bw)
            return (
                q("M", x0, yb, "L", xt - ct, yb) +
                arc(ct, 0, xt, yb - ct) +
                q("L", xt, y0 + ct) +
                arc(ct, 0, xt - ct, y0) +
                q("L", x0, y0, "L", x0, y1, "L", x1 - cb, y1) +
                arc(cb, 0, x1, y1 - cb) +
                q("L", x1, yb + cb) +
                arc(cb, 0, x1 - cb, yb) +
                q("L", x0, yb)
            )
        }
        case "C":
            return open
        case "D": {
            const k = Math.min(bw * 0.75, bh / 2)
            return (
                q("M", x0, y0, "L", x1 - k, y0) +
                arc(k, 1, x1, y0 + k) +
                q("L", x1, y1 - k) +
                arc(k, 1, x1 - k, y1) +
                q("L", x0, y1) +
                "Z"
            )
        }
        case "E":
            return q(
                "M",
                x1,
                y0,
                "L",
                x0,
                y0,
                "L",
                x0,
                y1,
                "L",
                x1,
                y1,
                "M",
                x0,
                ym,
                "L",
                x1 - bw * 0.12,
                ym
            )
        case "F":
            return q(
                "M",
                x1,
                y0,
                "L",
                x0,
                y0,
                "L",
                x0,
                y1,
                "M",
                x0,
                ym - bh * 0.02,
                "L",
                x1 - bw * 0.12,
                ym - bh * 0.02
            )
        case "G":
            return open + q("L", x1, ym + bh * 0.04, "L", xm, ym + bh * 0.04)
        case "H":
            return q(
                "M",
                x0,
                y0,
                "L",
                x0,
                y1,
                "M",
                x1,
                y0,
                "L",
                x1,
                y1,
                "M",
                x0,
                ym,
                "L",
                x1,
                ym
            )
        case "I":
            return q("M", xm, y0, "L", xm, y1)
        case "J":
            return (
                q("M", x1, y0, "L", x1, y1 - r) +
                arc(r, 1, x0, y1 - r) +
                q("L", x0, y1 - r - bh * 0.06)
            )
        case "K":
            return q(
                "M",
                x0,
                y0,
                "L",
                x0,
                y1,
                "M",
                x1,
                y0,
                "L",
                x0,
                y0 + bh * 0.62,
                "M",
                x0 + bw * 0.28,
                y0 + bh * 0.47,
                "L",
                x1,
                y1
            )
        case "L":
            return q("M", x0, y0, "L", x0, y1, "L", x1, y1)
        case "M":
            return q(
                "M",
                x0,
                y1,
                "L",
                x0,
                y0,
                "L",
                xm,
                y0 + bh * 0.55,
                "L",
                x1,
                y0,
                "L",
                x1,
                y1
            )
        case "N":
            return q("M", x0, y1, "L", x0, y0, "L", x1, y1, "L", x1, y0)
        case "O":
            return stadium
        case "P":
            return bowl(y0 + bh * 0.52)
        case "Q":
            return (
                stadium +
                q(
                    "M",
                    xm + bw * 0.1,
                    y1 - bh * 0.16,
                    "L",
                    x1 + s * 0.2,
                    y1 + s * 0.3
                )
            )
        case "R":
            return (
                bowl(y0 + bh * 0.5) +
                q("M", x0 + bw * 0.42, y0 + bh * 0.5, "L", x1, y1)
            )
        case "S":
            return (
                q("M", x1, y0 + r) +
                arc(r, 0, x0, y0 + r) +
                q("C", x0, ym - bh * 0.02, x1, ym + bh * 0.02, x1, y1 - r) +
                arc(r, 1, x0, y1 - r)
            )
        case "T":
            return q("M", x0, y0, "L", x1, y0, "M", xm, y0, "L", xm, y1)
        case "U":
            return (
                q("M", x0, y0, "L", x0, y1 - r) +
                arc(r, 0, x1, y1 - r) +
                q("L", x1, y0)
            )
        case "V":
            return q("M", x0, y0, "L", xm, y1, "L", x1, y0)
        case "W": {
            const k = bw * 0.24
            return q(
                "M",
                x0,
                y0,
                "L",
                x0 + k,
                y1,
                "L",
                xm,
                y0 + bh * 0.3,
                "L",
                x1 - k,
                y1,
                "L",
                x1,
                y0
            )
        }
        case "X":
            return q("M", x0, y0, "L", x1, y1, "M", x1, y0, "L", x0, y1)
        case "Y":
            return q(
                "M",
                x0,
                y0,
                "L",
                xm,
                ym - bh * 0.04,
                "L",
                x1,
                y0,
                "M",
                xm,
                ym - bh * 0.04,
                "L",
                xm,
                y1
            )
        case "Z":
            return q("M", x0, y0, "L", x1, y0, "L", x0, y1, "L", x1, y1)
        default:
            return ""
    }
}
// #endregion glyphs

// ─────────────────────────────────────────────────────────────────────────────
// #region layout — all numbers are "poster units", measured from the reference
// Origin (0,0) = top-left of the top row of letters.
//   P [O] RT
//   F [O] LIO
// ─────────────────────────────────────────────────────────────────────────────
const LH = 148 // letter height
const ROWGAP = 14
const LW = 82 // base letter width
const LS = 18 // letter stroke
const LGAP = 12 // gap between letters in a row
const GW = 148 // giant letter width
const GS = 32 // giant letter stroke
const GGAP = 7 // gap between left block and giant letter
const GIANT_Y = -3
const CHAR_GAP = 331 // desktop gap between the giant letter and the right block
const CHAR_GAP_COMPACT = 272

const TOP_RULE_Y = -31
const EXTENT_TOP = -77
const EXTENT_BELOW = 232 // poster units from the end of the letter stack to the bottom of the tagline
const MAX_STRETCH = 1.8
const LABEL_FS = 32
const RULE_PAD = 50

// Fractions of the supplied character PNG (1024 x 1536 reference): where her
// head top, crop line, body centre and raised hand sit. Used so that the image
// is placed by landmarks, whatever its pixel size.
const IMG_HEAD = 0.0163
const IMG_CUT = 0.5208
const IMG_CX = 0.493
const IMG_HAND_X = 0.664
const IMG_HAND_Y = 0.153
const IMG_BODY_L = 0.234
const IMG_BODY_W = 0.518
const VISIBLE_H = 404 // poster units between head top and crop line

type Cell = {
    ch: string
    x: number
    y: number
    w: number
    h: number
    s: number
    row: number
    giant: boolean
}

const cleanRow = (s: string) =>
    (s || "")
        .toUpperCase()
        .replace(/[^A-Z ]/g, "")
        .trim()

function rowWidth(str: string): number {
    let t = 0
    ;[...str].forEach((ch, i) => {
        t += glyphWidth(ch, LW, LS) + (i ? LGAP : 0)
    })
    return t
}

function buildLayout(
    tl: string,
    bl: string,
    giant: string,
    tr: string,
    br: string,
    compact: boolean,
    lh: number = LH
) {
    const l = [cleanRow(tl), cleanRow(bl)]
    const r = [cleanRow(tr), cleanRow(br)]
    const g = cleanRow(giant).replace(/ /g, "").slice(0, 1) || "O"
    const lw = Math.max(rowWidth(l[0]), rowWidth(l[1]))
    const rw = Math.max(rowWidth(r[0]), rowWidth(r[1]))
    const cg = compact ? CHAR_GAP_COMPACT : CHAR_GAP
    const cells: Cell[] = []
    const place = (str: string, x0: number, row: number) => {
        let x = x0
        for (const ch of str) {
            const w = glyphWidth(ch, LW, LS)
            if (ch !== " ")
                cells.push({
                    ch,
                    x,
                    y: row * (lh + ROWGAP),
                    w,
                    h: lh,
                    s: LS,
                    row,
                    giant: false,
                })
            x += w + LGAP
        }
    }
    // left rows hug the giant letter (right-aligned)
    l.forEach((row, i) => place(row, lw - rowWidth(row), i))
    const gx = lw + (lw ? GGAP : 0)
    const gw = g === "I" ? GS : GW * (WIDE[g] ?? 1)
    const gapStart = gx + gw
    const rx = gapStart + cg
    r.forEach((row, i) => place(row, rx, i))
    cells.push({
        ch: g,
        x: gx,
        y: GIANT_Y,
        w: gw,
        h: lh * 2 + ROWGAP + 6,
        s: GS,
        row: 0,
        giant: true,
    })
    return { cells, total: rx + rw, gapCenter: gapStart + cg / 2, cg }
}
// #endregion layout

// ─────────────────────────────────────────────────────────────────────────────
// helpers
// ─────────────────────────────────────────────────────────────────────────────
const AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const DEFAULT_FONT = `"Patrick Hand","Nunito","Comic Sans MS",cursive`

const useIsoLayoutEffect =
    typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

function toRgb(input: string): [number, number, number] {
    const fallback: [number, number, number] = [247, 244, 238]
    if (!input) return fallback
    const s = input.trim()
    if (s[0] === "#") {
        let h = s.slice(1)
        if (h.length === 3 || h.length === 4)
            h = h
                .split("")
                .map((x) => x + x)
                .join("")
        if (h.length >= 6) {
            const n = parseInt(h.slice(0, 6), 16)
            if (!Number.isNaN(n))
                return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
        }
        return fallback
    }
    const m = s.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i)
    if (m) return [Number(m[1]), Number(m[2]), Number(m[3])]
    return fallback
}

const noiseUri = (freq: number, octaves: number, opacity: number) =>
    "data:image/svg+xml," +
    encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='${octaves}' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(#n)' opacity='${opacity}'/></svg>`
    )

// Pre-rendered crayon speckle (paper-coloured holes), drawn once as an image so
// pointer-parallax never forces a live SVG filter to recompute.
const speckleUri = (rgb: [number, number, number], amount: number) => {
    const [r, g, b] = rgb.map((v) => (v / 255).toFixed(3))
    const bias = (1.15 + amount * 0.55).toFixed(2)
    return (
        "data:image/svg+xml," +
        encodeURIComponent(
            `<svg xmlns='http://www.w3.org/2000/svg' width='1024' height='448'><filter id='s' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' seed='7'/><feColorMatrix type='matrix' values='0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} -6 0 0 0 ${bias}'/></filter><rect width='100%' height='100%' filter='url(#s)'/></svg>`
        )
    )
}

// intro timeline (ms) — the CSS below carries the same beats
const WAVE_AT = 3000
const READY_AT = 3700
const WAVE_MS = 1500
const BUBBLE_MS = 2600

// ─────────────────────────────────────────────────────────────────────────────
// picture analysis — silhouette (so any cut-out sits correctly) + colour palette
// ─────────────────────────────────────────────────────────────────────────────
type Cand = { h: number; s: number; w: number; dark?: boolean }
type Info = {
    ratio: number
    x0: number
    y0: number
    x1: number
    y1: number
    cands: Cand[]
}
type Rgb = [number, number, number]

const rgb2hsv = (r: number, g: number, b: number): Rgb => {
    r /= 255
    g /= 255
    b /= 255
    const mx = Math.max(r, g, b)
    const mn = Math.min(r, g, b)
    const d = mx - mn
    let h = 0
    if (d)
        h =
            mx === r
                ? (g - b) / d + (g < b ? 6 : 0)
                : mx === g
                  ? (b - r) / d + 2
                  : (r - g) / d + 4
    return [h * 60, mx ? d / mx : 0, mx]
}
const hsl2hex = (h: number, s: number, l: number) => {
    h = ((h % 360) + 360) % 360
    const a = s * Math.min(l, 1 - l)
    const f = (n: number) => {
        const k = (n + h / 30) % 12
        return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))
    }
    const x = (v: number) =>
        Math.round(v * 255)
            .toString(16)
            .padStart(2, "0")
    return "#" + x(f(0)) + x(f(8)) + x(f(4))
}
const lin = (v: number) => {
    v /= 255
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
}
const relLum = ([r, g, b]: Rgb) =>
    0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
const contrastOf = (a: Rgb, b: Rgb) => {
    const la = relLum(a)
    const lb = relLum(b)
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}
const toLab = ([r, g, b]: Rgb): Rgb => {
    const R = lin(r)
    const G = lin(g)
    const B = lin(b)
    const X = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047
    const Y = R * 0.2126 + G * 0.7152 + B * 0.0722
    const Z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883
    const f = (t: number) =>
        t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116
    return [116 * f(Y) - 16, 500 * (f(X) - f(Y)), 200 * (f(Y) - f(Z))]
}
const labDist = (a: Rgb, b: Rgb) =>
    Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])

// make a sampled colour usable as ink on the paper: vivid enough, dark enough to read
function tuneColour(
    h: number,
    s: number,
    l: number,
    dark: boolean | undefined,
    paper: Rgb
) {
    const S = dark ? clamp(s, 0.3, 0.6) : clamp(s, 0.55, 0.88)
    let L = l
    let hex = hsl2hex(h, S, L)
    for (let i = 0; i < 16 && contrastOf(toRgb(hex), paper) < 3.6; i++) {
        L -= 0.02
        hex = hsl2hex(h, S, L)
    }
    return hex
}

// one colour per picture, taken from that picture, and never repeating another picture's colour
function pickColors(
    infos: (Info | null)[],
    fixed: (string | undefined)[],
    fallback: string[],
    paper: string
): string[] {
    const pr = toRgb(paper)
    const labs: Rgb[] = []
    const out: string[] = []
    const take = (hex: string) => {
        out.push(hex)
        labs.push(toLab(toRgb(hex)))
    }
    infos.forEach((info, i) => {
        if (fixed[i]) {
            take(fixed[i] as string)
            return
        }
        const cands = info ? info.cands : []
        if (!cands.length) {
            take(fallback[i % Math.max(1, fallback.length)] || "#e5262c")
            return
        }
        let best = ""
        let bestScore = -1e9
        cands.forEach((c, rank) => {
            const Ls = c.dark ? [0.2, 0.27, 0.34] : [0.34, 0.42, 0.5]
            const base = c.dark ? 0.27 : 0.42
            for (const dh of [0, -14, 14, -28, 28]) {
                for (const L of Ls) {
                    const hex = tuneColour(c.h + dh, c.s, L, c.dark, pr)
                    const lab = toLab(toRgb(hex))
                    const md = labs.length
                        ? Math.min(...labs.map((q) => labDist(q, lab)))
                        : 45
                    const score =
                        Math.min(md, 45) -
                        0.35 * Math.abs(dh) -
                        5 * rank -
                        25 * Math.abs(L - base)
                    if (score > bestScore) {
                        bestScore = score
                        best = hex
                    }
                }
            }
        })
        take(best)
    })
    return out
}

const infoCache: Record<string, Promise<Info | null>> = {}
function analyse(src: string): Promise<Info | null> {
    if (!infoCache[src]) {
        infoCache[src] = new Promise((resolve) => {
            if (typeof window === "undefined") return resolve(null)
            const run = (cors: boolean) => {
                const im = new window.Image()
                if (cors) im.crossOrigin = "anonymous"
                im.onload = () => {
                    const nw = im.naturalWidth
                    const nh = im.naturalHeight
                    if (!nw || !nh) return resolve(null)
                    const info: Info = {
                        ratio: nw / nh,
                        x0: 0,
                        y0: 0,
                        x1: 1,
                        y1: 1,
                        cands: [],
                    }
                    if (!cors) return resolve(info)
                    try {
                        const w = Math.min(200, nw)
                        const h = Math.max(1, Math.round((w * nh) / nw))
                        const cv = document.createElement("canvas")
                        cv.width = w
                        cv.height = h
                        const cx = cv.getContext("2d", {
                            willReadFrequently: true,
                        }) as CanvasRenderingContext2D | null
                        if (cx) {
                            cx.drawImage(im, 0, 0, w, h)
                            const d = cx.getImageData(0, 0, w, h).data
                            const rows = new Array(h).fill(0)
                            const cols = new Array(w).fill(0)
                            const bins = Array.from({ length: 30 }, () => ({
                                w: 0,
                                r: 0,
                                g: 0,
                                b: 0,
                            }))
                            const dk = { n: 0, r: 0, g: 0, b: 0 }
                            let solid = 0
                            for (let y = 0; y < h; y++) {
                                for (let x = 0; x < w; x++) {
                                    const i = (y * w + x) * 4
                                    const a = d[i + 3]
                                    if (a > 60) {
                                        rows[y]++
                                        cols[x]++
                                    }
                                    if (a <= 200) continue
                                    solid++
                                    const [hh, ss, vv] = rgb2hsv(
                                        d[i],
                                        d[i + 1],
                                        d[i + 2]
                                    )
                                    if (
                                        vv > 0.1 &&
                                        vv < 0.4 &&
                                        ss > 0.15 &&
                                        hh >= 5 &&
                                        hh <= 45
                                    ) {
                                        dk.n++
                                        dk.r += d[i]
                                        dk.g += d[i + 1]
                                        dk.b += d[i + 2]
                                    } else if (
                                        vv >= 0.32 &&
                                        ss >= 0.12 &&
                                        !(hh >= 10 && hh <= 45 && ss < 0.72)
                                    ) {
                                        const b = bins[Math.floor(hh / 12) % 30]
                                        const wt = ss * vv
                                        b.w += wt
                                        b.r += d[i] * wt
                                        b.g += d[i + 1] * wt
                                        b.b += d[i + 2] * wt
                                    }
                                }
                            }
                            const first = (arr: number[]) =>
                                arr.findIndex((v) => v >= 2)
                            const last = (arr: number[]) => {
                                for (let i = arr.length - 1; i >= 0; i--)
                                    if (arr[i] >= 2) return i
                                return -1
                            }
                            const fy = first(rows)
                            const ly = last(rows)
                            const fx = first(cols)
                            const lx = last(cols)
                            if (fy >= 0 && ly > fy && fx >= 0 && lx > fx) {
                                info.y0 = fy / h
                                info.y1 = (ly + 1) / h
                                info.x0 = fx / w
                                info.x1 = (lx + 1) / w
                            }
                            const sorted = bins
                                .map((b) => {
                                    const m: Rgb = b.w
                                        ? [b.r / b.w, b.g / b.w, b.b / b.w]
                                        : [0, 0, 0]
                                    const [hh, ss] = rgb2hsv(m[0], m[1], m[2])
                                    return { h: hh, s: ss, w: b.w }
                                })
                                .filter((b) => b.w > 0)
                                .sort((a, b) => b.w - a.w)
                            const top = sorted.length ? sorted[0].w : 0
                            for (const b of sorted) {
                                if (info.cands.length >= 3 || b.w < top * 0.04)
                                    break
                                const near = info.cands.some((c) => {
                                    const dh = Math.abs(
                                        ((c.h - b.h + 540) % 360) - 180
                                    )
                                    return dh < 36
                                })
                                if (!near)
                                    info.cands.push({ h: b.h, s: b.s, w: b.w })
                            }
                            if (solid && dk.n > solid * 0.06) {
                                const [hh] = rgb2hsv(
                                    dk.r / dk.n,
                                    dk.g / dk.n,
                                    dk.b / dk.n
                                )
                                info.cands.push({
                                    h: hh,
                                    s: 0.45,
                                    w: 0,
                                    dark: true,
                                })
                            }
                        }
                    } catch {
                        /* tainted canvas: keep ratio + defaults */
                    }
                    resolve(info)
                }
                im.onerror = () => (cors ? run(false) : resolve(null))
                im.src = src
            }
            run(true)
        })
    }
    return infoCache[src]
}

const REF_IMG_H = VISIBLE_H / (IMG_CUT - IMG_HEAD)

// Place a picture so its silhouette sits on the baseline. The supplied waving pose uses the
// calibrated landmarks above; every other cut-out is placed from its own measured silhouette.
function placeImg(
    info: Info | null,
    wave: boolean,
    visH: number,
    maxW: number,
    scale: number,
    cxBase: number,
    cut: number,
    shift: number
) {
    const ratio = info ? info.ratio : 2 / 3
    const x0 = info ? info.x0 : 0
    const x1 = info ? info.x1 : 1
    const y0 = info ? info.y0 : 0
    const y1 = info ? info.y1 : 1
    const top = wave ? IMG_HEAD : y0
    const bottom = wave ? IMG_CUT : y1
    const bw = wave ? IMG_BODY_W : x1 - x0
    const cxf = wave ? IMG_CX : (x0 + x1) / 2
    let h = visH / Math.max(0.05, bottom - top)
    h = Math.min(h, maxW / Math.max(0.05, bw * ratio))
    h *= scale
    const w = h * ratio
    const c = h / REF_IMG_H
    const cx = cxBase - shift * c
    const over = wave ? 0 : 10 // cut-outs end slightly below the baseline so their ragged edge is hidden
    const topY = cut - bottom * h + over
    return {
        h,
        w,
        c,
        cx,
        left: cx - cxf * w,
        top: topY,
        headTop: topY + top * h,
        bodyL: cx - cxf * w + (wave ? IMG_BODY_L : x0) * w,
        bodyW: bw * w,
    }
}

const NOTES = [
    "Hi There!!",
    "Cool Right?!",
    "Say Cheese",
    "I'm Shreya",
    "Design Enthusiast",
    "Leave Your Comments!",
]
// split a comment into short lines so long text grows the bubble instead of shrinking
function wrapLines(t: string, max: number): string[] {
    const words = t.trim().split(/\s+/).filter(Boolean)
    const out: string[] = []
    let line = ""
    for (const w of words) {
        if (line && (line + " " + w).length > max) {
            out.push(line)
            line = w
        } else line = line ? line + " " + w : w
    }
    if (line) out.push(line)
    return out.length ? out : [""]
}
const shuffle = <T,>(a: T[]): T[] => {
    const r = a.slice()
    for (let i = r.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[r[i], r[j]] = [r[j], r[i]]
    }
    return r
}

type Burst = {
    id: number
    x: number
    y: number
    bits: { ch: string; dx: number; dy: number; rot: number; ink: boolean }[]
}

// ─────────────────────────────────────────────────────────────────────────────
// props
// ─────────────────────────────────────────────────────────────────────────────
type Props = {
    character?: string
    characters?: ({ image?: string; accent?: string; note?: string } | string)[]
    autoColors?: boolean
    comments?: string[]
    mainWaves?: boolean
    pressText?: string
    name?: string
    year?: string
    leftRole?: string
    rightRole?: string
    tagline?: string
    greeting?: string
    signature?: string
    monogram?: string
    themes?: string[]
    title?: string
    lettersTopLeft?: string
    lettersBottomLeft?: string
    giantLetter?: string
    lettersTopRight?: string
    lettersBottomRight?: string
    accent?: string
    paper?: string
    ink?: string
    tagColor?: string
    font?: { fontFamily?: string }
    labelWeight?: number
    characterScale?: number
    characterX?: number
    characterY?: number
    grain?: number
    speckle?: number
    intro?: boolean
    parallax?: boolean
    bubbleAlwaysOn?: boolean
    dPoster?: number
    tPoster?: number
    mPoster?: number
    dTop?: number
    tTop?: number
    mTop?: number
    dLabel?: number
    tLabel?: number
    mLabel?: number
    dBubble?: number
    tBubble?: number
    mBubble?: number
    dTag?: number
    tTag?: number
    mTag?: number
    /** ms each picture stays before the next one shows by itself (0 = only changes on click) */
    autoPlay?: number
    /** after a visitor presses the stamp, auto-play waits this long (ms) so they can look */
    autoPlayHold?: number
    style?: React.CSSProperties
}

function MinPortfolioHeroInner(props: Props) {
    const {
        character = HERO_SLIDES[0].src,
        characters = HERO_SLIDES.slice(1).map((x) => ({ image: x.src, accent: x.tone, note: x.note })),
        autoColors = true,
        comments = HERO_SLIDES.map((x) => x.note),
        mainWaves = true,
        pressText = "Press me!",
        autoPlay = 0,
        autoPlayHold = 6000,
        name = "Shreya Rathore",
        year = "2026",
        leftRole = "UI & UX",
        rightRole = "DESIGNER",
        tagline = "A little detail. A different feeling.",
        greeting = "HI THERE!",
        signature = "Shreya Rathore",
        monogram = "SR",
        themes = HERO_TONES,
        title = "Portfolio",
        lettersTopLeft = "P",
        lettersBottomLeft = "F",
        giantLetter = "O",
        lettersTopRight = "RT",
        lettersBottomRight = "LIO",
        accent = HERO_SLIDES[0].tone,
        paper = "#f7f4ee",
        ink = "#141414",
        tagColor = "var(--muted-foreground)",
        font,
        labelWeight = 400,
        characterScale = 1,
        characterX = 4,
        characterY = 0,
        grain = 0,
        speckle = 0.5,
        intro = true,
        parallax = true,
        bubbleAlwaysOn = false,
        dPoster = 1.24,
        tPoster = 0.97,
        mPoster = 0.99,
        dTop = 152,
        tTop = 108,
        mTop = 38,
        dLabel = 0,
        tLabel = 0,
        mLabel = 0,
        dBubble = 0,
        tBubble = 0,
        mBubble = 0,
        dTag = 0,
        tTag = 0,
        mTag = 0,
        style,
    } = props
    // desktop >= 1024px wide frame, tablet 600-1023, mobile < 600 (the frame's own width)
    const bpOf = (w: number) => (w >= 1024 ? 0 : w >= 600 ? 1 : 2)
    const pick = (d: number, t: number, m: number) => [d, t, m][bpOf(frameW)]
    const navFor = (w: number) => Math.max(0, [dTop, tTop, mTop][bpOf(w)])

    const uidRef = React.useRef("")
    if (!uidRef.current) uidRef.current = Math.random().toString(36).slice(2, 8)
    const uid = uidRef.current
    const rootRef = React.useRef<HTMLDivElement>(null)
    const nameRef = React.useRef<SVGTextElement>(null)
    const yearRef = React.useRef<SVGTextElement>(null)
    const leftRef = React.useRef<SVGTextElement>(null)
    const rightRef = React.useRef<SVGTextElement>(null)
    const greetRef = React.useRef<SVGTextElement>(null)
    const timers = React.useRef<number[]>([])
    const bubbleTimer = React.useRef<number>(0)
    const frame = React.useRef(0)
    const lastRoll = React.useRef<number[]>([])
    const burstId = React.useRef(0)
    const wavingRef = React.useRef(false)

    const [box, setBox] = React.useState({ w: 1200, h: 675 })
    const [frameW, setFrameW] = React.useState(1200)
    const [autoH, setAutoH] = React.useState(false)
    const [themeIdx, setThemeIdx] = React.useState(0)
    const [spin, setSpin] = React.useState(0)
    const [slideIdx, setSlideIdx] = React.useState(0)
    const [swapKey, setSwapKey] = React.useState(0)
    const [pressOn, setPressOn] = React.useState(false)
    const pressedRef = React.useRef(false)
    const [infos, setInfos] = React.useState<Record<string, Info | null>>({})
    const curRef = React.useRef(0)
    const [reduced, setReduced] = React.useState(false)
    const [run, setRun] = React.useState(0)
    const [ready, setReady] = React.useState(!intro)
    const [waving, setWaving] = React.useState(false)
    const [bubbleOn, setBubbleOn] = React.useState(false)
    const [rolls, setRolls] = React.useState<number[]>([])
    const [bursts, setBursts] = React.useState<Burst[]>([])
    const [tw, setTw] = React.useState({
        name: 0,
        year: 0,
        left: 0,
        right: 0,
        greet: 0,
    })

    const later = React.useCallback((fn: () => void, ms: number) => {
        const id = window.setTimeout(() => {
            timers.current = timers.current.filter((t) => t !== id)
            fn()
        }, ms)
        timers.current.push(id)
        return id
    }, [])

    // ── measure the real frame (one source of truth for layout) ──────────────
    useIsoLayoutEffect(() => {
        const el = rootRef.current
        if (!el) return
        const read = () => {
            const rr = el.getBoundingClientRect()
            const off = navFor(el.offsetWidth || rr.width)
            setFrameW(el.offsetWidth || rr.width)
            const r = { width: rr.width, height: Math.max(0, rr.height - off) }
            // Framer frame with "auto" height collapses to 0 -> fall back to 16:9
            setAutoH(r.width > 0 && r.height < 40)
            if (r.width > 0) {
                const h = r.height >= 40 ? r.height : (r.width * 9) / 16
                setBox((b) =>
                    Math.abs(b.w - r.width) < 0.5 && Math.abs(b.h - h) < 0.5
                        ? b
                        : { w: r.width, h }
                )
            }
        }
        read()
        if (typeof ResizeObserver === "undefined") {
            window.addEventListener("resize", read)
            return () => window.removeEventListener("resize", read)
        }
        const ro = new ResizeObserver(read)
        ro.observe(el)
        return () => ro.disconnect()
    }, [dTop, tTop, mTop])

    // ── reduced motion ───────────────────────────────────────────────────────
    React.useEffect(() => {
        if (typeof window === "undefined" || !window.matchMedia) return
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
        const sync = () => setReduced(mq.matches)
        sync()
        mq.addEventListener?.("change", sync)
        return () => mq.removeEventListener?.("change", sync)
    }, [])

    // ── global cleanup ───────────────────────────────────────────────────────
    React.useEffect(() => {
        return () => {
            timers.current.forEach((t) => window.clearTimeout(t))
            timers.current = []
            window.clearTimeout(bubbleTimer.current)
            cancelAnimationFrame(frame.current)
        }
    }, [])

    // ── derived layout ───────────────────────────────────────────────────────
    const aspect = clamp(autoH ? 16 / 9 : box.w / box.h, 0.2, 6)
    const compact = aspect < 1.1
    const vw = compact ? 600 : 1200
    const vh = vw / aspect // viewBox always matches the real frame -> no letterboxing

    // 1) base layout gives the poster width; fit it to the frame (width AND height)
    const base = React.useMemo(
        () =>
            buildLayout(
                lettersTopLeft,
                lettersBottomLeft,
                giantLetter,
                lettersTopRight,
                lettersBottomRight,
                compact
            ),
        [
            lettersTopLeft,
            lettersBottomLeft,
            giantLetter,
            lettersTopRight,
            lettersBottomRight,
            compact,
        ]
    )
    const kW = compact
        ? Math.min(1.1, (vw - 44) / base.total)
        : Math.min(1, (vw * 0.9) / base.total)
    const kH = (vh * 0.9) / (2 * LH + ROWGAP + EXTENT_BELOW - EXTENT_TOP)
    // the size setting can enlarge the poster, but never past the frame's edges
    const kMaxW = compact ? (vw - 56) / base.total : (vw * 0.94) / base.total
    const k = Math.min(
        Math.min(kW, kH) * clamp(pick(dPoster, tPoster, mPoster), 0.4, 1.6),
        kMaxW
    )

    // 2) tall frames: stretch the letters vertically so the poster fills the height
    const wanted = (vh * 0.86) / k - EXTENT_BELOW + EXTENT_TOP - ROWGAP
    const stretch =
        Math.round(
            clamp(wanted / (2 * LH), 1, compact ? MAX_STRETCH : 1.3) * 50
        ) / 50
    const lh = LH * stretch
    const H2 = 2 * lh + ROWGAP // height of the letter stack
    const BOTTOM_RULE_Y = H2 + 43
    const CUT_Y = H2 + 17 // the character is cropped here (the "baseline" she rises from)
    const STAMP_Y = H2 + 107

    const L = React.useMemo(
        () =>
            buildLayout(
                lettersTopLeft,
                lettersBottomLeft,
                giantLetter,
                lettersTopRight,
                lettersBottomRight,
                compact,
                lh
            ),
        [
            lettersTopLeft,
            lettersBottomLeft,
            giantLetter,
            lettersTopRight,
            lettersBottomRight,
            compact,
            lh,
        ]
    )
    const letters = L.cells.map((c) => c.ch).join("") || "ABC"

    // 3) readable minimum sizes: small text is enlarged so it never drops below a legible pixel size
    const u = Math.max(0.05, box.w / vw) // screen px per viewBox unit
    const pxU = u * k // screen px per poster unit
    const pLabel = pick(dLabel, tLabel, mLabel) // on-screen px set in the panel, 0 = automatic
    const pBubble = pick(dBubble, tBubble, mBubble)
    const pTag = pick(dTag, tTag, mTag)
    const labelFs =
        pLabel > 0
            ? clamp(pLabel / pxU, 4, 120)
            : Math.round(clamp(11.5 / pxU, LABEL_FS, 46) * 2) / 2
    const bubFs =
        pBubble > 0
            ? clamp(pBubble / pxU, 4, 120)
            : Math.round(clamp(10.5 / pxU, 19, 30) * 2) / 2
    const ss = clamp(46 / (68 * pxU), 1, 1.7) // stamp scale
    const tagFs = Math.min(
        pTag > 0 ? clamp(pTag / pxU, 4, 120) : clamp(10.5 / pxU, 14, 34),
        (L.total * 0.98) / Math.max(8, tagline.length * 0.52)
    )
    const tagY = 40 * ss + 16 + tagFs * 0.85
    const extra = Math.max(0, tagY + tagFs * 0.4 - 50) + 8
    const extentH = H2 + EXTENT_BELOW - EXTENT_TOP + Math.max(0, extra - 40)
    const tx = (vw - L.total * k) / 2
    const ty = (vh - extentH * k) / 2 - EXTENT_TOP * k

    // ── pictures: the main character + any extra pictures, each with its own colour ──
    const charKey = JSON.stringify(characters || [])
    const slides = React.useMemo(() => {
        const list: {
            src: string
            accent?: string
            note?: string
            wave: boolean
        }[] = []
        if (character) list.push({ src: character, wave: mainWaves })
        ;(Array.isArray(characters) ? characters : []).forEach((it) => {
            const src = typeof it === "string" ? it : it && it.image
            const acc = typeof it === "string" ? undefined : it && it.accent
            const note = typeof it === "string" ? undefined : it && it.note
            if (src)
                list.push({
                    src,
                    accent: acc || undefined,
                    note: note || undefined,
                    wave: false,
                })
        })
        return list
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [character, charKey, mainWaves])
    const multi = slides.length >= 2
    const si = slides.length ? Math.min(slideIdx, slides.length - 1) : 0
    const cur = slides[si]
    const curSrc = cur ? cur.src : ""
    const info = (curSrc && infos[curSrc]) || null
    const wv = Boolean(cur && cur.wave)
    const srcKey = slides.map((x) => x.src).join("|")
    React.useEffect(() => {
        let dead = false
        slides.forEach((sl) => {
            analyse(sl.src).then((r) => {
                if (!dead)
                    setInfos((p) =>
                        p[sl.src] === r ? p : { ...p, [sl.src]: r }
                    )
            })
        })
        return () => {
            dead = true
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [srcKey])
    React.useEffect(() => {
        curRef.current = si
    }, [si])
    const fallbackKey = JSON.stringify([accent, themes])
    const slideColors = React.useMemo(
        () =>
            pickColors(
                slides.map((sl) => infos[sl.src] || null),
                slides.map(
                    (sl, i) =>
                        sl.accent || (i === 0 && sl.wave ? accent : undefined)
                ),
                [
                    accent,
                    ...(Array.isArray(themes) ? themes : []).filter(
                        (x) => typeof x === "string" && x
                    ),
                ],
                paper
            ),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [slides, infos, fallbackKey, paper]
    )

    // character geometry — placed from the silhouette of the current picture
    const pl = placeImg(
        info,
        wv,
        VISIBLE_H,
        L.cg * 0.92,
        clamp(characterScale, 0.4, 1.6),
        L.gapCenter + characterX,
        CUT_Y + characterY,
        wv ? 14 : 0
    )
    const c = pl.c
    const charCX = pl.cx
    const imgH = pl.h
    const imgW = pl.w
    const imgLeft = pl.left
    const imgTop = pl.top
    const handX = imgLeft + IMG_HAND_X * imgW
    const handY = imgTop + IMG_HAND_Y * imgH
    const bodyL = pl.bodyL
    const bodyW = pl.bodyW
    const headTop = pl.headTop

    // text widths (measured from the real rendered text, with an estimate fallback)
    const estimate = (t: string, fs: number) => t.length * fs * 0.68
    const nameW = tw.name || estimate(name, labelFs)
    const yearW = tw.year || estimate(year, labelFs)
    const leftW = tw.left || estimate(leftRole, labelFs)
    const rightW = tw.right || estimate(rightRole, labelFs)
    // each picture speaks in its own voice; the waving one says hello, the others pick from this pool
    // comment N belongs to picture N: 1st = Character, then More pictures in the order listed
    const listed = Array.isArray(comments) ? comments : []
    const typed = typeof listed[si] === "string" ? listed[si].trim() : ""
    const sayRaw =
        (cur && cur.note) ||
        typed ||
        (si === 0 && wv ? greeting : NOTES[si % NOTES.length])
    const dGreet = sayRaw
        ? sayRaw.charAt(0).toUpperCase() +
          (si === 0 && wv && !typed && !(cur && cur.note)
              ? sayRaw.slice(1).toLowerCase()
              : sayRaw.slice(1))
        : ""
    const gLines = wrapLines(dGreet, 12)
    const gLong = Math.max(...gLines.map((l) => l.length), 4)
    const dBs = bubFs / 19
    const dFs = 26 * dBs
    const dRx = Math.max(66 * dBs, gLong * dFs * 0.3 + 24 * dBs)
    const dRy = Math.max(31 * dBs, gLines.length * dFs * 0.62 + 6 * dBs)
    const dCx = charCX + (wv ? 62 * c : bodyW * 0.34) + 30 * dBs + dRx
    const dCy = headTop + 20 + (dRy - 31 * dBs) * 0.9
    const dBub = bubbleGeom(dCx, dCy, dRx, dRy, "left", dBs)

    // ───────── mobile (portrait) layout: a single-line PORTFOLIO with the character below ─────────
    const mobile = aspect < 0.9
    const mS = clamp(vh / 1065, 0.72, 1.3)
    const mWordH = 124 * mS
    const mWordTop = 0.1873 * vh
    const mWord = React.useMemo(() => {
        const str = cleanRow(
            lettersTopLeft +
                giantLetter +
                lettersTopRight +
                lettersBottomLeft +
                giantLetter +
                lettersBottomRight
        ).replace(/ /g, "")
        const sr = 0.34
        const gp = 0.1
        let c1 = 0
        ;[...str].forEach((ch, i) => {
            c1 += glyphWidth(ch, 1, sr) + (i ? gp : 0)
        })
        const W = Math.min(465 / Math.max(0.5, c1), mWordH * 0.62)
        const total = W * c1
        let x = (600 - total) / 2
        const cells: Cell[] = []
        ;[...str].forEach((ch) => {
            const w = glyphWidth(ch, W, sr * W)
            cells.push({
                ch,
                x,
                y: 0,
                w,
                h: mWordH,
                s: sr * W,
                row: 0,
                giant: false,
            })
            x += w + gp * W
        })
        return { cells, left: (600 - total) / 2, right: (600 + total) / 2 }
    }, [
        lettersTopLeft,
        giantLetter,
        lettersTopRight,
        lettersBottomLeft,
        lettersBottomRight,
        mWordH,
    ])
    const mLabelFs =
        pLabel > 0 ? clamp(pLabel / u, 4, 120) : clamp(11.5 / u, 24, 32)
    const mRoleFs =
        pLabel > 0 ? clamp((pLabel * 0.9) / u, 4, 120) : clamp(10.5 / u, 19, 27)
    const mTagFs = Math.min(
        pTag > 0 ? clamp(pTag / u, 4, 120) : clamp(11 / u, 20, 30),
        (560 / Math.max(8, tagline.length)) * 1.9
    )
    const mCut = 0.802 * vh
    const mCX = 308 + characterX
    const plM = placeImg(
        info,
        wv,
        0.385 * vh,
        300,
        clamp(characterScale, 0.5, 1.5),
        mCX,
        mCut + characterY,
        0
    )
    const mImgH = plM.h
    const mImgW = plM.w
    const mImgLeft = plM.left
    const mImgTop = plM.top
    const mHeadTop = plM.headTop
    const mHandX = mImgLeft + IMG_HAND_X * mImgW
    const mHandY = mImgTop + IMG_HAND_Y * mImgH
    const mBodyL = plM.bodyL
    const mBodyW = plM.bodyW
    const mBs =
        pBubble > 0
            ? Math.max(0.2, pBubble / (u * 31))
            : Math.max(1, 12.5 / (u * 30))
    const mBfs = 31 * mBs
    const mBrx = Math.max(80 * mBs, gLong * mBfs * 0.3 + 26 * mBs)
    const mBry = Math.max(42 * mBs, gLines.length * mBfs * 0.62 + 8 * mBs)
    // keep the tail tip well clear of the face: it stops short of the head's edge
    const mFace = mBodyW * (wv ? 0.32 : 0.42)
    const mWantX = Math.min(
        mCX -
            (wv
                ? Math.max(178 * mBs, mBrx + 30 * mBs + 110 * mBs)
                : mBodyW * 0.76 + mBrx + 44 * mBs),
        mCX - mFace - 26 * mBs - mBrx - 14 * mBs
    )
    const mBcx = Math.max(mBrx + 14, mWantX)
    // no room beside the head: lift the bubble above it so the face stays clear
    const mLift = mWantX < mBrx + 14 ? mBry * 1.05 : 0
    const mBcy = Math.max(
        mBry + 6,
        mHeadTop + 48 - (mBry - 42 * mBs) * 0.9 - mLift
    )
    const mGreet = dGreet
    const mTopY = 0.1047 * vh
    const mRoleY = 0.342 * vh
    const mTagY = 0.838 * vh
    const mSs = clamp(44 / (76 * u), 1, 1.6)
    const mPressFs =
        pTag > 0 ? clamp((pTag * 1.2) / u, 4, 120) : clamp(15 / u, 26, 38)
    const mBotY = Math.min(0.9066 * vh, vh - (40 * mSs + mPressFs * 1.45 + 10))
    const mBub = bubbleGeom(mBcx, mBcy, mBrx, mBry, "right", mBs, 0.62, 14)
    const mBubblePath = mBub.d

    // Patrick Hand is the brand label font: the canvas "Label font" control can no longer override it
    const fontFamily = DEFAULT_FONT
    useIsoLayoutEffect(() => {
        let dead = false
        const len = (r: React.RefObject<SVGTextElement>) => {
            try {
                if (!r.current) return 0
                const a = r.current.getComputedTextLength()
                let b = 0
                try {
                    b = r.current.getBBox().width
                } catch {
                    /* not rendered yet */
                }
                return Math.max(a, b)
            } catch {
                return 0
            }
        }
        const measure = () => {
            if (dead) return
            const n = {
                name: len(nameRef),
                year: len(yearRef),
                left: len(leftRef),
                right: len(rightRef),
                greet: len(greetRef),
            }
            setTw((p) =>
                Math.abs(p.name - n.name) +
                    Math.abs(p.year - n.year) +
                    Math.abs(p.left - n.left) +
                    Math.abs(p.right - n.right) +
                    Math.abs(p.greet - n.greet) <
                0.5
                    ? p
                    : n
            )
        }
        measure()
        const fonts = (
            typeof document !== "undefined"
                ? (document as any).fonts
                : undefined
        ) as { ready?: Promise<unknown> } | undefined
        fonts?.ready?.then(measure)
        const f2 = (
            typeof document !== "undefined"
                ? (document as any).fonts
                : undefined
        ) as any
        f2?.addEventListener?.("loadingdone", measure)
        const timers = [150, 500, 1200, 2500, 4500].map((ms) =>
            window.setTimeout(measure, ms)
        )
        return () => {
            dead = true
            timers.forEach((t) => window.clearTimeout(t))
            f2?.removeEventListener?.("loadingdone", measure)
        }
    }, [
        name,
        year,
        leftRole,
        rightRole,
        greeting,
        fontFamily,
        labelWeight,
        labelFs,
        bubFs,
        mobile,
        run,
    ])

    // ── motion ───────────────────────────────────────────────────────────────
    const playing = intro && !reduced

    const wave = React.useCallback(() => {
        setBubbleOn(true)
        window.clearTimeout(bubbleTimer.current)
        bubbleTimer.current = window.setTimeout(
            () => setBubbleOn(false),
            BUBBLE_MS
        )
        if (wavingRef.current) return
        wavingRef.current = true
        setWaving(true)
        later(() => {
            wavingRef.current = false
            setWaving(false)
        }, WAVE_MS)
    }, [later])

    React.useEffect(() => {
        if (!playing) {
            setReady(true)
            return
        }
        setReady(false)
        const a = later(wave, WAVE_AT)
        const b = later(() => setReady(true), READY_AT)
        return () => {
            window.clearTimeout(a)
            window.clearTimeout(b)
        }
    }, [run, playing, wave, later])

    const onMove = (e: React.PointerEvent) => {
        if (!parallax || reduced || e.pointerType === "touch") return
        const px = e.clientX
        const py = e.clientY
        cancelAnimationFrame(frame.current)
        frame.current = requestAnimationFrame(() => {
            const el = rootRef.current
            if (!el) return
            const r = el.getBoundingClientRect()
            el.style.setProperty(
                "--mx",
                (((px - r.left) / r.width) * 2 - 1).toFixed(3)
            )
            el.style.setProperty(
                "--my",
                (((py - r.top) / r.height) * 2 - 1).toFixed(3)
            )
        })
    }
    const onLeave = () => {
        const el = rootRef.current
        if (!el) return
        el.style.setProperty("--mx", "0")
        el.style.setProperty("--my", "0")
    }

    const onDown = (e: React.PointerEvent) => {
        if (reduced) return
        if ((e.target as Element).closest("[role='button'],.mph-cell")) return
        const r = rootRef.current?.getBoundingClientRect()
        if (!r) return
        const bits = Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2 + Math.random() * 0.5
            const d = 40 + Math.random() * 70
            return {
                ch: letters[(Math.random() * letters.length) | 0],
                dx: Math.cos(a) * d,
                dy: Math.sin(a) * d - 20,
                rot: (Math.random() - 0.5) * 240,
                ink: i % 3 === 0,
            }
        })
        const id = ++burstId.current
        setBursts((b) => [
            ...b.slice(-4),
            { id, x: e.clientX - r.left, y: e.clientY - r.top, bits },
        ])
        later(() => setBursts((b) => b.filter((q) => q.id !== id)), 1100)
    }

    const reroll = (i: number) => {
        if (!ready || reduced) return
        const now = performance.now()
        if (now - (lastRoll.current[i] ?? 0) < 800) return
        lastRoll.current[i] = now
        setRolls((r) => {
            const n = [...r]
            n[i] = (n[i] ?? 0) + 1
            return n
        })
    }

    const replay = () => {
        setRolls([])
        setBursts([])
        wavingRef.current = false
        setWaving(false)
        setBubbleOn(false)
        window.clearTimeout(bubbleTimer.current)
        if (playing) setRun((r) => r + 1)
        else wave()
    }

    const keyAct = (fn: () => void) => (e: React.KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            fn()
        }
    }

    // ── misc derived values ──────────────────────────────────────────────────
    const stage = !intro || reduced ? "off" : ready ? "done" : "on"
    const palette = [
        accent,
        ...(Array.isArray(themes) ? themes : []).filter(
            (x) => typeof x === "string" && x
        ),
    ]
    const activeAccent = multi
        ? (autoColors ? slideColors[si] : palette[si % palette.length]) ||
          accent
        : palette[themeIdx % palette.length] || accent
    const mono = (
        monogram ||
        (signature || name || "")
            .split(/\s+/)
            .map((w) => w[0] || "")
            .join("")
            .slice(0, 2)
    ).toUpperCase()
    // pressing the stamp: next picture (in order, looping back to the first) + its colour
    const lastChangeRef = React.useRef(0)
    const autoStepRef = React.useRef(false)
    const cycleTheme = () => {
        // a press by the visitor (not the auto-play) holds the picture for a while
        lastChangeRef.current = Date.now() + (autoStepRef.current ? 0 : autoPlayHold - autoPlay)
        pressedRef.current = true
        setPressOn(false)
        setSpin((n) => n + 1)
        if (!multi) {
            setThemeIdx((i) => (i + 1) % palette.length)
            return
        }
        const n = slides.length
        const now = Math.min(curRef.current, n - 1)
        // always the next picture in the list; after the last one it loops back to the first
        const next = (now + 1) % n
        curRef.current = next
        setSlideIdx(next)
        setSwapKey((k) => k + 1)
        later(wave, 420)
    }
    const cycleRef = React.useRef(cycleTheme)
    cycleRef.current = cycleTheme
    // auto-play: show the next picture on its own every `autoPlay` ms.
    // Waits for the intro to finish, keeps going while the visitor hovers,
    // pauses only when it's off screen or the tab is hidden,
    // and stays off for people who ask for reduced motion.
    React.useEffect(() => {
        if (!autoPlay || !multi || reduced || typeof window === "undefined")
            return
        const root = rootRef.current
        let inView = true
        let io: IntersectionObserver | undefined
        if (root && "IntersectionObserver" in window) {
            io = new IntersectionObserver(
                (en) => (inView = en[0].isIntersecting),
                { threshold: 0.4 }
            )
            io.observe(root)
        }
        let tick: number | undefined
        const start = window.setTimeout(
            () => {
                lastChangeRef.current = Date.now()
                // check often; move on once `autoPlay` ms have passed since the last change
                // (a visitor's press pushes that moment back by `autoPlayHold`)
                tick = window.setInterval(() => {
                    if (!inView || document.hidden) {
                        lastChangeRef.current = Date.now()
                        return
                    }
                    if (Date.now() - lastChangeRef.current >= autoPlay) {
                        autoStepRef.current = true
                        cycleRef.current()
                        autoStepRef.current = false
                        pressedRef.current = false
                    }
                }, 200)
            },
            intro ? 3000 : 0
        )
        return () => {
            window.clearTimeout(start)
            window.clearInterval(tick)
            io?.disconnect()
        }
    }, [autoPlay, multi, reduced, intro])
    // "Press me!" pops up once, tucks away, and returns every ~10s while the visitor is still on the hero
    React.useEffect(() => {
        if (!mobile || !pressText || reduced || typeof window === "undefined")
            return
        let inView = true
        let on: number | undefined
        let off: number | undefined
        let io: IntersectionObserver | undefined
        const root = rootRef.current
        if (root && "IntersectionObserver" in window) {
            io = new IntersectionObserver(
                (en) => (inView = en[0].isIntersecting),
                { threshold: 0.4 }
            )
            io.observe(root)
        }
        const cycle = (delay: number) => {
            on = window.setTimeout(() => {
                if (pressedRef.current) return
                if (inView && !document.hidden) {
                    setPressOn(true)
                    off = window.setTimeout(() => setPressOn(false), 3200)
                }
                cycle(10000)
            }, delay)
        }
        cycle(intro ? 4200 : 1200)
        return () => {
            window.clearTimeout(on)
            window.clearTimeout(off)
            io?.disconnect()
        }
    }, [mobile, pressText, reduced, intro])

    const topX1 = nameW + RULE_PAD
    const topX2 = L.total - yearW - RULE_PAD
    const botX1 = leftW + RULE_PAD
    const botX2 = L.total - rightW - RULE_PAD
    const speckleRgb = React.useMemo(() => toRgb(paper), [paper])
    const speckleSrc = React.useMemo(
        () => speckleUri(speckleRgb, clamp(speckle, 0, 1)),
        [speckleRgb, speckle]
    )
    const grainBg = React.useMemo(
        () =>
            `url("${noiseUri(0.8, 3, 0.35)}"), url("${noiseUri(0.012, 3, 0.22)}")`,
        []
    )
    const cutId = `mph-cut-${uid}`
    const showChar = Boolean(curSrc)

    const rootStyle = {
        width: "100%",
        height: autoH ? undefined : "100%",
        aspectRatio: autoH ? "16 / 9" : undefined,
        minHeight: 120,
        ...style,
        "--mph-nav": `${navFor(frameW)}px`,
        paddingTop: navFor(frameW),
        "--mph-accent": activeAccent,
        "--mph-paper": "var(--background)",
        "--mph-ink": "var(--foreground)",
        "--mph-tag": tagColor,
        "--mph-font": fontFamily,
        "--mph-weight": "400",
        "--mph-grain": String(clamp(grain, 0, 1)),
    } as React.CSSProperties

    return (
        <div
            ref={rootRef}
            className="mph-root"
            data-intro={stage}
            style={rootStyle}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
        >
            <span className="mph-sr">
                {title} — {name}, {leftRole} {rightRole}, {year}
            </span>

            {mobile ? (
                <svg
                    key={run}
                    className="mph-svg"
                    viewBox={`0 0 ${vw} ${vh}`}
                    preserveAspectRatio="xMidYMid meet"
                >
                    <defs>
                        {/* soft bottom edge: the character fades out instead of looking cut */}
                        <linearGradient id={cutId + "mg"} gradientUnits="userSpaceOnUse" x1="0" y1={mCut - 70} x2="0" y2={mCut}>
                            <stop offset="0" stopColor="#fff" />
                            <stop offset="1" stopColor="#fff" stopOpacity="0" />
                        </linearGradient>
                        <mask id={cutId + "m"} maskUnits="userSpaceOnUse" x={-100} y={-100} width={800} height={mCut + 100}>
                            <rect x={-100} y={-100} width={800} height={mCut + 100} fill={`url(#${cutId}mg)`} />
                        </mask>
                    </defs>

                    {/* top row: name · rule · year */}
                    <g className="mph-par-b" aria-hidden="true">
                        <text
                            ref={nameRef}
                            className="mph-label mph-fade"
                            x={46}
                            y={mTopY + mLabelFs * 0.36}
                            fontSize={mLabelFs}
                            style={{ ["--d" as any]: "0.8s" }}
                        >
                            {name}
                        </text>
                        <text
                            ref={yearRef}
                            className="mph-label mph-fade"
                            x={554}
                            y={mTopY + mLabelFs * 0.36}
                            fontSize={mLabelFs}
                            textAnchor="end"
                            style={{ ["--d" as any]: "0.9s" }}
                        >
                            {year}
                        </text>
                        <Rule
                            x1={46 + nameW + 24}
                            x2={554 - yearW - 24}
                            y={mTopY}
                            delay={0.15}
                        />
                    </g>

                    {/* PORTFOLIO as one line */}
                    <g className="mph-par-a">
                        <g transform={`translate(0 ${mWordTop})`}>
                            <g className="mph-thump" aria-hidden="true">
                                {mWord.cells.map((cell, i) => (
                                    <LetterCell
                                        key={i}
                                        cell={cell}
                                        roll={rolls[i] ?? 0}
                                        delay={0.45 + i * 0.07}
                                        onRoll={() => undefined}
                                    />
                                ))}
                                {speckle > 0 && (
                                    <image
                                        href={speckleSrc}
                                        x={mWord.left - 10}
                                        y={-10}
                                        width={mWord.right - mWord.left + 20}
                                        height={mWordH + 20}
                                        preserveAspectRatio="none"
                                        style={{ pointerEvents: "none" }}
                                    />
                                )}
                            </g>
                        </g>
                    </g>

                    {/* roles with side rules */}
                    <g className="mph-par-b" aria-hidden="true">
                        <text
                            ref={leftRef}
                            className="mph-label mph-fade"
                            x={300}
                            y={mRoleY + mRoleFs * 0.36}
                            fontSize={mRoleFs}
                            textAnchor="middle"
                            style={{
                                ["--d" as any]: "1.1s",
                                letterSpacing: "0.22em",
                            }}
                        >
                            {leftRole}
                            {"\u2003"}
                            {rightRole}
                        </text>
                        <path
                            className="mph-draw mph-rule"
                            pathLength={1}
                            d={`M 70 ${mRoleY} H ${Math.max(76, 300 - Math.max(tw.left, estimate(leftRole + rightRole, mRoleFs) * 0.8) / 2 - 34)}`}
                            style={{ ["--d" as any]: "0.5s" }}
                        />
                        <path
                            className="mph-draw mph-rule"
                            pathLength={1}
                            d={`M ${Math.min(524, 300 + Math.max(tw.left, estimate(leftRole + rightRole, mRoleFs) * 0.8) / 2 + 34)} ${mRoleY} H 530`}
                            style={{ ["--d" as any]: "0.6s" }}
                        />
                    </g>

                    {/* character, cropped at the hips */}
                    <g mask={`url(#${cutId}m)`}>
                        <g className="mph-par-c">
                            <g
                                className="mph-rise"
                                style={{
                                    ["--rise-char" as any]: `${Math.round(mImgH * 0.7)}px`,
                                }}
                            >
                                <g
                                    className={
                                        "mph-person" +
                                        (waving ? " is-waving" : "")
                                    }
                                    style={{
                                        transformOrigin: `${mCX}px ${mCut}px`,
                                    }}
                                    role="button"
                                    tabIndex={0}
                                    aria-label="Say hello"
                                    onPointerEnter={(e) => {
                                        if (ready && e.pointerType !== "touch")
                                            wave()
                                    }}
                                    onClick={wave}
                                    onKeyDown={keyAct(wave)}
                                >
                                    <g
                                        className="mph-breath"
                                        style={{
                                            transformOrigin: `${mCX}px ${mCut}px`,
                                        }}
                                    >
                                        {showChar ? (
                                            <image
                                                key={curSrc}
                                                className={
                                                    swapKey > 0
                                                        ? "mph-swapimg"
                                                        : undefined
                                                }
                                                href={curSrc}
                                                x={mImgLeft}
                                                y={mImgTop}
                                                width={mImgW}
                                                height={mImgH}
                                                preserveAspectRatio="xMidYMid meet"
                                                style={{
                                                    pointerEvents: "none",
                                                }}
                                            />
                                        ) : (
                                            <g>
                                                <rect
                                                    x={mBodyL}
                                                    y={mHeadTop + 20}
                                                    width={mBodyW}
                                                    height={
                                                        mCut - mHeadTop - 20
                                                    }
                                                    rx={10}
                                                    fill="none"
                                                    className="mph-ph"
                                                />
                                                <text
                                                    x={mBodyL + mBodyW / 2}
                                                    y={mHeadTop + 150}
                                                    textAnchor="middle"
                                                    className="mph-ph-text"
                                                    fontSize={14}
                                                >
                                                    <tspan
                                                        x={mBodyL + mBodyW / 2}
                                                        dy="0"
                                                    >
                                                        Add your character PNG
                                                    </tspan>
                                                    <tspan
                                                        x={mBodyL + mBodyW / 2}
                                                        dy="18"
                                                    >
                                                        in src/data/hero.ts
                                                    </tspan>
                                                </text>
                                            </g>
                                        )}
                                    </g>
                                    <rect
                                        x={mBodyL}
                                        y={mHeadTop}
                                        width={mBodyW}
                                        height={mCut - mHeadTop}
                                        fill="transparent"
                                    />
                                </g>
                            </g>
                        </g>
                    </g>

                    {/* wave marks beside the raised hand (only while she waves) */}
                    <g
                        aria-hidden="true"
                        transform={`translate(${mHandX + 66 * (mImgW / 542)} ${mHandY - 30 * (mImgW / 542)})`}
                    >
                        <g
                            className={
                                "mph-wm" + (waving && wv ? " is-on" : "")
                            }
                        >
                            <path d="M 0 8 L 7 -10" />
                            <path d="M 15 14 L 33 6" />
                            <path d="M -12 -8 L -10 -26" />
                        </g>
                    </g>

                    {/* handwritten greeting bubble */}
                    <g aria-hidden="true">
                        <g
                            className={
                                "mph-bubble" +
                                (bubbleOn || bubbleAlwaysOn ? " is-on" : "")
                            }
                            style={{
                                transformOrigin: `${mBub.tipX}px ${mBub.tipY}px`,
                            }}
                        >
                            <path
                                className="mph-bubble-box"
                                d={mBubblePath}
                                strokeLinejoin="round"
                            />
                            <text
                                ref={greetRef}
                                key={mGreet}
                                className="mph-hand mph-say"
                                x={mBcx}
                                y={
                                    mBcy +
                                    mBfs * 0.28 -
                                    ((gLines.length - 1) * mBfs * 1.02) / 2
                                }
                                textAnchor="middle"
                                fontSize={mBfs}
                                transform={`rotate(-8 ${mBcx} ${mBcy})`}
                            >
                                {gLines.map((l, i) => (
                                    <tspan
                                        key={i}
                                        x={mBcx}
                                        dy={i ? mBfs * 1.02 : 0}
                                    >
                                        {l}
                                    </tspan>
                                ))}
                            </text>
                        </g>
                    </g>

                    {/* tagline */}

                    {/* bottom: rule · name stamp · rule (click to change colour) */}
                    <g>
                        <path
                            className="mph-draw mph-rule"
                            pathLength={1}
                            d={`M 107 ${mBotY} H ${300 - 40 * mSs - 24}`}
                            style={{ ["--d" as any]: "0.6s" }}
                        />
                        <path
                            className="mph-draw mph-rule"
                            pathLength={1}
                            d={`M ${300 + 40 * mSs + 24} ${mBotY} H 493`}
                            style={{ ["--d" as any]: "0.7s" }}
                        />
                        <g transform={`translate(300 ${mBotY})`}>
                            <g
                                className="mph-sign"
                                role="button"
                                tabIndex={0}
                                aria-label="Change the picture and colour"
                                onClick={cycleTheme}
                                onKeyDown={keyAct(cycleTheme)}
                            >
                                <title>
                                    Tap to change the picture and colour
                                </title>
                                <g transform={`scale(${mSs})`}>
                                    <Badge
                                        text={signature}
                                        mono={mono}
                                        id={`mph-arcm-${uid}`}
                                        spin={spin}
                                    />
                                </g>
                                <rect
                                    x={-44}
                                    y={-44}
                                    width={88}
                                    height={88}
                                    fill="transparent"
                                />
                            </g>
                        </g>
                        {pressText && (
                            <g
                                className="mph-press-wrap"
                                aria-hidden="true"
                                style={{ pointerEvents: "none" }}
                            >
                                <text
                                    className={
                                        "mph-hand mph-press" +
                                        (pressOn ? " is-on" : "")
                                    }
                                    x={300}
                                    y={mBotY + 40 * mSs + mPressFs * 0.95}
                                    textAnchor="middle"
                                    fontSize={mPressFs}
                                >
                                    {pressText}
                                </text>
                            </g>
                        )}
                    </g>
                </svg>
            ) : (
                <svg
                    key={run}
                    className="mph-svg"
                    viewBox={`0 0 ${vw} ${vh}`}
                    preserveAspectRatio="xMidYMid meet"
                    aria-hidden="false"
                >
                    <defs>
                        {/* soft bottom edge: the character fades out instead of looking cut */}
                        <linearGradient id={cutId + "g"} gradientUnits="userSpaceOnUse" x1="0" y1={CUT_Y - 110} x2="0" y2={CUT_Y}>
                            <stop offset="0" stopColor="#fff" />
                            <stop offset="1" stopColor="#fff" stopOpacity="0" />
                        </linearGradient>
                        <mask id={cutId} maskUnits="userSpaceOnUse" x={-600} y={-500} width={L.total + 1200} height={CUT_Y + 500}>
                            <rect x={-600} y={-500} width={L.total + 1200} height={CUT_Y + 500} fill={`url(#${cutId}g)`} />
                        </mask>
                    </defs>

                    <g transform={`translate(${tx} ${ty}) scale(${k})`}>
                        {/* rules + labels */}
                        <g className="mph-par-b" aria-hidden="true">
                            <text
                                ref={nameRef}
                                className="mph-label mph-fade"
                                x={0}
                                y={TOP_RULE_Y + labelFs * 0.375}
                                fontSize={labelFs}
                                style={{ ["--d" as any]: "0.9s" }}
                            >
                                {name}
                            </text>
                            <text
                                ref={yearRef}
                                className="mph-label mph-fade"
                                x={L.total}
                                y={TOP_RULE_Y + labelFs * 0.375}
                                fontSize={labelFs}
                                textAnchor="end"
                                style={{ ["--d" as any]: "1s" }}
                            >
                                {year}
                            </text>
                            <Rule
                                x1={topX1}
                                x2={topX2}
                                y={TOP_RULE_Y}
                                delay={0.15}
                            />

                            <text
                                ref={leftRef}
                                className="mph-label mph-fade"
                                x={0}
                                y={BOTTOM_RULE_Y + labelFs * 0.375}
                                fontSize={labelFs}
                                style={{ ["--d" as any]: "1.1s" }}
                            >
                                {leftRole}
                            </text>
                            <text
                                ref={rightRef}
                                className="mph-label mph-fade"
                                x={L.total}
                                y={BOTTOM_RULE_Y + labelFs * 0.375}
                                fontSize={labelFs}
                                textAnchor="end"
                                style={{ ["--d" as any]: "1.2s" }}
                            >
                                {rightRole}
                            </text>
                            <Rule
                                x1={botX1}
                                x2={botX2}
                                y={BOTTOM_RULE_Y}
                                delay={0.35}
                            />
                        </g>

                        {/* typography */}
                        <g className="mph-par-a">
                            <g className="mph-thump" aria-hidden="true">
                                {L.cells.map((cell, i) => (
                                    <LetterCell
                                        key={i}
                                        cell={cell}
                                        roll={rolls[i] ?? 0}
                                        delay={
                                            cell.giant
                                                ? 1.15
                                                : 0.5 +
                                                  (cell.x / L.total) * 0.6 +
                                                  cell.row * 0.12
                                        }
                                        onRoll={() => reroll(i)}
                                    />
                                ))}
                                {speckle > 0 && (
                                    <image
                                        href={speckleSrc}
                                        x={-20}
                                        y={-20}
                                        width={L.total + 40}
                                        height={350}
                                        preserveAspectRatio="none"
                                        style={{ pointerEvents: "none" }}
                                    />
                                )}
                            </g>
                        </g>

                        {/* character — cropped at the baseline she rises from */}
                        <g mask={`url(#${cutId})`}>
                            <g className="mph-par-c">
                                <g
                                    className="mph-rise"
                                    style={{
                                        ["--rise-char" as any]: `${Math.round(620 * c)}px`,
                                    }}
                                >
                                    <g
                                        className={
                                            "mph-person" +
                                            (waving ? " is-waving" : "")
                                        }
                                        style={{
                                            transformOrigin: `${charCX}px ${CUT_Y}px`,
                                        }}
                                        role="button"
                                        tabIndex={0}
                                        aria-label="Say hello"
                                        onPointerEnter={(e) => {
                                            if (
                                                ready &&
                                                e.pointerType !== "touch"
                                            )
                                                wave()
                                        }}
                                        onClick={wave}
                                        onKeyDown={keyAct(wave)}
                                    >
                                        <g
                                            className="mph-breath"
                                            style={{
                                                transformOrigin: `${charCX}px ${CUT_Y}px`,
                                            }}
                                        >
                                            {showChar ? (
                                                <image
                                                    key={curSrc}
                                                    className={
                                                        swapKey > 0
                                                            ? "mph-swapimg"
                                                            : undefined
                                                    }
                                                    href={curSrc}
                                                    x={imgLeft}
                                                    y={imgTop}
                                                    width={imgW}
                                                    height={imgH}
                                                    preserveAspectRatio="xMidYMid meet"
                                                    style={{
                                                        pointerEvents: "none",
                                                    }}
                                                />
                                            ) : (
                                                <g>
                                                    <rect
                                                        x={bodyL}
                                                        y={headTop + 20}
                                                        width={bodyW}
                                                        height={
                                                            CUT_Y - headTop - 20
                                                        }
                                                        rx={10}
                                                        fill="none"
                                                        className="mph-ph"
                                                    />
                                                    <text
                                                        x={bodyL + bodyW / 2}
                                                        y={headTop + 150}
                                                        textAnchor="middle"
                                                        className="mph-ph-text"
                                                        fontSize={14}
                                                    >
                                                        <tspan
                                                            x={
                                                                bodyL +
                                                                bodyW / 2
                                                            }
                                                            dy="0"
                                                        >
                                                            Add your character
                                                            PNG
                                                        </tspan>
                                                        <tspan
                                                            x={
                                                                bodyL +
                                                                bodyW / 2
                                                            }
                                                            dy="18"
                                                        >
                                                            in src/data/hero.ts
                                                        </tspan>
                                                    </text>
                                                </g>
                                            )}
                                        </g>
                                        <rect
                                            x={bodyL}
                                            y={headTop}
                                            width={bodyW}
                                            height={CUT_Y - headTop}
                                            fill="transparent"
                                        />
                                        <g
                                            className={
                                                "mph-wl" + (wv ? "" : " is-off")
                                            }
                                            transform={`translate(${handX} ${handY}) scale(${c})`}
                                            aria-hidden="true"
                                        >
                                            <path d="M 50 -14 l 10 -8" />
                                            <path d="M 58 4 l 13 0" />
                                            <path d="M 50 22 l 10 8" />
                                        </g>
                                    </g>
                                </g>
                            </g>
                        </g>

                        {/* greeting bubble */}
                        <g aria-hidden="true">
                            <g
                                className={
                                    "mph-bubble" +
                                    (bubbleOn || bubbleAlwaysOn ? " is-on" : "")
                                }
                                style={{
                                    transformOrigin: `${dBub.tipX}px ${dBub.tipY}px`,
                                }}
                            >
                                <path
                                    className="mph-bubble-box"
                                    d={dBub.d}
                                    strokeLinejoin="round"
                                />
                                <text
                                    key={dGreet}
                                    ref={greetRef}
                                    className="mph-hand mph-say"
                                    x={dCx}
                                    y={
                                        dCy +
                                        dFs * 0.28 -
                                        ((gLines.length - 1) * dFs * 1.02) / 2
                                    }
                                    textAnchor="middle"
                                    fontSize={dFs}
                                    transform={`rotate(-8 ${dCx} ${dCy})`}
                                >
                                    {gLines.map((l, i) => (
                                        <tspan
                                            key={i}
                                            x={dCx}
                                            dy={i ? dFs * 1.02 : 0}
                                        >
                                            {l}
                                        </tspan>
                                    ))}
                                </text>
                            </g>
                        </g>

                        {/* name stamp + tagline — click to change the colour */}
                        <g transform={`translate(${L.total / 2} ${STAMP_Y})`}>
                            <g
                                className="mph-sign"
                                role="button"
                                tabIndex={0}
                                aria-label="Change the picture and colour"
                                onClick={cycleTheme}
                                onKeyDown={keyAct(cycleTheme)}
                            >
                                <title>
                                    Tap to change the picture and colour
                                </title>
                                <g transform={`scale(${ss})`}>
                                    <Badge
                                        text={signature}
                                        mono={mono}
                                        id={`mph-arc-${uid}`}
                                        spin={spin}
                                    />
                                </g>
                                <rect
                                    x={-Math.max(130, L.total * 0.45)}
                                    y={-40 * ss}
                                    width={Math.max(260, L.total * 0.9)}
                                    height={tagY + 40 * ss + tagFs}
                                    fill="transparent"
                                />
                            </g>
                        </g>
                    </g>
                </svg>
            )}

            {/* paper grain on top of everything */}
            <div
                className="mph-grain"
                aria-hidden="true"
                style={{ backgroundImage: grainBg }}
            />

            {/* click bursts */}
            {bursts.map((b) => (
                <div
                    key={b.id}
                    className="mph-burst"
                    style={{ left: b.x, top: b.y }}
                    aria-hidden="true"
                >
                    {b.bits.map((bit, n) => (
                        <svg
                            key={n}
                            className="mph-bit"
                            viewBox="-3 -3 26 38"
                            style={{
                                ["--dx" as any]: `${bit.dx}px`,
                                ["--dy" as any]: `${bit.dy}px`,
                                ["--rot" as any]: `${bit.rot}deg`,
                            }}
                        >
                            <path
                                d={glyphPath(
                                    bit.ch,
                                    glyphWidth(bit.ch, 14, 3.4),
                                    32,
                                    3.4
                                )}
                                fill="none"
                                strokeWidth={3.4}
                                strokeLinecap="square"
                                className={
                                    bit.ink ? "mph-ink-dark" : "mph-ink-red"
                                }
                            />
                        </svg>
                    ))}
                </div>
            ))}
        </div>
    )
}

// ── speech-bubble geometry: hand-drawn ellipse with a small tail pointing at the head ──
function bubbleGeom(
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    tail: "left" | "right",
    s: number,
    droop = 0.28,
    reach = 22
) {
    const pt = (deg: number): [number, number] => [
        cx + rx * Math.cos((deg * Math.PI) / 180),
        cy + ry * Math.sin((deg * Math.PI) / 180),
    ]
    const R = tail === "right"
    const [ax, ay] = pt(R ? 30 : 150)
    const [bx, by] = pt(R ? 4 : 176)
    const tipX = cx + (R ? 1 : -1) * (rx + reach * s)
    const tipY = cy + ry * droop
    const d = `M ${ax} ${ay} A ${rx} ${ry} 0 1 ${R ? 1 : 0} ${bx} ${by} L ${tipX} ${tipY} Z`
    return { d, tipX, tipY }
}

// ── circular name stamp (name around the ring, monogram in the middle) ──
function Badge({
    text,
    mono,
    id,
    spin,
}: {
    text: string
    mono: string
    id: string
    spin: number
}) {
    const label = (text || "").toUpperCase().trim()
    const R = 29
    const circ = 2 * Math.PI * R
    const unit = label ? `${label} \u2022 ` : ""
    const ring = unit + unit
    const fs = clamp(circ / Math.max(6, ring.length * 0.72), 5.5, 10)
    const arc = `M 0 ${-R} a ${R} ${R} 0 1 1 0 ${2 * R} a ${R} ${R} 0 1 1 0 ${-2 * R}`
    return (
        <g className="mph-sign-in">
            <g className="mph-ring">
                <circle
                    className="mph-draw mph-ink-red"
                    pathLength={1}
                    r={38}
                    strokeWidth={2.6}
                    style={{ ["--d" as any]: "2.6s" }}
                />
                <circle
                    className="mph-draw mph-ink-red"
                    pathLength={1}
                    r={20}
                    strokeWidth={1.4}
                    style={{ ["--d" as any]: "2.8s" }}
                />
                {label && (
                    <g
                        key={spin}
                        className={spin ? "mph-spinonce" : ""}
                        style={{
                            transformBox: "fill-box",
                            transformOrigin: "center",
                        }}
                    >
                        <path id={id} d={arc} fill="none" />
                        <text
                            className="mph-stamp-text mph-fade"
                            fontSize={fs}
                            style={{
                                ["--d" as any]: "3.2s",
                                letterSpacing: "0.04em",
                            }}
                        >
                            <textPath
                                href={`#${id}`}
                                startOffset="0"
                                textLength={circ - 1}
                                lengthAdjust="spacing"
                            >
                                {ring}
                            </textPath>
                        </text>
                    </g>
                )}
                <text
                    className="mph-stamp-text"
                    x={0}
                    y={0}
                    dy="0.36em"
                    textAnchor="middle"
                    fontSize={mono.length > 2 ? 13 : 17}
                    transform="rotate(-8)"
                >
                    {mono}
                </text>
                {[
                    "M 31 -34 L 38 -43",
                    "M 41 -24 L 51 -28",
                    "M 22 -42 L 24 -52",
                ].map((d, i) => (
                    <path
                        key={d}
                        className="mph-draw mph-ink-red"
                        pathLength={1}
                        d={d}
                        style={{
                            ["--d" as any]: `${3.1 + i * 0.08}s`,
                            strokeWidth: 3,
                        }}
                    />
                ))}
            </g>
        </g>
    )
}

class Boundary extends React.Component<
    { children?: React.ReactNode },
    { err: string }
> {
    state = { err: "" }
    static getDerivedStateFromError(e: any) {
        return { err: String((e && e.message) || e) }
    }
    render() {
        if (this.state.err)
            return (
                <div
                    style={{
                        width: "100%",
                        height: "100%",
                        minHeight: 120,
                        padding: 16,
                        background: "#fff3f3",
                        color: "#b00020",
                        font: "12px/1.4 monospace",
                        overflow: "auto",
                    }}
                >
                    MinPortfolioHero error: {this.state.err}
                </div>
            )
        return this.props.children as any
    }
}

export default function MinPortfolioHero(props: Props) {
    return (
        <Boundary>
            <MinPortfolioHeroInner {...props} />
        </Boundary>
    )
}

// ─────────────────────────────────────────────────────────────────────────────
// parts
// ─────────────────────────────────────────────────────────────────────────────
function Rule({
    x1,
    x2,
    y,
    delay,
}: {
    x1: number
    x2: number
    y: number
    delay: number
}) {
    if (x2 - x1 < 40) return null
    const d = { ["--d" as any]: `${delay}s` } as React.CSSProperties
    const d2 = { ["--d" as any]: `${delay + 0.8}s` } as React.CSSProperties
    return (
        <g>
            <path
                className="mph-draw mph-rule"
                pathLength={1}
                d={`M ${x1} ${y} L ${x2} ${y}`}
                style={d}
            />
            <circle className="mph-dot" cx={x1} cy={y} r={4.8} style={d} />
            <circle className="mph-dot" cx={x2} cy={y} r={4.8} style={d2} />
        </g>
    )
}

function LetterCell({
    cell,
    roll,
    delay,
    onRoll,
}: {
    cell: Cell
    roll: number
    delay: number
    onRoll: () => void
}) {
    const pad = cell.s + 6
    const rise = cell.h + pad * 2
    return (
        <g
            className={"mph-cell" + (cell.giant ? " is-giant" : "")}
            onPointerEnter={undefined}
            onClick={onRoll}
        >
            <rect
                x={cell.x}
                y={cell.y}
                width={cell.w}
                height={cell.h}
                fill="transparent"
            />
            <g className="mph-lift">
                <svg
                    x={cell.x - pad}
                    y={cell.y - pad}
                    width={cell.w + pad * 2}
                    height={cell.h + pad * 2}
                    viewBox={`${-pad} ${-pad} ${cell.w + pad * 2} ${cell.h + pad * 2}`}
                    overflow="hidden"
                >
                    <g
                        key={roll}
                        className={"mph-glyph" + (roll > 0 ? " is-roll" : "")}
                        style={{
                            ["--d" as any]: `${delay}s`,
                            ["--rise" as any]: `${rise}px`,
                        }}
                    >
                        <path
                            d={glyphPath(cell.ch, cell.w, cell.h, cell.s)}
                            strokeWidth={cell.s}
                            className="mph-stroke"
                        />
                    </g>
                </svg>
            </g>
        </g>
    )
}

// ─────────────────────────────────────────────────────────────────────────────
// styles
// ─────────────────────────────────────────────────────────────────────────────


