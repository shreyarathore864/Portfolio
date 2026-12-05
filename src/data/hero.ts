// Hero slides: one cut-out per slide, each with the tone that recolours the poster
// and the line in her speech bubble. Tones mirror --hero-tone-* in tokens.css
// (tone 1 is the brand primary). Press the SR stamp to move to the next slide.
export type HeroSlide = { src: string; tone: string; note: string; alt: string }

export const HERO_SLIDES: HeroSlide[] = [
    { src: "/img/hero/hero-1.webp", tone: "#E5262C", note: "Hi There!!", alt: "Shreya waving, holding a sunflower" },
    { src: "/img/hero/hero-5.webp", tone: "#A5473B", note: "Cool Right?!", alt: "Shreya smiling in a pink shirt" },
    { src: "/img/hero/hero-3.webp", tone: "#A9650F", note: "Say Cheese", alt: "Shreya taking a mirror selfie" },
    { src: "/img/hero/hero-4.webp", tone: "#D2551A", note: "I'm Shreya", alt: "Shreya with hands on her hips" },
    { src: "/img/hero/hero-2.webp", tone: "#D1477A", note: "Design Enthusiast", alt: "Shreya smiling, head tilted" },
    { src: "/img/hero/hero-6.webp", tone: "#6F2F44", note: "Leave Your Comments!", alt: "Shreya smiling, portrait" },
]

export const HERO_TONES = HERO_SLIDES.map((s) => s.tone)
