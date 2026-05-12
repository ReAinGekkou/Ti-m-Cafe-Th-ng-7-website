import { Coffee } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-cafe-dark text-cafe-light py-12 border-t border-cafe-accent/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Coffee className="h-6 w-6" />
            <span className="font-serif text-xl font-bold text-white">Tiệm Cafe Tháng Bảy</span>
          </div>
          
          <div className="text-sm text-center md:text-right text-cafe-light/70">
            &copy; {new Date().getFullYear()} Tiệm Cafe Tháng Bảy. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
