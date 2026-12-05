// All copy for the lower sections lives here, so changing words never means touching layout code.
// [Bracketed] text is a placeholder for Shreya's own words.

export const SITES = [
    { url: "https://www.salayelhospitality.com/", host: "salayelhospitality.com", shot: "/img/sites/salayel.webp", tag: "UAE · featured", name: "Salayel Hospitality", desc: "UAE hospitality company: concierge, events and property management." },
    { url: "https://www.wasaelpm.com/", host: "wasaelpm.com", shot: "/img/sites/wasael.webp", tag: "UAE · featured", name: "Wasael Property Management", desc: "Property and facilities management across the UAE." },
    { url: "https://www.safaya.net/", host: "safaya.net", shot: "/img/sites/safaya.webp", tag: "Wix Studio", name: "Safaya Consulting", desc: "Sustainability, climate and water-risk consultancy." },
    { url: "https://www.mr-ages.com/", host: "mr-ages.com", shot: "/img/sites/mr-ages.webp", tag: "Wix Studio", name: "Mr. Ages", desc: "Children’s music, stories and a family podcast." },
    { url: "https://andrewday14.wixstudio.com/my-site-864", host: "andrewday14.wixstudio.com", shot: "/img/sites/petrochem.webp", tag: "Wix Studio", name: "Petrochem Quality Services", desc: "Industrial inspection and NDT testing company." },
    { url: "https://www.schlupfwinkel-ilmenau.de/", host: "schlupfwinkel-ilmenau.de", shot: "/img/sites/schlupfwinkel.webp", tag: "Wix Studio", name: "Schlupfwinkel Ilmenau", desc: "A cosy holiday home at the edge of the Thuringian Forest, Germany." },
    { url: "[ add the live link ]", host: "[ rasburry link ]", shot: "/img/sites/rasburry.webp", tag: "[ tag ]", name: "Rasburry", desc: "AI appointment setting: qualifies leads, follows up and books appointments." },
] as { url: string; host: string; tag: string; name: string; desc: string; shot?: string }[]

export const STEPS = [
    { no: "01", name: "Observe", q: "What’s actually going on here?", img: "/img/stickers/leica.webp", w: 104 },
    { no: "02", name: "Explore", q: "What else could this be?", img: "/img/stickers/magnifier.webp", w: 72 },
    { no: "03", name: "Define", q: "What am I really solving?", img: "/img/stickers/lightbulb.webp", w: 54 },
    { no: "04", name: "Refine", q: "What can I take away?", img: "/img/stickers/notebook.webp", w: 92 },
    { no: "05", name: "Deliver", q: "Does it work for real people?", img: "/img/stickers/plane.webp", w: 100 },
    { no: "06", name: "Reflect", q: "What would I do differently?", img: "/img/stickers/mirror.webp", w: 48 },
]

export const TOOLS = [
    ["Figma", "figma", "Where every screen of mine starts, usually as a messy first draft I’m slightly embarrassed by."],
    ["Wix Studio", "wix-studio", "Where I learned to ship real client websites, back in my BrainQuest days."],
    ["Framer", "framer", "Where my portfolio ideas turn into pages that actually move."],
    ["Notion", "notion", "My second brain. Plans, notes and half-finished ideas all live here."],
    ["Lovable", "lovable", "When I want an idea to turn into a real website before my coffee gets cold."],
    ["Claude", "claude", "The thinking partner I bounce ideas, copy and code off when I’m stuck."],
    ["ChatGPT", "chatgpt", "For quick brainstorms and a second opinion when I’m going in circles."],
    ["Antigravity", "antigravity", "Where I build the thing after I’ve designed it, with an AI pair beside me."],
    ["VS Code", "vs-code", "The CS student in me lives here, turning pixels into code."],
    ["Vercel", "vercel", "The place my projects go to meet the internet."],
    ["Canva", "canva", "Quick posters and social posts, when opening Figma feels like overkill."],
    ["Adobe Fresco", "adobe-fresco", "Where I sketch and doodle. The paper-and-pencil feel of this site starts here."],
    ["Spotify", "spotify", "Always on while I design. The right playlist is half the work."],
    ["Gmail", "gmail", "Where the real conversations land. I do reply, promise."],
].map(([name, icon, note]) => ({ name, icon: `/img/tools/${icon}.svg`, note }))

