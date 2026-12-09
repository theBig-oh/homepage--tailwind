import BigOhLogo from '../assets/svg/thebigoh-logo.svg?react'
import GhostLogo from '../assets/svg/ghost-logo.svg?react'
import { useRef, useState } from 'react'
import type { TransitionEvent } from 'react'
import GhostOverlay from './ghostOverlay'
import type { GhostOverlayHandle } from './ghostOverlay'
import useScrolled from '../hooks/useScrolled'

function Header() {
  const isScrolled = useScrolled(190);
  const ghost = useRef<GhostOverlayHandle>(null)
  const [reduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [settled, setSettled] = useState(isScrolled)

  if (!isScrolled && settled) setSettled(false)

  const showBackground = isScrolled && (settled || reduceMotion)

  const handleTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && event.propertyName === 'height' && isScrolled) setSettled(true)
  }

  return (
    <div
      data-collapsed={isScrolled}
      data-settled={showBackground}
      onTransitionEnd={handleTransitionEnd}
      className="header flex fixed top-0 left-0 z-100 w-full items-center h-[80vh] justify-center data-[collapsed=true]:h-16 md:data-[collapsed=true]:h-24 data-[collapsed=true]:justify-start data-[settled=true]:bg-(--color-mid) [transition:height_300ms_ease-out] data-[settled=true]:[transition:height_300ms_ease-out,background-color_150ms_ease-out] motion-reduce:[transition:none]"
    >
      <div className="header--logo">
        <BigOhLogo role="img" className={`${isScrolled ? 'h-16 md:h-24 lg:h-24' : 'h-24 md:h-24 lg:h-40'} fill-(--color-dark) `} aria-label="The Big Oh" />
      </div>

      <button
        type="button"
        className="header--ghost-image cursor-pointer"
        aria-label="Ghost mode"
        onClick={() => ghost.current?.show()}
      >
        <GhostLogo aria-hidden="true" className={`${isScrolled ? 'h-16 md:h-24 lg:h-24' : 'h-24 md:h-24 lg:h-40'} fill-(--color-dark) `} />
      </button>

      <GhostOverlay ref={ghost} />
    </div>
  )
}

export default Header
