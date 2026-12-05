import * as React from "react"
import { CONTACT } from "../data/content"
import "./Footer.css"

const timeIST = () =>
    new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true }).toUpperCase() + " IST"

/** Footer — big name, live local time in Jaipur, availability, menu and links. */
export default function Footer() {
    const [time, setTime] = React.useState(timeIST)
    React.useEffect(() => {
        const t = setInterval(() => setTime(timeIST()), 20000)
        return () => clearInterval(t)
    }, [])
    return (
        <footer className="ft grain">
            <div className="container">
                <p className="ft-name" aria-hidden="true">Shreya<br />Rathore</p>
                <div className="ft-cols">
                    <div>
                        <h2 className="ft-h">local time</h2>
                        <p className="ft-time"><time>{time}</time></p>
                        <p className="ft-small">Jaipur, India</p>
                    </div>
                    <div>
                        <h2 className="ft-h">availability</h2>
                        <p className="ft-avail"><span className="ft-dot" aria-hidden="true" />{CONTACT.availability}</p>
                        <p className="ft-small">{CONTACT.availabilityNote}</p>
                    </div>
                    <nav aria-label="Footer">
                        <h2 className="ft-h">menu</h2>
                        <ul className="ft-list">
                            <li><a href="#top">Home</a></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#work">Work</a></li>
                            <li><a href="#resume">Resume</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </nav>
                    <div>
                        <h2 className="ft-h">elsewhere</h2>
                        <ul className="ft-list">
                            <li><a href={CONTACT.linkedin}>LinkedIn</a></li>
                            <li><a href={CONTACT.emailHref}>Email</a></li>
                        </ul>
                    </div>
                </div>
                <div className="ft-bottom">
                    <p>© 2026 Shreya Rathore</p>
                    <p className="ft-chai">powered by coffee and unrealistic deadlines</p>
                    <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
                </div>
            </div>
        </footer>
    )
}
