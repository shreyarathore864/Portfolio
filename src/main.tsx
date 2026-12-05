import React from "react"
import { createRoot } from "react-dom/client"
import "@fontsource/patrick-hand/400.css"
import "@fontsource/nunito/400.css"
import "@fontsource/nunito/500.css"
import "@fontsource/nunito/600.css"
import "@fontsource/nunito/700.css"
import "./styles/tokens.css"
import "./styles/base.css"
import App from "./App"

createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
)
