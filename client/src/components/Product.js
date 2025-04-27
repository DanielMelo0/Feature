import React from "react";
import { Link } from "react-router-dom";
const Product = ({ product }) => {
  console.log(product);
  return (
    <Link>
      <div className="grad w-full h-[362px] group rounded-[8px] overflow-hidden relative ">
        {/* Badge */}
        {product.isNew ? (
          <div className="absolute bg-accent text-primary text-[12px] font-extrabold uppercase top-4 right-4 px-2 rounded-full z-10">
            New
          </div>
        ) : (
          <div className="absolute bg-accent text-primary text-[12px] font-extrabold uppercase top-4 right-4 px-2 rounded-full z-10">
            New
          </div>
        )}
        <div className="w-full h-[200px] flex items-center justify-center relative">
          {/* Image */}
          <img
            className="w-[160px] h-[160px] hover:scale-90 transition-all"
            src={`http://localhost:1337${product.image.url}`}
            alt=""
          />
        </div>
      </div>
    </Link>
  );
};

export default Product;
