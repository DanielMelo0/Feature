import React, { createContext, useContext } from "react";

//Icons Import
import { IoArrowForward, IoCartOutline, IoClose } from "react-icons/io5";

// Context Import
import { CartContext } from "../context/CartContext";

import CartItem from "../components/CartItem";

const Cart = () => {
  const { setIsOpen, cart, total, clearCart } = useContext(CartContext);

  return (
    <div className="w-full h-full px-4 text-white">
      <div className="overflow-y-auto overflow-x-hidden h-[75vh] pb-4">
        {/* Close Icon */}
        <div
          onClick={() => setIsOpen(false)}
          className="text-4xl w-20 h-[98px] flex justify-start items-center cursor-pointer "
        >
          <IoClose />
        </div>
        <div className="flex flex-col gap-y-10 px-2">
          {cart.map((item) => {
            return <CartItem item={item} key={item.id} />;
          })}
        </div>
      </div>

      {/* Subtotal e Total */}
      {cart.length >= 1 && (
        <div className="px-4 py-6 flex flex-col  border-t-gray-800 border-t-2">
          {/* Subtotal */}
          <div className="flex justify-between text-lg mb-2">
            <div className="">Subtotal</div>
            <div>R$ {parseFloat(total)} </div>
          </div>
          {/* Total */}
          <div className="flex justify-between text-2xl">
            <div className="">Total</div>
            <div className="font-semibold">R$ {parseFloat(total)} </div>
          </div>
        </div>
      )}

      {/* Buttons */}
      <div>
        {cart.length >= 1 ? (
          <div className="flex justify-between gap-x-4">
            <button
              onClick={clearCart}
              className="btn btn-accent hover:bg-accent-hover font-medium text-primary"
            >
              Limpar Carrinho
            </button>
            <button className="btn btn-accent hover:bg-accent-hover text-primary font-semibold flex-1 px-2 gap-x-2">
              Efetuar Pagamento
              <IoArrowForward className="text-lg" />
            </button>
          </div>
        ) : (
          <div className="h-full  absolute top-0 right-0 left-0 flex justify-center items-center -z-10 flex-col text-white/30">
            <div className="text-2xl">Seu Carrinho esta vázio</div>
            <div className="text-6xl mt-2">
              <IoCartOutline />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
