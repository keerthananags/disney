import axios from "axios";

const apiKey = import.meta.env.VITE_TMDB_KEY;

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});

// ✅ MUST be named export
export const fetchCartoonMovies = async () => {
  const res = await api.get(
    `/discover/movie?api_key=${apiKey}&with_genres=16&sort_by=popularity.desc&include_adult=false`
  );
  return res.data.results;
};

export const fetchMovieDetails = async (id) => {
  const res = await api.get(
    `/movie/${id}?api_key=${apiKey}`
  );
  return res.data;
};