import type { ReactNode } from "react"
import "./ui.css"

/** Section Heading (Figma: Section Heading) — eyebrow, title, optional intro. Always left-aligned. */
export default function SectionHeading({
    id,
    eyebrow,
    title,
    intro,
    align = "left",
}: {
    id: string
    eyebrow?: string
    title: ReactNode
    intro?: ReactNode
    align?: "left" | "center"
}) {
    return (
        <header className={"sh sh-" + align}>
            {eyebrow && <p className="sh-eyebrow">{eyebrow}</p>}
            <h2 id={id} className="sh-title">{title}</h2>
            {intro && <p className="sh-intro">{intro}</p>}
        </header>
    )
}
