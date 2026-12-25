import Hero from '@/components/Hero';
import FeaturedDishes from '@/components/FeaturedDishes';
import { listMenu } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const dishes = await listMenu();
  return (
    <div className="w-full flex flex-col">
      <Hero />
      <FeaturedDishes dishes={dishes.slice(0, 3)} title="Энэ долоо хоногийн онцгой сонголтууд!" menuLink />
    </div>
  );
}
