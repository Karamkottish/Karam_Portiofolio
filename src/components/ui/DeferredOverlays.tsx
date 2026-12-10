"use client"

import dynamic from "next/dynamic"

// Floating overlay that is never part of the first paint — load it
// after hydration so framer-motion + the GitHub fetch stay off the critical path.
const CodingStatusWidget = dynamic(
    () => import("./CodingStatusWidget").then((m) => m.CodingStatusWidget),
    { ssr: false }
)

export function DeferredOverlays() {
    return (
        <CodingStatusWidget />
    )
}
