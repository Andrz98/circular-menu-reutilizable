import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type RefObject,
} from 'react'
import type { MenuButtonClickHandler, MenuItem, MenuPosition } from '../types/menu'

/**
 * Gestiona la apertura contextual, la posición, el cierre exterior y el teclado.
 *
 * @export
 * @param {MenuItem[]} menuItems Elementos configurados por la aplicación.
 * @param {MenuButtonClickHandler} onButtonClick Callback opcional de selección.
 * @param {RefObject<HTMLElement | null>} activationRef Zona de activación opcional.
 * @return {*} Estado y controladores necesarios para renderizar el organismo.
 */
export function useCircularMenu(
  menuItems: MenuItem[],
  onButtonClick?: MenuButtonClickHandler,
  activationRef?: RefObject<HTMLElement | null>,
) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [position, setPosition] = useState<MenuPosition>({ x: 0, y: 0 })
  const [announcement, setAnnouncement] = useState('')
  const menuRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])

  /**
   * Cierra el menú sin modificar la selección actual.
   *
   * @return {void}
   */
  const closeMenu = () => {
    setIsOpen(false)
    setAnnouncement('Menú cerrado')
  }

  /**
   * Abre el menú y mueve el foco al primer elemento disponible.
   *
   * @return {void}
   */
  const openMenu = () => {
    setIsOpen(true)
    setAnnouncement('Menú abierto')

    /**
     * Mueve el foco cuando termina el primer tramo de la animación.
     *
     * @return {void}
     */
    const focusFirstItem = () => {
      itemRefs.current[0]?.focus()
    }

    window.setTimeout(focusFirstItem, 140)
  }

  useEffect(() => {
    if (menuItems.length === 0) return undefined

    /**
     * Gestiona Escape y las teclas estándar de menú contextual.
     *
     * @param {globalThis.KeyboardEvent} event Evento nativo de teclado.
     * @return {void}
     */
    const handleDocumentKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        closeMenu()
        return
      }

      const isContextMenuKey = event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')
      if (isContextMenuKey && !isOpen) {
        event.preventDefault()
        setPosition({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
        openMenu()
      }
    }

    /**
     * Cierra el menú cuando el puntero pulsa fuera de un botón del organismo.
     *
     * @param {PointerEvent} event Evento nativo del puntero.
     * @return {void}
     */
    const handlePointerDown = (event: PointerEvent) => {
      if (isOpen && menuRef.current && !menuRef.current.contains(event.target as Node)) {
        closeMenu()
      }
    }

    /**
     * Abre o recoloca el menú en las coordenadas del clic derecho.
     *
     * @param {globalThis.MouseEvent} event Evento nativo de menú contextual.
     * @return {void}
     */
    const handleDocumentContextMenu = (event: globalThis.MouseEvent) => {
      event.preventDefault()

      if (isOpen && menuRef.current?.contains(event.target as Node)) {
        return
      }

      setPosition({ x: event.clientX, y: event.clientY })

      if (isOpen) {
        setIsOpen(false)
        window.requestAnimationFrame(openMenu)
        return
      }

      openMenu()
    }

    const contextTarget: EventTarget = activationRef?.current ?? document

    window.addEventListener('keydown', handleDocumentKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    contextTarget.addEventListener('contextmenu', handleDocumentContextMenu as EventListener)

    /**
     * Elimina todos los listeners globales registrados por el organismo.
     *
     * @return {void}
     */
    const removeDocumentListeners = () => {
      window.removeEventListener('keydown', handleDocumentKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
      contextTarget.removeEventListener('contextmenu', handleDocumentContextMenu as EventListener)
    }

    return removeDocumentListeners
  }, [activationRef, isOpen, menuItems.length])

  /**
   * Registra la opción activa y notifica a la aplicación consumidora.
   *
   * @param {MenuItem} item Elemento seleccionado.
   * @return {void}
   */
  const selectItem = (item: MenuItem) => {
    let index = -1

    for (let itemIndex = 0; itemIndex < menuItems.length; itemIndex += 1) {
      if (menuItems[itemIndex].id === item.id) {
        index = itemIndex
        break
      }
    }

    setActiveId(item.id)
    setAnnouncement(`${item.label} seleccionado`)
    onButtonClick?.(item.label, index)
  }

  /**
   * Permite recorrer radialmente los botones con el teclado.
   *
   * @param {KeyboardEvent<HTMLButtonElement>} event Evento React de teclado.
   * @param {number} index Índice del botón que tiene el foco.
   * @return {void}
   */
  const handleItemKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = menuItems.length
    if (total === 0) return

    let targetIndex: number | null = null

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') targetIndex = (index + 1) % total
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') targetIndex = (index - 1 + total) % total
    if (event.key === 'Home') targetIndex = 0
    if (event.key === 'End') targetIndex = total - 1

    if (targetIndex !== null) {
      event.preventDefault()
      itemRefs.current[targetIndex]?.focus()
    }
  }

  return {
    activeId,
    announcement,
    handleItemKeyDown,
    isOpen,
    itemRefs,
    menuRef,
    position,
    selectItem,
  }
}
