"use client"

import { useState } from "react"

interface ThematicCardProps {
  title: string
  description: string
  imageUrl?: string
}

export default function ThematicCard({ title, description, imageUrl }: ThematicCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div
      className="relative w-full h-64 perspective-1000 cursor-pointer"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div
        className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front Face */}
        <div
          className={`absolute inset-0 w-full h-full backface-hidden rounded-xl shadow-lg bg-gradient-to-br flex flex-col items-center justify-center p-6`}
          style={imageUrl ? {
            backgroundImage: `url(${imageUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            position: 'relative',
            overflow: 'hidden',
          } : {}}
        >
          {/* Overlay gradient */}
          <div className="absolute inset-0 rounded-xl pointer-events-none bg-gradient-to-br from-sky-200 via-yellow-100 to-green-200 opacity-85 z-0" />
          <div className="relative z-10 flex flex-col items-center justify-center w-full h-full">
            <h3 className="text-2xl font-bold text-center">{title}</h3>
            <div className="mt-4 text-center text-sm opacity-80">Survolez pour en savoir plus</div>
          </div>
        </div>

        {/* Back Face */}
        <div
          className={`absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded-xl shadow-lg bg-white border-2 border-gray-200 flex flex-col items-center justify-center p-6`}
        >
          <h3 className={`text-xl font-bold mb-4 bg-gradient-to-r`}>{title}</h3>
          <p className="text-gray-600 text-sm text-center leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  )
}
