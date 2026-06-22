import { Routes, Route } from "react-router-dom";

import PageContent from "./layouts/PageContent";
import Overview from "./pages/Overview";
import SmartSearch from "./pages/SmartSearch";
import Register from "./pages/Register";
import NewsSummary from "./pages/NewsSummary"; // 1. Yeni sayfayı import ettik
import Settings from "./pages/Settings";

function App() {
  return (
    <Routes>
      <Route path="/register" element={<Register />} />

      <Route path="/" element={<PageContent />}>
        <Route index element={<Overview />} />
        <Route path="search" element={<SmartSearch />} />
        {/* 2. Özet listesi rotasını buraya ekledik */}
        <Route path="summaries" element={<NewsSummary />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default App;
