import type { KeyboardEvent, RefObject } from 'react'
import { menuItems } from '../../data/menuItems'
import type { MenuItem } from '../../types/menu'
import { MenuToggle } from '../atoms/MenuToggle'
import { MenuItemButton } from '../molecules/MenuItemButton'

type CircularMenuProps = {
  activeId: string
  activeItem: MenuItem
  isOpen: boolean
  itemRefs: RefObject<Array<HTMLButtonElement | null>>
  menuButtonRef: RefObject<HTMLButtonElement | null>
  onItemKeyDown: (event: KeyboardEvent<HTMLButtonElement>, index: number) => void
  onSelect: (item: MenuItem) => void
  onToggle: () => void
}

export function CircularMenu({
  activeId,
  activeItem,
  isOpen,
  itemRefs,
  menuButtonRef,
  onItemKeyDown,
  onSelect,
  onToggle,
}: CircularMenuProps) {
  return (
    <div className="relative flex min-h-[440px] min-w-[320px] items-center justify-center sm:min-h-[560px] sm:min-w-[560px]">
      <div className="absolute left-1/2 top-1/2 size-[min(91vw,590px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/8" />
      <div className="absolute left-1/2 top-1/2 size-[min(75vw,470px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10 [animation:spin_40s_linear_infinite]" />

      <div
        className="relative size-[340px] [--orbit-radius:126px] min-[420px]:size-[390px] min-[420px]:[--orbit-radius:148px] sm:size-[470px] sm:[--orbit-radius:180px] lg:size-[540px] lg:[--orbit-radius:206px]"
        role="group"
        aria-label="Menú principal circular"
      >
        <div
          className={`absolute left-1/2 top-1/2 size-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#18242D] shadow-[0_32px_90px_rgba(9,17,23,0.42)] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${
            isOpen ? 'scale-100' : 'scale-[0.72]'
          }`}
        >
          <div className="absolute inset-4 rounded-full border border-white/10" />
          <div className="absolute inset-[22%] rounded-full bg-[radial-gradient(circle_at_40%_30%,rgba(255,255,255,.12),transparent_55%)]" />

          <div className="absolute inset-x-[13%] bottom-[13%] top-[14%] flex flex-col items-center justify-center text-center text-white">
            <span className="mb-2 text-[9px] font-bold uppercase tracking-[0.22em] text-white/40">
              {activeItem.eyebrow}
            </span>
            <h2 className="max-w-[240px] text-[clamp(1.15rem,2.4vw,1.7rem)] font-bold leading-[1.08] tracking-[-0.035em]">
              {activeItem.title}
            </h2>
            <p className="mt-3 hidden max-w-[220px] text-[11px] leading-relaxed text-white/48 sm:block">
              {activeItem.description}
            </p>
          </div>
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

        <MenuToggle
          isOpen={isOpen}
          onToggle={onToggle}
          buttonRef={menuButtonRef}
        />
      </div>
    </div>
  )
}
