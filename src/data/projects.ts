import type { Project } from '../types'
import platformDashboard from '../assets/screenshots/platform/dashboard.webp'
import platformModifiers from '../assets/screenshots/platform/modifiers.webp'
import customerRegister from '../assets/screenshots/customer-app/register.webp'
import customerOtp from '../assets/screenshots/customer-app/otp.webp'
import crmStorefront from '../assets/screenshots/crm-storefront/storefront.webp'
import crmCheckout from '../assets/screenshots/crm-storefront/checkout.webp'

const shot = (repo: string, branch: string, file: string) =>
  `https://raw.githubusercontent.com/choompuy/${repo}/${branch}/docs/screenshots/${file}`

/** Четыре экрана приложения, склеенные в одну картинку */
const attractions = shot('reactnative-attractionsguide', 'master', 'hero.png')

export const projects: Project[] = [
  {
    title: 'Platform',
    description:
      '12 таблиц PostgreSQL, 24 RLS-политики и роли admin и superadmin. Аналитика дашбордов считается SQL-функциями, есть модификаторы товаров и загрузка изображений.',
    stack: ['Next.js 16', 'Supabase', 'PostgreSQL', 'TypeScript', 'Recharts'],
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
      'Клиентское веб-приложение с входом по телефону: двухшаговый OTP, hCaptcha, сессии и UI-компоненты на Tailwind v4.',
    stack: ['Next.js 16', 'TypeScript', 'RTK Query', 'Tailwind v4', 'hCaptcha'],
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
      'Frontend клиентской витрины на React и Inertia: корзина, чекаут и конфигуратор товаров с мобильной адаптацией.',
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
    title: 'StreamQueue',
    description:
      'Node.js сервис на Express 5: заказ треков за баллы канала Twitch, поиск и проверка на YouTube, живая очередь в панели через SSE и оверлей для OBS.',
    stack: ['Node.js', 'TypeScript', 'Express', 'SSE', 'Twitch API'],
    year: '2026',
    hue: '#6e5b9a',
    devices: {
      mac: { src: shot('stream-queue', 'main', 'main.png') },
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
      'Демо дашборда прогноза погоды: графики Chart.js, типизированный API, кэш запросов, состояние в URL.',
    stack: ['Vue 3', 'TypeScript', 'Vite', 'Vue Router', 'Chart.js'],
    year: '2025',
    hue: '#4a7d9a',
    group: 'personal',
    layout: 'third',
    href: 'https://github.com/choompuy/vue-weather',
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
    title: 'ProjectPaper',
    description:
      'SaaS для управления проектами с real-time синхронизацией, системой ролей RBAC и двумя видами задач - Board/Table.',
    stack: ['Next.js', 'TypeScript', 'Firebase', 'Redux'],
    year: '2024',
    hue: '#66727f',
    group: 'personal',
    layout: 'third',
    href: 'https://github.com/choompuy/nextjs-projectpaper',
    devices: {
      mac: { src: shot('nextjs-projectpaper', 'master', 'tasks-board.png') },
      phones: [
        {
          src: shot('nextjs-projectpaper', 'master', 'mobile.png'),
          sheet: { index: 1, panels: 3, gap: 10 },
          bar: { top: '#f6f6f6', bottom: '#f3f3f3' },
        },
      ],
    },
  },
  {
    title: 'Tourist Guide',
    description:
      'Мобильный гид по достопримечательностям (магистерская, ДВФУ): каталог с фильтрами, карта с кастомными маркерами, маршруты через Google Directions.',
    stack: ['React Native', 'Expo', 'Firebase', 'Google Maps'],
    year: '2025',
    hue: '#6f7d44',
    group: 'personal',
    layout: 'third',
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
