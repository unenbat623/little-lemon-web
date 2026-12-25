"use client";

import { useCart } from '@/hooks/useCart';
import { useCurrency } from '@/hooks/useCurrency';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Trash2, Plus, Minus } from 'lucide-react';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';

export default function CartPage() {
  const { items, removeItem, addItem, decreaseQuantity, getCartTotal, clearCart } = useCart();
  const { convertPrice } = useCurrency();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  
  const total = convertPrice(getCartTotal());

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return toast.error("Сагс хоосон байна");
    if (!address || !phone) return toast.error("Мэдээллээ бүрэн оруулна уу");
    
    setIsCheckingOut(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map(({ id, quantity }) => ({ id, quantity })),
          address,
          phone,
          paymentMethod: "CASH"
        })
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error);

      const charged = convertPrice(result.totalAmount);
      toast.success(`Захиалга амжилттай баталгаажлаа! Нийт: ${charged.value} ${charged.symbol}`);
      clearCart();
    } catch (err) {
      toast.error((err instanceof Error && err.message) || "Алдаа гарлаа. Дахин оролдоно уу.");
    } finally {
      setIsCheckingOut(false);
    }
  };

  // The cart lives in localStorage, which the server cannot see.
  if (!mounted) return <div className="min-h-[60vh]" />;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-6 py-20 min-h-[60vh] flex flex-col items-center justify-center text-center">
        <h1 className="text-3xl font-serif text-secondary mb-4">Сагс хоосон байна</h1>
        <p className="text-gray-600 mb-8">Та цэснээс амттай хоол сонгон захиалах боломжтой.</p>
        <Link href="/menu"><Button>Цэс рүү буцах</Button></Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
      <div className="lg:col-span-8 space-y-6">
        <h1 className="text-3xl font-serif text-secondary font-bold">Таны сагс</h1>
        {items.map(item => {
          const priceStr = convertPrice(item.price);
          const totalStr = convertPrice(item.price * item.quantity);
          return (
            <Card key={item.id as string} className="flex justify-between items-center p-4 shadow-sm border-gray-100">
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-gray-200 rounded-md overflow-hidden relative">
                  <img src={item.image} alt={item.nameMN} className="object-cover w-full h-full" />
                </div>
                <div>
                  <h3 className="font-bold text-secondary text-lg">{item.nameMN}</h3>
                  <p className="text-primary font-semibold">{priceStr.value} {priceStr.symbol}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border rounded-md">
                  <button onClick={() => decreaseQuantity(item.id)} aria-label="Хасах" className="p-2 text-gray-500 hover:bg-gray-100"><Minus size={16}/></button>
                  <span className="w-8 text-center font-semibold">{item.quantity}</span>
                  <button onClick={() => addItem(item)} aria-label="Нэмэх" className="p-2 text-gray-500 hover:bg-gray-100"><Plus size={16}/></button>
                </div>
                <div className="w-24 text-right font-bold hidden sm:block">
                  {totalStr.value} {totalStr.symbol}
                </div>
                <button onClick={() => removeItem(item.id)} aria-label="Сагснаас устгах" className="text-red-500 hover:bg-red-50 p-2 rounded-md">
                  <Trash2 size={20} />
                </button>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="lg:col-span-4">
        <Card className="shadow-lg sticky top-24 border-primary/20">
          <CardHeader className="bg-primary/10">
            <CardTitle>Захиалгын мэдээлэл</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="flex justify-between mb-4 border-b pb-4">
              <span className="text-gray-600">Нийт дүн:</span>
              <span className="text-2xl font-bold text-secondary">{total.value} {total.symbol}</span>
            </div>
            
            <form onSubmit={handleCheckout} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Утасны дугаар</label>
                <Input required value={phone} onChange={e => setPhone(e.target.value)} placeholder="99112233" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Хүргэлтийн хаяг</label>
                <Input required value={address} onChange={e => setAddress(e.target.value)} placeholder="Дүүрэг, хороо, гудамж..." />
              </div>
              <Button type="submit" className="w-full mt-6" size="lg" disabled={isCheckingOut}>
                {isCheckingOut ? "Захиалга үүсгэж байна..." : "Тооцоо хийх"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
