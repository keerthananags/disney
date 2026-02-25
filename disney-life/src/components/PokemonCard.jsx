import { Link } from "react-router-dom";
import { useWatchlistStore } from "../store/watchlistStore";
import { motion } from "framer-motion";

export default function PokemonCard({ pokemon }) {
  const { watchlist, toggleWatchlist } = useWatchlistStore();

  const saved = watchlist.some((p) => p.name === pokemon.name);

  // ✅ Extract ID from URL
  const id = pokemon.url.split("/").filter(Boolean).pop();

  // ✅ Official high-quality artwork
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white/10 dark:bg-gray-800/60 p-4 rounded-2xl backdrop-blur-md border border-white/20"
    >
      {/* ✅ IMAGE FIXED */}
      <img
        src={imageUrl}
        alt={pokemon.name}
        className="w-full h-32 object-contain mb-2"
      />

      <h2 className="capitalize font-semibold text-center">
        {pokemon.name}
      </h2>

      <div className="flex justify-center gap-3 mt-3">
        <Link to={`/pokemon/${pokemon.name}`} className="text-blue-400">
          Details
        </Link>

        <button
          onClick={() => toggleWatchlist(pokemon)}
          className={`px-3 py-1 rounded ${
            saved ? "bg-red-600" : "bg-green-600"
          }`}
        >
          {saved ? "Remove" : "Save"}
        </button>
      </div>
    </motion.div>
  );
}