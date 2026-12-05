import * as React from "react"
import { CASE_STUDIES, type Frame } from "../data/caseStudies"
import "./CaseStudy.css"

const pad2 = (n: number) => String(n + 1).padStart(2, "0")

/** a phone (iPhone 16 Pro Max frame) showing one app screen */
function Phone({ src, alt }: { src: string; alt: string }) {
    return (
        <div className="cs-phone">
            <div className="cs-phone-screen">
                <img src={src} alt={alt} loading="lazy" draggable={false} />
            </div>
            <img className="cs-phone-frame" src="/img/work/iphone-frame.webp" alt="" draggable={false} />
        </div>
    )
}

/** one chapter = one sheet of paper; its number matches the divider tab that jumps to it */
function Chapter({ id, n, label, title, children, className = "" }: { id: string; n: number; label: string; title: string; children: React.ReactNode; className?: string }) {
    return (
        <article id={`ch-${id}`} className={"cs-sheet " + className} aria-labelledby={`ch-${id}-h`}>
            <div className="cs-sheet-body">
                <p className="cs-chap">
                    <span>{pad2(n)}</span> {label}
                </p>
                <h2 id={`ch-${id}-h`} className="cs-h2">
                    {title}
                </h2>
                {children}
            </div>
        </article>
    )
}

/** drawings pinned to the page like a comic strip, each with a hand-written caption */
function Strip({ frames, start = 1 }: { frames: Frame[]; start?: number }) {
    return (
        <ol className="cs-strip">
            {frames.map((f, i) => (
                <li key={f.src} className="cs-frame" style={{ ["--tilt" as string]: `${[-1.4, 1, -0.6, 1.3][i % 4]}deg` }}>
                    <span className="cs-tape" aria-hidden="true" />
                    <img src={f.src} alt={f.title} loading="lazy" draggable={false} />
                    <p className="cs-frame-t">
                        <span>{String(start + i).padStart(2, "0")}</span> {f.title}
                    </p>
                    <p className="cs-frame-d">{f.text}</p>
                </li>
            ))}
        </ol>
    )
}

/** quotes you flip through, like notes from the interviews */
function Quotes({ quotes }: { quotes: { who: string; role: string; text: string }[] }) {
    const [i, setI] = React.useState(0)
    const q = quotes[i]
    return (
        <div className="cs-quotes">
            <figure className="cs-quote" key={i}>
                <blockquote>“{q.text}”</blockquote>
                <figcaption>
                    {q.who}, {q.role}
                </figcaption>
            </figure>
            <div className="cs-quote-nav">
                <span className="cs-quote-count">
                    {i + 1} / {quotes.length}
                </span>
                <button type="button" className="link-tertiary" onClick={() => setI((i + 1) % quotes.length)}>
                    <span className="lt-t">Next quote</span> <span className="lt-a" aria-hidden="true">→</span>
                </button>
            </div>
        </div>
    )
}

/** the same job, before and after: a switch the reader can flip */
function BeforeAfter({ before, after }: { before: string[]; after: string[] }) {
    const [on, setOn] = React.useState<"before" | "after">("before")
    const list = on === "before" ? before : after
    return (
        <div className="cs-ba">
            <div className="cs-ba-switch" role="tablist" aria-label="Listing one product">
                {(["before", "after"] as const).map((k) => (
                    <button key={k} role="tab" aria-selected={on === k} className={on === k ? "is-on" : ""} onClick={() => setOn(k)}>
                        {k === "before" ? "Today" : "With the agent"}
                    </button>
                ))}
            </div>
            <ol className={"cs-ba-list is-" + on} key={on}>
                {list.map((s, i) => (
                    <li key={s} style={{ animationDelay: `${i * 60}ms` }}>
                        {s}
                    </li>
                ))}
            </ol>
            <p className="cs-ba-count">
                {list.length} steps, {on === "before" ? "most of them done twice" : "the seller approves the last one"}
            </p>
        </div>
    )
}

/** Full case study: the notebook stands upright, and the chapters hang below it like pages.
 *  Numbered divider tabs on the right edge jump between chapters and show where you are. */
