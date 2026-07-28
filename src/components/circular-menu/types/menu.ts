import type { RefObject } from 'react'

/** TODO: Los iconName cambiaran cuando se integre en la app de reprotes */
export type IconName =
  | 'archive'
  | 'contact'
  | 'home'
  | 'profile'
  | 'projects'
  | 'services'

export type MenuItem = {
  id: string
  label: string
  accent: string
  icon: IconName
}

export type MenuPosition = {
  x: number
  y: number
}

export type MenuButtonClickHandler = (buttonName: string, index: number) => void

export type ContextualCircularMenuProps = {
  /**
   * Nombres de los botones, ordenados según su posición orbital.
   */
  nameButton: string[]
  /**
   * Colores opcionales asociados por índice.
   */
  buttonColors?: string[]
  /**
   * Iconos opcionales asociados por índice.
   */
  buttonIcons?: IconName[]
  /**
   * Notificación opcional enviada a la aplicación consumidora.
   */
  onButtonClick?: MenuButtonClickHandler
  /**
   * Zona opcional que activará el menú. Sin esta referencia se utiliza document.
   */
  activationRef?: RefObject<HTMLElement | null>
  /**
   * Capa utilizada por el overlay. Permite convivir con modales y popovers.
   */
  zIndex?: number
}
