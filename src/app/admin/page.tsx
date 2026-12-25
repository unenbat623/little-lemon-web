import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { isAdmin } from '@/lib/admin';
import { listOrders, listReservations, type Order, type Reservation } from '@/lib/db';

export const metadata: Metadata = {
  title: 'Удирдлагын Хэсэг | Little Lemon Mongolia',
  description: 'Захиалгын удирдлагын хэсэг',
};

export const dynamic = 'force-dynamic';

const formatTime = (value: string) => new Date(value).toLocaleString('mn-MN', { timeZone: 'Asia/Ulaanbaatar' });

export default async function AdminPage() {
  // proxy.ts asks for the password; this keeps the data safe even if a request gets past it.
  if (!isAdmin((await headers()).get('authorization'))) notFound();

  let reservations: Reservation[] = [];
  let orders: Order[] = [];
  let error: string | null = null;

  try {
    [reservations, orders] = await Promise.all([listReservations(), listOrders()]);
  } catch (e) {
    console.error('Admin page error:', e);
    error = 'Мэдээлэл татахад алдаа гарлаа. Өгөгдлийн сантай холбогдож чадсангүй.';
  }

  return (
    <div className="container mx-auto px-6 py-16 min-h-[80vh]">
      <h1 className="text-4xl font-serif text-secondary font-bold mb-8">
        Захиалгууд (Удирдлагын Хэсэг)
      </h1>

      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded-md mb-8">{error}</div>
      )}

      <h2 className="text-2xl font-serif text-secondary font-bold mb-4">Ширээ захиалга</h2>
      {reservations.length === 0 && !error ? (
        <p className="text-gray-600 border p-12 text-center rounded-xl bg-white shadow-sm">
          Одоогоор захиалга байхгүй байна.
        </p>
      ) : (
        <div className="overflow-x-auto shadow-md rounded-xl">
          <table className="w-full text-sm text-left text-gray-700">
            <thead className="text-sm text-secondary uppercase bg-primary/20">
              <tr>
                <th className="px-6 py-4">Овог Нэр</th>
                <th className="px-6 py-4">И-мэйл</th>
                <th className="px-6 py-4">Утас</th>
                <th className="px-6 py-4">Огноо</th>
                <th className="px-6 py-4">Цаг</th>
                <th className="px-6 py-4 text-center">Хүний тоо</th>
                <th className="px-6 py-4 text-right">Үүсгэсэн</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((res, index) => (
                <tr
                  key={res.id}
                  className={`border-b hover:bg-amber-50 transition-colors ${
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                  }`}
                >
                  <td className="px-6 py-4 font-semibold text-gray-900">{res.name}</td>
                  <td className="px-6 py-4">{res.email}</td>
                  <td className="px-6 py-4">{res.phone || '-'}</td>
                  <td className="px-6 py-4 font-medium">{res.date}</td>
                  <td className="px-6 py-4 font-bold text-secondary">{res.time}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="bg-primary/30 text-secondary px-2 py-1 rounded-full font-bold">
                      {res.guests}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-xs text-gray-500">
                    {formatTime(res.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h2 className="text-2xl font-serif text-secondary font-bold mt-12 mb-4">Хоолны захиалга</h2>
      {orders.length === 0 && !error ? (
        <p className="text-gray-600 border p-12 text-center rounded-xl bg-white shadow-sm">
          Одоогоор захиалга байхгүй байна.
        </p>
      ) : (
        <div className="overflow-x-auto shadow-md rounded-xl">
          <table className="w-full text-sm text-left text-gray-700">
            <thead className="text-sm text-secondary uppercase bg-primary/20">
              <tr>
                <th className="px-6 py-4">Хоол</th>
                <th className="px-6 py-4">Утас</th>
                <th className="px-6 py-4">Хаяг</th>
                <th className="px-6 py-4 text-right">Нийт дүн</th>
                <th className="px-6 py-4 text-right">Үүсгэсэн</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b bg-white hover:bg-amber-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-gray-900">{order.summary}</td>
                  <td className="px-6 py-4">{order.phone}</td>
                  <td className="px-6 py-4">{order.address}</td>
                  <td className="px-6 py-4 text-right font-bold text-secondary">{order.totalAmount.toLocaleString('en-US')} ₮</td>
                  <td className="px-6 py-4 text-right text-xs text-gray-500">{formatTime(order.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
