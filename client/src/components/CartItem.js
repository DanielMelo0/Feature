import React, { useContext } from "react";

// Link Import
import { Link } from "react-router-dom";

// Icons Import
import { IoClose } from "react-icons/io5";

import Qty from "./Qty";
// Cart Context
import { CartContext } from "../context/CartContext";

const CartItem = ({ item }) => {
  const { removeFromCart } = useContext(CartContext);

  return (
    <div className=" border-t-gray-800 border-t-2 pt-3 flex gap-x-8">
      <Link to={`product/${item.id}`} className="w-[70px] h-[70px]">
        <img src={`http://localhost:1337${item.image.url}`} alt="" />
      </Link>
      <div className="flex-1">
        {/*TItle & Remove Icon*/}
        <div className="flex gap-x-4 mb-3 ">
          <Link to={`product/${item.id}`}>{item.title} </Link>
          <div
            onClick={() => removeFromCart(item.id)}
            className="cursor-pointer text-[24px] hover:text-accent transition-all"
          >
            <IoClose />
          </div>
        </div>

        <div className="flex items-center gap-x-4">
          {/* Qtd Items Individual*/}
          <div className="flex gap-x-4 mb-2">
            <Qty item={item} />
          </div>
          {/* Price Items Amount*/}
          <div className="text-accent text-xl font-semibold pb-3">
            $ {item.price * item.amount}
          </div>
        </div>
        {/* Price Individual Item*/}
        <div>
          <span className="text-accent text-sm">R$ {item.price} por item</span>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
