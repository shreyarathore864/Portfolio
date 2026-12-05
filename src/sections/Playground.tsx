import * as React from "react"
import SectionHeading from "../components/ui/SectionHeading"
import { submitForm } from "../lib/submit"
import "./Playground.css"

const PENCILS = [
    { name: "Red", v: "--primary" },
    { name: "Ink", v: "--foreground" },
    { name: "Deep red", v: "--accent" },
    { name: "Grey", v: "--muted-foreground" },
]

const SIZES = [
    { name: "Thin line", w: 2.5, d: 6 },
    { name: "Medium line", w: 4, d: 11 },
    { name: "Thick line", w: 7, d: 17 },
]

type Status = "idle" | "empty" | "sending" | "sent" | "offline" | "error"
const MSG: Record<Status, string> = {
    idle: "",
    empty: "Draw something first, then send it.",
    sending: "Sending…",
    sent: "Got it, thank you! I read every one.",
    offline: "Sending isn’t switched on yet. Please try again soon.",
    error: "That didn’t go through. Please try again.",
}

function Doodle() {
    const cv = React.useRef<HTMLCanvasElement>(null)
    const drawing = React.useRef(false)
    const [pencil, setPencil] = React.useState(0)
    const [size, setSize] = React.useState(1)
    const [empty, setEmpty] = React.useState(true)
    const [status, setStatus] = React.useState<Status>("idle")

    React.useEffect(() => {
        const c = cv.current!
        const fit = () => {
            const r = c.getBoundingClientRect()
            const d = window.devicePixelRatio || 1
            const keep = !empty ? c.toDataURL() : ""
            c.width = r.width * d
            c.height = r.height * d
            const x = c.getContext("2d")!
            x.scale(d, d)
            if (keep) { const im = new Image(); im.onload = () => x.drawImage(im, 0, 0, r.width, r.height); im.src = keep }
        }
        fit()
        window.addEventListener("resize", fit)
        return () => window.removeEventListener("resize", fit)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const pos = (e: React.PointerEvent) => {
        const r = cv.current!.getBoundingClientRect()
        return [e.clientX - r.left, e.clientY - r.top]
    }
    const down = (e: React.PointerEvent) => {
        const x = cv.current!.getContext("2d")!
        x.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue(PENCILS[pencil].v).trim()
        x.lineWidth = SIZES[size].w
        x.lineCap = x.lineJoin = "round"
        const [a, b] = pos(e)
        x.beginPath(); x.moveTo(a, b)
        drawing.current = true
        cv.current!.setPointerCapture(e.pointerId)
        setEmpty(false)
        if (status === "empty") setStatus("idle")
    }
    const move = (e: React.PointerEvent) => {
        if (!drawing.current) return
        const x = cv.current!.getContext("2d")!
        const [a, b] = pos(e)
        x.lineTo(a, b); x.stroke()
    }
    const up = () => { drawing.current = false }
    const clear = () => {
        const c = cv.current!
        c.getContext("2d")!.clearRect(0, 0, c.width, c.height)
        setEmpty(true); setStatus("idle")
    }
    const send = async () => {
        if (empty) { setStatus("empty"); return }
        setStatus("sending")
        const blob: Blob = await new Promise((res) => cv.current!.toBlob((b) => res(b!), "image/png"))
        setStatus(await submitForm("doodle", { doodle: blob }))
    }

    return (
        <div className="pg-doodle">
            <div className="pg-head">
                <SectionHeading id="pg-title" eyebrow="playground" title="Leave a doodle" />
                <p className="sh-intro pg-intro">Draw anything on the page, then send it to me. I look at every one, and the ones I love get stamped onto the wall below.</p>
            </div>
            <div className="pg-canvas-wrap">
                <canvas ref={cv} className="pg-canvas" aria-label="Drawing canvas" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
                {empty && <p className="pg-hint" aria-hidden="true">start drawing here…</p>}
                <p className="pg-status" role="status">{MSG[status]}</p>
                <div className="pg-tools">
                    <div className="pg-group" role="radiogroup" aria-label="Pick a pencil">
                        {PENCILS.map((p, i) => (
                            <button key={p.name} role="radio" aria-checked={i === pencil} aria-label={p.name + " pencil"} className={"pg-pencil" + (i === pencil ? " is-on" : "")} style={{ background: `var(${p.v})` }} onClick={() => setPencil(i)} />
                        ))}
                    </div>
                    <span className="pg-sep" aria-hidden="true" />
                    <div className="pg-group" role="radiogroup" aria-label="Line thickness">
                        {SIZES.map((z, i) => (
                            <button key={z.name} role="radio" aria-checked={i === size} aria-label={z.name} className={"pg-size" + (i === size ? " is-on" : "")} onClick={() => setSize(i)}>
                                <i style={{ width: z.d, height: z.d }} />
                            </button>
                        ))}
                    </div>
                    <span className="pg-sep" aria-hidden="true" />
                    <button className="link-tertiary pg-clear" onClick={clear}><span className="lt-t">Clear</span></button>
                    <button className="btn btn-default" onClick={send} disabled={status === "sending"}>Send it to me <span className="arr" aria-hidden="true">→</span></button>
                </div>
            </div>
        </div>
    )
}

const PIN_COLS: [string, string][][] = [
    [
        ["[ a comment you approved goes here, a real one in the visitor’s own words. ]", "[ name ], [ how we know each other ]"],
        ["[ a longer approved comment can sit here too, a few sentences from someone who worked with me. ]", "[ name ], [ role ]"],
        ["[ a short one. ]", "[ name ], [ role ]"],
    ],
    [
        ["[ another approved comment. Only real words from real people. ]", "[ name ], [ role ]"],
        ["[ one more real comment, pinned after I’ve read it. ]", "[ name ], [ role ]"],
        ["[ a third one. Pinned only after I’ve read and approved it. ]", "[ name ], [ role ]"],
    ],
]

function Comments() {
    const [status, setStatus] = React.useState<Status>("idle")
    const [err, setErr] = React.useState(false)
    const [mine, setMine] = React.useState<[string, string][]>([])
    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const form = e.currentTarget
        const f = new FormData(form)
        const comment = String(f.get("comment") || "").trim()
        if (!comment) { setErr(true); return }
        const name = String(f.get("name") || "").trim()
        const relation = String(f.get("relation") || "").trim()
        setErr(false); setStatus("sending")
        const res = await submitForm("comment", {
            name,
            relation,
            comment,
            okToShow: f.get("ok") ? "yes" : "no",
        })
        setStatus(res)
        // Show the note on the wall right away, only for this visitor. It is not public until I approve it.
        if (res === "sent" || (res === "offline" && import.meta.env.DEV)) {
            setMine((m) => [[comment, [name || "Anonymous", relation].filter(Boolean).join(", ")], ...m])
            form.reset()
        }
    }
    return (
        <div className="pg-comments pg-cm">
            <div className="pg-cm-left">
                <SectionHeading id="cm-title" eyebrow="leave a comment" title="Say something, kind or honest" intro="Worked with me, talked to me, or just wandered in? Leave a note. I read every one, and the ones you’re happy for me to show get pinned here." />
                <form className="pg-form" onSubmit={onSubmit} noValidate aria-labelledby="cm-title">
                    <div className="field">
                        <label className="field-label" htmlFor="cm-name">your name</label>
                        <input className="input" id="cm-name" name="name" placeholder="[ first name is fine ]" autoComplete="given-name" />
                    </div>
                    <div className="field">
                        <label className="field-label" htmlFor="cm-rel">how we know each other</label>
                        <input className="input" id="cm-rel" name="relation" placeholder="[ classmate, mentor, client, stranger ]" />
                    </div>
                    <div className="field">
                        <label className="field-label" htmlFor="cm-text">your comment</label>
                        <textarea className="input" id="cm-text" name="comment" placeholder="[ what was it like working with me, or what did you notice here? ]" aria-invalid={err} aria-describedby={err ? "cm-err" : undefined} />
                        {err && <span className="field-error" id="cm-err">Please write a few words first.</span>}
                    </div>
                    <div className="pg-form-foot">
                        <label className="check"><input type="checkbox" name="ok" /> It’s okay to show this on your site</label>
                        <button className="btn btn-default" type="submit" disabled={status === "sending"}>Post it <span className="arr" aria-hidden="true">→</span></button>
                    </div>
                    <p className="pg-status" role="status">{MSG[status]}</p>
                </form>
            </div>
            <div className="pg-win">
                {PIN_COLS.map((base, c) => {
                    const col: [string, string][] = c === 0 ? [...mine, ...base] : base
                    return (
                    <ul key={c} className={"pg-col" + (c === 1 ? " is-rev" : "")} aria-label={c === 0 ? "Approved comments, first column" : "Approved comments, second column"}>
                        {[0, 1].flatMap((k) =>
                            col.map(([q, who], i) => (
                                <li key={k + "-" + i} className={"pg-pin" + (c === 0 && i < mine.length ? " is-mine" : "")} aria-hidden={k === 1 ? true : undefined}>
                                    <span className="pg-quote" aria-hidden="true">“</span>
                                    <p>{q}</p>
                                    <p className="pg-who">{who}</p>
                                    {c === 0 && i < mine.length && <p className="pg-pending">just now · only you can see this until I approve it</p>}
                                </li>
                            ))
                        )}
                    </ul>
                    )
                })}
            </div>
        </div>
    )
}

/** Playground — a doodle canvas, the wall of approved doodles, and a moderated comment form. */
export default function Playground() {
    return (
        <section id="playground" className="pg section grain" aria-labelledby="pg-title">
            <div className="container">
                <Doodle />
                <h3 className="pg-wall-title">stamped onto the wall <span>(the ones I’ve approved. Hover to pause.)</span></h3>
                <div className="pg-wall-band">
                    <ul className="pg-wall" aria-label="Approved doodles">
                        {[0, 1].flatMap((k) =>
                            Array.from({ length: 7 }, (_, i) => (
                                <li key={k + "-" + i} className="pg-stamp" aria-hidden={k === 1 ? true : undefined}>
                                    <img src="/img/stickers/stamp-cream.webp" alt="" draggable={false} />
                                    <span>[ approved doodle ]<em>by [ name ]</em></span>
                                </li>
                            ))
                        )}
                    </ul>
                </div>
                <Comments />
            </div>
        </section>
    )
}
