import type { NavItem } from '../types'

export const site = {
  name: 'Васильев Айхал',
  role: 'Fullstack Developer',
  tagline:
    'Беру фичу целиком: от схемы БД и API до интерфейса. Больше года делаю продукты в стартапах',
  status: 'Открыт к предложениям',
  techCard: {
    title: 'Технологии',
    chips: ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Supabase'],
  },
  about: {
    label: 'Обо мне',
    leadBase: 'Не только интерфейс.',
    leadAccent: ' Вот что я делаю под ним и где это можно посмотреть.',
    layers: [
      {
        title: 'Данные',
        text: 'PostgreSQL в Supabase: 12 таблиц и 24 RLS-политики, у каждого ресторана изолированные данные. Аналитику для дашбордов считают SQL-функции, а не клиент.',
        projects: ['Platform'],
      },
      {
        title: 'API',
        text: 'REST API на Next.js и Express 5: проверка ролей на сервере, валидация на Zod, загрузка изображений. Интеграции с Twitch и YouTube, живая очередь через SSE.',
        projects: ['Platform', 'StreamQueue'],
      },
      {
        title: 'Интерфейс',
        text: 'React и Next.js: дашборды, корзина и чекаут, вход по телефону с OTP, свой UI-кит. Состояние на RTK Query и Zustand, формы на React Hook Form.',
        projects: ['Customer App', 'CRM Storefront', 'OneSelf'],
      },
    ],
  },
  skills: {
    titleLines: ['Навыки'],
  },
  contacts: {
    label: 'Контакты',
    email: 'choompuy.contact@gmail.com',
    links: [
      { label: 'Telegram', href: 'https://t.me/choompuy' },
      { label: 'GitHub', href: 'https://github.com/choompuy' },
    ],
  },
}

export const nav: NavItem[] = [
  { label: 'Обо мне', href: '#about' },
  { label: 'Проекты', href: '#projects' },
  { label: 'Навыки', href: '#skills' },
]