export const FAVOURITES = [
    {
        kind: "apps I like",
        items: [
            {
                name: "Blinkit",
                img: "/img/favourites/blinkit.webp",
                why: "I love how convenient it makes everyday life. Whether it’s midnight cravings or something I forgot to buy, everything is just a few taps away.",
                notice: "The bright colours, playful illustrations and simple interface make the whole shopping experience feel quick and effortless.",
                taught: "Convenience is a big part of a good user experience. Sometimes, the best design is the one that saves people time.",
            },
            {
                name: "Spotify",
                img: "/img/favourites/spotify.webp",
                why: "I love having music for every mood. Discovering new artists, making playlists and finding something that just fits the moment.",
                notice: "The personalised recommendations, bold visuals and little details that make discovering music feel fun.",
                taught: "Personalisation can make an experience feel special and keep people coming back.",
            },
            {
                name: "Discord",
                img: "/img/favourites/discord.webp",
                why: "I love how it brings people together over shared interests. There’s always a community, conversation or random topic to explore.",
                notice: "The organised servers, customisable spaces and how it makes managing different communities feel easy.",
                taught: "A good digital experience isn’t just about the interface; it’s also about making people feel connected.",
            },
        ],
    },
    {
        kind: "websites I like",
        items: [
            {
                name: "Minh Pham",
                img: "/img/favourites/minh-pham.webp",
                url: "https://minhpham.design/",
                why: "I love how the website surprises me with little interactions. Even hovering over something feels interesting, and I find myself wanting to explore every element.",
                notice: "The playful hover effects, bold typography and unexpected changes in text. I especially love how different thoughts and words appear when you interact with the page.",
                taught: "Even the smallest interactions can make a website memorable and give it personality.",
            },
            {
                name: "James Chugh",
                img: "/img/favourites/james-chugh.webp",
                url: "https://www.jameschugh.com/",
                why: "I love how he presents his work through a story instead of just showing a collection of projects. It feels like you’re getting to know the person behind the work.",
                notice: "The bold typography, strong visuals and the way everything is connected through a clear storyline. Nothing feels like it’s there without a reason.",
                taught: "A portfolio doesn’t have to be just about showing work. It can tell a story about the person who created it.",
            },
            {
                name: "Heat Bureau",
                img: "/img/favourites/heat-bureau.webp",
                url: "https://heatbureau.com/",
                why: "I love how the website turns scrolling into an experience. It makes exploring the content feel engaging rather than just moving down a page.",
                notice: "The way elements move and transition as you scroll, the visual rhythm and how the interactions make the overall experience feel connected.",
                taught: "Scrolling doesn’t have to be passive. It can be an important part of how a website communicates its story.",
            },
        ],
    },
    {
        kind: "creators I like",
        items: [
            {
                name: "Bring Your Own Laptop",
                img: "/img/favourites/bring-your-own-laptop.webp",
                why: "Honestly, he’s one of the reasons I got interested in design in the first place. I used to watch his videos a lot, and they made learning design feel approachable and exciting.",
                notice: "The way he breaks down complicated design tools and concepts into simple, easy-to-follow tutorials. His teaching style makes you feel like you can actually learn and create something yourself.",
                taught: "Sometimes, one creator can make you discover an entirely new career path. His videos played a part in inspiring me to explore design.",
            },
            {
                name: "Kole Jain",
                img: "/img/favourites/kole-jain.webp",
                why: "I enjoy following his work and seeing how he approaches design. It’s interesting to learn from someone who shares their perspective and experience in the design space.",
                notice: "His design approach, creative thinking and the way he presents his work. I like observing how different designers solve problems and communicate their ideas.",
                taught: "There’s no single way to approach design. Everyone has their own process, and exploring different perspectives helps me develop my own.",
            },
            {
                name: "UX Aneta",
                img: "/img/favourites/ux-aneta.webp",
                why: "I like how she shares practical advice about UX portfolios and the things designers should actually think about when presenting their work.",
                notice: "Her tips around portfolio storytelling, project presentation and explaining design decisions. She focuses on making the work understandable, not just visually appealing.",
                taught: "A good portfolio isn’t just about showing beautiful screens. It’s about explaining the thinking, decisions and problem-solving behind them.",
            },
        ],
    },
] as { kind: string; items: { name: string; why: string; notice: string; taught: string; img?: string; url?: string }[] }[]

// Things I'm made of: positions are in a 1100 x 680 board (desktop); on small screens the board becomes a grid.
export const MADE_OF = [
    { label: "Tennis", kicker: "on the court", src: "/img/stickers/racket.webp", x: 70, y: 70, w: 150, text: "The game that keeps me moving and thinking" },
    { label: "Coffee", kicker: "fuel", src: "/img/stickers/coffee.webp", x: 275, y: 20, w: 120, text: "My little daily ritual, especially on slow mornings" },
    { label: "Camera", kicker: "noticing things", src: "/img/stickers/leica.webp", x: 470, y: 40, w: 210, text: "Capturing little details I don’t want to forget" },
    { label: "Sunflower", kicker: "little joys", src: "/img/stickers/sunflower.webp", x: 800, y: 40, w: 170, text: "A little reminder to always turn towards the light" },
    { label: "Vinyl", kicker: "on repeat", src: "/img/stickers/vinyl.webp", x: 900, y: 260, w: 170, spin: true, text: "There’s something special about listening to music this way" },
    { label: "Headphones", kicker: "sound on", src: "/img/stickers/headphones.webp", x: 431, y: 213, w: 230, text: "My little escape when I need to focus" },
    { label: "Ideas", kicker: "aha moment", src: "/img/stickers/lightbulb.webp", x: 305, y: 310, w: 90, text: "Usually come from the most random little things" },
    { label: "One Piece", kicker: "the anime I love", src: "/img/stickers/one-piece.webp", x: 470, y: 477, w: 210, text: "A story that reminds me to dream big and never give up" },
    { label: "Golden hour", kicker: "good energy", src: "/img/stickers/gold-sun.webp", x: 760, y: 430, w: 179, text: "That dreamy little window before the sun goes down" },
]

export const SONG = { title: "Sweet Child o’ Mine", artist: "Guns N’ Roses", text: "The songs I play until I know every word" }

export const CONTACT = {
    email: "rathore864shreya@gmail.com",
    emailHref: "mailto:rathore864shreya@gmail.com",
    linkedin: "https://www.linkedin.com/in/shreyarathore864/",
    note: "I’m excited to keep growing as a product designer, working on thoughtful digital experiences and learning from people who care about the details. I’d love to hear from curious minds, kind teams and anyone who enjoys making things better.",
    availability: "open to jobs, freelance, or both",
    availabilityNote: "Currently exploring product design roles, freelance projects & creative collaborations",
}
