import { useState } from "react";
import { Layers } from "lucide-react";
import NewsCard from "../components/cards/NewsCard";

export default function NewsSummary() {
  const [selectedCategory, setSelectedCategory] = useState("Tümü");
  const categories = ["Tümü", "Teknoloji", "Finans", "Otomotiv", "İnşaat"];

  const summarizedNews = [
    {
      id: 1,
      title: "Yapay Zeka Yatırımlarında Yeni Rekor: 50 Milyar Dolar",
      category: "Teknoloji",
      date: "16 Haziran 2026",
      sentiment: "Pozitif",
      summary:
        "Küresel teknoloji devlerinin bu yılın ilk yarısında yapay zeka altyapılarına yaptığı yatırımlar geçtiğimiz yıla oranla %40 artarak 50 milyar dolara ulaştı. Özellikle çip üretimi ve veri merkezleri öne çıkıyor.",
      bullets: [
        "Veri merkezi kapasiteleri iki katına çıkarıldı.",
        "Donanım maliyetlerinde %15 artış yaşandı.",
      ],
    },
    {
      id: 2,
      title: "Merkez Bankası Faiz Kararını Açıkladı",
      category: "Finans",
      date: "15 Haziran 2026",
      sentiment: "Nötr",
      summary:
        "Merkez Bankası piyasa beklentileri doğrultusunda politika faizini sabit tutma kararı aldı. Yapılan açıklamada enflasyondaki düşüş eğiliminin kalıcı hale gelmesinin bekleneceği vurgulandı.",
      bullets: [
        "Politika faizi %50 seviyesinde sabit bırakıldı.",
        "Döviz rezervlerinde stabilizasyon sağlandı.",
      ],
    },
    {
      id: 3,
      title: "Elektrikli Araç Satışlarında Geçici Yavaşlama",
      category: "Otomotiv",
      date: "14 Haziran 2026",
      sentiment: "Negatif",
      summary:
        "Avrupa pazarında elektrikli araç teşviklerinin azalmasıyla birlikte satışlarda geçen aya göre %8'lik bir daralma kaydedildi. Üreticiler hibrit modellere ağırlık vermeye başlıyor.",
      bullets: [
        "Batarya tedarik süreçlerinde maliyet baskısı sürüyor.",
        "Tüketiciler menzil kaygısı nedeniyle hibrit modellere yöneliyor.",
      ],
    },
    {
      id: 4,
      title: "Kentsel Dönüşüm Projelerinde Yeni Teşvik Paketi",
      category: "İnşaat",
      date: "12 Haziran 2026",
      sentiment: "Pozitif",
      summary:
        "Büyükşehirlerdeki riskli yapıların dönüştürülmesi amacıyla düşük faizli yeni bir inşaat kredisi paketi devreye girdi. Sektör temsilcileri bu adımın piyasayı canlandıracağını öngörüyor.",
      bullets: [
        "Müteahhitlere hammadde alımlarında vergi muafiyeti geldi.",
        "İlk etapta 50 bin konutun dönüştürülmesi hedefleniyor.",
      ],
    },
  ];

  const filteredNews =
    selectedCategory === "Tümü"
      ? summarizedNews
      : summarizedNews.filter((news) => news.category === selectedCategory);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          Özetlenmiş Haber Arşivi
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Sistem tarafından önceden taranıp yapay zeka ile analiz edilmiş
          haberlerin listesi.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 pb-2 border-b border-gray-200">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 text-sm font-semibold rounded-xl border transition-all duration-200 hover:scale-105 active:scale-95 ${
              selectedCategory === category
                ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredNews.map((news) => (
          <NewsCard key={news.id} news={news} />
        ))}

        {filteredNews.length === 0 && (
          <div className="col-span-full text-center py-12 bg-white rounded-2xl border border-gray-200">
            <Layers className="mx-auto text-gray-300 mb-3" size={40} />
            <p className="text-gray-500 font-medium">
              Bu kategoriye ait özetlenmiş haber bulunamadı.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
