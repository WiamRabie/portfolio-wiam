"use client"

import { useEffect, useRef, useState } from "react"
import { useInView, useReducedMotion } from "framer-motion"

interface AnimatedCounterProps {
  target: number
  suffix?: string
  label: string
}

const DURATION_MS = 1400

export function AnimatedCounter({ target, suffix = "", label }: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const reduceMotion = useReducedMotion()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    if (reduceMotion) {
      setCount(target)
      return
    }
    // requestAnimationFrame + easing: smooth, frame-synced, and always lands exactly on the target.
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / DURATION_MS, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setCount(Math.round(eased * target))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [isInView, target, reduceMotion])

  return (
    <div ref={ref} className="text-center">
      <div className="text-2xl font-bold tabular-nums text-primary sm:text-3xl" aria-hidden="true">
        {count}
        {suffix}
      </div>
      <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
        <span className="sr-only">
          {target}
          {suffix}{" "}
        </span>
        {label}
      </div>
    </div>
  )
}
