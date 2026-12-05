import * as React from "react"
import ScribbleLink from "../components/ui/ScribbleLink"
import "./AboutScrapbook.css"

/**
 * About — "Designer pass": a lanyard ID badge (photo + details) that sways gently,
 * next to the story. Soft shadows (no hard ink shadow) in this section.
 * The words of the story fill from pale to ink as the section scrolls into view.
 */

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

/** words that fill from pale to ink; `from` = index of the first word, `lit` = how many words are inked */
function Words({ text, from, lit }: { text: string; from: number; lit: number }) {
    const words = text.split(/\s+/).filter(Boolean)
    return (
        <>
            {words.map((w, i) => {
                const t = clamp(lit - (from + i), 0, 1)
                return (
                    <span key={i} style={{ opacity: (0.16 + t * 0.84).toFixed(3) }}>
                        {w}
                        {i < words.length - 1 ? " " : ""}
                    </span>
                )
            })}
        </>
    )
}

export default function AboutScrapbook({
    title = "About me",
    lead = "Hi, I’m Shreya, a designer from Jaipur.",
    body = "I’m in my final year of Computer Science, I’ve built real websites during my internship at BrainQuest Consultancy, and I’m growing into a forward deployed designer: someone who works right next to the people a product is for.",
    placeholder = "",
    passLabel = "Designer pass",
    passNo = "SR · 2026",
    passSub = "Shreya Rathore · Portfolio",
    name = "Shreya Rathore",
    fields = [
        { k: "Name", v: "Shreya" },
        { k: "Role", v: "FDD" },
        { k: "Studying", v: "B.Tech CSE" },
        { k: "Based in", v: "Jaipur, India" },
    ],
    holderLine = "The holder of this card starts every project with the question, not the pixels.",
    passCode = "JPR-01-26",
    monogram = "SR",
    ctaLabel = "More about me",
    ctaLink = "#about",
    photo = "/img/about-photo.webp",
    badge = "/img/stickers/badge-v3.webp",
    strap = "/img/stickers/badge-strap.webp",
    sparkles = "/img/stickers/sparkles.webp",
    scrollFill = true,
}: {
    title?: string
    lead?: string
    body?: string
    placeholder?: string
    passLabel?: string
    passNo?: string
    passSub?: string
    name?: string
    fields?: { k: string; v: string }[]
    holderLine?: string
    passCode?: string
    monogram?: string
    ctaLabel?: string
    ctaLink?: string
    photo?: string
    badge?: string
    strap?: string
    sparkles?: string
    scrollFill?: boolean
}) {
    const rootRef = React.useRef<HTMLElement>(null)
    const [p, setP] = React.useState(0)
    const [reduced, setReduced] = React.useState(false)

    React.useEffect(() => {
        const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
        const sync = () => setReduced(mq.matches)
        sync()
        mq.addEventListener("change", sync)
        return () => mq.removeEventListener("change", sync)
    }, [])

    // scroll progress: 0 when the section enters the bottom of the screen, 1 when it is well inside
    React.useEffect(() => {
        let raf = 0
        const read = () => {
            raf = 0
            const el = rootRef.current
            if (!el) return
            const r = el.getBoundingClientRect()
            const vh = window.innerHeight || 800
            const start = vh * 0.92
            const end = vh * 0.28
            const next = clamp((start - r.top) / (start - end), 0, 1)
            setP((old) => (Math.abs(old - next) < 0.004 ? old : next))
        }
        const on = () => {
            if (!raf) raf = requestAnimationFrame(read)
        }
        read()
        window.addEventListener("scroll", on, { passive: true })
        window.addEventListener("resize", on)
        return () => {
            window.removeEventListener("scroll", on)
            window.removeEventListener("resize", on)
            if (raf) cancelAnimationFrame(raf)
        }
    }, [])

    const n1 = lead.split(/\s+/).filter(Boolean).length
    const n2 = body.split(/\s+/).filter(Boolean).length
    const fill = !scrollFill || reduced ? 1 : p
    const lit = fill * (n1 + n2 + 4)

    return (
        <section ref={rootRef} id="about" className="ab-root grain" aria-labelledby="about-title">
            <div className="ab-wrap">
                <div className="ab-badge-col">
                    <div className="ab-swing">
                        <span className="ab-strap" style={{ backgroundImage: `url(${strap})` }} aria-hidden="true" />
                        <div className="ab-badge">
                            <img className="ab-badge-img" src={badge} alt="" />
                            <div className="ab-card">
                                <div className="ab-card-in">
                                <div className="ab-card-head">
                                    <p className="ab-pass">{passLabel}</p>
                                    <span className="ab-no">{passNo}</span>
                                </div>
                                <p className="ab-sub">{passSub}</p>
                                <div className="ab-card-mid">
                                    <dl className="ab-fields">
                                        {fields.map((f) => (
                                            <div key={f.k}>
                                                <dt>{f.k}</dt>
                                                <dd>{f.v}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                    <div className="ab-pic">
                                        {photo ? <img src={photo} alt={`Portrait of ${name}`} loading="lazy" /> : <span className="ab-pic-ph">[ your photo ]</span>}
                                    </div>
                                </div>
                                <div className="ab-card-foot">
                                    <p className="ab-holder">{holderLine}</p>
                                    <div className="ab-seal">
                                        <span className="ab-ring">{monogram}</span>
                                        <span className="ab-code">{passCode}</span>
                                    </div>
                                </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="ab-story">
                    {sparkles && <img className="ab-sparkles" src={sparkles} alt="" />}
                    <h2 id="about-title" className="ab-title">{title}</h2>
                    <p className="ab-lead">
                        <Words text={lead} from={0} lit={lit} />
                    </p>
                    <p className="ab-body">
                        <Words text={body} from={n1} lit={lit} />
                    </p>
                    {placeholder && <p className="ab-ph">{placeholder}</p>}
                    {ctaLabel && (
                        <div className="ab-cta">
                            <ScribbleLink href={ctaLink}>{ctaLabel}</ScribbleLink>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}
