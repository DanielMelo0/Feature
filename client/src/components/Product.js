import React from "react";
import { Link } from "react-router-dom";
const Product = ({ product }) => {
  console.log(product);
  return (
    <Link to={`/product/${product.id}`}>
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
        {/* Text */}
        <div className="px-5 pb-8 flex flex-col">
          {/* Category Title */}
          <div className="text-sm font-bold text-accent capitalize mb-2">
            {product.categories[0].title}
          </div>

          {/* Description */}
          <div className="text-[15px] font-semibold  mb-4 lg:mb-9">
            {product.title.substring(0, 35)} ...
          </div>
          {/* Price*/}
          <div className="text-lg text-accent font-semibold">
            R$ {product.price}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Product;
