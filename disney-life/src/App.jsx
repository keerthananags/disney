import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import Watchlist from "./pages/Watchlist";

import { useThemeStore } from "./store/themeStore";

export default function App() {
  const darkMode = useThemeStore((state) => state.darkMode);

  // ✅ Sync Tailwind dark class with Zustand
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
        {/* 🔝 Navbar */}
        <Navbar />

        {/* 📄 Pages */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/watchlist" element={<Watchlist />} />

          {/* ✅ Optional: 404 fallback */}
          <Route
            path="*"
            element={
              <div className="p-10 text-center text-gray-400">
                Page Not Found 🚫
              </div>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}