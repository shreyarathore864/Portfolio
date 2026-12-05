import * as React from "react"
import { turnUpright } from "../lib/bookTurn"
import "./SelectedWork.css"
import { PROJECTS, type Project } from "../data/projects"

/**
 * SelectedWork — section 3 of Shreya's portfolio (ported from the Framer component).
 *
 * Every project is a page in a notebook.
 *  - Desktop / wide tablet (>= 900px): the open velvet notebook. The right-hand page turns like a
 *    real page (hinged on the spine). The whole book is sized to fit inside one screen, so nothing
 *    is cut off at the top or bottom.
 *  - Phone / narrow tablet (< 900px): a portrait binder. ONE page per project, all of it visible in
 *    one view: tabs on top, polaroid, the idea in brief, four short notes. Pages turn VERTICALLY,
 *    hinged on the top edge like a flip-pad.
 *
 * Fonts: Patrick Hand (headings / handwriting), Nunito (paragraphs).
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */

type Img = { src?: string; alt?: string } | undefined
type Props = {
    eyebrow: string
    heading: string
    intro: string
    projects: Project[]
    notebook?: Img
    notebookCut?: Img
    cutLeft: number
    cutTop: number
    cutWidth: number
    cutHeight: number
    polaroid?: Img
    arrow?: Img
    hint: string
    cta: string
    style?: React.CSSProperties
}

const RED = "var(--primary)"
const DEEP = "var(--accent)"
const INK = "var(--foreground)"
const PAPER = "var(--background)"
const PAPER2 = "var(--secondary)"
const NOTE = "var(--card)"
const SAND = "var(--secondary)"
const GRAIN = "radial-gradient(var(--grain) 1.1px,transparent 1.6px)"
const TAB_COLS = [RED, DEEP, INK]
const BOOK_RATIO = 2112 / 1244 // width / height of the binder picture (brown leather binder)
const CUT_RATIO = 1108 / 1538 // the left page of the binder (the "cut" picture used on phone / tablet)
const TURN_MS = 1100

const FIELDS = [
    ["I noticed", "noticed"],
    ["I asked", "asked"],
    ["I decided", "decided"],
    ["I’d redo", "redo"],
] as const

const pad2 = (n: number) => String(n + 1).padStart(2, "0")

/** px at the design width -> container-relative length, so every page scales with the book */
const qBook = (px: number) => `${(px / 14.0).toFixed(3)}cqw` // binder designed at 1400px wide
const qPage = (px: number) => `${(px / 3.0).toFixed(3)}cqw` // portrait page designed at 300px wide

