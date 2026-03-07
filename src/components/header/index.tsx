import { Link } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";
import { useContext } from "react";
import { CartContext } from "../../contexts/cartcontext";

export function Header() {
  const { cartamount } = useContext(CartContext);
  return (
    <header className="w-full px-1 bg-slate-200 ">
      <nav className="w-full max-w-7xl h-14 flex items-center justify-between mx-auto px-5 ">
        <Link to="/" className="font-bold text-2xl">
          Dev Shop
        </Link>

        <Link className="relative" to="/carrinho">
          <FiShoppingCart size={24} color="#121212" />
          {cartamount > 0 && (
            <span className="absolute -top-4 -right-3 px-2.5 bg-sky-500 rounded-full text-white text-xs w-6 h-6 flex items-center justify-center">
              {cartamount}
            </span>
          )}
        </Link>
      </nav>
    </header>
  );
}

export default Header;
