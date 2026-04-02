"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

export default function Hero() {
  return (
    <section className="bg-secondary text-white py-16 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="z-10 flex flex-col items-start space-y-6"
        >
          <header>
            <h1 className="text-5xl md:text-7xl font-serif text-primary mb-2 shadow-sm">Little Lemon</h1>
            <h2 className="text-3xl md:text-4xl font-serif text-white">Mongolia</h2>
          </header>
          
          <p className="text-lg md:text-xl max-w-md font-sans text-gray-200 leading-relaxed">
            Амттай, шинэхэн, Mediterranean стиль хоол. Гэр бүлийн рестораны халуун дулаан уур амьсгалд, хотын төвд газар дундын тэнгисийн хоолны гайхамшигт амтыг мэдэрнэ үү.
          </p>
          
          <Link href="/reservations" passHref aria-label="Захиалга өгөх хуудас руу очих">
            <Button size="lg" className="rounded-full shadow-lg hover:scale-105 transition-transform font-bold tracking-wide">
              Захиалга өгөх
            </Button>
          </Link>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="z-10 relative h-[350px] md:h-[450px] w-full mt-8 md:mt-0 transform md:translate-y-8 rounded-2xl overflow-hidden shadow-2xl border-4 border-primary/20"
        >
          <Image
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=1000"
            alt="Амтат Газар дундын тэнгисийн хоол"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
            className="object-cover"
          />
        </motion.div>
      </div>
      
      {/* Decorative background circle */}
      <div className="absolute -bottom-48 -right-48 w-96 h-96 bg-primary/10 rounded-full blur-3xl mix-blend-multiply" />
    </section>
  );
}
