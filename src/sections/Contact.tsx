import { CONTACT } from "../data/content"
import "./Contact.css"

/** Contact — a big thank-you, three ways to reach her, and an envelope with a note. */
export default function Contact() {
    return (
        <section id="contact" className="ct section grain" aria-labelledby="ct-title">
            <div className="container ct-grid">
                <div>
                    <h2 id="ct-title" className="ct-title">Thanks for stopping by.</h2>
                    <p className="ct-sub">If something here made you curious, say hi. I read every message.</p>
                    <div className="ct-actions">
                        <a className="btn btn-default" href={CONTACT.emailHref}>{CONTACT.email} <span className="arr" aria-hidden="true">→</span></a>
                        <a className="btn btn-outline" href={CONTACT.linkedin} target="_blank" rel="noopener">LinkedIn</a>
                    </div>
                </div>
                <div className="ct-env" aria-label="A note from Shreya">
                    <img className="ct-env-back" src="/img/stickers/envelope-open.webp" alt="" draggable={false} />
                    <div className="ct-note">
                        <p className="ct-note-k">a note, from me to you</p>
                        <p className="ct-note-t">{CONTACT.note}</p>
                        <p className="ct-sign">Shreya</p>
                    </div>
                    <img className="ct-env-front" src="/img/stickers/envelope-open.webp" alt="" draggable={false} />
                </div>
            </div>
        </section>
    )
}
