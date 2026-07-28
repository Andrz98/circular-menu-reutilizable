import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import { menuItems } from '../data/menuItems'
import type { MenuItem, MenuPosition } from '../types/menu'

export function useCircularMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [position, setPosition] = useState<MenuPosition>({ x: 0, y: 0 })
  const [announcement, setAnnouncement] = useState('')
  const menuRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])

  const closeMenu = () => {
    setIsOpen(false)
    setAnnouncement('Menú cerrado')
  }

  const openMenu = () => {
    setIsOpen(true)
    setAnnouncement('Menú abierto')
    window.setTimeout(() => itemRefs.current[0]?.focus(), 140)
  }

  useEffect(() => {
    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        closeMenu()
        menuRef.current?.focus()
      }
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (isOpen && menuRef.current && !menuRef.current.contains(event.target as Node)) {
        closeMenu()
      }
    }

    window.addEventListener('keydown', handleEscape)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      window.removeEventListener('keydown', handleEscape)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [isOpen])

  const handleContextMenu = (event: MouseEvent<HTMLElement>) => {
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

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const isContextMenuKey = event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')
    if (isContextMenuKey) {
      event.preventDefault()
      if (!isOpen) {
        setPosition({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
        openMenu()
      }
    }
  }

  const selectItem = (item: MenuItem) => {
    setActiveId(item.id)
    setAnnouncement(`${item.label} seleccionado`)
  }

  const handleItemKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = menuItems.length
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
    handleContextMenu,
    handleItemKeyDown,
    handleTriggerKeyDown,
    isOpen,
    itemRefs,
    menuRef,
    position,
    selectItem,
  }
}