// ─────────────────────────────────────────────────────────────────────────────
// small pieces
// ─────────────────────────────────────────────────────────────────────────────
function Polaroid({
    p,
    frame,
    width,
    q,
    margin,
}: {
    p: Project
    frame: Img
    width: string
    q: (n: number) => string
    margin?: string
}) {
    const cover = p.cover?.src
    const inner = cover ? (
        <img
            src={cover}
            alt={p.cover?.alt || p.title}
            style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
            }}
        />
    ) : (
        <span
            style={{
                font: `400 max(16px, ${q(22)})/1.15 var(--font-heading)`,
                color: "color-mix(in srgb,var(--foreground) 45%,transparent)",
                textAlign: "center",
                padding: q(14),
            }}
        >
            [ cover image or key screen ]
        </span>
    )
    const caption = (
        <span
            style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: "6%",
                textAlign: "center",
                font: `400 max(12px, ${q(24)})/1 var(--font-heading)`,
                color: DEEP,
                zIndex: 2,
            }}
        >
            {p.caption}
        </span>
    )
    if (frame?.src) {
        return (
            <div
                style={{
                    position: "relative",
                    width,
                    margin: margin || `${q(30)} auto 0`,
                    transform: "rotate(-3deg)",
                    filter: "drop-shadow(0 12px 14px var(--shadow-soft))",
                }}
            >
                <div
                    style={{
                        position: "absolute",
                        left: "6.5%",
                        top: "5.5%",
                        width: "87%",
                        height: "67%",
                        background: SAND,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        overflow: "hidden",
                    }}
                >
                    {inner}
                </div>
                <img
                    src={frame.src}
                    alt=""
                    draggable={false}
                    style={{
                        position: "relative",
                        width: "100%",
                        height: "auto",
                        display: "block",
                    }}
                />
                {caption}
            </div>
        )
    }
    // no polaroid picture supplied: draw the card in CSS (ink border + hard shadow, like the other cards)
    return (
        <div
            style={{
                position: "relative",
                width,
                margin: margin || `${q(30)} auto 0`,
                transform: "rotate(-3deg)",
                background: NOTE,
                border: "1px solid rgba(20,20,20,.12)",
                boxShadow: "0 2px 4px rgba(20,20,20,.06), 0 10px 24px rgba(20,20,20,.14)",
                padding: "6% 6% 25%",
                boxSizing: "border-box",
            }}
        >
            <div
                style={{
                    aspectRatio: "1 / 1",
                    background: SAND,
                    border: "1px solid rgba(20,20,20,.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                }}
            >
                {inner}
            </div>
            {caption}
        </div>
    )
}


/** the name shown in the phone status bar, where a carrier name would be */
const STATUS_NAME = "chai + pixels"

/** hand-drawn red crayon arrow (drawn here, so no stock image is needed) */
function CrayonArrow({ flip }: { flip?: boolean }) {
    const id = React.useId().replace(/:/g, "")
    return (
        <svg
            viewBox="0 0 240 150"
            aria-hidden="true"
            style={{ width: "100%", height: "auto", display: "block", transform: flip ? "scaleX(-1)" : undefined, overflow: "visible" }}
        >
            <defs>
                <filter id={`r${id}`} x="-10%" y="-10%" width="120%" height="120%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="w" />
                    <feDisplacementMap in="SourceGraphic" in2="w" scale="7" result="d" />
                    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="9" result="g" />
                    <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.8 1.4" result="ga" />
                    <feComposite in="d" in2="ga" operator="in" />
                </filter>
            </defs>
            <path
                filter={`url(#r${id})`}
                fill="#D7262B"
                d="M14 58 C60 54 108 56 140 55 L136 20 C150 26 196 58 226 74 C200 92 160 116 138 132 L140 96 C104 97 58 99 16 98 Z"
            />
        </svg>
    )
}

/** the app in a phone, on a soft coloured page (left page). Screens change every few seconds. */
function PhoneShowcase({ phone, q, compact }: { phone: NonNullable<Project["phone"]>; q: (n: number) => string; compact?: boolean }) {
    const [k, setK] = React.useState(0)
    const n = phone.screens.length
    React.useEffect(() => {
        if (n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        const t = window.setInterval(() => setK((x) => (x + 1) % n), 2800)
        return () => window.clearInterval(t)
    }, [n])
    return (
        <div className={"wk-show" + (compact ? " is-compact" : "")} style={{ marginTop: compact ? 0 : q(16) }}>
            {phone.title && !compact && <p className="wk-show-title" style={{ fontSize: `max(18px, ${q(30)})` }}>{phone.title}</p>}
            <div className="wk-phone">
                <div className="wk-phone-screen">
                    <div className="wk-status" aria-hidden="true">
                        <span className="wk-carrier">{STATUS_NAME}</span>
                        <span className="wk-icons">
                            <svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx=".8" /><rect x="5" y="5.5" width="3" height="6.5" rx=".8" /><rect x="10" y="3" width="3" height="9" rx=".8" /><rect x="15" y="0" width="3" height="12" rx=".8" /></svg>
                            <svg viewBox="0 0 16 12"><path d="M8 11.6 5.6 9.2a3.4 3.4 0 0 1 4.8 0L8 11.6ZM3.4 7A6.5 6.5 0 0 1 12.6 7l-1.3 1.3a4.7 4.7 0 0 0-6.6 0L3.4 7Zm-2.2-2.2a9.6 9.6 0 0 1 13.6 0l-1.3 1.3a7.8 7.8 0 0 0-11 0L1.2 4.8Z" /></svg>
                            <svg viewBox="0 0 27 12"><rect x=".6" y=".6" width="22.8" height="10.8" rx="3" fill="none" stroke="currentColor" strokeOpacity=".45" strokeWidth="1.2" /><rect x="2.4" y="2.4" width="16.5" height="7.2" rx="1.6" /><path d="M25 4v4a2 2 0 0 0 0-4Z" fillOpacity=".5" /></svg>
                        </span>
                    </div>
                    <div className="wk-shots">
                        {phone.screens.map((s, i) => (
                            <img key={s.src} src={s.src} alt={s.alt} loading="lazy" className={i === k ? "is-on" : undefined} draggable={false} />
                        ))}
                    </div>
                </div>
                <img className="wk-phone-frame" src="/img/work/iphone-frame.webp" alt="" draggable={false} />
            </div>
            {n > 1 && (
                <div className="wk-show-dots" aria-hidden="true">
                    {phone.screens.map((_, i) => (
                        <span key={i} className={i === k ? "is-on" : undefined} />
                    ))}
                </div>
            )}
        </div>
    )
}

/** paper index tabs with the project number */
function PaperTabs({
    projects,
    sel,
    onPick,
    size,
}: {
    projects: Project[]
    sel: number
    onPick: (i: number) => void
    size: string
}) {
    return (
        <div className="wk-ptabs" role="tablist" aria-label="Case studies">
            {projects.map((pr, i) => (
                <button
                    key={i}
                    role="tab"
                    className={"wk-ptab" + (i === sel ? " is-on" : "")}
                    onClick={() => onPick(i)}
                    aria-label={`Open case study ${pad2(i)}: ${pr.title}`}
                    aria-selected={i === sel}
                    style={{ width: size }}
                >
                    <span>{pad2(i)}</span>
                </button>
            ))}
        </div>
    )
}

function Chip({ text, q }: { text: string; q: (n: number) => string }) {
    return (
        <span
            style={{
                font: `600 var(--label-size)/1 var(--font-body)`,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                border: "1px solid rgba(20,20,20,.12)",
                borderRadius: 999,
                padding: `${q(7)} ${q(12)}`,
                whiteSpace: "nowrap",
            }}
        >
            {text}
        </span>
    )
}

/** the "case study 01" page: number, polaroid, meta (left page on desktop) */
function CasePage({
    p,
    i,
    total,
    frame,
}: {
    p: Project
    i: number
    total: number
    frame: Img
}) {
    const q = qBook
    return (
        <div
            style={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                boxSizing: "border-box",
                padding: `${q(6)} ${q(30)}`,
            }}
        >
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: q(12),
                    flexWrap: "wrap",
                }}
            >
                <span
                    style={{
                        font: `400 var(--heading-card-size)/1 var(--font-heading)`,
                        color: DEEP,
                    }}
                >
                    case study {pad2(i)}
                </span>
                <Chip text={p.type} q={q} />
            </div>
            {p.phone ? <PhoneShowcase phone={p.phone} q={q} /> : <Polaroid p={p} frame={frame} width="74%" q={q} />}
            <div
                style={{
                    marginTop: "auto",
                    display: "flex",
                    justifyContent: "space-between",
                    gap: q(16),
                    font: `500 var(--body-sm-size)/1.4 var(--font-body)`,
                    color: "color-mix(in srgb,var(--foreground) 65%,transparent)",
                }}
            >
                <span>{p.meta}</span>
                <span>
                    page {pad2(i)} of {pad2(total - 1)}
                </span>
            </div>
        </div>
    )
}

