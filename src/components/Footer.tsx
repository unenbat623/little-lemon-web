export function Footer() {
  return (
    <footer className="bg-secondary text-white py-12 mt-16">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-serif text-primary font-semibold mb-4">Little Lemon Mongolia</h3>
          <p className="text-sm opacity-80">
            Амттай, шинэхэн, Mediterranean стиль хоол. Гэр бүлийн ресторанд тань тавтай морил.
          </p>
        </div>
        <div>
          <h3 className="font-semibold mb-4 text-primary text-lg">Холбоо барих</h3>
          <ul className="text-sm space-y-2 opacity-80">
            <li>Сүхбаатарын талбай 1, Улаанбаатар</li>
            <li>Монгол улс</li>
            <li>Утас: 9911-2233</li>
            <li>info@littlelemon.mn</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-4 text-primary text-lg">Цагийн хуваарь</h3>
          <ul className="text-sm space-y-2 opacity-80">
            <li>Дав-Баа: 11:00 - 22:00</li>
            <li>Бям-Ням: 10:00 - 23:00</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-4 text-primary text-lg">Олон нийтийн сүлжээ</h3>
          <ul className="text-sm space-y-2 opacity-80 flex flex-col items-start">
            <li><a href="#" target="_blank" rel="noopener noreferrer" aria-label="Little Lemon Instagram" className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-1">Instagram</a></li>
            <li><a href="#" target="_blank" rel="noopener noreferrer" aria-label="Little Lemon Facebook" className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-1">Facebook</a></li>
            <li><a href="#" target="_blank" rel="noopener noreferrer" aria-label="Little Lemon Twitter" className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-1">Twitter</a></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-8 pt-8 border-t border-gray-600 text-center text-sm opacity-60">
        &copy; {new Date().getFullYear()} Little Lemon Mongolia. Бүх эрх хуулиар хамгаалагдсан.{' '}
        {/* A plain link: next/link would prefetch the page and pop up its password prompt. */}
        <a href="/admin" className="hover:text-primary">Удирдлага</a>
      </div>
    </footer>
  );
}

export default Footer;
