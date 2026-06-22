import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// 1. Yönlendirme (Router) ve Veri Yönetimi (Redux) kütüphanelerini çağırıyoruz
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
// import { store } from './store/store' // Bu dosyayı birazdan oluşturacağız

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* 2. Uygulamaya URL tabanlı sayfa geçiş yeteneği kazandırıyoruz */}
    <BrowserRouter>
      {/* 3. Tüm uygulamaya global verileri (State) paslıyoruz */}
      {/* Şimdilik hata vermemesi için Provider'ı yorum satırına aldım */}
      {/* <Provider store={store}> */}
      <App />
      {/* </Provider> */}
    </BrowserRouter>
  </StrictMode>,
);
