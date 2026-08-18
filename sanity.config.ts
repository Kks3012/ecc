import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from '@/sanity/schemaTypes'
import { DashboardTool } from '@/sanity/components/DashboardTool'

export default defineConfig({
  name: 'default',
  title: 'ДФКР',
  basePath: '/studio', // Вказує Sanity її базовий маршрут у Next.js

  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,

  plugins: [structureTool(), visionTool()],

  tools: (prev) => [
    ...prev,
    {
      name: 'monitoring',
      title: 'Моніторинг вибору',
      component: DashboardTool,
    },
  ],

  schema: {
    types: schemaTypes,
  },
})