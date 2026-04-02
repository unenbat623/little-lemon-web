import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    const body = await req.json();
    const { items, address, phone, paymentMethod, totalAmount } = body;

    if (!items || !items.length) {
      return NextResponse.json({ error: 'Сагс хоосон байна' }, { status: 400 });
    }

    const order = await prisma.order.create({
      data: {
        userId: session?.user?.id || null, // Guest or authenticated
        address,
        phone,
        paymentMethod,
        totalAmount,
        items: {
          create: items.map((item: any) => ({
            menuItemId: item.id,
            quantity: item.quantity,
            priceAtTime: item.price
          }))
        }
      }
    });

    return NextResponse.json({ success: true, orderId: order.id }, { status: 201 });
  } catch (error) {
    console.error("Order error", error);
    return NextResponse.json({ error: 'Захиалга үүсгэхэд алдаа гарлаа' }, { status: 500 });
  }
}
