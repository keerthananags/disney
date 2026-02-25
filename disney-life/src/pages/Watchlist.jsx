import { useWatchlistStore } from "../store/watchlistStore";
import { useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";

export default function Watchlist() {
  const { watchlist, removeFromWatchlist } = useWatchlistStore();
  const [loading, setLoading] = useState({});

  const handleRemove = async (id) => {
    setLoading(prev => ({ ...prev, [id]: true }));
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      removeFromWatchlist(id);
    } finally {
      setLoading(prev => ({ ...prev, [id]: false }));
    }
  };

  if (!watchlist.length)
    return <div className="p-10 text-center">Empty watchlist 🚀</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">My Movie Watchlist</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {watchlist.map((movie) => (
          <div key={movie.id} className="bg-white/10 dark:bg-gray-800/60 p-4 rounded-xl backdrop-blur-md border border-white/20">
            {/* Movie Poster Thumbnail */}
            <div className="flex gap-4">
              <div className="w-20 h-28 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden flex-shrink-0">
                {movie.poster_path ? (
                  <img
                    src={movie.poster_path.startsWith('http') 
                      ? movie.poster_path 
                      : movie.poster_path}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-500 dark:text-gray-400">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 16h4m10 0h4" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Movie Info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-lg mb-1 truncate">{movie.title}</h3>
                {movie.release_date && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {new Date(movie.release_date).getFullYear()}
                  </p>
                )}
                {movie.vote_average && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    ⭐ {movie.vote_average.toFixed(1)}
                  </p>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 mt-4">
              <Link
                to={`/movie/${movie.id}`}
                className="flex-1 text-center px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm"
              >
                Details
              </Link>

              <button
                onClick={() => handleRemove(movie.id)}
                disabled={loading[movie.id]}
                className={`px-3 py-2 rounded-lg transition-colors text-sm font-medium ${
                  loading[movie.id]
                    ? "bg-gray-600 cursor-not-allowed"
                    : "bg-red-600 hover:bg-red-700"
                } text-white`}
              >
                {loading[movie.id] ? (
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Removing...
                  </span>
                ) : (
                  "Remove"
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}