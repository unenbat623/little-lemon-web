"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';

const dishes = [
  {
    name: 'Грек Салад',
    price: '$12.99',
    description: 'Алдартай Грек салад. Шаржигнасан шанцай, чинжүү, чидун жимс, фета бяслагтай, сармис болон розмаринтай талхны үртсээр чимэглэсэн.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'Брускетта',
    price: '$7.99',
    description: 'Бидний Брускетта нь сармис, давс, оливийн тосоор амталсан шарсан талхаар хийгддэг. Төгс зууш юм.',
    image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'Нимбэгний Амттан',
    price: '$6.99',
    description: 'Энэ бол эмээгийн жорноос шууд уламжлагдан ирсэн. Бүх орцийг нь сайтар сонгож авсан бөгөөд маш гайхалтай амттай.',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&q=80&w=800',
  },
];

export default function FeaturedDishes() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-serif text-secondary font-bold">Энэ долоо хоногийн онцгой сонголтууд!</h2>
          <Button className="hidden md:inline-flex rounded-full" aria-label="Онлайн Цэс Үзэх">Онлайн Цэс</Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dishes.map((dish, index) => (
            <motion.div 
              key={dish.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden bg-light border-0 hover:-translate-y-2 transition-transform duration-300 h-full flex flex-col">
                <div className="h-64 relative overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform hover:scale-110 duration-500"
                  />
                </div>
                <CardContent className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-serif font-bold text-secondary">{dish.name}</h3>
                    <span className="text-secondary font-bold" aria-label={`Price ${dish.price}`}>{dish.price}</span>
                  </div>
                  <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
                    {dish.description}
                  </p>
                  <button 
                    className="text-secondary font-bold hover:text-primary transition-colors flex items-center group mt-auto"
                    aria-label={`${dish.name} хүргэлт захиалах`}
                  >
                    Хүргэлт захиалах
                    <span className="ml-2 group-hover:translate-x-1 transition-transform" aria-hidden="true">🚲</span>
                  </button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
