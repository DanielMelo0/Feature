import React, { createContext, useContext } from "react";

//Icons Import
import { IoClose } from "react-icons/io5";

// Context Import
import { CartContext } from "../context/CartContext";

import CartItem from "../components/CartItem";

const Cart = () => {
  const { setIsOpen, cart } = useContext(CartContext);

  return (
    <div className="w-full h-full px-4 text-white">
      <div>
        {/* Close Icon */}
        <div
          onClick={() => setIsOpen(false)}
          className="text-4xl w-20 h-[98px] flex justify-start items-center cursor-pointer "
        >
          <IoClose />
        </div>
        <div>
          {cart.map((item) => {
            return <CartItem item={item} key={item.id} />;
          })}
        </div>
      </div>
    </div>
  );
};

export default Cart;
