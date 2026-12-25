"use client";

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { RESERVATION_TIMES as ALL_TIMES, restaurantNow } from '@/lib/schedule';

const formSchema = z.object({
  name: z.string().min(2, 'Овог нэр дор хаяж 2 үсэгтэй байна'),
  email: z.string().email('Буруу и-мэйл хаяг байна'),
  date: z.string().min(1, 'Огноогоо сонгоно уу'),
  time: z.string().min(1, 'Цагаа сонгоно уу'),
  guests: z.coerce.number().min(1, 'Дор хаяж 1 хүн байна').max(10, 'Хамгийн ихдээ 10 хүн байна'),
});

type ReservationInput = z.input<typeof formSchema>;
type ReservationData = z.output<typeof formSchema>;

export default function ReservationsPage() {
  const [availableTimes, setAvailableTimes] = useState(ALL_TIMES);

  const { register, handleSubmit, watch, formState: { errors }, reset } = useForm<ReservationInput, unknown, ReservationData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      guests: 2,
    }
  });

  const selectedDate = watch('date');

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock dynamics available times
  useEffect(() => {
    if (selectedDate) {
      const mockAvailability = ALL_TIMES.filter((_, i) => (selectedDate.charCodeAt(selectedDate.length - 1) + i) % 3 !== 0);
      setAvailableTimes(mockAvailability.length > 0 ? mockAvailability : ALL_TIMES.slice(0, 3));
    }
  }, [selectedDate]);

  const onSubmit = async (data: ReservationData) => {
    try {
      setIsSubmitting(true);
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Захиалга үүсгэхэд алдаа гарлаа.');
      }

      toast.success('Таны захиалга амжилттай баталгаажлаа! Бид тантай удахгүй уулзах болно.', {
        icon: '🎉',
      });
      reset();
    } catch (e: any) {
      toast.error(e.message || 'Захиалга хийхэд алдаа гарлаа. Дахин оролдоно уу.');
      console.error("Failed to save booking:", e);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-6 py-16 min-h-[80vh] flex flex-col items-center justify-center"
    >
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-serif text-secondary font-bold mb-4">Ширээ захиалах</h1>
        <p className="text-gray-600 max-w-lg mx-auto">
          Little Lemon Mongolia ресторанд ширээгээ захиалан, Газар дундын тэнгисийн хамгийн амттай хоолыг зооглоорой. Бид таныг хүлээж байх болно!
        </p>
      </div>

      <Card className="w-full max-w-xl mx-auto border-2 border-primary/20 shadow-xl">
        <CardHeader className="bg-primary/5 rounded-t-xl pb-8">
          <CardTitle>Байраа захиалах</CardTitle>
        </CardHeader>
        <CardContent className="pt-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-semibold text-gray-700">Овог Нэр</label>
                <Input id="name" aria-label="Овог Нэр" placeholder="Бат-Эрдэнэ" {...register('name')} error={errors.name?.message} />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-semibold text-gray-700">И-мэйл</label>
                <Input id="email" aria-label="И-мэйл" type="email" placeholder="bat@example.com" {...register('email')} error={errors.email?.message} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2 col-span-1 md:col-span-1">
                <label htmlFor="date" className="text-sm font-semibold text-gray-700">Огноо</label>
                <Input id="date" aria-label="Огноо" type="date" {...register('date')} error={errors.date?.message} min={restaurantNow().date} />
              </div>
              
              <div className="space-y-2 col-span-1 md:col-span-1">
                <label htmlFor="time" className="text-sm font-semibold text-gray-700">Цаг</label>
                <select 
                  id="time"
                  aria-label="Цаг"
                  className={`flex h-11 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${errors.time ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                  {...register('time')}
                >
                  <option value="">Цаг сонгох</option>
                  {availableTimes.map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
                {errors.time && <span className="text-red-500 text-xs mt-1 block" role="alert">{errors.time.message}</span>}
              </div>

              <div className="space-y-2 col-span-1 md:col-span-1">
                <label htmlFor="guests" className="text-sm font-semibold text-gray-700">Хүний тоо</label>
                <Input id="guests" aria-label="Хүний тоо" type="number" min="1" max="10" {...register('guests')} error={errors.guests?.message} />
              </div>
            </div>

            <Button type="submit" size="lg" disabled={isSubmitting} className="w-full text-lg mt-8 rounded-full" aria-label="Захиалга баталгаажуулах">
              {isSubmitting ? 'Баталгаажуулж байна...' : 'Захиалга баталгаажуулах'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
