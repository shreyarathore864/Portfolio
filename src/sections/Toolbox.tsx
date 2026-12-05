import SectionHeading from "../components/ui/SectionHeading"
import { TOOLS } from "../data/content"
import "./Toolbox.css"

/** The toolbox — tool tiles; hovering or focusing one shows what it's really for. */
export default function Toolbox() {
    return (
        <section id="toolbox" className="toolbox section grain" aria-labelledby="toolbox-title">
            <div className="container">
                <SectionHeading id="toolbox-title" eyebrow="the toolbox" title="What I make things with" intro="The tools change, the questions don’t. Hover over one and I’ll tell you what it’s really for." />
                <ul className="tb-grid">
                    {TOOLS.map((t, i) => (
                        <li key={t.name} className="tb-item" style={{ ["--r" as string]: `${[-2, 1.5, -1, 2, -1.5, 1, -2.5][i % 7]}deg` }}>
                            <button className="tb-tile" aria-describedby={`tb-${i}`}>
                                <img src={t.icon} alt="" width="56" height="56" loading="lazy" />
                                <span className="tb-name">{t.name}</span>
                            </button>
                            <span role="tooltip" id={`tb-${i}`} className="tb-pop">
                                <strong>{t.name}</strong>
                                {t.note}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
