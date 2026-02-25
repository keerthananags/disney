import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchPokemonDetails } from "../api/pokemonApi";
import Loader from "../components/Loader";
import { useWatchlistStore } from "../store/watchlistStore";

export default function PokemonDetails() {
  const { name } = useParams();
  const { watchlist, toggleWatchlist } = useWatchlistStore();
  
  const { data: pokemon, isLoading, error } = useQuery({
    queryKey: ["pokemon", name],
    queryFn: () => fetchPokemonDetails(name),
    enabled: !!name,
  });

  if (isLoading) return <Loader />;
  
  if (error) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-500 mb-4">Failed to load Pokemon details</p>
        <Link to="/" className="text-blue-400 underline">
          Back to Home
        </Link>
      </div>
    );
  }

  if (!pokemon) {
    return (
      <div className="p-6 text-center">
        <p className="text-gray-500 mb-4">Pokemon not found</p>
        <Link to="/" className="text-blue-400 underline">
          Back to Home
        </Link>
      </div>
    );
  }

  const saved = watchlist.some((p) => p.name === pokemon.name);

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="bg-white/10 dark:bg-gray-800/60 p-6 rounded-2xl backdrop-blur-md border border-white/20">
        
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold capitalize">{pokemon.name}</h1>
          <button
            onClick={() => toggleWatchlist({ name: pokemon.name })}
            className={`px-4 py-2 rounded-lg font-medium ${
              saved ? "bg-red-600 hover:bg-red-700" : "bg-green-600 hover:bg-green-700"
            } transition-colors`}
          >
            {saved ? "Remove from Watchlist" : "Add to Watchlist"}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <img
              src={pokemon.sprites?.front_default || "/placeholder.png"}
              alt={pokemon.name}
              className="w-48 h-48 mx-auto bg-gray-200 dark:bg-gray-700 rounded-lg"
              onError={(e) => {
                e.target.src = "/placeholder.png";
              }}
            />
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg mb-2">Details</h3>
              <div className="space-y-2 text-sm">
                <p><span className="font-medium">Height:</span> {pokemon.height / 10} m</p>
                <p><span className="font-medium">Weight:</span> {pokemon.weight / 10} kg</p>
                <p><span className="font-medium">Base Experience:</span> {pokemon.base_experience || "N/A"}</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2">Types</h3>
              <div className="flex gap-2 flex-wrap">
                {pokemon.types?.map((type) => (
                  <span
                    key={type.type.name}
                    className="px-3 py-1 bg-indigo-600 text-white rounded-full text-sm capitalize"
                  >
                    {type.type.name}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2">Abilities</h3>
              <div className="flex gap-2 flex-wrap">
                {pokemon.abilities?.map((ability) => (
                  <span
                    key={ability.ability.name}
                    className="px-3 py-1 bg-purple-600 text-white rounded-full text-sm capitalize"
                  >
                    {ability.ability.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="font-semibold text-lg mb-3">Stats</h3>
          <div className="space-y-2">
            {pokemon.stats?.map((stat) => (
              <div key={stat.stat.name} className="flex items-center gap-3">
                <span className="w-32 text-sm capitalize font-medium">
                  {stat.stat.name.replace("-", " ")}
                </span>
                <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full"
                    style={{ width: `${Math.min((stat.base_stat / 255) * 100, 100)}%` }}
                  />
                </div>
                <span className="text-sm font-medium w-12 text-right">
                  {stat.base_stat}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <Link
            to="/"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}