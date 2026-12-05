// Full case-study pages (opened from "Read the whole story").
// Everything here comes from Shreya's research board (FigJam: "Personas: Ila and Karan - Agentic Listing").
// Anything in [square brackets] is for Shreya to fill in. No invented numbers or results.

export type Frame = { src: string; title: string; text: string }
export type Quote = { who: string; role: string; text: string }
export type Rival = { name: string; tag: string; good: string[]; gap: string }

export type CaseStudy = {
    slug: string
    project: number // index in PROJECTS
    title: string
    kicker: string
    tagline: string
    facts: { k: string; v: string }[]
    chapters: { id: string; label: string }[]
    // 01 the story, told in drawings
    story: Frame[]
    // 02 listening
    listenIntro: string
    people: { name: string; archetype: string; role: string; line: string }[]
    quotes: Quote[]
    // 03 the problem
    problem: string
    pains: { t: string; d: string }[]
    goal: string
    // 04 looking around
    lookIntro: string
    rivals: Rival[]
    insight: string
    // 05 the idea
    idea: Frame[]
    before: string[]
    after: string[]
    // 06 decisions
    decisions: { t: string; why: string }[]
    // 07 flow
    flow: { src: string; alt: string; caption: string }[]
    // 08 what changes
    changes: Frame[]
    measures: string[]
    // 09 redo
    redo: string
}

const IMG = "/img/case/listing-app"

