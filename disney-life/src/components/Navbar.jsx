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
      <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
        Disney Life
      </h1>

      <div className="flex gap-4 items-center">
        <Link to="/">Home</Link>
        <Link to="/watchlist">Watchlist</Link>

        <button
          onClick={toggleTheme}
          className="px-3 py-1 bg-indigo-600 rounded-lg"
        >
          {darkMode ? "🌙 Dark" : "☀️ Light"}
        </button>

        {user ? (
          <button
            onClick={logout}
            className="px-3 py-1 bg-red-600 rounded-lg"
          >
            Logout
          </button>
        ) : (
          <button
            onClick={() => login("Trainer")}
            className="px-3 py-1 bg-green-600 rounded-lg"
          >
            Login
          </button>
        )}
      </div>
    </motion.nav>
  );
}