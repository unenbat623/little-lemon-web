import { NextResponse } from 'next/server';
import * as z from 'zod';
import { createOrder } from '@/lib/db';
import { isLimited } from '@/lib/limit';

const orderSchema = z.object({
  items: z.array(z.object({ id: z.string().min(1).max(64), quantity: z.number().int().min(1).max(99) }), {
    message: 'Сагс хоосон байна',
  }).min(1, 'Сагс хоосон байна').max(50),
  address: z.string({ message: 'Хаягаа оруулна уу' }).trim().min(1, 'Хаягаа оруулна уу').max(300),
  phone: z.string({ message: 'Утасны дугаараа оруулна уу' }).trim().regex(/^\+?[\d\s-]{8,20}$/, 'Утасны дугаар буруу байна'),
  paymentMethod: z.literal('CASH').default('CASH'),
});

export async function POST(req: Request) {
  try {
    if (await isLimited('order', req.headers)) {
      return NextResponse.json({ error: 'Хэт олон хүсэлт илгээлээ. Түр хүлээгээд дахин оролдоно уу.' }, { status: 429 });
    }
    const parsed = orderSchema.safeParse((await req.json().catch(() => null)) ?? {});
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
    }
    // Any price or total in the request is ignored.
    const { items, ...details } = parsed.data;
    const order = await createOrder(items, details);
    if (!order) {
      return NextResponse.json({ error: 'Сагсан дахь зарим хоол одоогоор байхгүй байна' }, { status: 400 });
    }
    return NextResponse.json({ success: true, ...order }, { status: 201 });
  } catch (error) {
    console.error('Order error:', error);
    return NextResponse.json({ error: 'Захиалга үүсгэхэд алдаа гарлаа' }, { status: 500 });
  }
}
