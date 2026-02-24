import { useQuery } from "@tanstack/react-query";
import { fetchPokemonList } from "../api/pokemonApi";
import PokemonCard from "../components/PokemonCard";
import Loader from "../components/Loader";

export default function Home() {
  const { data, isLoading } = useQuery({
    queryKey: ["pokemon"],
    queryFn: fetchPokemonList,
  });

  if (isLoading) return <Loader />;

  return (
    <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
      {data.map((p) => (
        <PokemonCard key={p.name} pokemon={p} />
      ))}
    </div>
  );
}