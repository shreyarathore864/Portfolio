/**
 * Sends a form (doodle, comment) to the endpoint in VITE_FORM_ENDPOINT (e.g. a Formspree form URL).
 * Without an endpoint the site still works, it just tells the visitor that sending isn't switched on yet.
 * Nothing is ever shown on the site automatically: Shreya approves doodles and comments by hand.
 */
export async function submitForm(kind: string, data: Record<string, string | Blob>): Promise<"sent" | "offline" | "error"> {
    const url = import.meta.env.VITE_FORM_ENDPOINT as string | undefined
    if (!url) return "offline"
    const fd = new FormData()
    fd.append("kind", kind)
    Object.entries(data).forEach(([k, v]) => fd.append(k, v))
    try {
        const r = await fetch(url, { method: "POST", body: fd, headers: { Accept: "application/json" } })
        return r.ok ? "sent" : "error"
    } catch {
        return "error"
    }
}
