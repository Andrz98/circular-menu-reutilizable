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
  nameButton: string[]
  buttonColors?: string[]
  buttonIcons?: IconName[]
  onButtonClick?: MenuButtonClickHandler
}