/** the "how I thought about it" page (right page on desktop) */
function ThinkingPage({
    p,
    i,
    cta,
    padding,
    q = qBook,
    showTitle = true,
    showSummary = true,
}: {
    p: Project
    i: number
    cta: string
    padding: string
    q?: (n: number) => string
    showTitle?: boolean
    showSummary?: boolean
}) {
    // sizes follow the book (or page) width, but never go above the type scale or below a readable floor
    const fit = (token: string, px: number, floor: number) => `max(${floor}px, min(${token}, ${q(px)}))`
    const col =
        TAB_COLS[i % TAB_COLS.length] === INK
            ? RED
            : TAB_COLS[i % TAB_COLS.length]
    return (
        <div
            style={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                boxSizing: "border-box",
                padding,
            }}
        >
            <p
                style={{
                    margin: `0 0 ${q(8)}`,
                    font: `400 ${fit("var(--heading-card-size)", 26, 18)}/1 var(--font-heading)`,
                    color: DEEP,
                }}
            >
                how I thought about it
            </p>
            {showTitle && (
                <h3
                    style={{
                        margin: 0,
                        font: `400 ${fit("calc(var(--heading-section-size) * .68)", 38, 22)}/1.05 var(--font-heading)`,
                        color: RED,
                    }}
                >
                    {p.title}
                </h3>
            )}
            {showSummary && (
            <p
                style={{
                    margin: `${q(14)} 0 0`,
                    font: `400 ${fit("var(--body-sm-size)", 16, 13)}/1.5 var(--font-body)`,
                    color: "color-mix(in srgb,var(--foreground) 78%,transparent)",
                }}
            >
                {p.summary}
            </p>
            )}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2,minmax(0,1fr))",
                    gap: `${q(20)} ${q(24)}`,
                    marginTop: q(26),
                }}
            >
                {FIELDS.map(([label, key]) => (
                    <div
                        key={key}
                        style={{
                            borderTop: "1.5px dashed color-mix(in srgb,var(--foreground) 30%,transparent)",
                            paddingTop: q(10),
                        }}
                    >
                        <p
                            style={{
                                margin: `0 0 ${q(4)}`,
                                font: `400 ${fit("var(--heading-card-size)", 26, 17)}/1 var(--font-heading)`,
                                color: DEEP,
                            }}
                        >
                            {label}
                        </p>
                        <p
                            style={{
                                margin: 0,
                                font: `400 ${fit("var(--body-sm-size)", 15.5, 13)}/1.4 var(--font-body)`,
                                color: "color-mix(in srgb,var(--foreground) 80%,transparent)",
                            }}
                        >
                            {p[key]}
                        </p>
                    </div>
                ))}
            </div>
            <a
                href={p.link || "#"}
                className="wk-link link-tertiary"
                style={{ marginTop: "auto", alignSelf: "flex-start", color: col }}
            >
                <span className="lt-t">{cta}</span>
                <span className="lt-a" aria-hidden="true">→</span>
            </a>
        </div>
    )
}


