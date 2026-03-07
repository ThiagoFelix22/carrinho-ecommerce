import { BsCartPlus } from "react-icons/bs";
import { useEffect, useState, useContext } from "react";
import { api } from "../../services/api";
import { CartContext } from "../../contexts/cartcontext";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

export interface ProductsProps {
  id: number;
  title: string;
  description: string;
  price: number;
  cover: string;
  amount: number;
  total: number;
}

export function Home() {
  const { addItemCart } = useContext(CartContext);
  const [products, setProducts] = useState<ProductsProps[]>([]);

  useEffect(() => {
    async function getProducts() {
      const response = await api.get("/products");
      setProducts(response.data);
    }
    getProducts();
  }, []);

  function handleAddCart(product: ProductsProps) {
    toast.success("Produto adicionado ao carrinho");
    addItemCart(product);
    //  console.log(product)
  }

  return (
    <div>
      <main className="w-full max-w-7xl mx-auto px-4">
        <h1 className="font-bold text-2xl mb-4 mt-10 text-center ">
          Produtos em alta
        </h1>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
          {/* renderizando os produtos */}
          {products.map((product) => (
            <section key={product.id} className="w-full ">
              <img src={product.cover} alt={product.title} />
              <p className="font-medium mt-1 mb-2">{product.title}</p>
              <div className="flex gap-3 items-center">
                <strong className="text-zinc-700/90">
                  {product.price.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </strong>
                <button
                  className="bg-zinc-900 p-1 rounded cursor-pointer"
                  onClick={() => handleAddCart(product)}
                >
                  <BsCartPlus size={20} color="#fff" />
                </button>
              </div>

              <Link to={`/detail/${product.id}`}>
                <button>Detalhes</button>
              </Link>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Home;
