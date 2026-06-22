export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-5 px-6 mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 font-medium">
        {/* Telif Hakkı Kısmı */}
        <p>
          &copy; {new Date().getFullYear()} İTO Teknoloji & Haber Analiz Paneli.
          Tüm hakları saklıdır.
        </p>

        {/* Kurumsal Linkler */}
        <div className="flex gap-6">
          <a href="#" className="hover:text-blue-700 transition-colors">
            Gizlilik Politikası
          </a>
          <a href="#" className="hover:text-blue-700 transition-colors">
            Kullanım Koşulları
          </a>
          <a href="#" className="hover:text-blue-700 transition-colors">
            Sistem Durumu
          </a>
        </div>
      </div>
    </footer>
  );
}
