import type { CSSProperties, KeyboardEvent } from 'react'
import type { MenuItem } from '../types/menu'
import { Icon } from '../atoms/Icon'

type MenuItemButtonProps = {
  item: MenuItem
  index: number
  totalItems: number
  isOpen: boolean
  isActive: boolean
  setRef: (node: HTMLButtonElement | null) => void
  onSelect: (item: MenuItem) => void
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>, index: number) => void
}

/**
 * Renderiza una opción y calcula su posición dentro de la órbita.
 *
 * @export
 * @param {MenuItemButtonProps} props Propiedades visuales e interactivas.
 * @return {*} Botón accesible del menú circular.
 */
export function MenuItemButton({
  item,
  index,
  totalItems,
  isOpen,
  isActive,
  setRef,
  onSelect,
  onKeyDown,
}: MenuItemButtonProps) {
  const angle = index * (360 / totalItems) - 90
  const style = {
    '--item-accent': item.accent,
    transform: isOpen
      ? `translate(-50%, -50%) rotate(${angle}deg) translateY(calc(var(--orbit-radius) * -1)) rotate(${-angle}deg)`
      : `translate(-50%, -50%) rotate(${angle}deg) translateY(0) rotate(${-angle}deg) scale(.45)`,
    transitionDelay: isOpen ? `${index * 45}ms` : `${(totalItems - index) * 20}ms`,
  } as CSSProperties

  const tooltipPosition =
    angle === -90
      ? '-top-9 left-1/2 -translate-x-1/2'
      : angle === 90
        ? '-bottom-9 left-1/2 -translate-x-1/2'
        : angle > -90 && angle < 90
          ? 'left-[calc(100%+10px)]'
          : 'right-[calc(100%+10px)]'

  /**
   * Notifica la selección del elemento actual.
   *
   * @return {void}
   */
  const handleClick = () => {
    onSelect(item)
  }

  /**
   * Propaga el teclado junto con el índice orbital.
   *
   * @param {KeyboardEvent<HTMLButtonElement>} event Evento de teclado.
   * @return {void}
   */
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown(event, index)
  }

  return (
    <button
      ref={setRef}
      type="button"
      tabIndex={isOpen ? 0 : -1}
      aria-label={item.label}
      aria-pressed={isActive}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      style={style}
      className={`group absolute left-1/2 top-1/2 z-10 grid size-[54px] place-items-center rounded-full border text-[#18242D] transition-[transform,opacity,background-color,color,border-color] duration-700 ease-[cubic-bezier(.16,1,.3,1)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[var(--item-accent)] sm:size-[68px] ${
        isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      } ${
        isActive
          ? 'border-transparent bg-[var(--item-accent)]'
          : 'border-white/20 bg-[#F4F1E9] hover:border-transparent hover:bg-[var(--item-accent)]'
      }`}
    >
      <span className="transition-transform duration-300 group-hover:scale-110">
        <Icon name={item.icon} />
      </span>
      <span
        className={`pointer-events-none absolute hidden rounded-full bg-[#111B22] px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.13em] whitespace-nowrap text-white shadow-lg transition-all duration-300 sm:block ${tooltipPosition} ${
          isActive
            ? 'opacity-100'
            : 'translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100'
        }`}
      >
        {item.label}
      </span>
    </button>
  )
}
