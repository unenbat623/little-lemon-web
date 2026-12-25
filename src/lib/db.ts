import { env } from 'cloudflare:workers';

export type MenuItem = {
  id: string;
  nameMN: string;
  nameEN: string;
  description: string;
  price: number;
  image: string;
  category: 'APPETIZER' | 'MAIN' | 'DESSERT' | 'DRINK';
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Reservation = {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  status: 'CONFIRMED' | 'CANCELLED' | 'ATTENDED';
  createdAt: string;
};

export type Order = {
  id: string;
  totalAmount: number;
  address: string;
  phone: string;
  createdAt: string;
  summary: string;
};

// There are no customer accounts, but this API has always returned a userId.
const toReservation = (row: Reservation) => ({ ...row, userId: null });

export async function listMenu(): Promise<MenuItem[]> {
  const { results } = await env.DB.prepare(
    'SELECT * FROM menu_items WHERE isAvailable = 1 ORDER BY createdAt DESC',
  ).all<Omit<MenuItem, 'isAvailable'>>();
  return results.map((row) => ({ ...row, isAvailable: true }));
}

/** Prices the order from the menu. Returns null when an item is unknown or unavailable. */
export async function createOrder(
  items: { id: string; quantity: number }[],
  details: { address: string; phone: string; paymentMethod: string },
) {
  const quantities = new Map<string, number>();
  for (const { id, quantity } of items) quantities.set(id, (quantities.get(id) ?? 0) + quantity);

  const ids = [...quantities.keys()];
  const { results: menu } = await env.DB.prepare(
    `SELECT id, price FROM menu_items WHERE isAvailable = 1 AND id IN (${ids.map(() => '?').join(', ')})`,
  ).bind(...ids).all<{ id: string; price: number }>();
  if (menu.length !== ids.length) return null;

  const orderId = crypto.randomUUID();
  const now = new Date().toISOString();
  const totalAmount = menu.reduce((total, { id, price }) => total + price * quantities.get(id)!, 0);
  await env.DB.batch([
    env.DB.prepare(
      'INSERT INTO orders (id, totalAmount, paymentMethod, address, phone, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?)',
    ).bind(orderId, totalAmount, details.paymentMethod, details.address, details.phone, now, now),
    ...menu.map(({ id, price }) =>
      env.DB.prepare(
        'INSERT INTO order_items (id, orderId, menuItemId, quantity, priceAtTime) VALUES (?, ?, ?, ?, ?)',
      ).bind(crypto.randomUUID(), orderId, id, quantities.get(id)!, price),
    ),
  ]);
  return { orderId, totalAmount };
}

export async function listOrders() {
  const { results } = await env.DB.prepare(
    `SELECT o.id, o.totalAmount, o.address, o.phone, o.createdAt,
       GROUP_CONCAT(m.nameMN || ' × ' || i.quantity, ', ') AS summary
     FROM orders o JOIN order_items i ON i.orderId = o.id JOIN menu_items m ON m.id = i.menuItemId
     GROUP BY o.id ORDER BY o.createdAt DESC LIMIT 500`,
  ).all<Order>();
  return results;
}

export async function createReservation(input: Pick<Reservation, 'name' | 'email' | 'phone' | 'date' | 'time' | 'guests'>) {
  const row = await env.DB.prepare(
    `INSERT INTO reservations (id, name, email, phone, date, time, guests, createdAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?) RETURNING *`,
  ).bind(crypto.randomUUID(), input.name, input.email, input.phone, input.date, input.time, input.guests,
    new Date().toISOString()).first<Reservation>();
  return toReservation(row!);
}

export async function listReservations() {
  const { results } = await env.DB.prepare('SELECT * FROM reservations ORDER BY createdAt DESC LIMIT 500').all<Reservation>();
  return results.map(toReservation);
}
