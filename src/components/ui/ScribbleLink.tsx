import type { ReactNode } from "react"
import "./ScribbleLink.css"

/** Button / Scribble — a red loop is drawn around the label on hover/focus (stroke-dashoffset), arrow nudges right. */
export default function ScribbleLink({ href = "#", children }: { href?: string; children: ReactNode }) {
    return (
        <a className="scribble t-button" href={href}>
            <svg className="scribble-loop" viewBox="0 0 220 70" preserveAspectRatio="none" aria-hidden="true">
                <path d="M 46 10 C 96 -2, 188 2, 210 26 C 224 46, 168 68, 100 65 C 38 62, 4 48, 9 30 C 14 12, 72 5, 138 8" pathLength={1} />
            </svg>
            <span className="scribble-t">{children}</span>
            <span className="scribble-arr" aria-hidden="true">→</span>
        </a>
    )
}
