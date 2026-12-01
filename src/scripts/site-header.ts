/**
 * Переключает шапку между обложкой и плавающей плашкой.
 * Сторож лежит в самом верху страницы: ушёл с экрана значит страница прокручена.
 * Сам переход делает CSS. Он включается через data-ready чуть позже загрузки, чтобы шапка
 * не анимировалась, когда браузер восстанавливает прокрутку после перезагрузки.
 */
const READY_DELAY_MS = 300

export function siteHeader(headerSelector: string, sentinelSelector: string) {
  const header = document.querySelector<HTMLElement>(headerSelector)
  const sentinel = document.querySelector<HTMLElement>(sentinelSelector)
  if (!header || !sentinel) return

  new IntersectionObserver(([entry]) => {
    header.dataset.state = entry.isIntersecting ? 'top' : 'docked'
  }).observe(sentinel)

  const enableTransitions = () =>
    setTimeout(() => header.setAttribute('data-ready', ''), READY_DELAY_MS)

  if (document.readyState === 'complete') enableTransitions()
  else window.addEventListener('load', enableTransitions, { once: true })

  initMenu(header)
}

/** Меню разделов на телефоне: закрывается по ссылке, Escape, клику мимо и на широком экране */
function initMenu(header: HTMLElement) {
  const toggle = header.querySelector<HTMLButtonElement>('.menu-toggle')
  const menu = header.querySelector<HTMLElement>('#site-menu')
  if (!toggle || !menu) return

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Меню')
    header.toggleAttribute('data-open', open)
    menu.hidden = !open
  }
  const isOpen = () => !menu.hidden

  toggle.addEventListener('click', () => setOpen(!isOpen()))
  menu.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a')) setOpen(false)
  })
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false)
      toggle.focus()
    }
  })
  document.addEventListener('click', (event) => {
    if (isOpen() && !header.contains(event.target as Node)) setOpen(false)
  })
  matchMedia('(min-width: 48rem)').addEventListener('change', (event) => {
    if (event.matches) setOpen(false)
  })
}
