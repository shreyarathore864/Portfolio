import SiteNav from "./sections/SiteNav"
import Hero from "./sections/Hero"
// import HeroChat from "./sections/HeroChat" // second hero, turned off for now
import AboutScrapbook from "./sections/AboutScrapbook"
import SelectedWork from "./sections/SelectedWork"
import Sites from "./sections/Sites"
import Process from "./sections/Process"
import Toolbox from "./sections/Toolbox"
import Favourites from "./sections/Favourites"
import Playground from "./sections/Playground"
import MadeOf from "./sections/MadeOf"
import Contact from "./sections/Contact"
import Footer from "./sections/Footer"
import CaseStudy from "./sections/CaseStudy"
import * as React from "react"

/** "#case-<slug>" in the address opens that case study; any other address shows the home page */
function useHash() {
    const [hash, setHash] = React.useState(() => window.location.hash)
    React.useEffect(() => {
        const on = () => setHash(window.location.hash)
        window.addEventListener("hashchange", on)
        return () => window.removeEventListener("hashchange", on)
    }, [])
    return hash
}

export default function App() {
    const hash = useHash()
    const caseSlug = hash.startsWith("#case-") ? hash.slice(6) : ""
    // coming back from a case study: jump to the section in the address (e.g. #work)
    const wasCase = React.useRef(false)
    React.useEffect(() => {
        if (caseSlug) {
            wasCase.current = true
            window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
            return
        }
        if (wasCase.current) {
            wasCase.current = false
            const id = hash.slice(1)
            requestAnimationFrame(() => {
                const el = id ? document.getElementById(id) : null
                if (el) el.scrollIntoView({ behavior: "instant" as ScrollBehavior })
                else window.scrollTo({ top: 0 })
            })
        }
    }, [caseSlug, hash])

    if (caseSlug) {
        return (
            <>
                <a className="skip-link" href="#main">Skip to content</a>
                <SiteNav />
                <main id="main">
                    <CaseStudy slug={caseSlug} />
                </main>
                <Footer />
            </>
        )
    }
    return (
        <>
            <a className="skip-link" href="#main">Skip to content</a>
            <SiteNav />
            <main id="main">
                {/* Hero: pictures change on their own every 3s (a press on the stamp holds one for 6s), FDD role */}
                <section id="top" className="hero-shell hero-white" aria-label="Introduction">
                    <Hero paper="#ffffff" autoPlay={3000} pressText="" leftRole="FORWARD DEPLOYED" rightRole="DESIGNER" />
                </section>
                {/* Second hero (Mainframe-style), turned off for now: the flat picture doesn't feel like a real 3D character.
                    To bring it back, delete this comment wrapper. If you get a 3D video, use <HeroChat video="/your-file.mp4" />.
                <HeroChat />
                */}
                {/* Old hero (click the stamp to change, "UI & UX DESIGNER"). Kept for reference, not shown.
                <section id="top-click" className="hero-shell" aria-label="Introduction">
                    <Hero />
                </section>
                */}
                <AboutScrapbook />
                <SelectedWork />
                <Sites />
                <Process />
                <Toolbox />
                <Favourites />
                <Playground />
                <MadeOf />
                <Contact />
            </main>
            <Footer />
        </>
    )
}
