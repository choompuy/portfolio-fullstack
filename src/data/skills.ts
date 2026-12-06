import type { SkillGroup } from '../types'

export const skills: SkillGroup[] = [
  {
    name: 'Дизайн интерфейсов',
    items: ['Design tokens', 'UI-kit', 'Tailwind v4', 'shadcn/ui', 'Адаптив', 'a11y', 'Figma'],
  },
  {
    name: 'Архитектура',
    items: ['Схема БД и RLS', 'REST API', 'RBAC', 'SSE', 'Feature-Sliced Design', 'Zod'],
  },
  {
    name: 'Состояние и формы',
    items: ['Redux Toolkit', 'RTK Query', 'Zustand', 'React Hook Form', 'TanStack Table', 'Recharts'],
  },
  {
    name: 'Оптимизация',
    items: ['WebP через Sharp', 'SQL RPC', 'Индексы', 'Suspense', 'Lazy loading', 'Кэш ответов'],
  },
  {
    name: 'Стек',
    items: [
      'TypeScript',
      'React',
      'Next.js',
      'Vue 3',
      'React Native',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Supabase',
      'Firebase',
    ],
  },
  {
    name: 'Процесс',
    items: ['Git и feature-ветки', 'Code review', 'GitHub Actions', 'node:test', 'ESLint', 'Vite'],
  },
]
