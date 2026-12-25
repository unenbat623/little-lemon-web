"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { toast } from 'sonner';
import { useCart } from '@/hooks/useCart';
import { useCurrency } from '@/hooks/useCurrency';
import type { MenuItem } from '@/lib/db';

type Props = { dishes: MenuItem[]; title: string; menuLink?: boolean };

export default function FeaturedDishes({ dishes, title, menuLink = false }: Props) {
  const addItem = useCart((state) => state.addItem);
  const { convertPrice } = useCurrency();

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-serif text-secondary font-bold">{title}</h2>
          {menuLink && (
            <Link href="/menu" aria-label="Онлайн Цэс Үзэх" className="hidden md:block">
              <Button className="rounded-full">Онлайн Цэс</Button>
            </Link>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dishes.map((dish, index) => {
            const price = convertPrice(dish.price);
            const { id, nameMN, nameEN, image } = dish;
            return (
            <motion.div 
              key={dish.nameMN}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden bg-light border-0 hover:-translate-y-2 transition-transform duration-300 h-full flex flex-col">
                <div className="h-64 relative overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.nameMN}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform hover:scale-110 duration-500"
                  />
                </div>
                <CardContent className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-serif font-bold text-secondary">{dish.nameMN}</h3>
                    <span className="text-secondary font-bold" >{price.value} {price.symbol}</span>
                  </div>
                  <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
                    {dish.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      addItem({ id, nameMN, nameEN, image, price: dish.price });
                      toast.success(`${nameMN} сагсанд нэмэгдлээ`);
                    }}
                    className="text-secondary font-bold hover:text-primary transition-colors flex items-center group mt-auto"
                    aria-label={`${dish.nameMN} хүргэлт захиалах`}
                  >
                    Хүргэлт захиалах
                    <span className="ml-2 group-hover:translate-x-1 transition-transform" aria-hidden="true">🚲</span>
                  </button>
                </CardContent>
              </Card>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
