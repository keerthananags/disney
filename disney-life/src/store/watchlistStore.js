import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useWatchlistStore = create(
  persist(
    (set, get) => ({
      watchlist: [],
      
      toggleWatchlist: (movie) => {
        const { watchlist } = get();
        const exists = watchlist.some((m) => m.id === movie.id);
        
        if (exists) {
          set({
            watchlist: watchlist.filter((m) => m.id !== movie.id),
          });
        } else {
          set({ watchlist: [...watchlist, movie] });
        }
      },
      
      removeFromWatchlist: (id) => {
        set((state) => ({
          watchlist: state.watchlist.filter((m) => m.id !== id),
        }));
      },
      
      clearWatchlist: () => {
        set({ watchlist: [] });
      },
    }),
    { name: "movie-watchlist-storage" }
  )
);