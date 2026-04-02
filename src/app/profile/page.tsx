"use client";

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Skeleton } from '@/components/ui/Skeleton';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

const profileSchema = z.object({
  fullName: z.string().min(2, 'Овог нэр дор хаяж 2 үсэгтэй байна'),
  email: z.string().email('Буруу и-мэйл хаяг байна'),
  phone: z.string().min(8, 'Утасны дугаар хамгийн багадаа 8 оронтой байна'),
});

type ProfileData = z.infer<typeof profileSchema>;

export default function ProfilePage() {
  const [mounted, setMounted] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ProfileData>({
    resolver: zodResolver(profileSchema),
  });

  useEffect(() => {
    setMounted(true);
    const savedData = localStorage.getItem('littlelemon_profile');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        reset(parsed);
      } catch (e) {
        console.error("Failed to parse profile");
      }
    }
  }, [reset]);

  const onSubmit = (data: ProfileData) => {
    try {
      localStorage.setItem('littlelemon_profile', JSON.stringify(data));
      toast.success('Таны профайл амжилттай шинэчлэгдлээ!', { icon: '✔️' });
    } catch {
      toast.error('Алдаа гарлаа. Дахин оролдоно уу.');
    }
  };

  if (!mounted) {
    return (
      <div className="container mx-auto px-6 py-16 flex flex-col items-center justify-center min-h-[80vh]">
        <div className="text-center mb-10">
          <Skeleton className="h-10 w-48 mx-auto mb-4" />
          <Skeleton className="h-4 w-64 mx-auto" />
        </div>
        <Card className="w-full max-w-md mx-auto shadow-xl border-t-4 border-t-primary">
          <CardHeader>
            <Skeleton className="h-6 w-40" />
          </CardHeader>
          <CardContent className="space-y-6">
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-11 w-full mt-6" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="container mx-auto px-6 py-16 flex flex-col items-center justify-center min-h-[80vh]"
    >
      <div className="text-center mb-10">
        <h1 className="text-4xl font-serif text-secondary font-bold mb-4">Таны Профайл</h1>
        <p className="text-gray-600">Доорх хэсэгт хувийн мэдээллээ шинэчлэх боломжтой.</p>
      </div>

      <Card className="w-full max-w-md mx-auto shadow-xl border-t-4 border-t-primary">
        <CardHeader>
          <CardTitle>Хувийн Мэдээлэл</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="fullName" className="text-sm font-semibold text-gray-700">Овог Нэр</label>
              <Input id="fullName" aria-label="Овог Нэр" placeholder="Бат-Эрдэнэ" {...register('fullName')} error={errors.fullName?.message} />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-semibold text-gray-700">И-мэйл</label>
              <Input id="email" aria-label="И-мэйл" type="email" placeholder="bat@example.com" {...register('email')} error={errors.email?.message} />
            </div>

            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-semibold text-gray-700">Утасны дугаар</label>
              <Input id="phone" aria-label="Утасны дугаар" type="tel" placeholder="99112233" {...register('phone')} error={errors.phone?.message} />
            </div>

            <Button type="submit" className="w-full" aria-label="Профайл Хадгалах">
              Хадгалах
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
