// Case studies shown in the Selected Work notebook. Replace the [bracketed] placeholders with your real words.
export type Project = {
    type: string
    title: string
    meta: string
    caption: string
    summary: string
    noticed: string
    asked: string
    decided: string
    redo: string
    cover?: { src?: string; alt?: string }
    /** show the app in a phone on the left page (screens change every few seconds) */
    phone?: { title?: string; screens: { src: string; alt: string }[] }
    /** "#case-<slug>" opens the full case study page; "#" means it has none yet */
    link: string
}

export const PROJECTS: Project[] = [
    {
        type: "Product design · AI",
        title: "A Listing App",
        meta: "[Your role] · 2026",
        caption: "",
        summary:
            "An agentic AI app for online sellers: describe a product once, add photos, and the agent writes a listing for each store (Shopify, Etsy, Amazon, Flipkart, Meesho). Nothing goes live until the seller approves it.",
        noticed: "[What you saw sellers struggle with.]",
        asked: "[The question that changed the direction.]",
        decided:
            "The agent learns only from the seller’s best-performing listings, and each platform can have its own price.",
        redo: "[One honest thing you would do differently.]",
        phone: {
            title: "A Listing App",
            screens: [
                { src: "/img/work/listing-app/connect.webp", alt: "Connect your stores screen" },
                { src: "/img/work/listing-app/writing.webp", alt: "The agent writing a listing for each platform" },
                { src: "/img/work/listing-app/decide.webp", alt: "Decide for each platform: draft, publish or skip" },
                { src: "/img/work/listing-app/dash.webp", alt: "Dashboard with listings that need attention" },
            ],
        },
        link: "#case-listing-app",
    },
    {
        type: "Website build",
        title: "[Project two]",
        meta: "[Your role] · [Year]",
        caption: "[a short caption]",
        summary:
            "[Two lines: what you built, for whom, and what you were responsible for.]",
        noticed: "[What the brief was really about.]",
        asked: "[What you needed to find out first.]",
        decided: "[A design or build decision and why.]",
        redo: "[What you would change next time.]",
        link: "#",
    },
    {
        type: "Research + UX",
        title: "[Project three]",
        meta: "[Your role] · [Year]",
        caption: "[a short caption]",
        summary:
            "[Two lines: the question, the people you talked to, what came out of it.]",
        noticed: "[A pattern in the research.]",
        asked: "[The follow-up that mattered.]",
        decided: "[What you chose to focus on.]",
        redo: "[What you would test differently.]",
        link: "#",
    },
    ]
