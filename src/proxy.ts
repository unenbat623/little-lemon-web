import { NextResponse, type NextRequest } from 'next/server';
import { isAdmin } from '@/lib/admin';
import { isLimited } from '@/lib/limit';

// The page and the API handler check again, so a request that slips past this matcher still shows nothing.
export const config = { matcher: ['/admin/:path*', '/admin'] };

export async function proxy(req: NextRequest) {
  const authorization = req.headers.get('authorization');
  if (isAdmin(authorization)) return NextResponse.next();
  // Only wrong passwords count; the browser's first request never carries one.
  if (authorization && (await isLimited('admin', req.headers))) {
    return new NextResponse('Too many attempts', { status: 429 });
  }
  return new NextResponse('Нэвтрэх шаардлагатай', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Little Lemon admin", charset="UTF-8"', 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
