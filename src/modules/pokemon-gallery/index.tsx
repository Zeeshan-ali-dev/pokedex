import { useQuery } from "@tanstack/react-query";
import type { Pokemon, PokemonReponse } from "../../types";
import PokemonCard from "./components/pokemon-card";
import Loader from "../../components/loader";

const PokemonGallery = () => {
  const fetchPokemons = async () => {
    const data = await fetch(
      "https://pokeapi.co/api/v2/pokemon?limit=50&offset=0"
    );
    const list: PokemonReponse = await data.json();
    return list;
  };

  const { isPending, error, data } = useQuery({
    queryKey: ["pokelist"],
    queryFn: fetchPokemons,
  });

  if (isPending) return <Loader />;

  if (error)
    return (
      <p className="text-red-400 text-center mt-16 font-medium">
        {(error as Error).message}
      </p>
    );

  return (
    <div className="py-[20px]">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
        {data?.results?.map((item: Pokemon, i: number) => (
          <PokemonCard key={i} item={item} index={i} />
        ))}
      </div>
    </div>
  );
};

export default PokemonGallery;
