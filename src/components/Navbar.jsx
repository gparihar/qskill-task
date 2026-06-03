import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="flex justify-center gap-8 font-medium">
        <Link className="hover:text-yellow-300" to="/">
          Home
        </Link>

        <Link className="hover:text-yellow-300" to="/translator">
          Translator
        </Link>

        <Link className="hover:text-yellow-300" to="/generator">
          Generator
        </Link>

        <Link className="hover:text-yellow-300" to="/about">
          About
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;