export const CASE_STUDIES: CaseStudy[] = [
    {
        slug: "listing-app",
        project: 0,
        title: "A Listing App",
        kicker: "Product design · Agentic AI",
        tagline:
            "Sellers type the same product into every store they sell on. I designed an AI agent that writes it once, adapts it for each platform, and never publishes without the seller saying yes.",
        facts: [
            { k: "My role", v: "[Your role]" },
            { k: "Type", v: "Agentic AI · mobile" },
            { k: "Research", v: "2 seller interviews · 4 buyer surveys" },
            { k: "Studied", v: "4 ways sellers list today" },
            { k: "Platforms", v: "Shopify, Etsy, Amazon, Flipkart, Meesho" },
            { k: "Year", v: "2026" },
        ],
        chapters: [
            { id: "story", label: "The story" },
            { id: "listening", label: "Listening" },
            { id: "problem", label: "The problem" },
            { id: "looking", label: "Looking around" },
            { id: "idea", label: "The idea" },
            { id: "decisions", label: "Decisions" },
            { id: "flow", label: "The flow" },
            { id: "changes", label: "What changes" },
            { id: "redo", label: "What I'd redo" },
        ],
        story: [
            {
                src: `${IMG}/story-01.webp`,
                title: "A new product is ready",
                text: "Photos taken, details gathered. The product is ready to go online.",
            },
            {
                src: `${IMG}/story-02.webp`,
                title: "Typing it all again",
                text: "Same title, same description, same tags, typed again into every store, field by field.",
            },
            {
                src: `${IMG}/story-03.webp`,
                title: "Checking, and worrying",
                text: "Each platform wants something different. Prices, variants and stock get compared by hand, and mistakes slip through.",
            },
        ],
        listenIntro:
            "I interviewed two sellers with 41 questions across nine topics, then surveyed four buyers to see the other side of a listing.",
        people: [
            {
                name: "Ila",
                archetype: "Needs a shortcut",
                role: "Makes handmade soy candles. Sells on Etsy and Shopify, does everything herself.",
                line: "Knows her products. Loses her time re-typing them.",
            },
            {
                name: "Karan",
                archetype: "Needs a control tower",
                role: "Freelance listing specialist for US clothing brands, on Shopify and Etsy.",
                line: "Knows the catalog. Needs it to stay in sync and stay traceable.",
            },
        ],
        quotes: [
            {
                who: "Ila",
                role: "candle seller",
                text: "I’d remove the repeated data entry when adding the same product to Shopify after listing it on Etsy.",
            },
            {
                who: "Ila",
                role: "candle seller",
                text: "If I change a price on one, I make a note to change on the other. It’s easy to forget.",
            },
            {
                who: "Karan",
                role: "listing specialist",
                text: "If the information still isn’t clear, it should leave the field for me rather than guessing.",
            },
            {
                who: "Ila",
                role: "candle seller",
                text: "It should not just keep trying on its own without telling me.",
            },
            {
                who: "Karan",
                role: "listing specialist",
                text: "I would rather have the tool prepare the listings and tell me which ones are complete and which ones still need my attention.",
            },
        ],
        problem:
            "Sellers on more than one platform repeat the same listing work for each store: writing descriptions, choosing tags, filling attributes and adapting content to each set of rules. It is slow, it drifts out of sync, and it invites mistakes.",
        pains: [
            { t: "Same details, typed again", d: "Dimensions, materials, tags and titles re-entered for every listing and every store." },
            { t: "Every platform is different", d: "Etsy wants 13 tags and a category; Shopify wants collections and shorter copy." },
            { t: "Things drift out of sync", d: "Change a price or sell the last one on one store, and the other is now wrong." },
            { t: "Errors show up too late", d: "Missing fields are found when a platform refuses to publish." },
            { t: "Fear of losing control", d: "Both want help, but not a tool that guesses, changes their voice or publishes alone." },
        ],
        goal: "Let sellers describe a product once and get a ready, correct listing for every store, while they stay in control of what goes live.",
        lookIntro: "Before drawing anything, I compared how sellers list today: three tools and the manual way.",
        rivals: [
            {
                name: "Manual",
                tag: "High control, high effort",
                good: ["Full control", "No extra tool"],
                gap: "Repeated entry everywhere; easy to miss mismatched variants, prices or stock.",
            },
            {
                name: "Pricta",
                tag: "Photo → Etsy draft",
                good: ["Turns photos into Etsy fields", "Reuses description patterns", "Seller reviews before publishing"],
                gap: "Mostly Etsy; not a full Etsy and Shopify workflow.",
            },
            {
                name: "Vela",
                tag: "Bulk editing + AI copy",
                good: ["Profiles autofill recurring fields", "Copies listings across shops", "Bulk editing"],
                gap: "Setup and review still matter; edits don’t update every shop.",
            },
            {
                name: "LitCommerce",
                tag: "Catalog + sync",
                good: ["One central catalog", "Price and stock sync", "Bulk actions"],
                gap: "Linking listings, SKU mapping and sync settings can need hands-on fixing.",
            },
        ],
        insight:
            "Each tool solves a piece. The gap is one assistant that remembers, adapts to each platform, checks its own work, and waits for the seller’s yes.",
        idea: [
            {
                src: `${IMG}/story-04.webp`,
                title: "One product profile",
                text: "The seller describes the product once. The agent turns it into a reusable profile and remembers their style.",
            },
            {
                src: `${IMG}/story-05.webp`,
                title: "A draft for every store",
                text: "It writes a separate listing for each platform, fitted to its rules, and flags anything missing or unsure.",
            },
            {
                src: `${IMG}/story-06.webp`,
                title: "Review, approve, publish",
                text: "The seller checks every version and approves it. Only then does anything go live.",
            },
        ],
        before: [
            "Take photos",
            "Create the Etsy listing, field by field",
            "Research titles and tags",
            "Set sizes, prices and stock",
            "Open Shopify, paste and trim everything",
            "Copy prices and stock by looking at Etsy",
            "Remember to update both when anything changes",
        ],
        after: [
            "Add photos and say what the product is",
            "The agent writes a version for each store",
            "Missing details are flagged, not guessed",
            "Review, then Publish, Draft or Skip per store",
            "Change it once; affected stores are lined up to approve",
        ],
        decisions: [
            {
                t: "The agent learns only from the seller’s best-performing listings",
                why: "Learning from every listing would copy the weak ones too.",
            },
            {
                t: "Each platform can have its own price",
                why: "Fees and buyers differ by store, and Karan’s clients already price differently.",
            },
            {
                t: "Publish, Draft or Skip comes after the agent has written every version",
                why: "You decide with the real listings in front of you, not before.",
            },
            {
                t: "A listing can be made before any store is connected",
                why: "Connecting a store shouldn’t be the price of trying the app.",
            },
            {
                t: "If the app closes or a publish fails, nothing is lost",
                why: "What the seller told the agent and their photos are saved as a draft.",
            },
            {
                t: "Meesho works in a guided copy-and-paste mode",
                why: "Where a platform can’t be connected, the agent still does the writing.",
            },
            {
                t: "Alerts only for things that need action",
                why: "On the dashboard, a notification panel and the phone. Nothing else interrupts.",
            },
        ],
        flow: [
            { src: "/img/work/listing-app/connect.webp", alt: "Connect your stores screen", caption: "Connect the places you sell" },
            { src: "/img/work/listing-app/writing.webp", alt: "The agent writing a listing for each platform", caption: "The agent writes for each store" },
            { src: "/img/work/listing-app/decide.webp", alt: "Decide for each platform: draft, publish or skip", caption: "Decide store by store" },
            { src: "/img/work/listing-app/dash.webp", alt: "Dashboard with listings that need attention", caption: "See what needs attention" },
        ],
        changes: [
            {
                src: `${IMG}/story-10.webp`,
                title: "Change once, update everywhere",
                text: "Edit a price or description, and the agent lines up every affected store for one approval.",
            },
            {
                src: `${IMG}/story-07.webp`,
                title: "Time back",
                text: "Less copying between stores, more time for making things and talking to customers.",
            },
            {
                src: `${IMG}/story-09.webp`,
                title: "The bigger picture",
                text: "Faster listings, fewer errors, and room to grow the business.",
            },
        ],
        measures: [
            "Time to a ready draft",
            "Manual edits per listing",
            "Errors caught before publishing",
            "Publish failures",
            "How often sellers reject a suggestion",
        ],
        redo: "[One honest thing you would do differently.]",
    },
]
