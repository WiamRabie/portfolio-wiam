"use client"

import { useEffect, useState } from "react"
import { useReducedMotion } from "framer-motion"

interface TypewriterProps {
  words: string[]
  className?: string
}

const TYPE_MS = 70
const DELETE_MS = 35
const HOLD_MS = 1800

type Phase = "typing" | "holding" | "deleting"

/**
 * Types, holds, then deletes each word in turn.
 * Every step schedules exactly one timeout that the effect cleans up,
 * so no timer survives an unmount or a word change.
 */
export function Typewriter({ words, className = "" }: TypewriterProps) {
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [length, setLength] = useState(0)
  const [phase, setPhase] = useState<Phase>("typing")

  const current = words[index % words.length] ?? ""

  useEffect(() => {
    if (reduceMotion || words.length === 0) return

    let delay = TYPE_MS
    let step: () => void

    if (phase === "typing") {
      step = () => (length < current.length ? setLength(length + 1) : setPhase("holding"))
    } else if (phase === "holding") {
      delay = HOLD_MS
      step = () => setPhase("deleting")
    } else {
      delay = DELETE_MS
      step = () => {
        if (length > 0) {
          setLength(length - 1)
        } else {
          setIndex((i) => (i + 1) % words.length)
          setPhase("typing")
        }
      }
    }

    const id = window.setTimeout(step, delay)
    return () => window.clearTimeout(id)
  }, [phase, length, current, words.length, reduceMotion])

  // Screen readers get the full list once instead of a stream of letters.
  const srText = words.join(", ")

  if (reduceMotion) {
    return (
      <span className={className}>
        {current}
        <span className="sr-only">{srText}</span>
      </span>
    )
  }

  return (
    <span className={className}>
      <span aria-hidden="true">{current.slice(0, length)}</span>
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block w-[2px] animate-pulse bg-primary align-text-bottom"
        style={{ height: "1em" }}
      />
      <span className="sr-only">{srText}</span>
    </span>
  )
}
