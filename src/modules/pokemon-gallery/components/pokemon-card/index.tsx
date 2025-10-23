import { Link, useNavigate } from "react-router";
import type { PokemonCardProps } from "../../../../types";

const PokemonCard = ({ item, index }: PokemonCardProps) => {
  const navigate = useNavigate();
  return (
    <div className="group bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl shadow-lg p-6 flex flex-col items-center transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:from-indigo-900 hover:to-gray-900">
      <div className="relative">
        <img
          loading="lazy"
          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${
            index + 1
          }.png`}
          alt={item.name}
          className="w-24 h-24 mb-4 transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      <h3 className="text-lg font-bold text-white capitalize mb-4 tracking-wide group-hover:text-yellow-300 transition-colors duration-300">
        {item.name}
      </h3>

      <Link
        to={`/poke-details/${item.name}`}
        className="mt-auto px-5 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-md transition-all duration-300 hover:from-yellow-400 hover:to-pink-500 hover:shadow-yellow-300/50 hover:shadow-lg cursor-pointer"
      >
        Details
      </Link>
    </div>
  );
};

export default PokemonCard;
