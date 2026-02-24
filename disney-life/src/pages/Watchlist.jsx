import { useWatchlistStore } from "../store/watchlistStore";

export default function Watchlist() {
  const { watchlist, removeFromWatchlist } = useWatchlistStore();

  if (!watchlist.length)
    return <div className="p-10 text-center">Empty watchlist 🚀</div>;

  return (
    <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
      {watchlist.map((p) => (
        <div key={p.name} className="bg-gray-800 p-4 rounded-xl">
          <h2 className="capitalize">{p.name}</h2>
          <button
            onClick={() => removeFromWatchlist(p.name)}
            className="mt-2 bg-red-600 px-3 py-1 rounded"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}