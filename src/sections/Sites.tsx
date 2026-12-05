import SectionHeading from "../components/ui/SectionHeading"
import { SITES } from "../data/content"
import "./Sites.css"

/** Brands & websites — a slow marquee of browser cards. Hover pauses; every card opens the live site. */
export default function Sites() {
    const row = [...SITES, ...SITES]
    return (
        <section id="sites" className="sites grain" aria-labelledby="sites-title">
            <div className="container">
                <SectionHeading
                    id="sites-title"
                    eyebrow="brands & websites"
                    title="Real sites, live on the internet"
                    intro="I picked up Wix Studio during my internship at BrainQuest Consultancy. These are live websites from that time. Hover to pause, click a card to open the real thing."
                />
            </div>
            <div className="sites-row">
                <ul className="sites-track">
                    {row.map((s, i) => (
                        <li key={i} aria-hidden={i >= SITES.length ? true : undefined} style={{ ["--r" as string]: `${[-1.2, 1, -0.6, 1.4, -1, 0.8][i % 6]}deg` }}>
                            <a className="site-card" href={s.url.startsWith("[") ? undefined : s.url} target="_blank" rel="noopener" tabIndex={i >= SITES.length ? -1 : undefined} draggable={false}>
                                <span className="site-bar">
                                    <i /><i /><i />
                                    <span className="site-url">{s.host}</span>
                                </span>
                                {s.shot ? <img className="site-shot" src={s.shot} alt="" loading="lazy" /> : <span className="site-shot ph">[ screenshot ]</span>}
                                <span className="site-body">
                                    <span className="badge">{s.tag}</span>
                                    <span className="site-name">{s.name}</span>
                                    <span className="site-desc">{s.desc}</span>
                                    <span className="site-link link-tertiary"><span className="lt-t">Visit the live site</span><span className="lt-a" aria-hidden="true">→</span><span className="sr-only"> (opens in a new tab)</span></span>
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
