import { Link } from "react-router-dom";
import { useThemeStore } from "../store/themeStore";
import { useAuthStore } from "../store/authStore";
import { motion } from "framer-motion";

export default function Navbar() {
  const { darkMode, toggleTheme } = useThemeStore();
  const { user, login, logout } = useAuthStore();

  return (
    <motion.nav
      initial={{ y: -50 }}
      animate={{ y: 0 }}
      className="p-4 flex justify-between items-center backdrop-blur-md bg-white/10 dark:bg-black/30 border-b border-white/20"
    >
      <Link to="/" className="flex items-center gap-2">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          Disney Movies
        </h1>
        <span className="text-2xl">🎬</span>
      </Link>

      <div className="flex gap-4 items-center">
        <Link to="/" className="hover:text-purple-400 transition-colors">
          Movies
        </Link>
        <Link to="/watchlist" className="hover:text-purple-400 transition-colors">
          Watchlist
        </Link>

        <button
          onClick={toggleTheme}
          className="px-3 py-1 bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          {darkMode ? "🌙 Dark" : "☀️ Light"}
        </button>

        {user ? (
          <button
            onClick={logout}
            className="px-3 py-1 bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
          >
            Logout
          </button>
        ) : (
          <button
            onClick={() => login("Movie Fan")}
            className="px-3 py-1 bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
          >
            Login
          </button>
        )}
      </div>
    </motion.nav>
  );
}