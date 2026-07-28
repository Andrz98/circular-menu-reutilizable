import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { menuItems } from '../data/menuItems'
import type { MenuItem } from '../types/menu'

export function useCircularMenu() {
  const [isOpen, setIsOpen] = useState(true)
  const [activeId, setActiveId] = useState('proyectos')
  const [announcement, setAnnouncement] = useState('')
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])

  const activeItem = menuItems.find((item) => item.id === activeId) ?? menuItems[0]

  useEffect(() => {
    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false)
        setAnnouncement('Menú cerrado')
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isOpen])

  const selectItem = (item: MenuItem) => {
    setActiveId(item.id)
    setAnnouncement(`${item.label}: ${item.title}`)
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

  const toggleMenu = () => {
    setIsOpen((open) => {
      const next = !open
      setAnnouncement(next ? 'Menú abierto' : 'Menú cerrado')
      return next
    })
  }

  return {
    activeId,
    activeItem,
    announcement,
    handleItemKeyDown,
    isOpen,
    itemRefs,
    menuButtonRef,
    selectItem,
    toggleMenu,
  }
}
