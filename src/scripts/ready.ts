/** Время от загрузки страницы (мс), когда заканчивается появление первого экрана */
const HERO_DONE = 1700

/**
 * Блоки на одном экране с обложкой не появляются раньше неё, даже если видны сразу.
 * Если обложка уже ушла с экрана (быстрый скролл, переход по якорю), ждать нечего.
 */
export function afterHero(fn: () => void) {
  const left = HERO_DONE - performance.now()
  const hero = document.getElementById('top')
  const heroOnScreen = !hero || hero.getBoundingClientRect().bottom > 0
  if (left > 0 && heroOnScreen) setTimeout(fn, left)
  else fn()
}
