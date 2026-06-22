import { Calendar, Tag, ChevronRight } from "lucide-react";

export default function NewsCard({ news }) {
  const getSentimentStyle = (sentiment) => {
    switch (sentiment) {
      case "Pozitif":
        return "bg-green-50 text-green-700 border-green-200";
      case "Negatif":
        return "bg-red-50 text-red-700 border-red-200";
      default:
        return "bg-gray-50 text-gray-600 border-gray-200";
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group">
      <div>
        <div className="flex justify-between items-center mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-xs font-bold">
            <Tag size={12} />
            {news.category}
          </span>
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getSentimentStyle(news.sentiment)}`}
          >
            {news.sentiment}
          </span>
        </div>
        <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2 leading-snug">
          {news.title}
        </h3>
        <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4">
          <Calendar size={12} />
          <span>{news.date}</span>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100 mb-4">
          {news.summary}
        </p>
        <div className="space-y-1.5 mb-6">
          {news.bullets.map((bullet, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2 text-xs text-gray-500"
            >
              <span className="text-blue-500 font-bold mt-0.5">•</span>
              <p>{bullet}</p>
            </div>
          ))}
        </div>
      </div>
      <button className="w-full py-2.5 bg-gray-50 hover:bg-blue-50 hover:text-blue-700 text-gray-600 font-medium rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors border border-gray-100 group-hover:border-blue-200">
        <span>Orijinal Habere Git</span>
        <ChevronRight size={14} />
      </button>
    </div>
  );
}
