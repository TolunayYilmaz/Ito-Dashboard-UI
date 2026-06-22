import { useState } from "react";
import { Search, Sparkles, Filter, Clock, ArrowRight, Bot } from "lucide-react";

export default function SmartSearch() {
  const [query, setQuery] = useState("");

  const suggestedQueries = [
    "Geçen ay inşaat sektöründe çimento fiyatlarıyla ilgili ne haberler çıkmıştı?",
    "Teknoloji sektöründeki son yapay zeka yatırımlarını özetle.",
    "Otomotiv sektöründe tedarik zinciri krizinden bahseden haberler neler?",
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Aranan sorgu:", query);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8 text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-2">
          <Sparkles size={16} />
          <span>Yapay Zeka Destekli RAG Motoru</span>
        </div>
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Geçmiş Haberleri Akıllıca Tarayın
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Klasik anahtar kelimeler yerine doğal dil kullanarak sektörel haber
          arşivimizde arama yapın. Yapay zeka sizin için okur, analiz eder ve
          özetler.
        </p>
      </div>

      <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-200 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 rounded-full bg-blue-50 opacity-50 blur-2xl"></div>

        <form
          onSubmit={handleSearch}
          className="relative z-10 flex flex-col sm:flex-row gap-4"
        >
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Bot className="h-6 w-6 text-blue-500" />
            </div>
            <input
              type="text"
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-gray-700 placeholder-gray-400 text-lg"
              placeholder="Hangi konuda araştırma yapmak istersiniz?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <span>Analiz Et</span>
            <ArrowRight size={20} />
          </button>
        </form>

        <div className="mt-4 flex flex-wrap gap-4 items-center border-t border-gray-100 pt-4">
          <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
            <Filter size={16} />
            <span>Tüm Sektörler</span>
          </button>
          <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 transition-colors bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
            <Clock size={16} />
            <span>Son 30 Gün</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
            <Search size={16} />
            Örnek Sorgular
          </h3>
          <div className="space-y-3">
            {suggestedQueries.map((item, index) => (
              <button
                key={index}
                onClick={() => setQuery(item)}
                className="w-full text-left p-4 rounded-xl border border-gray-200 bg-white hover:border-blue-300 hover:shadow-sm transition-all text-sm text-gray-600 leading-relaxed"
              >
                "{item}"
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white border border-gray-200 rounded-2xl h-full min-h-[300px] flex flex-col items-center justify-center p-8 text-center space-y-4 shadow-sm relative overflow-hidden">
            <Sparkles
              size={80}
              className="text-gray-50 absolute right-8 top-8 transform rotate-12"
            />
            <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-2 z-10">
              <Bot size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 z-10">
              Sonuçlar Bekleniyor
            </h3>
            <p className="text-gray-500 max-w-sm z-10">
              Arama kutusuna bir soru yazın. Yapay zeka veri tabanındaki
              haberleri tarayıp size özel bir özet çıkaracaktır.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
