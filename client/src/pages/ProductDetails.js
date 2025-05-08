import React from "react";

// useParams Hook
import { useParams } from "react-router-dom";

// useFetch Hook
import useFetch from "../hooks/useFetch";

// Context
import { CartContext } from "../context/CartContext";

//Components
import CategoryNav from "../components/CategoryNav";

// RelatedProducts
import RelatedProducts from "../components/RelatedProducts";

const ProductDetails = () => {
  const { id } = useParams();
  console.log(id);

  // Get Product data Based on the Id
  const { data } = useFetch(`/products?populate=*&filters[id][$eq]=${id}`);
  console.log(data);

  if (!data) {
    return <div className="container mx-auto">Carregando...</div>;
  }

  return (
    <div className="mb-16 pt-44 lg:pt-[30px] xl:pt-0">
      <div className="container mx-auto">
        {/* <CategoryNav /> Text */}
        <div className="flex flex-col lg:flex-row gap-[30px] mb-[30px]">
          <div className="flex-1 lg:max-w-[40%] lg:h-[540px] grad rounded-lg flex justify-center items-center">
            <img
              src={`http://localhost:1337${data[0].image.url}`}
              alt="Product"
              className="w-full max-w-[65%]"
            />
          </div>
          <div className="flex-1 bg-primary">
            {/* Category Title Here */}
            <div>Cameras {data[0].categories[0].title}</div>
            {/* Product Title Here */}
            <h2>{data[0].title}</h2>
            {/* Product Description Here */}
            <p>{data[0].description}</p>
            {/* Price and Button */}
            <div>
              {/* Price */}
              <div>R$ {data[0].price} </div>
            </div>
            <button className="btn btn-accent">Adicionar ao carrinho</button>
          </div>
        </div>
        {/* Related Products */}
        <RelatedProducts />
      </div>
    </div>
  );
};

export default ProductDetails;
