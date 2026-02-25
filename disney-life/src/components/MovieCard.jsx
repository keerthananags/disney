import { Link } from "react-router-dom";
import { useWatchlistStore } from "../store/watchlistStore";
import { motion } from "framer-motion";

const IMG = "https://image.tmdb.org/t/p/w500";
const FALLBACK =
  "https://via.placeholder.com/500x750?text=No+Image";

export default function MovieCard({ movie }) {
  const { watchlist, toggleWatchlist } = useWatchlistStore();

  const saved = watchlist.some((m) => m.id === movie.id);

  // ✅ Safe poster URL
  const posterUrl = movie.poster_path
    ? `${IMG}${movie.poster_path}`
    : FALLBACK;

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white/10 dark:bg-gray-800/60 p-4 rounded-2xl backdrop-blur-md border border-white/20"
    >
      {/* 🎬 FIXED POSTER */}
      <img
        src={posterUrl}
        alt={movie.title}
        className="w-full h-64 object-cover rounded-lg mb-2"
        onError={(e) => {
          e.currentTarget.src = FALLBACK;
        }}
      />

      <h2 className="font-semibold text-center line-clamp-1">
        {movie.title}
      </h2>

      <div className="flex justify-center gap-3 mt-3">
        <Link
          to={`/movie/${movie.id}`}
          className="text-blue-400 hover:underline"
        >
          Details
        </Link>

        <button
          onClick={() => toggleWatchlist(movie)}
          className={`px-3 py-1 rounded transition ${
            saved
              ? "bg-red-600 hover:bg-red-700"
              : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {saved ? "Remove" : "Save"}
        </button>
      </div>
    </motion.div>
  );
}