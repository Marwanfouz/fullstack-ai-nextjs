import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { match } from '@formatjs/intl-localematcher'
import Negotiator from 'negotiator'
import { NextRequest, NextResponse } from 'next/server'

// Define public paths that do not require authentication
const publicPaths = [
  '/(en|ar)/sign-in(.*)',
  '/(en|ar)/sign-up(.*)',
  '/en',
  '/ar',
]
const isProtectedRoute = createRouteMatcher(publicPaths)
const clerkResponse = clerkMiddleware((auth, req) => {
  if (!isProtectedRoute(req)) auth().protect()
})

// Define supported locales
const locales = ['en', 'ar']
const defaultLocale = 'en'

// Function to get the preferred locale from the request
function getLocale(request: NextRequest) {
  const headers = {
    'accept-language': request.headers.get('accept-language') || '',
  }
  const languages = new Negotiator({ headers }).languages()
  return match(languages, locales, defaultLocale)
}

// Main Middleware Function
export async function middleware(request: NextRequest) {
  // Check if there is any supported locale in the pathname
  const { pathname } = request.nextUrl

  // API routes are not localized: skip the locale redirect so requests like
  // POST /api/question are not rewritten to /en/api/question (which 404s and
  // also strips the request body by turning the POST into a GET redirect).
  if (pathname.startsWith('/api')) {
    if (clerkResponse) return clerkResponse(request)
    return NextResponse.next()
  }

  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )

  // If the pathname does not have a locale, perform redirection
  if (!pathnameHasLocale) {
    const locale = getLocale(request)
    const newUrl = new URL(`/${locale}${pathname}`, request.url)
    return NextResponse.redirect(newUrl)
  }

  // If Clerk Middleware redirects or returns a response, return it
  if (clerkResponse) return clerkResponse(request)

  return NextResponse.next()
}

// Middleware Configuration
export const config = {
  matcher: ['/((?!.*\\..*|_next).*)', '/', '/(api|trpc)(.*)'],
}