export default function CaseStudy({ slug }: { slug: string }) {
    const cs = CASE_STUDIES.find((c) => c.slug === slug)
    const [active, setActive] = React.useState(0)

    React.useEffect(() => {
        document.title = cs ? `${cs.title} · Shreya Rathore` : "Shreya Rathore"
        return () => {
            document.title = "Shreya Rathore · Portfolio"
        }
    }, [cs])

    // highlight the tab of the chapter you're reading (the last one lights up once you reach the end)
    React.useEffect(() => {
        if (!cs) return
        const els = cs.chapters.map((c) => document.getElementById(`ch-${c.id}`)).filter(Boolean) as HTMLElement[]
        let raf = 0
        const update = () => {
            raf = 0
            const line = window.innerHeight * 0.4
            let i = 0
            els.forEach((el, k) => {
                if (el.getBoundingClientRect().top < line) i = k
            })
            const last = els[els.length - 1]
            if (last && last.getBoundingClientRect().bottom < window.innerHeight - 40) i = els.length - 1
            setActive(i)
        }
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update)
        }
        update()
        window.addEventListener("scroll", onScroll, { passive: true })
        window.addEventListener("resize", onScroll)
        return () => {
            window.removeEventListener("scroll", onScroll)
            window.removeEventListener("resize", onScroll)
            if (raf) cancelAnimationFrame(raf)
        }
    }, [cs])

    if (!cs) {
        return (
            <section className="cs-root">
                <p className="cs-missing">
                    This case study isn’t written yet. <a href="#work">Back to the notebook</a>
                </p>
            </section>
        )
    }

    const go = (id: string) => (e: React.MouseEvent) => {
        e.preventDefault() // keep the #case- route in the address bar
        const el = document.getElementById(`ch-${id}`)
        if (!el) return
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        const top = el.getBoundingClientRect().top + window.scrollY - 96
        window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" })
    }
    const nextCase = CASE_STUDIES.find((c) => c.project > cs.project)
    const C = (id: string) => cs.chapters.findIndex((c) => c.id === id)
    const L = (id: string) => cs.chapters[C(id)].label

    return (
        <section className="cs-root grain" aria-labelledby="cs-title">
            <a className="cs-back" href="#work">
                ← go back
            </a>

            <div className="cs-book">
                {/* the upright notebook: leather on top, cover page */}
                <div className="cs-cover">
                    <img className="cs-cover-img" src="/img/case/cover-brown.webp" alt="" draggable={false} />
                    <div className="cs-cover-page">
                        <div className="cs-hero">
                            <p className="cs-kicker">
                                case study {pad2(cs.project)} · {cs.kicker}
                            </p>
                            <h1 id="cs-title" className="cs-title">
                                {cs.title}
                            </h1>
                            <div className="cs-hero-phones">
                                {cs.flow.slice(0, 3).map((f) => (
                                    <Phone key={f.src} src={f.src} alt={f.alt} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <img className="cs-rings" src="/img/case/rings-brown.webp" alt="" draggable={false} />

                <div className="cs-binder">
                <div className="cs-pages">
                    {/* numbered divider tabs: one per chapter, stuck to the right edge of the pages */}
                    <nav className="cs-index" aria-label="Chapters">
                        <div className="cs-index-in">
                        {cs.chapters.map((c, i) => (
                            <a
                                key={c.id}
                                href={`#ch-${c.id}`}
                                onClick={go(c.id)}
                                className={"cs-itab" + (i === active ? " is-on" : "")}
                                aria-current={i === active ? "true" : undefined}
                                aria-label={`${pad2(i)} ${c.label}`}
                            >
                                <span className="cs-itab-n">{pad2(i)}</span>
                                <span className="cs-itab-l">{c.label}</span>
                            </a>
                        ))}
                        </div>
                    </nav>

                    {/* intro sheet with the punched holes */}
                    <article className="cs-sheet cs-sheet-first">
                        {/* the back cover ends with this first page; every page after it hangs below, joined on */}
                        <div className="cs-leather" aria-hidden="true">
                            <span className="cs-leather-sides" />
                            <img className="cs-leather-cap" src="/img/case/leather-bottom-brown.webp" alt="" draggable={false} />
                        </div>
                        <img className="cs-sheet-holes" src="/img/case/sheet-top-brown.webp" alt="" draggable={false} />
                        <div className="cs-sheet-body cs-intro">
                            <p className="cs-lede">{cs.tagline}</p>
                            <dl className="cs-facts">
                                {cs.facts.map((f) => (
                                    <div key={f.k}>
                                        <dt>{f.k}</dt>
                                        <dd>{f.v}</dd>
                                    </div>
                                ))}
                            </dl>
                            <p className="cs-hint">The numbered tabs jump to each chapter</p>
                        </div>
                    </article>

                    <Chapter id="story" n={C("story")} label={L("story")} title="It starts with a new product.">
                        <p className="cs-p cs-measure">Before any screens, I storyboarded what a seller’s day looks like when one product has to go to more than one store.</p>
                        <Strip frames={cs.story} />
                        <p className="cs-p cs-measure cs-after">That third frame, the checking and the worrying, is where sellers were losing their time. So that’s what I set out to fix.</p>
                    </Chapter>

                    <Chapter id="listening" n={C("listening")} label={L("listening")} title="I asked the people doing it.">
                        <p className="cs-p cs-measure">{cs.listenIntro}</p>
                        <div className="cs-people">
                            {cs.people.map((p) => (
                                <div className="cs-person" key={p.name}>
                                    <p className="cs-person-n">
                                        {p.name} <span>“{p.archetype}”</span>
                                    </p>
                                    <p className="cs-person-r">{p.role}</p>
                                    <p className="cs-person-l">{p.line}</p>
                                </div>
                            ))}
                        </div>
                        <Quotes quotes={cs.quotes} />
                    </Chapter>

                    <Chapter id="problem" n={C("problem")} label={L("problem")} title="Five things kept coming up.">
                        <p className="cs-p cs-measure">{cs.problem}</p>
                        <ol className="cs-pains">
                            {cs.pains.map((p) => (
                                <li key={p.t}>
                                    <p className="cs-pain-t">{p.t}</p>
                                    <p className="cs-pain-d">{p.d}</p>
                                </li>
                            ))}
                        </ol>
                        <div className="cs-goal">
                            <p className="cs-goal-k">My goal</p>
                            <p className="cs-goal-t">{cs.goal}</p>
                        </div>
                    </Chapter>

                    <Chapter id="looking" n={C("looking")} label={L("looking")} title="Others solve a piece of it.">
                        <p className="cs-p cs-measure">{cs.lookIntro}</p>
                        <div className="cs-rivals">
                            {cs.rivals.map((r) => (
                                <div className="cs-rival" key={r.name}>
                                    <p className="cs-rival-n">{r.name}</p>
                                    <p className="cs-rival-tag">{r.tag}</p>
                                    <ul>
                                        {r.good.map((g) => (
                                            <li key={g}>{g}</li>
                                        ))}
                                    </ul>
                                    <p className="cs-rival-gap">
                                        <span>Gap</span> {r.gap}
                                    </p>
                                </div>
                            ))}
                        </div>
                        <p className="cs-callout">{cs.insight}</p>
                    </Chapter>

                    <Chapter id="idea" n={C("idea")} label={L("idea")} title="One input. A listing for every store.">
                        <p className="cs-p cs-measure">The same seller, the same product. This time an agent does the repeat work.</p>
                        <Strip frames={cs.idea} start={4} />
                        <h3 className="cs-h3">Listing one product, before and after</h3>
                        <BeforeAfter before={cs.before} after={cs.after} />
                    </Chapter>

                    <Chapter id="decisions" n={C("decisions")} label={L("decisions")} title="The calls I made, and why.">
                        <ol className="cs-list">
                            {cs.decisions.map((d) => (
                                <li key={d.t}>
                                    <p className="cs-dec-t">{d.t}</p>
                                    <p className="cs-dec-w">{d.why}</p>
                                </li>
                            ))}
                        </ol>
                    </Chapter>

                    <Chapter id="flow" n={C("flow")} label={L("flow")} title="How it flows.">
                        <div className="cs-flow">
                            {cs.flow.map((f, i) => (
                                <figure key={f.src}>
                                    <Phone src={f.src} alt={f.alt} />
                                    <figcaption>
                                        <span>{String(i + 1).padStart(2, "0")}</span> {f.caption}
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    </Chapter>

                    <Chapter id="changes" n={C("changes")} label={L("changes")} title="What it gives back.">
                        <Strip frames={cs.changes} start={7} />
                        <h3 className="cs-h3">How I’d know it works</h3>
                        <ul className="cs-measures">
                            {cs.measures.map((m) => (
                                <li key={m}>{m}</li>
                            ))}
                        </ul>
                    </Chapter>

                    <Chapter id="redo" n={C("redo")} label={L("redo")} title="Looking back." className="cs-sheet-last">
                        <div className="cs-two">
                            <p className="cs-p">{cs.redo}</p>
                            <div className="cs-end">
                                <a className="link-tertiary" href="#work">
                                    <span className="lt-a" aria-hidden="true">←</span> <span className="lt-t">Back to the notebook</span>
                                </a>
                                {nextCase && (
                                    <a className="link-tertiary" href={`#case-${nextCase.slug}`}>
                                        <span className="lt-t">Next case study</span> <span className="lt-a" aria-hidden="true">→</span>
                                    </a>
                                )}
                            </div>
                        </div>
                    </Chapter>
                </div>
                </div>
            </div>
        </section>
    )
}
