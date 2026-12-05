import * as React from "react"
import { createPortal } from "react-dom"
import "./SiteNav.css"

/**
 * SiteNav — ported from the Framer component.
 * Desktop: stamp logo, hand-drawn underline links, Contact as a stamp button.
 * Mobile (< breakpoint): "Menu" stamp opens a full-screen paper sheet with big numbered links.
 * Hides on scroll down, comes back on scroll up. Active link follows the section in view.
 */

type LinkItem = { label: string; link: string }

const DEFAULT_LINKS: LinkItem[] = [
    { label: "Home", link: "#top" },
    { label: "About", link: "#about" },
    { label: "Work", link: "#work" },
    { label: "Resume", link: "#resume" },
    { label: "Contact", link: "#contact" },
]

function Squiggle({ on }: { on: boolean }) {
    return (
        <svg className={"sn-sq" + (on ? " is-on" : "")} viewBox="0 0 60 8" preserveAspectRatio="none" aria-hidden="true">
            <path d="M1 4 Q 6 0 11 4 T 21 4 T 31 4 T 41 4 T 51 4 T 59 4" pathLength={1} />
        </svg>
    )
}

export default function SiteNav({
    logo = "SR",
    name = "Shreya Rathore",
    links = DEFAULT_LINKS,
    breakpoint = 860,
    note = "thanks for stopping by ♡",
}: {
    logo?: string
    name?: string
    links?: LinkItem[]
    breakpoint?: number
    note?: string
}) {
    const [w, setW] = React.useState(typeof window !== "undefined" ? window.innerWidth : 1200)
    const [open, setOpen] = React.useState(false)
    const [hidden, setHidden] = React.useState(false)
    const [scrolled, setScrolled] = React.useState(false)
    const [active, setActive] = React.useState(links[0]?.link)
    const mobile = w < breakpoint

    React.useEffect(() => {
        const onResize = () => setW(window.innerWidth)
        window.addEventListener("resize", onResize)
        return () => window.removeEventListener("resize", onResize)
    }, [])

    // hide on scroll down, come back on a slight scroll up
    React.useEffect(() => {
        let last = window.scrollY
        const onScroll = () => {
            const y = window.scrollY
            const d = y - last
            setScrolled(y > 24)
            if (y <= 80) setHidden(false)
            else if (d > 6) setHidden(true)
            else if (d < -6) setHidden(false)
            if (Math.abs(d) > 6 || y <= 80) last = y
        }
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    // active link = the section in the middle of the screen
    React.useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
            { rootMargin: "-45% 0px -50% 0px" }
        )
        links.forEach((l) => {
            const el = l.link.startsWith("#") ? document.getElementById(l.link.slice(1)) : null
            if (el) io.observe(el)
        })
        return () => io.disconnect()
    }, [links])

    // full-screen sheet: lock scroll, close on Escape or when the screen grows
    React.useEffect(() => {
        if (!open) return
        const prev = document.body.style.overflow
        document.body.style.overflow = "hidden"
        const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
        window.addEventListener("keydown", key)
        return () => {
            document.body.style.overflow = prev
            window.removeEventListener("keydown", key)
        }
    }, [open])
    React.useEffect(() => {
        if (!mobile) setOpen(false)
    }, [mobile])

    const last = links.length - 1

    return (
        <>
            <nav
                className={"sn-root" + (hidden && !open ? " is-hidden" : "") + (scrolled ? " is-solid" : "")}
                aria-label="Main"
            >
                <a className="sn-brand" href={links[0]?.link || "#top"} aria-label={`${name}, home`}>
                    <span className="sn-stamp" aria-hidden="true">{logo}</span>
                    {!mobile && <span className="sn-name">{name}</span>}
                </a>

                {!mobile ? (
                    <ul className="sn-links">
                        {links.map((l, i) => {
                            const act = active === l.link
                            const cta = i === last && links.length > 3
                            return (
                                <li key={l.link}>
                                    <a
                                        className={"sn-link" + (cta ? " is-cta" : "") + (act ? " is-active" : "")}
                                        href={l.link}
                                        aria-current={act ? "page" : undefined}
                                    >
                                        <span>{l.label}</span>
                                        {!cta && <Squiggle on={act} />}
                                    </a>
                                </li>
                            )
                        })}
                    </ul>
                ) : (
                    <button className="sn-menu" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open}>
                        Menu
                    </button>
                )}
            </nav>

            {open &&
                createPortal(
                    <div className="sn-sheet grain" role="dialog" aria-modal="true" aria-label="Menu">
                        <div className="sn-sheet-top">
                            <span className="sn-stamp" aria-hidden="true">{logo}</span>
                            <button className="sn-menu" onClick={() => setOpen(false)} autoFocus>
                                Close
                            </button>
                        </div>
                        <ol className="sn-big">
                            {links.map((l, i) => (
                                <li key={l.link} style={{ ["--i" as string]: i } as React.CSSProperties}>
                                    <a href={l.link} onClick={() => setOpen(false)} className={active === l.link ? "is-active" : ""}>
                                        <em>{String(i + 1).padStart(2, "0")}</em>
                                        {l.label}
                                    </a>
                                </li>
                            ))}
                        </ol>
                        <p className="sn-note">{note}</p>
                    </div>,
                    document.body
                )}
        </>
    )
}
