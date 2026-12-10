"use client"

import { useRef, useState, type ReactNode } from "react"
import { motion, useMotionValue, useReducedMotion, useTransform, type PanInfo } from "framer-motion"
import { cn } from "@/lib/utils"

// How far (px) or how fast (px/s) a sideways pull has to be to tear the stub
const TEAR_DISTANCE = 110
const TEAR_SPEED = 700

/**
 * A boarding pass's stub that can be torn off along the perforation. Pull it sideways: it
 * resists, peels away from the tear line, and past the threshold it comes off and stays
 * slightly askew below the pass, like a stub you kept. Pull again to put it back.
 * Nothing is hidden by tearing: the tags and links stay readable and clickable.
 */
export function PassStub({ children, className }: { children: ReactNode; className?: string }) {
    const reduceMotion = useReducedMotion()
    const [torn, setTorn] = useState<0 | 1 | -1>(0)
    const [dragging, setDragging] = useState(false)
    const justDragged = useRef(false)

    // While pulled, the stub peels from the corner opposite the pull and drops away from the tear line
    const x = useMotionValue(0)
    const rotate = useTransform(x, [-160, 0, 160], [-5, 0, 5])
    const y = useTransform(x, (v) => Math.min(Math.abs(v) * 0.08, 8))
    const originX = useTransform(x, (v) => (v >= 0 ? 0 : 1))

    function handleDragEnd(_: unknown, info: PanInfo) {
        setDragging(false)
        // The click that ends a drag must not follow a link in the stub
        setTimeout(() => { justDragged.current = false }, 0)
        const pulled = Math.abs(info.offset.x) > TEAR_DISTANCE || Math.abs(info.velocity.x) > TEAR_SPEED
        if (!pulled) return
        setTorn((current) => (current ? 0 : info.offset.x < 0 ? -1 : 1))
    }

    function handleClickCapture(e: React.MouseEvent) {
        if (!justDragged.current) return
        e.preventDefault()
        e.stopPropagation()
    }

    const lifted = dragging || torn !== 0

    return (
        // Outer layer: where the torn stub comes to rest
        <motion.div
            className="relative z-10"
            initial={false}
            animate={torn ? { x: torn * 8, y: 12, rotate: torn * -1.8 } : { x: 0, y: 0, rotate: 0 }}
            transition={reduceMotion ? { duration: 0 } : { type: "spring", damping: 18, stiffness: 220 }}
        >
            {/* Inner layer: follows the pull, resists, and springs back unless it tears */}
            <motion.footer
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.35}
                dragSnapToOrigin
                dragTransition={{ bounceStiffness: 500, bounceDamping: 24 }}
                onDragStart={() => { setDragging(true); justDragged.current = true }}
                onDragEnd={handleDragEnd}
                onClickCapture={handleClickCapture}
                style={{ x, y, rotate, originX, originY: 0 }}
                className={cn(
                    "cursor-grab select-none rounded-b-[17px] border border-transparent transition-[border-color,box-shadow,background-color,border-radius] duration-200 active:cursor-grabbing",
                    lifted && "rounded-[14px] border-border bg-card shadow-[0_12px_28px_-14px_rgb(0_0_0/0.35)]",
                    className
                )}
            >
                {children}
            </motion.footer>
        </motion.div>
    )
}
