import * as React from "react"
import { HERO_SLIDES } from "../data/hero"
import { CONTACT } from "../data/content"
import "./HeroChat.css"

/**
 * HeroChat — second hero, modelled on the "Mainframe" reference:
 * red full-bleed stage, a big character on the right, a blurred intro line,
 * a typewriter greeting and pill buttons.
 *
 * Character: moving the mouse left/right "scrubs" through Shreya's cut-outs
 * (like scrubbing a video). If you later make a video of your character, pass it
 * as `video` and it will scrub the video instead, exactly like the reference.
 */

function useTypewriter(text: string, start: boolean, speed = 38, startDelay = 600) {
    const [n, setN] = React.useState(0)
    React.useEffect(() => {
        if (!start) return
        let iv: number | undefined
        const t = window.setTimeout(() => {
            iv = window.setInterval(() => {
                setN((x) => {
                    if (x >= text.length) {
                        window.clearInterval(iv)
                        return x
                    }
                    return x + 1
                })
            }, speed)
        }, startDelay)
        return () => {
            window.clearTimeout(t)
            window.clearInterval(iv)
        }
    }, [start, text, speed, startDelay])
    return { displayed: text.slice(0, n), done: n >= text.length }
}

const SENSITIVITY = 0.8
// pictures: one screen-width of mouse travel walks through (almost) all of them
const FRAME_BOOST = 1.6

