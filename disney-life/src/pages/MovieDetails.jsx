import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchMovieDetails } from "../api/movieApi";
import Loader from "../components/Loader";

const IMG = "https://image.tmdb.org/t/p/w500";

export default function MovieDetails() {
  const { id } = useParams();

  const { data, isLoading } = useQuery({
    queryKey: ["movie", id],
    queryFn: () => fetchMovieDetails(id),
  });

  if (isLoading) return <Loader />;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <img
        src={`${IMG}${data.poster_path}`}
        alt={data.title}
        className="w-64 rounded-lg mb-4"
      />

      <h1 className="text-3xl font-bold mb-2">
        {data.title}
      </h1>

      <p className="text-gray-400">{data.overview}</p>
    </div>
  );
}