import { NextRequest, NextResponse } from 'next/server'
import { jwtDecode } from 'jwt-decode'

export function middleware(req: NextRequest) {
  const accessToken = req.cookies.get('accessToken')?.value || ''
  if (accessToken && (req.nextUrl.pathname === '/signin' || req.nextUrl.pathname === '/signup')) {
    return NextResponse.redirect(new URL('/', req.url))
  }

  if (!accessToken && req.nextUrl.pathname.startsWith('/admin')) {
    return NextResponse.redirect(new URL('/signin', req.url))
  }

  if (!accessToken && req.nextUrl.pathname.startsWith('/plan')) {
    return NextResponse.redirect(new URL('/signin', req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/signin', '/signup', '/admin/:path*', '/plan/:path*'],
}
