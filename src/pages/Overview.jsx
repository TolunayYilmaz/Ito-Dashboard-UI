import { Activity, BarChart3, Newspaper, TrendingUp } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import StatCard from "../components/cards/StatCard";

export default function Overview() {
  const volumeData = [
    { name: "1 Haz", haber: 120 },
    { name: "5 Haz", haber: 300 },
    { name: "10 Haz", haber: 250 },
    { name: "15 Haz", haber: 400 },
    { name: "20 Haz", haber: 350 },
    { name: "25 Haz", haber: 500 },
    { name: "30 Haz", haber: 480 },
  ];

  const sentimentData = [
    { name: "Teknoloji", pozitif: 75, negatif: 15, notr: 10 },
    { name: "Finans", pozitif: 45, negatif: 35, notr: 20 },
    { name: "Otomotiv", pozitif: 30, negatif: 50, notr: 20 },
    { name: "İnşaat", pozitif: 60, negatif: 20, notr: 20 },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Hoş Geldin, Tolunay
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Sistemdeki son analizleri ve haber trendlerini buradan takip
            edebilirsin.
          </p>
        </div>
        <button className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm flex items-center gap-2">
          <Activity size={16} />
          <span>Canlı Veriyi Yenile</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Taranan Haber"
          value="12,450"
          icon={<Newspaper size={20} />}
          trendLabel="%12.5 (Geçen haftaya göre)"
          isPositive={true}
          colorClass="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="RAG Sorguları"
          value="842"
          icon={<Activity size={20} />}
          trendLabel="%8.2 artış"
          isPositive={true}
          colorClass="bg-purple-50 text-purple-600"
        />
        <StatCard
          title="Pozitif Trend"
          value="%64"
          icon={<TrendingUp size={20} />}
          trendLabel="%2.1 düşüş"
          isPositive={false}
          colorClass="bg-green-50 text-green-600"
        />
        <StatCard
          title="Aktif Sektörler"
          value="12"
          icon={<BarChart3 size={20} />}
          trendLabel="Sektörler stabil"
          isPositive={true}
          colorClass="bg-orange-50 text-orange-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-6">
            Aylık Haber Hacmi Trendi
          </h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={volumeData}
                margin={{ top: 5, right: 20, bottom: 5, left: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f3f4f6"
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  }}
                  cursor={{ stroke: "#f3f4f6", strokeWidth: 2 }}
                />
                <Line
                  type="monotone"
                  dataKey="haber"
                  stroke="#2563eb"
                  strokeWidth={3}
                  dot={{
                    r: 4,
                    fill: "#2563eb",
                    strokeWidth: 2,
                    stroke: "#fff",
                  }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-6">
            Sektörel Duygu Analizi (AI)
          </h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={sentimentData}
                margin={{ top: 5, right: 5, bottom: 5, left: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f3f4f6"
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                />
                <Tooltip
                  cursor={{ fill: "#f9fafb" }}
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  }}
                />
                <Legend
                  iconType="circle"
                  wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }}
                />
                <Bar
                  dataKey="pozitif"
                  name="Pozitif"
                  stackId="a"
                  fill="#22c55e"
                  radius={[0, 0, 4, 4]}
                  barSize={30}
                />
                <Bar dataKey="notr" name="Nötr" stackId="a" fill="#cbd5e1" />
                <Bar
                  dataKey="negatif"
                  name="Negatif"
                  stackId="a"
                  fill="#ef4444"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
