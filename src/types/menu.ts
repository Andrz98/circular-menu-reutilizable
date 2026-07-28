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
  eyebrow: string
  title: string
  description: string
  accent: string
  icon: IconName
}
