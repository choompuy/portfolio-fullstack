export interface NavItem {
  label: string
  href: string
}

/** Один экран устройства: https-ссылка на картинку или импорт из src/assets */
export interface Shot {
  src?: string | ImageMetadata
  /** Если картинка склеена из нескольких экранов подряд: какой взять и сколько их всего */
  sheet?: { index: number; panels: number; gap?: number; pad?: number }
  /** Цвета полос над и под скриншотом в iPhone: берут из верхней и нижней кромки картинки */
  bar?: { top?: string; bottom?: string }
  /** Пропорции экрана Mac (ширина / высота), если скриншот не 16:10 как у настоящего MacBook */
  ratio?: number
}

export interface Devices {
  mac?: Shot
  phones?: Shot[]
}

export interface Project {
  title: string
  description: string
  stack: string[]
  year: string
  hue: string
  group: 'commercial' | 'personal'
  layout: 'wide' | 'half' | 'third'
  /** Ссылка на репозиторий */
  href?: string
  /** Ссылка на живое демо */
  demo?: string
  /** Что показывать в рамках устройств. Пустой объект {} рисует устройство с пустым экраном */
  devices: Devices
  intro?: {
    title: string
    lead: string
  }
}

export interface SkillGroup {
  name: string
  items: string[]
}
