import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import type { ProductsProps } from "../home";
import { BsCartPlus } from "react-icons/bs";
import { useContext } from "react";
import { CartContext } from "../../contexts/cartcontext";
import { api } from "../../services/api";

import toast from "react-hot-toast";

export function Detail() {
  const { addItemCart } = useContext(CartContext);
  const [product, setProduct] = useState<ProductsProps | null>(null);
  const { id } = useParams();
  // buscando detalhes do produto

  useEffect(() => {
    async function getProducts() {
      const response = await api.get(`http://localhost:3000/products/${id}`);
      const data = response.data;
      setProduct(data);
    }
    getProducts();
  }, [id]);

  function handleAddCart(product: ProductsProps) {
    toast.success("Produto adicionado ao carrinho");
    addItemCart(product);
  }

  return (
    <div className=" flex flex-col w-full max-w-7xl mx-auto px-4 items-center mt-3">
      {product && (
        <div className="flex items-center justify-between w-full flex-col lg:flex-row">
          <img
            src={product.cover}
            alt={product.title}
            className="w-900 h-80 mt-3"
          />
          <div>
            <h2 className="font-bold text-2xl">{product.title}</h2>
            <p className="mt-4">{product.description}</p>
            <p className="text-gray-500 font-bold mt-2">
              {product.price.toLocaleString("pt-BR", {
                currency: "BRL",
                style: "currency",
              })}
            </p>
            <button
              className="bg-slate-600 my-3 px-3 text-white font-medium rounded flex items-center gap-2"
              onClick={() => handleAddCart(product)}
            >
              <BsCartPlus size={20} />
              Adicionar ao carrinho
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Detail;
