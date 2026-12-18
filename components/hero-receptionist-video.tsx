'use client'

import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

/**
 * Hero AI Receptionist marketing clip (portrait 9:16) with a voiceover. Autoplays muted and
 * looped inline (browsers only allow sound after a user gesture), and shows an unmute button so
 * a visitor can hear the voiceover with one tap. Pauses when out of view or under
 * prefers-reduced-motion (then the poster frame shows).
 */
export function HeroReceptionistVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.muted = true
    video.defaultMuted = true
    video.playsInline = true

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const playIfAllowed = () => {
      if (motionQuery.matches) {
        video.pause()
        return
      }
      void video.play().catch(() => {
        // Autoplay stays blocked until the clip is muted and in view; the poster covers it.
      })
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        if (entry.isIntersecting) {
          playIfAllowed()
        } else {
          video.pause()
        }
      },
      { threshold: 0.2, rootMargin: '300px 0px' },
    )
    observer.observe(video)

    const onMotionChange = () => {
      if (motionQuery.matches) video.pause()
    }
    motionQuery.addEventListener('change', onMotionChange)

    return () => {
      observer.disconnect()
      motionQuery.removeEventListener('change', onMotionChange)
    }
  }, [])

  // Toggle sound. Set the element's muted flag directly inside the click (a user gesture) so the
  // browser allows audio, and make sure the clip is playing when the visitor turns sound on.
  const toggleSound = () => {
    const video = videoRef.current
    if (!video) return
    const next = !muted
    video.muted = next
    if (!next) void video.play().catch(() => {})
    setMuted(next)
  }

  return (
    <div className="group relative mx-auto w-full max-w-[19rem] overflow-hidden rounded-[2rem] [filter:drop-shadow(0_22px_40px_rgb(0_0_0/0.20))] motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:fill-mode-both motion-safe:duration-700">
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/videos/ai-receptionist-marketing-poster.jpg"
        controls={false}
        disablePictureInPicture
        width={1080}
        height={1920}
        className="block h-auto w-full select-none"
        style={{ aspectRatio: '1080 / 1920' }}
        aria-label="PulseHub AI Receptionist answering a guest and taking a booking on WhatsApp"
      >
        <source src="/videos/ai-receptionist-marketing.mp4" type="video/mp4" />
        PulseHub AI Receptionist answering a guest and taking a booking on WhatsApp
      </video>

      <button
        type="button"
        onClick={toggleSound}
        aria-pressed={!muted}
        aria-label={muted ? 'Unmute video' : 'Mute video'}
        className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-foreground/80 px-3 py-2 text-xs font-semibold text-background shadow-lg backdrop-blur-sm transition-colors hover:bg-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {muted ? (
          <>
            <VolumeX className="h-4 w-4" aria-hidden="true" />
            <span>Tap for sound</span>
          </>
        ) : (
          <Volume2 className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </div>
  )
}
