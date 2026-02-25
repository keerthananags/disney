import { useQuery } from "@tanstack/react-query";
import { fetchCartoonMovies } from "../api/movieApi";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";

export default function Home() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["movies"],
    queryFn: fetchCartoonMovies,
  });

  if (isLoading) return <Loader />;
  if (isError)
    return (
      <div className="p-10 text-center text-red-400">
        Failed to load movies ❌
      </div>
    );

  return (
    <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
      {data?.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}