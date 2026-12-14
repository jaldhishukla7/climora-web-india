"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

type Direction = "up" | "left" | "right" | "none"

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: Direction
  duration?: number
}

const hiddenTransform: Record<Direction, string> = {
  up: "translate-y-4 opacity-0",
  left: "translate-x-4 opacity-0",
  right: "-translate-x-4 opacity-0",
  none: "opacity-0",
}

const visibleTransform = "translate-x-0 translate-y-0 opacity-100"

/** Smooth scroll-triggered reveal animation using IntersectionObserver. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 520,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window))
    ) {
      setShown(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true)
            observer.disconnect()
            break
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`transition-all ${shown ? visibleTransform : hiddenTransform[direction]} ${className}`}
    >
      {children}
    </div>
  )
}
