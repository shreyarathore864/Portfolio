import * as React from "react"
import SectionHeading from "../components/ui/SectionHeading"
import { STEPS } from "../data/content"
import "./Process.css"

/** How I think — six questions strung on a wavy red line. Scroll draws it; tap a step (or its dot) and the pin glides there. */
const XS = [90, 300, 510, 720, 930, 1140]
const YS = [150, 330, 150, 330, 150, 330]
const WAVE = "M 90 150 C 160 150, 230 330, 300 330 S 440 150, 510 150 S 650 330, 720 330 S 860 150, 930 150 S 1070 330, 1140 330"

export default function Process() {
    const ref = React.useRef<HTMLDivElement>(null)
    const pathRef = React.useRef<SVGPathElement>(null)
    const clickY = React.useRef(0)
    const [scrollP, setScrollP] = React.useState(0)
    const [manual, setManual] = React.useState<number | null>(null)
    const [active, setActive] = React.useState<number | null>(null)

    React.useEffect(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        if (reduce) return setScrollP(1)
        let raf = 0
        const read = () => {
            raf = 0
            const el = ref.current
            if (!el) return
            const vh = window.innerHeight
            // The line only moves on to a step once that step's card has actually come into view,
            // and never past a step whose card hasn't appeared yet.
            const cards = el.querySelectorAll<HTMLElement>(".pr-step")
            let prev = 1
            let sum = 0
            cards.forEach((c, i) => {
                if (i === 0) return
                const entered = Math.max(0, Math.min(1, (vh - 90 - c.getBoundingClientRect().top) / 140))
                prev = Math.min(entered, prev)
                sum += prev
            })
            setScrollP(sum / (cards.length - 1))
            // scrolling away from where she tapped hands control back to the scroll
            setManual((m) => (m !== null && Math.abs(window.scrollY - clickY.current) > 140 ? null : m))
        }
        const on = () => { if (!raf) raf = requestAnimationFrame(read) }
        read()
        window.addEventListener("scroll", on, { passive: true })
        window.addEventListener("resize", on)
        return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on) }
    }, [])

    const pick = (i: number) => {
        clickY.current = window.scrollY
        setManual(i / 5)
        setActive(i)
    }
    const onKey = (e: React.KeyboardEvent) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
        e.preventDefault()
        const next = Math.max(0, Math.min(STEPS.length - 1, (active ?? (e.key === "ArrowRight" ? -1 : STEPS.length)) + (e.key === "ArrowRight" ? 1 : -1)))
        pick(next)
        ;(ref.current?.querySelectorAll<HTMLButtonElement>(".pr-hit")[next])?.focus()
    }

    const p = manual ?? scrollP
    const glide = manual !== null
    const path = pathRef.current
    const pt = path ? path.getPointAtLength(path.getTotalLength() * p) : { x: XS[0], y: YS[0] }

    return (
        <section id="process" className="process section grain" aria-labelledby="process-title">
            <div className="container">
                <SectionHeading id="process-title" eyebrow="my process" title="Six questions I keep asking" intro="Step by step, this is how I approach most problems. Scroll to watch it draw itself, or tap a step to jump there." />
                <div className={"pr-board" + (glide ? " is-glide" : "")} ref={ref} onKeyDown={onKey}>
                    <svg className="pr-wave" viewBox="0 0 1230 480" preserveAspectRatio="none" aria-hidden="true">
                        <path className="pr-track" d={WAVE} pathLength={1} />
                        <path className="pr-line" d={WAVE} pathLength={1} style={{ strokeDashoffset: 1 - p }} />
                        <path ref={pathRef} d={WAVE} fill="none" stroke="none" />
                        {XS.map((x, i) => (
                            <circle key={x} className={"pr-dot" + (p >= i / 5 - 0.02 ? " is-on" : "") + (active === i ? " is-active" : "")} cx={x} cy={YS[i]} r="11" onClick={() => pick(i)} />
                        ))}
                    </svg>
                    <span className="pr-pin" aria-hidden="true" style={{ left: `${(pt.x / 1230) * 100}%`, top: pt.y }} />
                    <ol className="pr-steps">
                        {STEPS.map((s, i) => (
                            <li key={s.no} className={"pr-step" + (i % 2 ? " is-low" : "") + (p >= i / 5 - 0.02 ? " is-on" : "") + (active === i ? " is-active" : "")} style={{ ["--x" as string]: XS[i], ["--rot" as string]: `${[-3, 2, -2, 3, -3, 2][i]}deg` } as React.CSSProperties}>
                                <img className="pr-img" src={s.img} alt="" style={{ width: s.w }} loading="lazy" draggable={false} />
                                <button type="button" className="pr-hit" aria-pressed={active === i} onClick={() => pick(i)}>
                                    <span className="pr-no">{s.no}</span>
                                    <span className="pr-name">{s.name}</span>
                                    <span className="pr-q">{s.q}</span>
                                </button>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    )
}
