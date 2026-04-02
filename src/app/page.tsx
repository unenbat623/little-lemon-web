import Hero from '@/components/Hero';
import FeaturedDishes from '@/components/FeaturedDishes';

export default function Home() {
  return (
    <div className="w-full flex flex-col">
      <Hero />
      <FeaturedDishes />
    </div>
  );
}
