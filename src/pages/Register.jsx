import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Lock,
  User as UserIcon,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import FormInput from "../components/inputs/FormInput";

export default function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    // EKSİK OLAN KISIM: Sektörleri tutacağımız dizi eklendi
    selectedSectors: [],
  });

  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");

  // Sistemdeki mevcut sektörler
  const availableSectors = [
    "Teknoloji",
    "Finans",
    "Otomotiv",
    "İnşaat",
    "Enerji",
  ];

  const EMAIL_REGEX = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
  const PASSWORD_REGEX =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // EKSİK OLAN KISIM: Sektör seçme/kaldırma fonksiyonu eklendi
  const toggleSector = (sector) => {
    setFormData((prev) => {
      const isSelected = prev.selectedSectors.includes(sector);
      const updatedSectors = isSelected
        ? prev.selectedSectors.filter((s) => s !== sector)
        : [...prev.selectedSectors, sector];

      // Sektör seçilirse uyarı hatasını temizle
      if (updatedSectors.length > 0 && errors.sectors) {
        setErrors((errs) => ({ ...errs, sectors: "" }));
      }
      return { ...prev, selectedSectors: updatedSectors };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccessMsg("");
    const newErrors = {};

    if (formData.fullName.trim().length < 3) {
      newErrors.fullName = "Ad soyad en az 3 karakter olmalıdır.";
    }
    if (!EMAIL_REGEX.test(formData.email)) {
      newErrors.email = "Lütfen geçerli bir e-posta adresi girin.";
    }
    if (!PASSWORD_REGEX.test(formData.password)) {
      newErrors.password =
        "Şifre en az 8 karakter olmalı; büyük harf, küçük harf, rakam ve özel karakter içermelidir.";
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Şifreler birbiriyle eşleşmiyor.";
    }

    // EKSİK OLAN KISIM: En az 1 sektör seçme kontrolü eklendi
    if (formData.selectedSectors.length === 0) {
      newErrors.sectors =
        "Lütfen haber almak istediğiniz en az 1 sektör seçin.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setErrors({});
      // Form başarıyla dolduğunda gönderilecek veri logu
      console.log("Backend'e gidecek veri:", formData);
      setSuccessMsg(
        "Kayıt işlemi başarıyla tamamlandı! Sektörel bültenleriniz yakında mailinize gelecek.",
      );
      setFormData({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        selectedSectors: [],
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 transition-colors mb-6 ml-2 sm:ml-0"
        >
          <ArrowLeft size={16} />
          <span>Panele Dön</span>
        </Link>
        <h2 className="text-center text-3xl font-extrabold text-gray-900">
          Yeni Hesap Oluştur
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          İTO Teknoloji paneline erişmek için kayıt olun
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-sm border border-gray-200 sm:rounded-2xl sm:px-10">
          {successMsg && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-start gap-3">
              <CheckCircle2 className="text-green-500 mt-0.5" size={20} />
              <p className="text-sm text-green-700 font-medium">{successMsg}</p>
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            <FormInput
              label="Ad Soyad"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Adınız Soyadınız"
              icon={<UserIcon className="h-5 w-5 text-gray-400" />}
              error={
                errors.fullName && (
                  <>
                    <AlertCircle size={12} /> {errors.fullName}
                  </>
                )
              }
            />
            <FormInput
              label="E-posta Adresi"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="ornek@gmail.com"
              icon={<Mail className="h-5 w-5 text-gray-400" />}
              error={
                errors.email && (
                  <>
                    <AlertCircle size={12} /> {errors.email}
                  </>
                )
              }
            />
            <FormInput
              label="Şifre"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              icon={<Lock className="h-5 w-5 text-gray-400" />}
              error={
                errors.password && (
                  <>
                    <AlertCircle size={12} /> {errors.password}
                  </>
                )
              }
            />
            <FormInput
              label="Şifre Tekrar"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              icon={<Lock className="h-5 w-5 text-gray-400" />}
              error={
                errors.confirmPassword && (
                  <>
                    <AlertCircle size={12} /> {errors.confirmPassword}
                  </>
                )
              }
            />

            {/* EKSİK OLAN KISIM: Sektör Seçimi Alanı Arayüzü Eklendi */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hangi sektörlerden haber bülteni almak istersiniz?
              </label>
              <div className="flex flex-wrap gap-2">
                {availableSectors.map((sector) => {
                  const isSelected = formData.selectedSectors.includes(sector);
                  return (
                    <button
                      type="button"
                      key={sector}
                      onClick={() => toggleSector(sector)}
                      className={`px-3 py-1.5 text-sm font-medium rounded-full border transition-all duration-200 ${
                        isSelected
                          ? "bg-blue-50 border-blue-600 text-blue-700 shadow-sm"
                          : "bg-white border-gray-300 text-gray-600 hover:border-gray-400"
                      }`}
                    >
                      {sector}
                    </button>
                  );
                })}
              </div>
              {errors.sectors && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.sectors}
                </p>
              )}
            </div>

            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors mt-2 hover:scale-[1.01] active:scale-[0.99]"
              >
                Kayıt Ol ve Bültene Abone Ol
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
