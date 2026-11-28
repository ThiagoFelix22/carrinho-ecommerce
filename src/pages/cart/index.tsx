import { useContext } from "react";
import { CartContext } from "../../contexts/cartcontext";
import { Link } from "react-router-dom";
import type { ProductsProps } from "../home";

export function Carrinho() {
  const { cart, total, removeItemCart, addItemCart } = useContext(CartContext);
  return (
    <div className="w-full max-w-7xl mx-auto px-4">
      <h1 className="font-medium text-2xl text-center my-4">Pagina Carrinho</h1>

      {cart.length === 0 && (
        <div className="flex flex-col items-center justify-center">
          <Link
            className="bg-slate-600 my-3 px-3 text-white font-medium rounded"
            to="/"
          >
            Acessar produtos
          </Link>
          <p className="font-medium">Ops carrinho vazio...</p>
        </div>
      )}

      {cart.map((item: ProductsProps) => (
        <section
          key={item.id}
          className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 border-b-2 border-gray-300"
        >
          <img src={item.cover} alt={item.title} className="w-20 sm:w-28" />
          <strong>
            {item.price.toLocaleString("pt-BR", {
              currency: "BRL",
              style: "currency",
            })}
          </strong>
          <div className="flex items-center justyfy-center gap-2">
            <button
              onClick={() => removeItemCart(item)}
              className="bg-slate-600 px-2 rounded text-white font-medium flex items-center justify-center"
            >
              -
            </button>

            <button>{item.amount}</button>

            <button
              onClick={() => addItemCart(item)}
              className="bg-slate-600 px-2 rounded text-white font-medium flex items-center justify-center"
            >
              +
            </button>
          </div>
          <strong className="w-full text-right sm:w-auto">
            subtotal:{" "}
            {item.total.toLocaleString("pt-BR", {
              currency: "BRL",
              style: "currency",
            })}
          </strong>
        </section>
      ))}
      {/* renderizando o total */}
      {cart.length !== 0 && <p className="font-medium my-2 ">{total}</p>}
    </div>
  );
}

export default Carrinho;
