import type { RefObject } from 'react'

type MenuToggleProps = {
  isOpen: boolean
  onToggle: () => void
  buttonRef: RefObject<HTMLButtonElement | null>
}

export function MenuToggle({ isOpen, onToggle, buttonRef }: MenuToggleProps) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-label={isOpen ? 'Cerrar menú circular' : 'Abrir menú circular'}
      className="group absolute left-1/2 top-1/2 z-20 grid size-[72px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[5px] border-[#18242D] bg-[#ff633f] text-[#18242D] shadow-[0_0_0_1px_rgba(255,255,255,.16),0_14px_30px_rgba(9,17,23,.4)] transition-transform duration-300 hover:scale-105 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#ff633f] sm:size-[86px]"
    >
      <span className={`absolute h-0.5 w-6 bg-current transition-transform duration-500 ${isOpen ? 'rotate-45' : '-translate-y-1.5'}`} />
      <span className={`absolute h-0.5 w-6 bg-current transition-all duration-500 ${isOpen ? 'opacity-0' : 'opacity-100'}`} />
      <span className={`absolute h-0.5 w-6 bg-current transition-transform duration-500 ${isOpen ? '-rotate-45' : 'translate-y-1.5'}`} />
    </button>
  )
}
