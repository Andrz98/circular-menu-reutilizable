import type { CSSProperties, KeyboardEvent, RefObject } from 'react'
import type { MenuItem, MenuPosition } from '../types/menu'
import { MenuItemButton } from '../molecules/MenuItemButton'

type CircularMenuProps = {
  activeId: string | null
  isOpen: boolean
  itemRefs: RefObject<Array<HTMLButtonElement | null>>
  menuItems: MenuItem[]
  menuRef: RefObject<HTMLDivElement | null>
  position: MenuPosition
  zIndex: number
  onItemKeyDown: (event: KeyboardEvent<HTMLButtonElement>, index: number) => void
  onSelect: (item: MenuItem) => void
}

/**
 * Compone y posiciona todos los botones alrededor de la coordenada del puntero.
 *
 * @export
 * @param {CircularMenuProps} props Estado, referencias y elementos del menú.
 * @return {*} Organismo visual del menú circular.
 */
export function CircularMenu({
  activeId,
  isOpen,
  itemRefs,
  menuItems,
  menuRef,
  position,
  zIndex,
  onItemKeyDown,
  onSelect,
}: CircularMenuProps) {
  return (
    <div
      ref={menuRef}
      style={{ left: position.x, top: position.y, zIndex } as CSSProperties}
      role="region"
      aria-label="Menú circular"
      className="pointer-events-none fixed flex min-h-[440px] min-w-[320px] -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:min-h-[560px] sm:min-w-[560px]"
    >
      {/*
       * CERCANÍA AL CENTRO:
       * Los valores de --orbit-radius controlan la distancia entre cada botón
       * y la coordenada central marcada por el clic derecho.
       * Un valor menor acerca los botones; un valor mayor amplía la órbita.
       */}
      <div className="relative size-[340px] [--orbit-radius:78px] min-[420px]:size-[390px] min-[420px]:[--orbit-radius:90px] sm:size-[470px] sm:[--orbit-radius:111px] lg:size-[540px] lg:[--orbit-radius:128px]">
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
      </div>
    </div>
  )
}
