import { useState } from "react";
import {
  User,
  Mail,
  Shield,
  Bell,
  CheckCircle2,
  Save,
  Layers,
} from "lucide-react";

export default function Settings() {
  // Kullanıcının mevcut profil ve sektör verileri (İleride Redux/Backend'den gelecek)
  const [profileData, setFormData] = useState({
    fullName: "Tolunay Yılmaz",
    email: "tolunay@example.com",
    selectedSectors: ["Teknoloji", "Finans"], // Başlangıçta seçili gelen sektörler
  });

  const [successMsg, setSuccessMsg] = useState("");
  const availableSectors = [
    "Teknoloji",
    "Finans",
    "Otomotiv",
    "İnşaat",
    "Enerji",
  ];

  // Sektör ekleme/çıkarma fonksiyonu
  const toggleSector = (sector) => {
    setFormData((prev) => {
      const isSelected = prev.selectedSectors.includes(sector);
      const updatedSectors = isSelected
        ? prev.selectedSectors.filter((s) => s !== sector)
        : [...prev.selectedSectors, sector];
      return { ...prev, selectedSectors: updatedSectors };
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSuccessMsg("");

    // BURADA BACKEND UPDATE İSTEĞİ ATILACAK:
    // axios.put('/api/user/settings', profileData)
    console.log("Güncellenmiş Ayarlar:", profileData);

    setSuccessMsg("Profil ve bülten tercihleriniz başarıyla güncellendi!");

    // 3 saniye sonra başarı mesajını gizle
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Üst Başlık */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Hesap Ayarları</h2>
        <p className="text-gray-500 text-sm mt-1">
          Profil bilgilerinizi ve sektörel e-posta bülten aboneliklerinizi
          buradan yönetebilirsiniz.
        </p>
      </div>

      {successMsg && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3 transition-all">
          <CheckCircle2 className="text-green-500" size={20} />
          <p className="text-sm text-green-700 font-medium">{successMsg}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sol Taraf: Profil Kartı (Özet) */}
        <div className="md:col-span-1 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col items-center text-center h-fit">
          <div className="h-20 w-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center border border-blue-100 mb-4 shadow-sm">
            <User size={36} />
          </div>
          <h3 className="font-bold text-gray-800 text-lg">
            {profileData.fullName}
          </h3>
          <p className="text-gray-400 text-xs mb-4">{profileData.email}</p>
          <div className="w-full border-t border-gray-100 pt-4 space-y-2">
            <div className="flex items-center gap-2 text-xs text-gray-500 justify-center bg-slate-50 py-1.5 rounded-lg">
              <Shield size={14} className="text-green-500" />
              <span>Standart Kullanıcı</span>
            </div>
          </div>
        </div>

        {/* Sağ Taraf: Ayarlar Formu */}
        <div className="md:col-span-2 bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          <form onSubmit={handleSave} className="p-6 space-y-6">
            {/* Bölüm 1: Kişisel Bilgiler */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                <User size={16} />
                Kişisel Bilgiler
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">
                    Ad Soyad
                  </label>
                  <input
                    type="text"
                    value={profileData.fullName}
                    onChange={(e) =>
                      setFormData({ ...profileData, fullName: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1">
                    E-posta Adresi (Değiştirilemez)
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      value={profileData.email}
                      disabled
                      className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-xl bg-gray-100 text-gray-400 cursor-not-allowed text-sm"
                    />
                    <Mail
                      size={14}
                      className="absolute left-3 top-3 text-gray-400"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 my-6"></div>

            {/* Bölüm 2: Bülten Tercihleri */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                <Bell size={16} />
                Bülten Abonelikleri
              </h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Aşağıda seçtiğiniz sektörlere ait en son yapay zeka özetleri ve
                duygu analizleri, her sabah otomatik olarak e-posta adresinize
                raporlanır.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {availableSectors.map((sector) => {
                  const isSelected =
                    profileData.selectedSectors.includes(sector);
                  return (
                    <button
                      type="button"
                      key={sector}
                      onClick={() => toggleSector(sector)}
                      className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all duration-200 hover:scale-105 active:scale-95 ${
                        isSelected
                          ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                          : "bg-white border-gray-300 text-gray-600 hover:border-gray-400"
                      }`}
                    >
                      {sector} {isSelected ? "✓" : "+"}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Kaydet Butonu */}
            <div className="border-t border-gray-100 pt-6 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors shadow-sm hover:scale-[1.02] active:scale-[0.98]"
              >
                <Save size={16} />
                <span>Değişiklikleri Kaydet</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
