import { NextResponse } from 'next/server';
import * as z from 'zod';
import { isAdmin } from '@/lib/admin';
import { createReservation, listReservations } from '@/lib/db';
import { isLimited } from '@/lib/limit';
import { RESERVATION_TIMES, restaurantNow } from '@/lib/schedule';

const MISSING = 'Бүх талбарыг бөглөнө үү';

const isRealDate = (value: string) => {
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

const reservationSchema = z.object({
  name: z.string({ message: MISSING }).trim().min(2, 'Овог нэр дор хаяж 2 үсэгтэй байна').max(100),
  email: z.string({ message: MISSING }).trim().email('Буруу и-мэйл хаяг байна').max(200),
  phone: z.string().trim().max(20).nullish().transform((value) => value ?? ''),
  date: z.string({ message: MISSING }).regex(/^\d{4}-\d{2}-\d{2}$/, 'Огноо буруу байна').refine(isRealDate, 'Огноо буруу байна'),
  time: z.string({ message: MISSING }).refine((value) => RESERVATION_TIMES.includes(value), 'Цаг буруу байна'),
  guests: z.coerce.number({ message: MISSING }).int().min(1, 'Дор хаяж 1 хүн байна').max(10, 'Хамгийн ихдээ 10 хүн байна'),
}).refine(({ date, time }) => {
  const now = restaurantNow();
  return `${date} ${time}` > `${now.date} ${now.time}`;
}, 'Өнгөрсөн цагт захиалга өгөх боломжгүй');

export async function POST(req: Request) {
  try {
    if (await isLimited('reservation', req.headers)) {
      return NextResponse.json({ error: 'Хэт олон хүсэлт илгээлээ. Түр хүлээгээд дахин оролдоно уу.' }, { status: 429 });
    }
    const parsed = reservationSchema.safeParse((await req.json().catch(() => null)) ?? {});
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
    }
    return NextResponse.json({ success: true, data: await createReservation(parsed.data) }, { status: 201 });
  } catch (error) {
    console.error('Reservation error:', error);
    return NextResponse.json({ error: 'Захиалга үүсгэхэд алдаа гарлаа.' }, { status: 500 });
  }
}

export async function GET(req: Request) {
  const authorization = req.headers.get('authorization');
  if (!isAdmin(authorization)) {
    if (authorization && (await isLimited('admin', req.headers))) {
      return NextResponse.json({ error: 'Хэт олон оролдлого' }, { status: 429 });
    }
    return NextResponse.json({ error: 'Нэвтрэх шаардлагатай' }, { status: 401 });
  }
  try {
    return NextResponse.json({ success: true, data: await listReservations() }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('Reservation list error:', error);
    return NextResponse.json({ error: 'Мэдээлэл татахад алдаа гарлаа.' }, { status: 500 });
  }
}
