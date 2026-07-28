import type { CSSProperties, KeyboardEvent, RefObject } from 'react'
import { menuItems } from '../../data/menuItems'
import type { MenuItem, MenuPosition } from '../../types/menu'
import { MenuItemButton } from '../molecules/MenuItemButton'

type CircularMenuProps = {
  activeId: string | null
  isOpen: boolean
  itemRefs: RefObject<Array<HTMLButtonElement | null>>
  menuRef: RefObject<HTMLDivElement | null>
  position: MenuPosition
  onItemKeyDown: (event: KeyboardEvent<HTMLButtonElement>, index: number) => void
  onSelect: (item: MenuItem) => void
}

export function CircularMenu({
  activeId,
  isOpen,
  itemRefs,
  menuRef,
  position,
  onItemKeyDown,
  onSelect,
}: CircularMenuProps) {
  return (
    <div
      ref={menuRef}
      style={{ left: position.x, top: position.y } as CSSProperties}
      role="region"
      aria-label="Menú circular"
      className="pointer-events-none fixed z-50 flex min-h-[440px] min-w-[320px] -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:min-h-[560px] sm:min-w-[560px]"
    >
      <div className={`pointer-events-none absolute left-1/2 top-1/2 size-[min(91vw,590px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/8 transition-all duration-700 ${isOpen ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`} />
      <div className={`pointer-events-none absolute left-1/2 top-1/2 size-[min(75vw,470px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10 transition-all duration-700 [animation:spin_40s_linear_infinite] ${isOpen ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`} />

      <div
        className="relative size-[340px] [--orbit-radius:126px] min-[420px]:size-[390px] min-[420px]:[--orbit-radius:148px] sm:size-[470px] sm:[--orbit-radius:180px] lg:size-[540px] lg:[--orbit-radius:206px]"
        role="group"
        aria-label="Menú principal circular"
      >
        <div
          className={`absolute left-1/2 top-1/2 size-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#18242D] shadow-[0_32px_90px_rgba(9,17,23,0.42)] transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${
            isOpen ? 'pointer-events-auto scale-100 opacity-100' : 'pointer-events-none scale-0 opacity-0'
          }`}
          aria-hidden="true"
        >
          <div className="absolute inset-4 rounded-full border border-white/10" />
          <div className="absolute inset-[22%] rounded-full bg-[radial-gradient(circle_at_40%_30%,rgba(255,255,255,.12),transparent_55%)]" />
        </div>

        <div className="absolute inset-0" aria-hidden={!isOpen}>
          {menuItems.map((item, index) => (
            <MenuItemButton
              key={item.id}
              item={item}
              index={index}
              totalItems={menuItems.length}
              isOpen={isOpen}
              isActive={activeId === item.id}
              setRef={(node) => {
                itemRefs.current[index] = node
              }}
              onSelect={onSelect}
              onKeyDown={onItemKeyDown}
            />
          ))}
        </div>

        <div
          className={`absolute left-1/2 top-1/2 z-20 grid size-[72px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[5px] border-[#18242D] bg-[#ff633f] text-center text-[9px] font-black uppercase leading-[1.1] tracking-[0.14em] text-[#18242D] shadow-[0_0_0_1px_rgba(255,255,255,.16),0_14px_30px_rgba(9,17,23,.4)] transition-all duration-500 sm:size-[86px] ${
            isOpen ? 'pointer-events-auto scale-100 opacity-100' : 'pointer-events-none scale-50 opacity-0'
          }`}
          aria-hidden="true"
        >
          Clic derecho
        </div>
      </div>
    </div>
  )
}
