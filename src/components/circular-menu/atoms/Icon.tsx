import type { ReactNode } from 'react'
import type { IconName } from '../types/menu'

const paths: Record<IconName, ReactNode> = {
  home: (
    <>
      <path d="m3 11 9-8 9 8" />
      <path d="M5 10v10h14V10M9 20v-6h6v6" />
    </>
  ),
  profile: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  projects: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  services: (
    <>
      <path d="M12 3v18M3 12h18" />
      <circle cx="12" cy="12" r="7" />
    </>
  ),
  archive: (
    <>
      <path d="M4 7h16v13H4z" />
      <path d="M8 3h8l2 4H6l2-4ZM9 12h6" />
    </>
  ),
  contact: (
    <>
      <path d="M4 5h16v14H4z" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
}

type IconProps = {
  name: IconName
  className?: string
}

/**
 * Renderiza el icono asignado a una opción del menú.
 *
 * @export
 * @param {IconProps} props Nombre del icono y clases opcionales.
 * @return {*} Icono SVG decorativo.
 */
export function Icon({ name, className = 'size-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[name]}
    </svg>
  )
}