export default function HeroChat({
    introLine1 = "Hey there, meet Shreya,",
    introLine2 = "a forward deployed designer from Jaipur",
    message = "Glad you stopped in. I start every project with the question, not the pixels. So, what are we building?",
    pills = [
        { label: "See my work", href: "#work" },
        { label: "Read about me", href: "#about" },
        { label: "Leave a doodle", href: "#playground" },
        { label: "Say a quick hello", href: "#contact" },
    ],
    email = CONTACT.email,
    frames = [HERO_SLIDES[0].src],
    tones = [HERO_SLIDES[0].tone],
    video,
    hint = "move your cursor, I’ll follow",
}: {
    introLine1?: string
    introLine2?: string
    message?: string
    pills?: { label: string; href: string }[]
    email?: string
    frames?: string[]
    /** background colour for each picture (follows the main hero's tones) */
    tones?: string[]
    video?: string
    hint?: string
}) {
    const rootRef = React.useRef<HTMLElement>(null)
    const videoRef = React.useRef<HTMLVideoElement>(null)
    const [inView, setInView] = React.useState(false)
    const [seen, setSeen] = React.useState(false)
    const [pillsOn, setPillsOn] = React.useState(false)
    const [frame, setFrame] = React.useState(0)
    const [copied, setCopied] = React.useState(false)
    const charRef = React.useRef<HTMLDivElement>(null)
    const single = !video && frames.length === 1
    const { displayed, done } = useTypewriter(message, seen)

    // start the typing + pills when the section first scrolls into view
    React.useEffect(() => {
        const el = rootRef.current
        if (!el || !("IntersectionObserver" in window)) {
            setSeen(true)
            setInView(true)
            return
        }
        const io = new IntersectionObserver(
            ([e]) => {
                setInView(e.isIntersecting)
                if (e.isIntersecting) setSeen(true)
            },
            { threshold: 0.35 }
        )
        io.observe(el)
        return () => io.disconnect()
    }, [])
    React.useEffect(() => {
        if (!seen) return
        const t = window.setTimeout(() => setPillsOn(true), 400)
        return () => window.clearTimeout(t)
    }, [seen])

    // mouse scrub: horizontal movement moves through the character (video or picture frames)
    React.useEffect(() => {
        if (!inView) return
        let prevX: number | null = null
        let pos = 0 // 0..1 through the character
        let target = 0
        let seeking = false
        const v = videoRef.current
        const seek = () => {
            if (!v || !v.duration) return
            seeking = true
            v.currentTime = target
        }
        const onSeeked = () => {
            seeking = false
            if (v && Math.abs(v.currentTime - target) > 0.01) seek()
        }
        v?.addEventListener("seeked", onSeeked)
        const move = (x: number) => {
            if (prevX === null) {
                prevX = x
                return
            }
            const delta = x - prevX
            prevX = x
            const step = (delta / window.innerWidth) * SENSITIVITY
            if (v && v.duration) {
                target = Math.min(v.duration, Math.max(0, target + step * v.duration))
                if (!seeking) seek()
            } else if (frames.length > 1) {
                pos = Math.min(1, Math.max(0, pos + step * FRAME_BOOST))
                setFrame(Math.min(frames.length - 1, Math.floor(pos * frames.length)))
            }
        }
        const onMouse = (e: MouseEvent) => move(e.clientX)
        const onTouch = (e: TouchEvent) => move(e.touches[0].clientX)
        const onEnd = () => (prevX = null)
        window.addEventListener("mousemove", onMouse)
        const root = rootRef.current
        root?.addEventListener("touchmove", onTouch, { passive: true })
        root?.addEventListener("touchend", onEnd)
        return () => {
            window.removeEventListener("mousemove", onMouse)
            root?.removeEventListener("touchmove", onTouch)
            root?.removeEventListener("touchend", onEnd)
            v?.removeEventListener("seeked", onSeeked)
        }
    }, [inView, frames.length])

    // one picture: the character turns in 3D towards the cursor (eases smoothly, stays still for reduced motion)
    React.useEffect(() => {
        if (!single || !inView) return
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        const el = charRef.current
        if (!el) return
        let tx = 0, ty = 0, x = 0, y = 0, raf = 0
        const onMove = (cx: number, cy: number) => {
            tx = (cx / window.innerWidth) * 2 - 1
            ty = (cy / window.innerHeight) * 2 - 1
        }
        const onMouse = (e: MouseEvent) => onMove(e.clientX, e.clientY)
        const onTouch = (e: TouchEvent) => onMove(e.touches[0].clientX, e.touches[0].clientY)
        const tick = () => {
            x += (tx - x) * 0.08
            y += (ty - y) * 0.08
            el.style.transform =
                `translate3d(${x * 18}px, ${y * 10}px, 0) rotateY(${x * 16}deg) rotateX(${-y * 8}deg)`
            el.style.setProperty("--hc-shine", `${50 + x * 30}%`)
            raf = requestAnimationFrame(tick)
        }
        window.addEventListener("mousemove", onMouse)
        window.addEventListener("touchmove", onTouch, { passive: true })
        raf = requestAnimationFrame(tick)
        return () => {
            cancelAnimationFrame(raf)
            window.removeEventListener("mousemove", onMouse)
            window.removeEventListener("touchmove", onTouch)
        }
    }, [single, inView])

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(email)
            setCopied(true)
            window.setTimeout(() => setCopied(false), 1800)
        } catch {
            /* clipboard blocked: nothing to do */
        }
    }

    return (
        <section
            ref={rootRef}
            id="hello"
            className="hc-root"
            aria-label="Say hello"
            style={{ "--hc-tone": video ? undefined : tones[frame] } as React.CSSProperties}
        >
            <div className="hc-stage" aria-hidden="true">
                {video ? (
                    <video ref={videoRef} className="hc-video" src={video} muted playsInline preload="auto" />
                ) : single ? (
                    <div className="hc-char-wrap">
                        <div ref={charRef} className="hc-char">
                            <img className="hc-frame is-on" src={frames[0]} alt="" />
                        </div>
                    </div>
                ) : (
                    frames.map((src, i) => (
                        <img
                            key={src}
                            className={"hc-frame" + (i === frame ? " is-on" : "")}
                            src={src}
                            alt=""
                            loading={i === 0 ? "eager" : "lazy"}
                        />
                    ))
                )}
            </div>

            <div className="hc-content">
                <p className="hc-intro" aria-hidden="true">
                    {introLine1}
                    <br />
                    {introLine2}
                </p>
                <p className="hc-type">
                    <span className="sr-only">{message}</span>
                    <span aria-hidden="true">
                        {displayed}
                        {!done && <span className="hc-cursor" />}
                    </span>
                </p>
                <div className={"hc-pills" + (pillsOn ? " is-on" : "")}>
                    {pills.map((p) => (
                        <a key={p.label} className="hc-pill" href={p.href}>
                            {p.label}
                        </a>
                    ))}
                    <button type="button" className="hc-pill hc-pill-outline" onClick={copy}>
                        <span>
                            Reach me: <u>{email}</u>
                        </span>
                        {copied ? (
                            <span className="hc-copied">Copied!</span>
                        ) : (
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                                <rect x="3.5" y="3.5" width="7" height="7" rx="1.2" stroke="currentColor" />
                                <path d="M8.5 2.5V2A1.5 1.5 0 0 0 7 .5H2A1.5 1.5 0 0 0 .5 2v5A1.5 1.5 0 0 0 2 8.5h.5" stroke="currentColor" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>
            {hint && <p className="hc-hint">{hint} ←→</p>}
        </section>
    )
}
