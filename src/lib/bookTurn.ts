/**
 * The notebook turns upright before a case study opens (like taliahhh.com):
 * a copy of the open binder rotates a quarter turn and grows while the page fades,
 * then the case-study page takes over at the same spot.
 */
export function turnUpright(book: HTMLElement, imgSrc: string, go: () => void) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce || !("animate" in book)) {
        go()
        return
    }
    const r = book.getBoundingClientRect()
    const vw = window.innerWidth
    const landscape = r.width > r.height

    const layer = document.createElement("div")
    layer.setAttribute("aria-hidden", "true")
    Object.assign(layer.style, { position: "fixed", inset: "0", zIndex: "9999", pointerEvents: "none", overflow: "hidden" })
    const back = document.createElement("div")
    Object.assign(back.style, {
        position: "absolute",
        inset: "0",
        backgroundColor: "var(--background)",
        backgroundImage: "radial-gradient(var(--grain) 1.1px,transparent 1.6px)",
        backgroundSize: "24px 24px",
        opacity: "0",
    })
    const clone = document.createElement("img")
    clone.src = imgSrc
    Object.assign(clone.style, {
        position: "absolute",
        left: `${r.left}px`,
        top: `${r.top}px`,
        width: `${r.width}px`,
        height: `${r.height}px`,
        transformOrigin: "50% 50%",
        filter: "drop-shadow(0 30px 30px rgba(20,20,20,.18))",
        willChange: "transform",
    })
    layer.append(back, clone)
    document.body.appendChild(layer)
    book.style.visibility = "hidden"

    // where the upright notebook will sit on the case page
    const targetW = Math.min(1000, vw - 24)
    const s = landscape ? targetW / r.height : targetW / r.width
    const tallH = (landscape ? r.width : r.height) * s
    const top = 96
    const dx = vw / 2 - (r.left + r.width / 2)
    const dy = top + tallH / 2 - (r.top + r.height / 2)
    const turn = landscape ? 90 : 0

    back.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, delay: 200, fill: "forwards", easing: "ease" })
    const a = clone.animate(
        [
            { transform: "translate(0,0) rotate(0deg) scale(1)" },
            { transform: `translate(${dx * 0.35}px, ${dy * 0.2}px) rotate(${turn * 0.55}deg) scale(${1 + (s - 1) * 0.35})`, offset: 0.45 },
            { transform: `translate(${dx}px, ${dy}px) rotate(${turn}deg) scale(${s})` },
        ],
        { duration: 1000, easing: "cubic-bezier(.55,.05,.25,1)", fill: "forwards" }
    )
    a.onfinish = () => {
        go()
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
        book.style.visibility = ""
        const out = layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, delay: 80, easing: "ease", fill: "forwards" })
        out.onfinish = () => layer.remove()
    }
}
