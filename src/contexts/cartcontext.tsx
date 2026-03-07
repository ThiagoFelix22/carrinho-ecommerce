import { createContext } from "react";
import { useState } from "react";
import type { ProductsProps } from "../pages/home";

interface CartContext {
  cart: CartContextType[];
  cartamount: number;
  addItemCart: (newitem: ProductsProps) => void;
  removeItemCart: (product: CartContextType) => void;
  total: string;
}
interface CartProviderProps {
  children: React.ReactNode;
}
interface CartContextType {
  id: number;
  title: string;
  description: string;
  price: number;
  cover: string;
  amount: number;
  total: number;
}

export const CartContext = createContext({} as CartContext);

function CartProvider({ children }: CartProviderProps) {
  const [cart, setCart] = useState<CartContextType[]>([]);
  const [total, setTotal] = useState("");
  function AddItemCart(newitem: ProductsProps) {
    const productIndex = cart.findIndex((item) => item.id === newitem.id);
    if (productIndex !== -1) {
      // se o produto ja existe no carrinho
      // let cartlist = cart nessa varivel fizemos um calculo para aumentar a quantidade do produto quando eu clicar no botao
      let cartlist = [...cart];
      cartlist[productIndex].amount = cartlist[productIndex].amount + 1;
      // cartlist[productIndex].total = cartlist[productIndex].amount * cartlist[productIndex].price; se eu quisesse fazer um calculo para aumentar o total do produto quando eu clica em mais ele vai fazer a multiplicaçao do preco pelo total
      cartlist[productIndex].total =
        cartlist[productIndex].amount * cartlist[productIndex].price;
      // se o produto ja existe no carrinho, apenas aumenta a quantidade se nao existe ele adiciona o produto no carrinho
      setCart(cartlist);
      totalResultCart(cartlist);
      return;
    }
    // adiciona o produto no carrinho
    let data = {
      ...newitem,
      amount: 1,
      total: newitem.price,
    };
    setCart((product) => [...product, data]);
    totalResultCart([...cart, data]);
  }

  function removeItemCart(product: ProductsProps) {
    const indexItem = cart.findIndex((item) => item.id === product.id);

    if (cart[indexItem]?.amount > 1) {
      let cartlist = cart;

      cartlist[indexItem].amount = cartlist[indexItem].amount - 1;
      cartlist[indexItem].total =
        cartlist[indexItem].total - cartlist[indexItem].price;
      setCart(cartlist);
      totalResultCart(cartlist);
      return;
    }
    // o removeitem cart.filter eu usei ele para ele passar por todos os itens e tirar o item que eu quero do item que eu cliquei ele vai primeiro passar por todos os itens e tirar o item que eu quero por exemplo: eu tenho um teclado, mouse, e computador.
    //  eu quero remover o computador e vai fala esse item teclado e oque voce clicou ele vai verificando ate chega no item que eu cliquei que e o "COMPUTADOR"
    const removeitem = cart.filter((item) => item.id !== product.id);
    setCart(removeitem);
    totalResultCart(removeitem);
  }

  function totalResultCart(item: CartContextType[]) {
    let mycart = item;
    let result = mycart.reduce((acc, item) => {
      return acc + item.total;
    }, 0);
    const formated = result.toLocaleString("pt-BR", {
      currency: "BRL",
      style: "currency",
    });
    setTotal(formated);
  }

  return (
    // cartContext.Provider e oque vai ser renderizado o provider a funçao dele e oque vai ser renderizado oque ta em volta dele que e o children
    <CartContext.Provider
      value={{
        cart,
        cartamount: cart.length,
        addItemCart: AddItemCart,
        removeItemCart,
        total,
      }}
    >
      {children}
      {/* {children} e oque vai ser renderizado esta dentro dele */}
    </CartContext.Provider>
  );
}

export { CartProvider };
