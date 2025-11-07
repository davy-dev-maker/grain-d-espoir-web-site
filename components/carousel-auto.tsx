"use client"
import { useEffect, useState } from "react"
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import Image from "next/image"
import React from "react"

const slides = [
    {
      image: "/1.jpeg",
      alt: "Spectacle à la maison de retraite de ballancourt",
      text: "Spectacle à la maison de retraite de ballancourt",
    },
    {
      image: "/2.jpeg",
      alt: "Spectacle à la maison de retraite de Ballancourt",
      text: "Spectacle à la maison de retraite de Ballancourt",
    },
    {
      image: "/3.jpeg",
      alt: "Journée Global Youth Day",
      text: "Journée Global Youth Day",
    },
  {
    image: "/family.png",
    alt: "Famille",
    text: "Soutien aux familles en difficulté",
  },
  {
    image: "/health.png",
    alt: "Santé",
    text: "Accompagnement dans le parcours de santé",
  },
  {
    image: "/environment.png",
    alt: "Environnement",
    text: "Actions pour l'environnement",
  },
]

export default function CarouselAuto() {
  const [mounted, setMounted] = useState(false)
  const autoplayPlugin = React.useMemo(() => Autoplay({ delay: 3500, stopOnInteraction: false }), [])

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null // ou un loader, ou rien

  return (
    <Carousel
      opts={{ loop: true }}
      plugins={[autoplayPlugin]}
      className="max-w-2xl mx-auto"
    >
      <CarouselContent>
        {slides.map((slide, idx) => (
          <CarouselItem key={idx}>
            <div className="flex flex-col items-center justify-center p-6">
              <Image src={slide.image} alt={slide.alt} width={900} height={900} className="rounded-lg mb-4" />
              <p className="text-lg font-semibold text-gray-700">{slide.text}</p>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
} 