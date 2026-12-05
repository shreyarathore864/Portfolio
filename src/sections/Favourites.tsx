import * as React from "react"
import SectionHeading from "../components/ui/SectionHeading"
import { FAVOURITES } from "../data/content"
import "./Favourites.css"

/** Tabs I never close — three device cards; each opens a dialog with the whole collection. */
export default function Favourites() {
    const [cat, setCat] = React.useState(-1)
    const [item, setItem] = React.useState(0)
    const dlg = React.useRef<HTMLDialogElement>(null)

    React.useEffect(() => {
        const d = dlg.current
        if (!d) return
        if (cat >= 0 && !d.open) d.showModal()
        if (cat < 0 && d.open) d.close()
    }, [cat])

    const openCat = (i: number) => { setItem(0); setCat(i) }
    const c = cat >= 0 ? FAVOURITES[cat] : null
    const sel = c?.items[item]

    return (
        <section id="favourites" className="fav section grain" aria-labelledby="fav-title">
            <div className="container">
                <SectionHeading id="fav-title" eyebrow="currently inspired by" title="Tabs I never close" intro="Apps, websites and creators I keep going back to. Tap a card to open the whole collection." />
                <div className="fav-cards">
                    <button className="fav-card fav-phone" onClick={() => openCat(0)}>
                        <span className="fav-notch" aria-hidden="true" />
                        <span className="fav-kind">apps I like</span>
                        <img className="fav-shot" src="/img/favourites/apps-collage.webp" alt="Illustrations of Blinkit, Spotify and Discord" draggable={false} />
                        <span className="fav-caption">{FAVOURITES[0].items.map((a) => a.name).join(" · ")}</span>
                        <span className="fav-more">Tap to see more →</span>
                    </button>
                    <button className="fav-card fav-browser" onClick={() => openCat(1)}>
                        <span className="fav-bar" aria-hidden="true"><i /><i /><i /><span>tabs I never close</span></span>
                        <span className="fav-kind">websites I like</span>
                        <img className="fav-shot" src="/img/favourites/websites-collage.webp" alt="Collage of the Minh Pham, James Chugh and Heat Bureau websites" draggable={false} />
                        <span className="fav-caption">{FAVOURITES[1].items.map((w) => w.name).join(" · ")}</span>
                        <span className="fav-more">Tap to see more →</span>
                    </button>
                    <button className="fav-card fav-creator" onClick={() => openCat(2)}>
                        <span className="fav-kind">creators I like</span>
                        <span className="fav-people">
                            {FAVOURITES[2].items.map((p) => (
                                <span key={p.name} className="fav-row">{p.img ? <img className="fav-avatar" src={p.img} alt="" draggable={false} /> : <span className="fav-avatar ph">[ photo ]</span>}<span className="fav-name">{p.name}</span></span>
                            ))}
                        </span>
                        <span className="fav-more">Tap to see more →</span>
                    </button>
                </div>
            </div>

            <dialog ref={dlg} className="fav-dlg" aria-labelledby="fav-dlg-title" onClose={() => setCat(-1)} onClick={(e) => e.target === dlg.current && setCat(-1)}>
                {c && sel && (
                    <div className="fav-sheet">
                        <div className="fav-sheet-top">
                            <h3 id="fav-dlg-title">{c.kind}</h3>
                            <button className="btn btn-outline" onClick={() => setCat(-1)}>Close <span aria-hidden="true">✕</span></button>
                        </div>
                        <div className="fav-sheet-body">
                            <div className="fav-side">
                                <ul className="fav-list" role="listbox" aria-label={c.kind}>
                                    {c.items.map((it, k) => (
                                        <li key={k} role="option" aria-selected={k === item}>
                                            <button className={k === item ? "is-on" : ""} onClick={() => setItem(k)}>
                                                <span>{String(k + 1).padStart(2, "0")}</span> {it.name}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                                {sel.img ? <img className={"fav-detail-shot" + (c.kind.startsWith("creators") ? " is-avatar" : "")} src={sel.img} alt={`Illustration for ${sel.name}`} draggable={false} /> : <div className="fav-detail-shot ph">[ picture ]</div>}
                            </div>
                            <div className="fav-main">
                                <dl className="fav-detail" aria-live="polite">
                                    <dt>why I like it</dt><dd>{sel.why}</dd>
                                    <dt>what I notice</dt><dd>{sel.notice}</dd>
                                    <dt>what it taught me</dt><dd>{sel.taught}</dd>
                                </dl>
                                {sel.url && (
                                    <a className="link-tertiary" href={sel.url} target="_blank" rel="noopener">
                                        <span className="lt-t">Visit website</span><span className="lt-a" aria-hidden="true">→</span><span className="sr-only"> (opens in a new tab)</span>
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </dialog>
        </section>
    )
}
