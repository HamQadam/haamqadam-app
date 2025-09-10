// public/manifest.ts

import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'همقدم | Ham-Qadam',
    short_name: 'همقدم',
    description: 'پلتفرم مدیریت و توسعه پروژه شما | Your Project Management & Development Platform',
    start_url: '/',
    scope: '/', // This is the crucial part for storage access
    display: 'standalone',
    background_color: '#161B29', // A dark background color from your theme
    theme_color: '#F9FAFC', // Your primary theme color
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
      {
        src: '/icons/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icons/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}