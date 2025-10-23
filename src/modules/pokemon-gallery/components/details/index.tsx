import React from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import StatBar from "../stat-bar";
import type { PokemonResponse } from "../../../../types";
import Loader from "../../../../components/loader";

const Details: React.FC = () => {
  const { name } = useParams();

  const fetchPokeDetails = async (): Promise<PokemonResponse> => {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    if (!res.ok) throw new Error("Failed to fetch Pokémon details");
    return res.json();
  };

  const { isPending, data, error } = useQuery({
    queryKey: ["pokemon", name],
    queryFn: fetchPokeDetails,
    staleTime: 1000 * 60 * 5,
  });

  if (isPending) return <Loader />;
  if (error)
    return (
      <p className="text-red-400 text-center mt-16 font-medium">
        {(error as Error).message}
      </p>
    );

  const hp = data.stats.find((s) => s.stat.name === "hp")?.base_stat;
  const attack = data.stats.find((s) => s.stat.name === "attack")?.base_stat;
  const defense = data.stats.find((s) => s.stat.name === "defense")?.base_stat;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center k text-white p-6">
      <img
        loading="lazy"
        src={data.sprites.other["official-artwork"].front_default}
        alt={data.name}
        className="w-48 h-48 mb-6 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]"
      />

      <h1 className="text-4xl font-bold capitalize mb-1 bg-gradient-to-r from-yellow-400 to-pink-500 bg-clip-text text-transparent">
        {data.name}
      </h1>
      <p className="text-gray-400 mb-6">ID: {data.id}</p>

      <div className="flex gap-8 mb-6">
        <p className="text-gray-300">
          <span className="font-semibold text-white">Height:</span>{" "}
          {(data.height / 10).toFixed(1)} m
        </p>
        <p className="text-gray-300">
          <span className="font-semibold text-white">Weight:</span>{" "}
          {(data.weight / 10).toFixed(1)} kg
        </p>
      </div>

      <div className="flex gap-3 flex-wrap justify-center mb-6">
        {data.types.map((t) => (
          <span
            key={t.type.name}
            className="px-4 py-1 rounded-full text-sm font-semibold capitalize bg-gradient-to-r from-blue-600 to-purple-600 shadow hover:from-yellow-400 hover:to-pink-500 transition-all duration-300"
          >
            {t.type.name}
          </span>
        ))}
      </div>

      <div className="flex gap-3 flex-wrap justify-center mb-8">
        {data.abilities.map((a) => (
          <span
            key={a.ability.name}
            className="px-4 py-1 rounded-full text-sm font-semibold capitalize bg-gradient-to-r from-cyan-500 to-blue-500 shadow hover:from-yellow-400 hover:to-pink-500 transition-all duration-300"
          >
            {a.ability.name}
          </span>
        ))}
      </div>

      <div className="bg-gray-800/60 rounded-2xl p-6 w-full max-w-md shadow-inner">
        <h2 className="text-xl font-semibold mb-4 text-center text-yellow-300">
          Key Stats
        </h2>
        <div className="space-y-3">
          <StatBar label="HP" value={hp ?? 0} />
          <StatBar label="Attack" value={attack ?? 0} />
          <StatBar label="Defense" value={defense ?? 0} />
        </div>
      </div>

      <Link
        to="/"
        className="mt-8 inline-block px-6 py-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-yellow-400 hover:to-pink-500 transition-all duration-300 font-semibold shadow-md"
      >
        ← Back
      </Link>
    </div>
  );
};

export default Details;
