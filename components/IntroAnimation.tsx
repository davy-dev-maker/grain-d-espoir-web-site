"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import Logo from "./Logo"

gsap.registerPlugin(useGSAP)

export default function IntroAnimation() {
  const containerRef = useRef<HTMLDivElement>(null)
  const pathRefs = useRef<SVGPathElement[]>([])
  const titleRef = useRef<HTMLHeadingElement>(null)
  const [hide, setHide] = useState(false)
  const [shouldShow, setShouldShow] = useState(true)
  const [visible, setVisible] = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient) return
    setVisible(true)
    const alreadyPlayed = localStorage.getItem("introAnimationPlayed") === "1"
    if (alreadyPlayed) {
      setHide(true)
      setShouldShow(false)
    } else {
      setShouldShow(true)
    }
  }, [isClient])

  useGSAP(() => {
    if (!shouldShow || hide || !isClient) return

    pathRefs.current.forEach((path) => {
      if (!path) return
      const length = path.getTotalLength()
      path.style.strokeDasharray = String(length)
      path.style.strokeDashoffset = String(length)
    })

    const tl = gsap.timeline({ defaults: { ease: "power2.out" } })
    tl.to(pathRefs.current, {
      strokeDashoffset: 0,
      duration: 2.5,
      stagger: 0.2
    })
    tl.to(titleRef.current, { opacity: 1, y: 0, duration: 1 }, ">")
    tl.to(
      containerRef.current,
      { opacity: 0, duration: 1, ease: "power2.inOut", pointerEvents: "none" },
      "+=0.5"
    )
    tl.call(() => {
      setHide(true)
      localStorage.setItem("introAnimationPlayed", "1")
    })
  }, { dependencies: [shouldShow, hide, isClient], scope: containerRef })

  if (!isClient || hide || !shouldShow) return null

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-800 p-16"
      style={{ transition: "opacity 0.3s", opacity: visible ? 1 : 0 }}
    >
      <div className="flex flex-col items-center">
        {/* <Logo /> */}
        <h1
          ref={titleRef}
          className="mt-8 text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white opacity-0 translate-y-4 transition-all duration-700"
        >
          Grain d'Espoir
        </h1>
      </div>
    </div>
  )
} 