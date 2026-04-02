import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, date, time, guests } = body;

    if (!name || !email || !date || !time || !guests) {
      return NextResponse.json({ error: 'Бүх талбарыг бөглөнө үү' }, { status: 400 });
    }

    const reservation = await prisma.reservation.create({
      data: { name, email, phone: phone || '', date, time, guests: Number(guests) },
    });

    return NextResponse.json({ success: true, data: reservation }, { status: 201 });
  } catch (error) {
    console.error('Reservation error:', error);
    return NextResponse.json({ error: 'Захиалга үүсгэхэд алдаа гарлаа.' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const reservations = await prisma.reservation.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ success: true, data: reservations }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Мэдээлэл татахад алдаа гарлаа.' }, { status: 500 });
  }
}
