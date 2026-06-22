import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function PageContent() {
  return (
    <div className="bg-slate-50 min-h-screen flex flex-col font-sans">
      {/* 1. Üst Kısım: Sabit Başlık */}
      <Header />

      {/* 2. Orta Kısım: Dinamik Sayfa İçerikleri (Overview veya SmartSearch buraya gelecek) */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>

      {/* 3. Alt Kısım: Sabit Alt Bilgi */}
      <Footer />
    </div>
  );
}
