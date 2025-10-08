"use client"

import type React from "react"

import { useEffect, useState, useRef } from "react"
import { Heart, Sparkles, Star, Volume2, VolumeX } from "lucide-react"

export default function BirthdayExperience() {
  const [currentScene, setCurrentScene] = useState(0)
  const [particles, setParticles] = useState<
    Array<{ id: number; x: number; y: number; delay: number; duration: number }>
  >([])
  const [isMuted, setIsMuted] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    // Generate floating particles
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 4,
    }))
    setParticles(newParticles)

    // Auto-advance scenes
    const sceneTimings = [5000, 12000, 12000, 12000, 12000, 15000]
    let currentTimeout: NodeJS.Timeout

    const advanceScene = (sceneIndex: number) => {
      if (sceneIndex < scenes.length - 1) {
        currentTimeout = setTimeout(() => {
          setCurrentScene(sceneIndex + 1)
          advanceScene(sceneIndex + 1)
        }, sceneTimings[sceneIndex])
      }
    }

    advanceScene(0)

    return () => clearTimeout(currentTimeout)
  }, [])

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.play()
        setIsMuted(false)
      } else {
        audioRef.current.pause()
        setIsMuted(true)
      }
    }
  }

  const scenes = [
    {
      title: "Feliz Cumpleaños",
      subtitle: "Mi amor Abigail",
      gradient: "from-amber-300 via-rose-300 to-pink-400",
    },
    {
      text: "En cada latido de mi corazón, vive tu nombre. Como un susurro eterno que resuena en mi alma, eres la razón por la que cada amanecer tiene sentido. Tu esencia se entrelaza con cada respiración mía, creando una sinfonía de amor infinito.",
      gradient: "from-rose-400 via-pink-300 to-amber-200",
    },
    {
      text: "Eres la melodía que mi alma siempre quiso cantar. Una canción escrita en las estrellas, compuesta por el universo solo para mí. Cada nota de tu risa, cada acorde de tu voz, crea la música más hermosa que jamás he escuchado.",
      gradient: "from-pink-300 via-rose-200 to-orange-300",
    },
    {
      text: "Contigo, cada momento se convierte en eternidad. El tiempo se detiene cuando te miro, y en tus ojos encuentro un universo entero. Cada segundo a tu lado vale más que mil vidas sin ti, mi amor.",
      gradient: "from-amber-200 via-rose-300 to-pink-400",
    },
    {
      text: "Tu sonrisa ilumina mis días más oscuros. Como un faro en la tormenta, como el sol después de la lluvia, tu luz guía mi camino. Eres mi refugio, mi paz, mi hogar en este mundo.",
      gradient: "from-rose-300 via-pink-400 to-amber-300",
    },
    {
      text: "Hoy celebro tu vida, mi amor . Celebro cada momento que hemos compartido, cada sueño que hemos construido juntos. Eres el regalo más hermoso que la vida me ha dado, y prometo amarte hoy y siempre.",
      subtitle: "Con todo mi corazón, Mauricio",
      gradient: "from-pink-400 via-rose-400 to-amber-400",
    },
  ]

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50">
      <audio ref={audioRef} src="/Zion _ Lennox - Mi Tesoro (Letra_Lyrics) feat. Nicky Jam(MP3_160K).mp3" loop autoPlay className="hidden" />

      <button
        onClick={toggleAudio}
        className="fixed right-6 top-6 z-50 rounded-full bg-rose-500/80 p-3 text-white backdrop-blur-sm transition-all hover:bg-rose-600 hover:scale-110"
        aria-label={isMuted ? "Activar música" : "Silenciar música"}
      >
        {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </button>

      {/* Floating Particles */}
      <div className="pointer-events-none fixed inset-0">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute"
            style={
              {
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                animation: `particle-float ${particle.duration}s ease-in-out infinite`,
                animationDelay: `${particle.delay}s`,
                "--tx": `${(Math.random() - 0.5) * 200}px`,
                "--ty": `${-100 - Math.random() * 200}px`,
              } as React.CSSProperties
            }
          >
            {particle.id % 3 === 0 ? (
              <Heart className="h-3 w-3 fill-rose-300 text-rose-300 opacity-60" />
            ) : particle.id % 3 === 1 ? (
              <Sparkles className="h-3 w-3 text-amber-300 opacity-60" />
            ) : (
              <Star className="h-2 w-2 fill-pink-300 text-pink-300 opacity-60" />
            )}
          </div>
        ))}
      </div>

      {/* Gradient Overlay */}
      <div
        className={`fixed inset-0 bg-gradient-to-br ${scenes[currentScene].gradient} opacity-40 transition-all duration-2000`}
      />

      {/* Scene Content */}
      <div className="relative flex min-h-screen items-center justify-center px-6">
        <div key={currentScene} className="animate-fade-in-up text-center">
          {scenes[currentScene].title ? (
            <>
              <div className="mb-8 flex justify-center">
                <div className="animate-float">
                  <Heart className="h-16 w-16 fill-rose-400 text-rose-400 md:h-20 md:w-20" />
                </div>
              </div>
              <h1 className="mb-4 font-serif text-5xl font-light tracking-wide text-rose-900 md:text-7xl lg:text-8xl">
                {scenes[currentScene].title}
              </h1>
              <h2 className="font-serif text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 md:text-8xl lg:text-9xl">
                {scenes[currentScene].subtitle}
              </h2>
            </>
          ) : (
            <>
              <p className="mx-auto max-w-4xl font-serif text-2xl font-light leading-relaxed text-rose-900 md:text-4xl lg:text-5xl text-balance">
                {scenes[currentScene].text}
              </p>
              {scenes[currentScene].subtitle && (
                <p className="mt-12 font-serif text-2xl italic text-rose-700 md:text-3xl">
                  {scenes[currentScene].subtitle}
                </p>
              )}
            </>
          )}
        </div>
      </div>

      {/* Scene Progress Indicators */}
      <div className="fixed bottom-8 left-1/2 flex -translate-x-1/2 gap-2">
        {scenes.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentScene(index)}
            className={`h-2 rounded-full transition-all duration-500 ${
              index === currentScene ? "w-8 bg-rose-500" : index < currentScene ? "w-2 bg-rose-300" : "w-2 bg-rose-200"
            }`}
            aria-label={`Go to scene ${index + 1}`}
          />
        ))}
      </div>

      {/* Ambient Glow Effects */}
      <div className="pointer-events-none fixed left-1/4 top-1/4 h-96 w-96 animate-shimmer rounded-full bg-rose-300 opacity-20 blur-3xl" />
      <div
        className="pointer-events-none fixed bottom-1/4 right-1/4 h-96 w-96 animate-shimmer rounded-full bg-amber-300 opacity-20 blur-3xl"
        style={{ animationDelay: "1s" }}
      />
    </main>
  )
}
