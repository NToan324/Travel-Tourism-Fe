import { NextRequest, NextResponse } from 'next/server'
import { jwtDecode } from 'jwt-decode'

export function middleware(req: NextRequest) {
  const accessToken = req.cookies.get('accessToken')?.value || ''
  const { pathname } = req.nextUrl

  const publicRoutes = ['/signin', '/signup']

  const isProtectedRoute =
    pathname.startsWith('/admin') ||
    pathname.startsWith('/profile') ||
    pathname.startsWith('/plan') ||
    pathname.startsWith('/change-password')

  if (accessToken && publicRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL('/', req.url))
  }

  if (isProtectedRoute) {
    if (!accessToken) {
      return NextResponse.redirect(new URL('/signin', req.url))
    }
    const role = jwtDecode<{ role: string }>(accessToken).role
    if (pathname.startsWith('/admin') && role !== 'admin') {
      return NextResponse.redirect(new URL('/', req.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/signin', '/signup', '/admin/:path*', '/plan/:path*', '/profile/:path*', '/change-password/:path*'],
}
