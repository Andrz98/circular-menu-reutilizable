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
