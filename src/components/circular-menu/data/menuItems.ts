import type { IconName, MenuItem } from '../types/menu'

/**
 * Paleta utilizada cuando la aplicación consumidora no proporciona colores.
 * Este es el punto central para modificar los colores por defecto.
 */
export const DEFAULT_BUTTON_COLORS = [
  '#ff633f',
  '#f6c445',
  '#7686ff',
  '#6ccf9b',
  '#e58cff',
  '#ff8e7a',
]

/**
 * Iconos utilizados por defecto y distribuidos de forma cíclica.
 * TODO: Los iconos cambiaran cuando nos encontremos en la app de reportes donde será integrado el menu circular.
 */
export const DEFAULT_BUTTON_ICONS: IconName[] = [
  'home',
  'profile',
  'projects',
  'services',
  'archive',
  'contact',
]

/**
 * Construye los elementos internos a partir de la configuración de la app.
 *
 * @export
 * @param {string[]} nameButton Nombres visibles de los botones.
 * @param {string[]} buttonColors Colores asociados por posición.
 * @param {IconName[]} buttonIcons Iconos asociados por posición.
 * @return {MenuItem[]} Elementos normalizados para el menú circular.
 */
export function createMenuItems(
  nameButton: string[],
  buttonColors: string[] = DEFAULT_BUTTON_COLORS,
  buttonIcons: IconName[] = DEFAULT_BUTTON_ICONS,
): MenuItem[] {
  const items: MenuItem[] = []

  for (let index = 0; index < nameButton.length; index += 1) {
    const color = buttonColors[index % buttonColors.length] ?? DEFAULT_BUTTON_COLORS[0]
    const icon = buttonIcons[index % buttonIcons.length] ?? DEFAULT_BUTTON_ICONS[0]

    items.push({
      id: `circular-menu-item-${index}`,
      label: nameButton[index],
      accent: color,
      icon,
    })
  }

  return items
}
