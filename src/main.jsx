import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App.jsx";
import MealDetailsPage from "./MealDetailsPage.jsx";
import MealListPage from "./MealListPage.jsx";
import WeatherPage from "./WeatherPage.jsx";
import Navbar from "./Navbar.jsx";

// 🟢 এখানে পুরো React অ্যাপকে root div এর মধ্যে রেন্ডার করা হচ্ছে
createRoot(document.getElementById("root")).render(
  // 🔁 BrowserRouter ব্যবহার করে আমরা URL অনুযায়ী আলাদা কম্পোনেন্ট দেখাবো
  <BrowserRouter>
   <Navbar />
    <Routes>
      {/* 🏠 হোম পেজ */}
      <Route path="/" element={<App />} />

      {/* 🍽 Seafood Meal লিস্ট পেজ */}
      <Route path="/meals" element={<MealListPage />} />

      {/* 🍽 নির্দিষ্ট Meal এর বিস্তারিত পেজ (id অনুযায়ী) */}
      <Route path="/meals/:id" element={<MealDetailsPage />} />

      {/* 🌤 আবহাওয়ার তথ্য দেখার পেজ */}
      <Route path="/weather" element={<WeatherPage />} />
    </Routes>
  </BrowserRouter>
);
