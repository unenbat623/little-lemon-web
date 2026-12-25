import { NextResponse } from 'next/server';
import { listMenu } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return NextResponse.json(await listMenu());
  } catch (error) {
    console.error('Menu error:', error);
    return NextResponse.json({ error: 'Цэс татахад алдаа гарлаа' }, { status: 500 });
  }
}
