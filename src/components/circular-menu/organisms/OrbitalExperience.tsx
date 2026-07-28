import { createMenuItems } from '../data/menuItems'
import { useCircularMenu } from '../hooks/useCircularMenu'
import type { ContextualCircularMenuProps } from '../types/menu'
import { CircularMenu } from './CircularMenu'

/**
 * Expone todo el comportamiento contextual como un único organismo reutilizable.
 *
 * @export
 * @param {ContextualCircularMenuProps} props Configuración proporcionada por la app.
 * @return {*} Overlay autónomo del menú circular.
 */
export function OrbitalExperience({
  nameButton,
  buttonColors,
  buttonIcons,
  onButtonClick,
}: ContextualCircularMenuProps) {
  const menuItems = createMenuItems(nameButton, buttonColors, buttonIcons)
  const menu = useCircularMenu(menuItems, onButtonClick)

  return (
    <>
      <CircularMenu
        activeId={menu.activeId}
        isOpen={menu.isOpen}
        itemRefs={menu.itemRefs}
        menuItems={menuItems}
        menuRef={menu.menuRef}
        position={menu.position}
        onItemKeyDown={menu.handleItemKeyDown}
        onSelect={menu.selectItem}
      />

      <p className="sr-only" aria-live="polite">
        {menu.announcement}
      </p>
    </>
  )
}
