import { useCircularMenu } from '../../hooks/useCircularMenu'
import { CircularMenu } from './CircularMenu'

export function OrbitalExperience() {
  const menu = useCircularMenu()

  return (
    <main
      tabIndex={0}
      aria-label="Superficie interactiva. Haz clic derecho para abrir el menú"
      onContextMenu={menu.handleContextMenu}
      onKeyDown={menu.handleTriggerKeyDown}
      className="grid min-h-dvh w-full place-items-center overflow-hidden bg-[#2D3D4A] p-4 outline-none selection:bg-[#ff633f] selection:text-white focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#ff633f] sm:p-8"
    >
      <section className="grid place-items-center" aria-label="Experiencia de navegación circular">
        <CircularMenu
          activeId={menu.activeId}
          isOpen={menu.isOpen}
          itemRefs={menu.itemRefs}
          menuRef={menu.menuRef}
          position={menu.position}
          onItemKeyDown={menu.handleItemKeyDown}
          onSelect={menu.selectItem}
        />
      </section>

      <p className="sr-only" aria-live="polite">
        {menu.announcement}
      </p>
    </main>
  )
}
