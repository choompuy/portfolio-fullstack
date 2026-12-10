import type { Project } from '../types'
import platformDashboard from '../assets/screenshots/platform/dashboard.webp'
import platformModifiers from '../assets/screenshots/platform/modifiers.webp'
import customerRegister from '../assets/screenshots/customer-app/register.webp'
import customerOtp from '../assets/screenshots/customer-app/otp.webp'
import crmStorefront from '../assets/screenshots/crm-storefront/storefront.webp'
import crmCheckout from '../assets/screenshots/crm-storefront/checkout.webp'
import oneselfScreens from '../assets/screenshots/oneself/screens.webp'

const shot = (repo: string, branch: string, file: string) =>
  `https://raw.githubusercontent.com/choompuy/${repo}/${branch}/docs/screenshots/${file}`

/** Четыре экрана приложения, склеенные в одну картинку */
const attractions = shot('reactnative-attractionsguide', 'master', 'hero.png')

export const projects: Project[] = [
  {
    title: 'Platform',
    description:
      'Спроектировал базу и API для сервиса доставки еды: 12 таблиц, 24 RLS-политики, роли admin и superadmin. Аналитику дашбордов считают SQL-функции, а не клиент.',
    stack: ['Next.js 16', 'Supabase', 'PostgreSQL', 'TypeScript', 'Zod', 'Recharts'],
    year: '2026',
    hue: '#8a5a4a',
    devices: {
      mac: { src: platformDashboard },
      phones: [{ src: platformModifiers, bar: { top: '#e7e7e7', bottom: '#e4e4e4' } }],
    },
    group: 'commercial',
    layout: 'wide',
    intro: {
      title: 'Platform',
      lead: 'Схема БД, API и админка для доставки еды',
    },
  },
  {
    title: 'Customer App',
    description:
      'Вход по телефону в два шага: OTP, hCaptcha, таймер повтора. Собрал UI-кит из 12 компонентов и перевёл приложение с мок-API на реальный бэкенд.',
    stack: ['Next.js 16', 'TypeScript', 'RTK Query', 'React Hook Form', 'Tailwind v4'],
    year: '2026',
    hue: '#5d6190',
    devices: {
      phones: [
        { src: customerRegister, bar: { top: '#f9f9f9', bottom: '#f9f9f9' } },
        { src: customerOtp, bar: { top: '#f9f9f9', bottom: '#f9f9f9' } },
      ],
    },
    group: 'commercial',
    layout: 'half',
  },
  {
    title: 'CRM Storefront',
    description:
      'Работал в команде из 6 человек. Сделал корзину и чекаут целиком, от контроллера Laravel до страниц на React, и вынес конфигуратор товаров в отдельный хук.',
    stack: ['React', 'TypeScript', 'Inertia.js', 'Laravel 12', 'Tailwind'],
    year: '2026',
    hue: '#85703c',
    devices: {
      mac: { src: crmStorefront },
      phones: [{ src: crmCheckout, bar: { top: '#ebebeb', bottom: '#ffffff' } }],
    },
    group: 'commercial',
    layout: 'half',
  },
  {
    title: 'OneSelf',
    description:
      'Единственный frontend-разработчик в команде из 6. Сверстал пять разделов по макетам из Figma, сделал запись через календарь и панель чата с заказами.',
    stack: ['React', 'JavaScript', 'MobX', 'React Query', 'Socket.IO', 'SCSS'],
    year: '2022–2023',
    hue: '#4d6699',
    devices: {
      mac: { src: oneselfScreens },
    },
    group: 'commercial',
    layout: 'wide',
    intro: {
      title: 'OneSelf',
      lead: 'Соцсеть для мастеров с записью по календарю',
    },
  },
  {
    title: 'StreamQueue',
    description:
      'Зрители заказывают песни за баллы канала, сервис проверяет видео на YouTube и ведёт очередь. Twitch подключён напрямую, панель обновляется через SSE. Есть тесты и CI.',
    stack: ['Node.js', 'TypeScript', 'Express 5', 'SSE', 'Twitch EventSub', 'YouTube API'],
    year: '2026',
    hue: '#6e5b9a',
    devices: {
      mac: { src: shot('stream-queue', 'main', 'main.png'), ratio: 16 / 9 },
      phones: [
        {
          src: shot('stream-queue', 'main', 'mobile.png'),
          // Панель настроек: на дашборде видна заглушка YouTube-плеера
          sheet: { index: 2, panels: 3, gap: 17, pad: 8 },
          bar: { top: '#15191b', bottom: '#0d1012' },
        },
      ],
    },
    group: 'personal',
    layout: 'wide',
    href: 'https://github.com/choompuy/stream-queue',
    intro: {
      title: 'StreamQueue',
      lead: 'Очередь песен для Twitch-стримов',
    },
  },
  {
    title: 'VueWeather',
    description:
      'Прогноз на три дня и по часам, графики по 8 метрикам. Ответы API кэшируются, а город и выбранный день хранятся в URL.',
    stack: ['Vue 3', 'TypeScript', 'Vite', 'PrimeVue', 'Chart.js'],
    year: '2025',
    hue: '#4a7d9a',
    group: 'personal',
    layout: 'half',
    href: 'https://github.com/choompuy/vue-weather',
    demo: 'https://vue-weather-plum.vercel.app/',
    devices: {
      mac: { src: shot('vue-weather', 'main', 'dark.png') },
      phones: [
        {
          src: shot('vue-weather', 'main', 'mobile.png'),
          bar: { top: '#2b2c30', bottom: '#2e3239' },
        },
      ],
    },
  },
  {
    title: 'Tourist Guide',
    description:
      'Магистерская работа в ДВФУ: офлайн-каталог достопримечательностей и маршруты через Google Directions.',
    stack: ['React Native', 'Expo', 'Firebase', 'Redux Toolkit', 'Google Maps'],
    year: '2025',
    hue: '#6f7d44',
    group: 'personal',
    layout: 'half',
    href: 'https://github.com/choompuy/reactnative-attractionsguide',
    devices: {
      phones: [
        {
          src: attractions,
          sheet: { index: 0, panels: 4 },
          bar: { top: '#fefcf4', bottom: '#fefcf4' },
        },
        {
          src: attractions,
          sheet: { index: 2, panels: 4 },
          bar: { top: '#fefcf4', bottom: '#fefcf4' },
        },
        {
          src: attractions,
          sheet: { index: 1, panels: 4 },
          bar: { top: '#efeff0', bottom: '#eaecda' },
        },
      ],
    },
  },
]
