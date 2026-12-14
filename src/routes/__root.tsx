import { useEffect, useState } from 'react'
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import { ConvexProvider, ConvexReactClient } from 'convex/react'
import { Toaster } from '#/components/ui/sonner'
import { TooltipProvider } from '#/components/ui/tooltip'
import appCss from '../styles.css?url'

const CONVEX_URL = import.meta.env.VITE_CONVEX_URL as string | undefined
const convex = CONVEX_URL ? new ConvexReactClient(CONVEX_URL) : null

// What a crawler or a link preview reads before any JavaScript runs.
const SITE = 'https://imotite.onovaza.com/'
const TITLE = 'Онова за имотите: обявите от imot.bg на карта'
const DESCRIPTION =
  'Търси в imot.bg и разгледай всички намерени обяви в списък и на карта, с филтри, цени на м² и история на цените.'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1, viewport-fit=cover',
      },
      { name: 'color-scheme', content: 'light dark' },
      // theme-color is in RootDocument: head() keeps one meta per name, and there are two.
      { title: TITLE },
      { name: 'description', content: DESCRIPTION },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'онова за' },
      { property: 'og:locale', content: 'bg_BG' },
      { property: 'og:url', content: SITE },
      { property: 'og:title', content: TITLE },
      { property: 'og:description', content: DESCRIPTION },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      // One page: the canonical is the subdomain's root.
      { rel: 'canonical', href: SITE },
    ],
  }),
  component: RootLayout,
  shellComponent: RootDocument,
})

function RootLayout() {
  // The SPA shell is prerendered without a browser, so the app renders once mounted.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null
  if (!convex)
    return (
      <p role="alert" className="p-6">
        VITE_CONVEX_URL is not set.
      </p>
    )
  return (
    <ConvexProvider client={convex}>
      <TooltipProvider>
        <Outlet />
        <Toaster position="bottom-center" />
      </TooltipProvider>
    </ConvexProvider>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bg">
      <head>
        <meta
          name="theme-color"
          content="#fcfcfc"
          media="(prefers-color-scheme: light)"
        />
        <meta
          name="theme-color"
          content="#131316"
          media="(prefers-color-scheme: dark)"
        />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
