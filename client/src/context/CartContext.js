import React, { createContext, useState } from "react";

export const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [itemsAmount, setItemsAmount] = useState(0);
  const [amount, setAmount] = useState(0);
  const [total, setTotal] = useState(0);

  // Add To Cart
  const addToCart = (item, id) => {
    const itemID = parseInt(id);

    const newItem = { ...item[0], amount: 1 };

    setCart([...cart, newItem]);

    // Check if Item is Already in the Cart

    const cartItem = cart.find((item) => {
      return item.id === itemID;
    });

    // Incrementa Qtd aos Items existentes
    if (cartItem) {
      const newCart = cart.map((item) => {
        if (item.id === itemID) {
          setAmount(cartItem.amount + 1);
          return { ...item, amount: cartItem.amount + 1 };
        } else {
          return item;
        }
      });
      setCart(newCart);
    } else {
      // Se não Existir no Carrinho, Somente Adiciona.
      setCart([...cart, newItem]);
    }

    // Open the Cart SideBar
    setIsOpen(true);
  };

  // Remove From Cart
  const removeFromCart = (id) => {
    console.log(`item ${id} removed`);
  };

  // Log Cart Content
  //  console.log(cart);

  return (
    <CartContext.Provider
      value={{ isOpen, setIsOpen, addToCart, cart, removeFromCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