/** phone / tablet, page 1 of a project: the app on display, a short brief, and the page number */
function ShowPage({ p, i, pageNo, pageTotal, frame }: { p: Project; i: number; pageNo: number; pageTotal: number; frame: Img }) {
    const q = qPage
    return (
        <div style={{ height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", padding: `${q(14)} ${q(16)} ${q(12)}` }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: q(8) }}>
                <span style={{ font: `400 var(--heading-card-size)/1 var(--font-heading)`, color: DEEP }}>case study {pad2(i)}</span>
                <Chip text={p.type} q={(n) => q(n * 0.85)} />
            </div>
            <div style={{ flex: "1 1 0", minHeight: 0, display: "flex", marginTop: q(10) }}>
                {p.phone ? (
                    <PhoneShowcase phone={p.phone} q={(n) => q(n * 0.7)} />
                ) : (
                    <div style={{ margin: "auto", width: "70%" }}>
                        <Polaroid p={p} frame={frame} width="100%" q={(n) => q(n * 0.7)} margin="0" />
                    </div>
                )}
            </div>
            <h3 style={{ margin: `${q(10)} 0 ${q(4)}`, font: `400 var(--heading-card-size)/1.05 var(--font-heading)`, color: RED }}>{p.title}</h3>
            <p style={{ margin: 0, font: `400 var(--body-sm-size)/1.45 var(--font-body)`, color: "color-mix(in srgb,var(--foreground) 80%,transparent)", display: "-webkit-box", WebkitLineClamp: 4, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                {p.summary}
            </p>
            <div style={{ marginTop: q(8), display: "flex", justifyContent: "space-between", font: `400 var(--body-sm-size)/1.3 var(--font-body)`, color: "color-mix(in srgb,var(--foreground) 62%,transparent)" }}>
                <span>{p.meta}</span>
                <span>page {pad2(pageNo)} of {pad2(pageTotal - 1)}</span>
            </div>
        </div>
    )
}

/** phone / tablet, page 2 of a project: how I thought about it (the desktop right page) */
function ThinkPage({ p, i, pageNo, pageTotal, cta }: { p: Project; i: number; pageNo: number; pageTotal: number; cta: string }) {
    const q = qPage
    return (
        <div style={{ height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
            <div style={{ flex: "1 1 0", minHeight: 0 }}>
                <ThinkingPage p={p} i={i} cta={cta} q={q} showSummary={false} padding={`${q(16)} ${q(16)} ${q(6)}`} />
            </div>
            <div style={{ padding: `0 ${q(16)} ${q(12)}`, textAlign: "right", font: `400 var(--body-sm-size)/1.3 var(--font-body)`, color: "color-mix(in srgb,var(--foreground) 62%,transparent)" }}>
                page {pad2(pageNo)} of {pad2(pageTotal - 1)}
            </div>
        </div>
    )
}

/** one page that holds a whole project: the case study page + the thinking page, together (phone / tablet) */
function PortraitPage({
    p,
    i,
    total,
    frame,
    cta,
}: {
    p: Project
    i: number
    total: number
    frame: Img
    cta: string
}) {
    const q = qPage
    const clamp = (n: number): React.CSSProperties => ({
        display: "-webkit-box",
        WebkitLineClamp: n,
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
    })
    return (
        <div
            style={{
                height: "100%",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                padding: `${q(14)} ${q(14)} ${q(12)} ${q(16)}`,
            }}
        >
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: q(8),
                }}
            >
                <span
                    style={{
                        font: `400 var(--heading-card-size)/1 var(--font-heading)`,
                        color: DEEP,
                    }}
                >
                    case study {pad2(i)}
                </span>
                <Chip text={p.type} q={(n) => q(n * 0.85)} />
            </div>
            <div
                style={{
                    display: "flex",
                    gap: q(12),
                    marginTop: q(10),
                    alignItems: "flex-start",
                }}
            >
                <div style={{ flex: "0 0 40%" }}>
                    {p.phone ? (
                        <PhoneShowcase phone={p.phone} q={(n) => q(n * 0.55)} compact />
                    ) : (
                        <Polaroid
                            p={p}
                            frame={frame}
                            width="100%"
                            q={(n) => q(n * 0.55)}
                            margin="0"
                        />
                    )}
                </div>
                <div style={{ flex: "1 1 0", minWidth: 0 }}>
                    <h3
                        style={{
                            margin: 0,
                            font: `400 var(--heading-card-size)/1 var(--font-heading)`,
                            color: RED,
                            ...clamp(2),
                        }}
                    >
                        {p.title}
                    </h3>
                    <p
                        style={{
                            margin: `${q(8)} 0 ${q(1)}`,
                            font: `400 var(--eyebrow-size)/1 var(--font-heading)`,
                            color: DEEP,
                        }}
                    >
                        the idea, in brief
                    </p>
                    <p
                        style={{
                            margin: 0,
                            font: `400 var(--body-sm-size)/1.4 var(--font-body)`,
                            color: "color-mix(in srgb,var(--foreground) 82%,transparent)",
                            ...clamp(5),
                        }}
                    >
                        {p.summary}
                    </p>
                </div>
            </div>
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2,minmax(0,1fr))",
                    gap: `${q(9)} ${q(12)}`,
                    marginTop: q(14),
                }}
            >
                {FIELDS.map(([label, key]) => (
                    <div
                        key={key}
                        style={{
                            borderTop: "1.5px dashed color-mix(in srgb,var(--foreground) 30%,transparent)",
                            paddingTop: q(4),
                        }}
                    >
                        <p
                            style={{
                                margin: 0,
                                font: `400 var(--eyebrow-size)/1 var(--font-heading)`,
                                color: DEEP,
                            }}
                        >
                            {label}
                        </p>
                        <p
                            style={{
                                margin: `${q(2)} 0 0`,
                                font: `400 var(--body-sm-size)/1.35 var(--font-body)`,
                                color: "color-mix(in srgb,var(--foreground) 80%,transparent)",
                                ...clamp(3),
                            }}
                        >
                            {p[key]}
                        </p>
                    </div>
                ))}
            </div>
            <div
                style={{
                    marginTop: "auto",
                    paddingTop: q(8),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: q(8),
                }}
            >
                <a
                    href={p.link || "#"}
                    className="wk-link link-tertiary"
                >
                    <span className="lt-t">{cta}</span>
                    <span className="lt-a" aria-hidden="true">→</span>
                </a>
                <span
                    style={{
                        font: `500 var(--body-sm-size)/1.2 var(--font-body)`,
                        color: "color-mix(in srgb,var(--foreground) 60%,transparent)",
                    }}
                >
                    {pad2(i)} / {pad2(total - 1)}
                </span>
            </div>
        </div>
    )
}

// ─────────────────────────────────────────────────────────────────────────────
// main
// ─────────────────────────────────────────────────────────────────────────────
const DEFAULTS: Props = {
    eyebrow: "selected work",
    heading: "The work, with the thinking left in",
    intro: "Every project is a page in my notebook. Read the idea in brief, then how I thought it through. Flip a tab to turn the page.",
    hint: "psst, drag the page or flip the tabs →",
    cta: "Read the whole story",
    projects: PROJECTS,
    notebook: { src: "/img/stickers/binder-brown.webp" },
    notebookCut: { src: "/img/stickers/binder-brown-cut.webp" },
    polaroid: { src: "/img/stickers/polaroid.webp" },
    arrow: { src: "/img/stickers/arrow.webp" },
    cutLeft: 13.9,
    cutTop: 4.5,
    cutWidth: 71.6,
    cutHeight: 88.6,
}

export default function SelectedWork(overrides: Partial<Props>) {
    // "Read the whole story": the notebook turns upright, then the case study opens
    React.useEffect(() => {
        const onClick = (e: MouseEvent) => {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return
            const a = (e.target as HTMLElement).closest?.("a.wk-link") as HTMLAnchorElement | null
            const href = a?.getAttribute("href") || ""
            if (!href.startsWith("#case-")) return
            const book = (document.querySelector("#work .wk-book") || document.querySelector("#work .wk-cut")) as HTMLElement | null
            if (!book) return
            e.preventDefault()
            const wide = book.classList.contains("wk-book")
            turnUpright(book, wide ? "/img/stickers/binder-brown.webp" : "/img/stickers/binder-brown-cut.webp", () => {
                window.location.hash = href
            })
        }
        document.addEventListener("click", onClick)
        return () => document.removeEventListener("click", onClick)
    }, [])
    const props: Props = { ...DEFAULTS, ...overrides }
    const {
        eyebrow,
        heading,
        intro,
        notebook,
        notebookCut,
        polaroid,
        arrow,
        hint,
        cta,
    } = props
    const cutLeft = props.cutLeft ?? 6.8
    const cutTop = props.cutTop ?? 6.5
    const cutWidth = props.cutWidth ?? 82
    const cutHeight = props.cutHeight ?? 87
    const projects: Project[] =
        Array.isArray(props.projects) && props.projects.length
            ? props.projects
            : []
    const total = projects.length

    const rootRef = React.useRef<HTMLElement>(null)
    const timers = React.useRef<number[]>([])
    const startX = React.useRef<number | undefined>(undefined)
    const [w, setW] = React.useState(1200)
    const [reduced, setReduced] = React.useState(false)
    const [cur, setCur] = React.useState(0)
    const [target, setTarget] = React.useState(0)
    const [turning, setTurning] = React.useState(false)
    const [go, setGo] = React.useState(false)
    const [fwd, setFwd] = React.useState(true)
    // wide screens: the open binder (one project per spread). Smaller: one page at a time, two pages per project
    const book = w >= 1180
    const pages = book ? total : total * 2
    React.useEffect(() => {
        setCur(0)
        setTarget(0)
    }, [book])

    React.useEffect(() => {
        const el = rootRef.current
        if (!el) return
        // use the smaller of "my width" and "the screen width": if the frame was left at a fixed
        // desktop width in a phone / tablet breakpoint, the screen still decides the layout
        const measure = () => {
            // offsetWidth is the real layout width: unlike getBoundingClientRect it ignores the canvas zoom
            const own = el.offsetWidth || el.clientWidth || 1200
            const screen =
                typeof window !== "undefined" && window.innerWidth
                    ? window.innerWidth
                    : own
            setW(Math.min(own, screen))
        }
        measure()
        window.addEventListener("resize", measure)
        window.addEventListener("orientationchange", measure)
        let ro: ResizeObserver | undefined
        if (typeof ResizeObserver !== "undefined") {
            ro = new ResizeObserver(measure)
            ro.observe(el)
        }
        return () => {
            window.removeEventListener("resize", measure)
            window.removeEventListener("orientationchange", measure)
            ro?.disconnect()
        }
    }, [])

    React.useEffect(() => {
        if (typeof window === "undefined" || !window.matchMedia) return
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
        const sync = () => setReduced(mq.matches)
        sync()
        mq.addEventListener?.("change", sync)
        return () => mq.removeEventListener?.("change", sync)
    }, [])

    React.useEffect(
        () => () => {
            timers.current.forEach((t) => window.clearTimeout(t))
        },
        []
    )

    const turnTo = (i: number) => {
        if (turning || i === cur || i < 0 || i >= pages) return
        if (reduced) {
            setCur(i)
            return
        }
        setTarget(i)
        setFwd(i > cur)
        setTurning(true)
        setGo(false)
        // wait two frames so the leaf is painted flat first, then let it swing (no stutter at the start)
        requestAnimationFrame(() => requestAnimationFrame(() => setGo(true)))
        timers.current.push(
            window.setTimeout(() => {
                setCur(i)
                setTurning(false)
                setGo(false)
            }, TURN_MS + 100)
        )
    }

    const onDown = (e: React.MouseEvent | React.TouchEvent) => {
        const t = "touches" in e ? e.touches[0] : (e as React.MouseEvent)
        startX.current = t ? t.clientX : undefined
    }
    const onUp = (e: React.MouseEvent | React.TouchEvent) => {
        const t =
            "changedTouches" in e
                ? e.changedTouches[0]
                : (e as React.MouseEvent)
        if (startX.current === undefined || !t) return
        const dx = t.clientX - startX.current
        startX.current = undefined
        if (Math.abs(dx) < 60) return
        if (dx < 0) turnTo(cur + 1)
        else turnTo(cur - 1)
    }

    const tgt = turning ? target : cur
    const sel = turning ? target : cur
    const P = (i: number) => projects[Math.max(0, Math.min(total - 1, i))]

    // desktop: which project sits where while a page is turning
    const underLeft = turning && !fwd ? tgt : cur
    const underRight = turning && fwd ? tgt : cur
    const frontFace = fwd ? cur : tgt // shown on the leaf before it turns over
    const backFace = fwd ? tgt : cur // shown on the leaf after it has turned
    const leafDeg = fwd ? (go ? -180 : 0) : go ? 0 : -180
    const shF = fwd ? (go ? 1 : 0) : go ? 0 : 1
    const shB = fwd ? (go ? 0 : 1) : go ? 1 : 0

    const nbUrl = notebook?.src
    // binder pages are plain paper, so the turning leaf is plain paper too
    const LEAF_GAP = "11%" // the ring holes at the hinge stay see-through, so the real rings always show
    // same paper colour as the binder photo, with a soft (not hard) edge by the rings
    const PAPER = "#FFFFFF"
    const leafFront: React.CSSProperties = {
        backgroundColor: "transparent",
        backgroundImage: `linear-gradient(90deg, transparent 9%, ${PAPER} ${LEAF_GAP})`,
    }
    // the back of the leaf lands on the LEFT page, which is wider (6.4% → 47.35% of the binder) than the
    // right page the leaf starts from, so the back face is wider too: no jump when the turn ends
    const BACK_W = "106.64%" // 40.95 / 38.4
    const BACK_GAP = "10.31%" // the same ring gap as the front, measured on the wider back face
    const leafBack: React.CSSProperties = {
        backgroundColor: "transparent",
        backgroundImage: `linear-gradient(270deg, transparent 8.44%, ${PAPER} ${BACK_GAP})`,
    }

    if (!total) return null

    // divider tabs, placed exactly where Shreya put them on the placement board (% of the binder)
    const TAB_SPOTS: [number, number][] = [
        [54.5, -0.6],
        [63.3, -0.6],
        [72.4, -0.6],
    ]
    const tabsDesktop = (
        <div role="tablist" aria-label="Case studies" style={{ position: "absolute", inset: 0, zIndex: 3, pointerEvents: "none" }}>
            {projects.map((pr, i) => {
                const spot = TAB_SPOTS[i] || [TAB_SPOTS[TAB_SPOTS.length - 1][0] + 9 * (i - TAB_SPOTS.length + 1), -2.3]
                return (
                    <button
                        key={i}
                        role="tab"
                        className={"wk-ptab wk-ptab-free" + (i === sel ? " is-on" : "")}
                        onClick={() => turnTo(i)}
                        aria-label={`Open case study ${pad2(i)}: ${pr.title}`}
                        aria-selected={i === sel}
                        style={{ position: "absolute", left: `${spot[0]}%`, top: `${spot[1]}%`, width: "9.1%", pointerEvents: "auto" }}
                    >
                        <span>{pad2(i)}</span>
                    </button>
                )
            })}
        </div>
    )

    const arrowBtn = (dir: "l" | "r") => {
        const disabled = dir === "l" ? cur <= 0 : cur >= total - 1
        return (
            <button
                className={"wk-arw wk-arw-" + dir}
                onClick={() => turnTo(dir === "l" ? cur - 1 : cur + 1)}
                aria-label={dir === "l" ? "Previous project" : "Next project"}
                disabled={disabled}
                style={{
                    position: "absolute",
                    [dir === "l" ? "left" : "right"]: dir === "l" ? "0.5%" : "3%",
                    top: "50%",
                    translate: "0 -50%",
                    zIndex: 8,
                    width: dir === "l" ? "5.4%" : "6.5%",
                    padding: 0,
                    border: 0,
                    background: "none",
                    cursor: disabled ? "default" : "pointer",
                    opacity: disabled ? 0.28 : 1,
                    transform: dir === "r" && arrow?.src ? "none" : undefined,
                }}
            >
                <CrayonArrow flip={dir === "l"} />
            </button>
        )
    }

    // ── desktop book ───────────────────────────────────────────────────────
    const desktop = (
        <div
            className="wk-book"
            onMouseDown={onDown}
            onMouseUp={onUp}
            onTouchStart={onDown}
            onTouchEnd={onUp}
            style={{
                position: "relative",
                width: `min(calc(100vw - 32px), 1600px, calc((100svh - 96px) * ${BOOK_RATIO.toFixed(4)}))`,
                minWidth: 560,
                marginTop: qBook(84),
                marginLeft: "50%",
                translate: "-50% 0",
                aspectRatio: `${BOOK_RATIO}`,
                containerType: "inline-size",
                perspective: 7000,
            }}
        >
            {nbUrl ? (
                <img
                    src={nbUrl}
                    alt=""
                    draggable={false}
                    style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        filter: "drop-shadow(0 30px 30px var(--shadow-soft))",
                    }}
                />
            ) : (
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background: INK,
                        borderRadius: qBook(24),
                        boxShadow: "0 2px 4px rgba(20,20,20,.06), 0 10px 24px rgba(20,20,20,.14)",
                    }}
                >
                    <div
                        style={{
                            position: "absolute",
                            left: "3.4%",
                            top: "6.5%",
                            width: "41%",
                            bottom: "6.5%",
                            background: NOTE,
                            border: "1px solid rgba(20,20,20,.12)",
                        }}
                    />
                    <div
                        style={{
                            position: "absolute",
                            left: "56.5%",
                            top: "6.5%",
                            width: "39.5%",
                            bottom: "6.5%",
                            background: NOTE,
                            border: "1px solid rgba(20,20,20,.12)",
                        }}
                    />
                </div>
            )}

            {/* page underneath, left */}
            <div
                style={{
                    position: "absolute",
                    left: "8.9%",
                    top: "7.1%",
                    width: "33.5%",
                    bottom: "9.1%",
                }}
            >
                <CasePage
                    p={P(underLeft)}
                    i={underLeft}
                    total={total}
                    frame={polaroid}
                />
            </div>
            {/* page underneath, right */}
            <div
                style={{
                    position: "absolute",
                    left: "52.3%",
                    top: "7.1%",
                    width: "31.7%",
                    bottom: "9.1%",
                }}
            >
                <ThinkingPage
                    p={P(underRight)}
                    i={underRight}
                    cta={cta}
                    padding={`${qBook(6)} ${qBook(26)} ${qBook(6)} ${qBook(20)}`}
                />
            </div>

            {/* the turning leaf: always mounted (hidden at rest) so starting a turn is instant */}
            {(
                <div
                    aria-hidden={!turning}
                    style={{
                        visibility: turning ? "visible" : "hidden",
                        pointerEvents: "none",
                        position: "absolute",
                        left: "47.35%",
                        top: "3.7%",
                        width: "38.4%",
                        bottom: "6.1%",
                        transformOrigin: "left center",
                        transformStyle: "preserve-3d",
                        transform: `rotateY(${turning ? leafDeg : 0}deg)`,
                        // gentle lift, steady swing, soft landing
                        transition: turning && go ? `transform ${TURN_MS}ms cubic-bezier(.37,.01,.22,1)` : "none",
                        willChange: "transform",
                        zIndex: 5,
                    }}
                >
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            backgroundColor: "var(--secondary)",
                            borderRadius: `0 ${qBook(4)} ${qBook(4)} 0`,
                            backfaceVisibility: "hidden",
                            WebkitBackfaceVisibility: "hidden",
                            ...leafFront,
                        }}
                    >
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                left: LEAF_GAP,
                                borderRadius: `0 ${qBook(4)} ${qBook(4)} 0`,
                                background:
                                    "linear-gradient(90deg,transparent 0%,var(--grain) 100%)",
                                opacity: shF,
                                transition: `opacity ${TURN_MS}ms ease-in`,
                                pointerEvents: "none",
                            }}
                        />
                        <div
                            style={{
                                position: "absolute",
                                left: "12.89%",
                                width: "82.55%",
                                top: "3.77%",
                                bottom: "3.33%",
                            }}
                        >
                            <ThinkingPage
                                p={P(frontFace)}
                                i={frontFace}
                                cta={cta}
                                padding={`${qBook(6)} ${qBook(26)} ${qBook(6)} ${qBook(20)}`}
                            />
                        </div>
                    </div>
                    <div
                        style={{
                            position: "absolute",
                            left: 0,
                            top: 0,
                            width: BACK_W,
                            bottom: "0.55%",
                            backgroundColor: "var(--secondary)",
                            borderRadius: `${qBook(4)} 0 0 ${qBook(4)}`,
                            transform: "rotateY(180deg)",
                            backfaceVisibility: "hidden",
                            WebkitBackfaceVisibility: "hidden",
                            ...leafBack,
                        }}
                    >
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                right: BACK_GAP,
                                borderRadius: `${qBook(4)} 0 0 ${qBook(4)}`,
                                background:
                                    "linear-gradient(270deg,transparent 0%,var(--grain) 100%)",
                                opacity: shB,
                                transition: `opacity ${TURN_MS}ms ease-out`,
                                pointerEvents: "none",
                            }}
                        />
                        <div
                            style={{
                                position: "absolute",
                                left: "6.11%",
                                width: "81.81%",
                                top: "3.79%",
                                bottom: "2.79%",
                            }}
                        >
                            <CasePage
                                p={P(backFace)}
                                i={backFace}
                                total={total}
                                frame={polaroid}
                            />
                        </div>
                    </div>
                </div>
            )}

            {arrowBtn("l")}
            {arrowBtn("r")}
            {tabsDesktop}

            <p
                style={{
                    position: "absolute",
                    left: "2%",
                    top: qBook(-70),
                    margin: 0,
                    padding: `${qBook(12)} ${qBook(16)}`,
                    maxWidth: "20%",
                    background: SAND,
                    border: "1px solid rgba(20,20,20,.12)",
                    color: INK,
                    font: `400 max(16px, ${qBook(22)})/1.2 var(--font-body)`,
                    transform: "rotate(-4deg)",
                    boxShadow: "0 2px 4px rgba(20,20,20,.06), 0 10px 24px rgba(20,20,20,.14)",
                    zIndex: 7,
                }}
            >
                {hint}
            </p>
        </div>
    )

    // ── phone / narrow tablet: the notebook cut in half. ONE page holds the whole project ──
    // the turning page hinges on the rings (right edge), like a spiral notebook
    // going forward: the NEW page swings in from the right (over the rings) and lands on top of the current one
    // going back: the current page swings away to the right and reveals the previous one underneath
    const pageUnder = fwd ? cur : tgt // page sitting underneath while the leaf moves
    const leafIdx = fwd ? tgt : cur // page that is on the moving leaf
    const topDeg = fwd ? (go ? 0 : 180) : go ? 180 : 0
    const cutUrl = notebookCut?.src
    const renderPage = (n: number) => {
        const pi = Math.floor(n / 2)
        return n % 2 === 0 ? (
            <ShowPage p={P(pi)} i={pi} pageNo={n} pageTotal={pages} frame={polaroid} />
        ) : (
            <ThinkPage p={P(pi)} i={pi} pageNo={n} pageTotal={pages} cta={cta} />
        )
    }
    const portrait = (
        <div
            onMouseDown={onDown}
            onMouseUp={onUp}
            onTouchStart={onDown}
            onTouchEnd={onUp}
            style={{
                position: "relative",
                width: "100%",
                maxWidth: `max(min(100%, calc((100svh - 150px) * ${CUT_RATIO.toFixed(4)})), min(100%, 480px))`,
                margin: "0 auto",
            }}
        >
            <div
                className="wk-cut"
                style={{
                    position: "relative",
                    zIndex: 1,
                    width: "100%",
                    marginTop: "6.4%",
                    ...(cutUrl ? {} : { aspectRatio: `${CUT_RATIO}` }),
                }}
            >
                {/* divider tabs: same spots as on the desktop page, scaled to this single page */}
                <div role="tablist" aria-label="Case studies" style={{ position: "absolute", left: 0, right: 0, bottom: "97%", zIndex: 3, pointerEvents: "none" }}>
                    {projects.map((pr, i) => {
                        const left = [24, 45, 66][i] ?? 66 + 21 * (i - 2)
                        return (
                            <button
                                key={i}
                                role="tab"
                                className={"wk-ptab wk-ptab-free" + (i === Math.floor(sel / 2) ? " is-on" : "")}
                                onClick={() => turnTo(i * 2)}
                                aria-label={`Open case study ${pad2(i)}: ${pr.title}`}
                                aria-selected={i === Math.floor(sel / 2)}
                                style={{ position: "absolute", left: `${left}%`, bottom: 0, width: "20%", pointerEvents: "auto" }}
                            >
                                <span>{pad2(i)}</span>
                            </button>
                        )
                    })}
                </div>
                {cutUrl ? (
                    <img
                        src={cutUrl}
                        alt=""
                        draggable={false}
                        style={{
                            display: "block",
                            width: "100%",
                            height: "auto",
                            filter: "drop-shadow(0 14px 16px var(--shadow-soft))",
                        }}
                    />
                ) : nbUrl ? (
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            backgroundImage: `url(${nbUrl})`,
                            backgroundSize: "200% 100%",
                            backgroundPosition: "0% 0%",
                            filter: "drop-shadow(0 14px 16px var(--shadow-soft))",
                        }}
                    />
                ) : (
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            background: INK,
                            borderRadius: 18,
                            boxShadow: "0 2px 4px rgba(20,20,20,.06), 0 10px 24px rgba(20,20,20,.14)",
                        }}
                    >
                        <div
                            style={{
                                position: "absolute",
                                left: "6.8%",
                                top: "6.5%",
                                width: "82%",
                                bottom: "6.5%",
                                background: "var(--secondary)",
                                border: "1px solid rgba(20,20,20,.12)",
                            }}
                        />
                    </div>
                )}
                <div
                    className="wk-page"
                    style={{
                        position: "absolute",
                        left: `${cutLeft}%`,
                        top: `${cutTop}%`,
                        width: `${cutWidth}%`,
                        height: `${cutHeight}%`,
                        containerType: "inline-size",
                        perspective: 4200,
                        overflow: "hidden",
                    }}
                >
                    <div style={{ position: "absolute", inset: 0 }}>{renderPage(pageUnder)}</div>
                    {turning && (
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                background: "#FFFFFF", // same white as the binder paper
                                boxShadow:
                                    "-6px 0 14px -8px var(--shadow-soft)",
                                transformOrigin: "right center",
                                transform: `rotateY(${topDeg}deg)`,
                                transition: `transform ${TURN_MS - 200}ms cubic-bezier(.45,.05,.2,1)`,
                                backfaceVisibility: "hidden",
                                WebkitBackfaceVisibility: "hidden",
                                zIndex: 4,
                            }}
                        >
                            {renderPage(leafIdx)}
                        </div>
                    )}
                </div>
            </div>
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10,
                    marginTop: 14,
                    padding: "0 4%",
                }}
            >
                {(["l", "r"] as const).map((dir, k) => {
                    const disabled = dir === "l" ? cur <= 0 : cur >= pages - 1
                    const btn = (
                        <button
                            key={dir}
                            onClick={() =>
                                turnTo(dir === "l" ? cur - 1 : cur + 1)
                            }
                            disabled={disabled}
                            aria-label={
                                dir === "l"
                                    ? "Previous page"
                                    : "Next page"
                            }
                            style={{
                                border: 0,
                                background: "none",
                                padding: 0,
                                width: "clamp(64px,20%,96px)",
                                opacity: disabled ? 0.28 : 1,
                                cursor: disabled ? "default" : "pointer",
                            }}
                        >
                            <CrayonArrow flip={dir === "l"} />
                        </button>
                    )
                    return k === 0 ? (
                        <React.Fragment key="a">
                            {btn}
                            <span
                                style={{
                                    font: '400 var(--body-sm-size)/1.3 var(--font-body)',
                                    color: "color-mix(in srgb,var(--foreground) 62%,transparent)",
                                    textAlign: "center",
                                }}
                            >
                                swipe, tap a tab, or use the arrows
                            </span>
                        </React.Fragment>
                    ) : (
                        btn
                    )
                })}
            </div>
        </div>
    )

    return (
        <section
            ref={rootRef}
            id="work"
            aria-labelledby="work-title"
            className="wk-root"
            style={{
                ...props.style,
                backgroundColor: PAPER,
                backgroundImage: GRAIN,
                backgroundSize: "24px 24px",
                ...(book ? {} : { paddingLeft: 12, paddingRight: 12 }),
            }}
        >
            <div
                className="wk-inner"
                style={book ? undefined : { maxWidth: "none" }}
            >
                <div
                    className="wk-head"
                    style={
                        book ? undefined : { padding: "0 clamp(16px,5vw,40px)" }
                    }
                >
                    <div>
                        <p className="wk-eyebrow">{eyebrow}</p>
                        <h2 id="work-title" className="wk-h2">{heading}</h2>
                    </div>
                    <p className="wk-intro">{intro}</p>
                </div>
                {book ? desktop : portrait}
            </div>
        </section>
    )
}



