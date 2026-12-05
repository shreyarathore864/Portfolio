import * as React from "react"
import SectionHeading from "../components/ui/SectionHeading"
import { MADE_OF, SONG } from "../data/content"
import "./MadeOf.css"

/** Things I'm made of — a collage of objects; hover / focus / tap one to read its little story. */
export default function MadeOf() {
    const [open, setOpen] = React.useState<number | null>(null)
    const all = [...MADE_OF.map((o) => ({ ...o, song: false })), { label: "Songs on repeat", kicker: "my playlist", src: "", x: 14, y: 334, w: 240, text: SONG.text, song: true, spin: false }]
    return (
        <section id="made-of" className="mo section grain" aria-labelledby="mo-title">
            <div className="container">
                <SectionHeading id="mo-title" eyebrow="hover over things" title="Things I’m made of" intro="This isn’t a skills list. It’s the stuff that keeps showing up in my life, and sneaks into my work when I’m not looking. Poke around, every one has a little story." />
                <ul className="mo-board">
                    {all.map((o, i) => (
                        <li
                            key={o.label}
                            className={"mo-item" + (o.spin ? " is-spin" : "") + (o.song ? " is-song" : "") + (open === i ? " is-open" : "") + (o.y > 380 ? " pop-up" : "")}
                            style={{ ["--x" as string]: o.x, ["--y" as string]: o.y, ["--w" as string]: o.w } as React.CSSProperties}
                            onMouseLeave={() => setOpen((v) => (v === i ? null : v))}
                        >
                            <button className="mo-btn" aria-expanded={open === i} aria-controls={`mo-pop-${i}`} onClick={() => setOpen((v) => (v === i ? null : i))}>
                                {o.song ? (
                                    <span className="mo-song">
                                        <span className="mo-song-top">
                                            <img src="/img/stickers/vinyl.webp" alt="" />
                                            <span><em>on repeat</em>{SONG.title}</span>
                                        </span>
                                        <span className="mo-song-bar" aria-hidden="true"><i /></span>
                                        <span className="mo-song-bot">{SONG.artist}<b aria-hidden="true">▶</b></span>
                                    </span>
                                ) : (
                                    <img src={o.src} alt="" loading="lazy" />
                                )}
                                <span className="sr-only">{o.label}</span>
                            </button>
                            <div id={`mo-pop-${i}`} className="mo-pop" role="region" aria-label={o.label}>
                                <p className="mo-kicker">{o.kicker}</p>
                                <p className="mo-label">{o.label}</p>
                                <p className="mo-text">{o.text}</p>
                            </div>
                        </li>
                    ))}
                    <li className="mo-code" aria-label={`Spotify code for ${SONG.title} by ${SONG.artist}`}>
                        <img src="/img/spotify-code.webp" alt="Scannable Spotify code" loading="lazy" />
                        <p className="mo-code-k">scan it, press play</p>
                        <p className="mo-code-s">{SONG.title} · {SONG.artist}</p>
                    </li>
                    <li aria-hidden="true" className="mo-deco" style={{ ["--x" as string]: 370, ["--y" as string]: 200, ["--w" as string]: 56, ["--r" as string]: "-8deg" } as React.CSSProperties}><img src="/img/stickers/sparkles.webp" alt="" /></li>
                    <li aria-hidden="true" className="mo-deco" style={{ ["--x" as string]: 690, ["--y" as string]: 230, ["--w" as string]: 40, ["--r" as string]: "12deg" } as React.CSSProperties}><img src="/img/stickers/sparkles.webp" alt="" /></li>
                    <li aria-hidden="true" className="mo-deco" style={{ ["--x" as string]: 690, ["--y" as string]: 330, ["--w" as string]: 84, ["--r" as string]: "14deg" } as React.CSSProperties}><img src="/img/stickers/bow.webp" alt="" /></li>
                </ul>
            </div>
        </section>
    )
}
