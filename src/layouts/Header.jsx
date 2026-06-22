// Newspaper ikonunu import listesine ekledik
import { Bell, Search, User, Newspaper } from "lucide-react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
      {/* Sol Kısım: Logo ve Başlık */}
      <Link
        to="/"
        className="flex items-center gap-3 hover:scale-105 active:scale-95 transition-all duration-200"
      >
        <div className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center shadow-inner">
          <span className="text-white font-bold text-lg tracking-wider">
            İT
          </span>
        </div>
        <h1 className="text-xl font-extrabold text-gray-800 tracking-tight">
          İTO <span className="text-blue-700 font-medium">Teknoloji</span>
        </h1>
      </Link>

      {/* Sağ Kısım: Araçlar ve Profil */}
      <div className="flex items-center gap-4 sm:gap-5 text-gray-500">
        {/* YENİ EKLENEN: Özet Haberler Butonu */}
        <Link
          to="/summaries"
          className="flex items-center gap-2 bg-blue-50 text-blue-700 hover:bg-blue-100 hover:scale-105 active:scale-95 transition-all duration-200 px-4 py-2 rounded-xl font-semibold text-sm mr-2"
        >
          <Newspaper size={18} />
          <span className="hidden sm:block">Özet Haberler</span>
        </Link>

        {/* Arama Butonu */}
        <Link
          to="/search"
          className="hover:text-blue-700 hover:scale-110 active:scale-95 transition-all duration-200 p-1 flex items-center justify-center"
          aria-label="Ara"
        >
          <Search size={20} />
        </Link>

        {/* Bildirim Butonu */}
        <button
          className="hover:text-blue-700 hover:scale-110 active:scale-95 transition-all duration-200 p-1 relative"
          aria-label="Bildirimler"
        >
          <Bell size={20} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Profil İkonu (Kayıt Ol Sayfasına Gider) */}
        <Link
          to="/register"
          className="h-9 w-9 bg-gray-100 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-200 hover:scale-110 active:scale-95 transition-all duration-200 border border-gray-300 ml-1"
        >
          <User size={20} className="text-gray-600" />
        </Link>
      </div>
    </header>
  );
}
