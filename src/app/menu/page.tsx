import type { Metadata } from 'next';
import FeaturedDishes from '@/components/FeaturedDishes';
import { listMenu } from '@/lib/db';

export const metadata: Metadata = { title: 'Цэс | Little Lemon Mongolia' };

export const dynamic = 'force-dynamic';

export default async function MenuPage() {
  return <FeaturedDishes dishes={await listMenu()} title="Цэс" />;
}
