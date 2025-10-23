import { Link } from "react-router";
import { AiOutlineHome } from "react-icons/ai";

const Header = () => {
  return (
    <header className="p-5">
      <div className="w-full max-w-[1280px] mx-auto flex justify-between items-center text-white">
        <h1 className="text-5xl font-extrabold capitalize bg-linear-to-r from-amber-400 via-pink-500 to-purple-600 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(255,255,255,0.2)]">
          PokeDex
        </h1>
        <ul className="text-white flex items-center gap-3">
          <li>
            <Link to={"/"} className="text-white">
              <AiOutlineHome size={25} />
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
