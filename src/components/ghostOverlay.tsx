import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import type { Ref } from 'react'
import { createPortal } from 'react-dom'
import ghostPic1 from '../assets/ghost/Ghost-pic-1.webp'
import ghostPic2 from '../assets/ghost/Ghost-pic-2.webp'
import ghostPic3 from '../assets/ghost/Ghost-pic-3.webp'
import ghostPic4 from '../assets/ghost/Ghost-pic-4.webp'
import ghostPic5 from '../assets/ghost/Ghost-pic-5.webp'
import ghostPic6 from '../assets/ghost/Ghost-pic-6.webp'
import ghostPic7 from '../assets/ghost/Ghost-pic-7.webp'
import ghostPic8 from '../assets/ghost/Ghost-pic-8.webp'
import ghostPic9 from '../assets/ghost/Ghost-pic-9.webp'

const GHOST_PICS = [
  ghostPic1,
  ghostPic2,
  ghostPic3,
  ghostPic4,
  ghostPic5,
  ghostPic6,
  ghostPic7,
  ghostPic8,
  ghostPic9,
]
const DESKTOP_COUNT = 4

const VISIBLE_MS = 3000
const FADE_MS = 500
const SLIDE_MS = 600
const STAGGER_MS = 300
const SLIDE_ORDER = [0, 1, 3, 2]
const DESKTOP_QUERY = '(min-width: 64.0625rem)'

const SLOT_POSITION = [
  'desk:top-8 desk:left-8',
  'desk:top-8 desk:right-8',
  'desk:bottom-8 desk:left-8',
  'desk:bottom-8 desk:right-8',
]
const SLOT_OFFSCREEN = [
  'desk:-translate-y-[100vh]',
  'desk:translate-x-[100vw]',
  'desk:-translate-x-[100vw]',
  'desk:translate-y-[100vh]',
]
const SLOT_ONSCREEN = [
  'desk:translate-y-0',
  'desk:translate-x-0',
  'desk:translate-x-0',
  'desk:translate-y-0',
]

type Phase = 'idle' | 'enter' | 'show' | 'fade'
type Shown = { index: number; slot: number }

export type GhostOverlayHandle = { show: () => void }

const pickPics = (isDesktop: boolean): Shown[] => {
  const order = GHOST_PICS.map((_, index) => index).sort(() => Math.random() - 0.5)

  return order
    .slice(0, isDesktop ? DESKTOP_COUNT : 1)
    .map((index, slot) => ({ index, slot }))
}

function GhostOverlay({ ref }: { ref?: Ref<GhostOverlayHandle> }) {
  const [phase, setPhase] = useState<Phase>('idle')
  const [shown, setShown] = useState<Shown[]>([])
  const [isDesktop, setIsDesktop] = useState(false)

  const active = useRef(false)
  const timers = useRef<number[]>([])
  const frames = useRef<number[]>([])

  useImperativeHandle(
    ref,
    () => ({
      show() {
        if (active.current) return
        active.current = true

        const desktop = window.matchMedia(DESKTOP_QUERY).matches
        const chosen = pickPics(desktop)

        setIsDesktop(desktop)
        setShown(chosen)
        setPhase('enter')

        const slideTotal = desktop ? (chosen.length - 1) * STAGGER_MS + SLIDE_MS : 0

        frames.current.push(
          requestAnimationFrame(() => {
            frames.current.push(
              requestAnimationFrame(() => {
                setPhase('show')

                timers.current.push(
                  window.setTimeout(() => {
                    setPhase('fade')

                    timers.current.push(
                      window.setTimeout(() => {
                        setPhase('idle')
                        setShown([])
                        active.current = false
                      }, FADE_MS),
                    )
                  }, slideTotal + VISIBLE_MS),
                )
              }),
            )
          }),
        )
      },
    }),
    [],
  )

  useEffect(() => {
    const pendingTimers = timers.current
    const pendingFrames = frames.current

    return () => {
      pendingTimers.forEach((id) => window.clearTimeout(id))
      pendingFrames.forEach((id) => cancelAnimationFrame(id))
    }
  }, [])

  const overlayVisible = phase === 'show'
  const inPlace = phase === 'show' || phase === 'fade'

  return createPortal(
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-200 transition-opacity duration-500 ease-in-out ${
        overlayVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {GHOST_PICS.map((src, index) => {
        const current = shown.find((item) => item.index === index)
        const slot = current?.slot ?? 0

        return (
          <img
            key={src}
            src={src}
            alt=""
            style={{
              transitionDelay:
                current && isDesktop ? `${SLIDE_ORDER[slot] * STAGGER_MS}ms` : undefined,
            }}
            className={[
              'absolute inset-0 m-auto h-auto w-auto max-h-[80vh] max-w-[80vw] object-contain',
              'desk:inset-auto desk:m-0 desk:max-h-[45vh] desk:max-w-[22vw]',
              'desk:transition-all desk:duration-1500 desk:ease-bounce',
              SLOT_POSITION[slot],
              inPlace ? SLOT_ONSCREEN[slot] : SLOT_OFFSCREEN[slot],
              current ? 'block' : 'hidden',
            ].join(' ')}
          />
        )
      })}
    </div>,
    document.body,
  )
}

export default GhostOverlay
