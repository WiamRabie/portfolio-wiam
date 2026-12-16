"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion"

export function CursorGlow() {
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const mouseX = useMotionValue(-300)
  const mouseY = useMotionValue(-300)

  const springX = useSpring(mouseX, { stiffness: 150, damping: 15, mass: 0.1 })
  const springY = useSpring(mouseY, { stiffness: 150, damping: 15, mass: 0.1 })

  useEffect(() => {
    // Only for real mouse pointers, and never when the user asked for less motion.
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return

    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      setVisible(true)
    }
    const handleLeave = () => setVisible(false)

    window.addEventListener("pointermove", handleMove, { passive: true })
    document.documentElement.addEventListener("pointerleave", handleLeave)
    return () => {
      window.removeEventListener("pointermove", handleMove)
      document.documentElement.removeEventListener("pointerleave", handleLeave)
    }
  }, [mouseX, mouseY, reduceMotion])

  if (!visible) return null

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[60] h-[300px] w-[300px] rounded-full"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        background:
          "radial-gradient(circle, hsl(270 76% 78% / 0.08) 0%, hsl(330 70% 86% / 0.04) 40%, transparent 70%)",
      }}
      aria-hidden="true"
    />
  )
}
