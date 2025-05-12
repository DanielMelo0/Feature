import React, { useContext } from "react";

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
  const { addToCart } = useContext(CartContext);

  const { id } = useParams();

  // Get Product data Based on the Id
  const { data } = useFetch(`/products?populate=*&filters[id][$eq]=${id}`);

  if (!data) {
    return <div className="container mx-auto">Carregando...</div>;
  }

  // Category Title
  const categoryTitle = data[0].categories[0].title;

  return (
    <div className="mb-16 pt-44 lg:pt-[30px] xl:pt-0">
      <div className="container mx-auto">
        {/* <CategoryNav /> Text */}
        <div className="flex flex-col lg:flex-row gap-[30px] mb-[30px]">
          <div className="flex-1 lg:max-w-[40%] lg:h-[540px] grad rounded-lg flex justify-center items-center">
            <img
              src={`http://localhost:1337${data[0].image.url}`}
              alt="Product"
              className="hover:scale-90 transition-all w-full max-w-[65%]"
            />
          </div>
          <div className="flex-1 bg-primary p-12 xl:p-20 rounded-lg flex flex-col justify-center">
            {/* Category Title Here */}
            <div className="uppercase text-accent text-lg font-medium mb-2">
              Cameras {data[0].categories[0].title}
            </div>
            {/* Product Title Here */}
            <h2 className="h2 mb-4">{data[0].title}</h2>
            {/* Product Description Here */}
            <p className="mb-12">{data[0].description}</p>
            {/* Price and Button */}
            <div className="flex items-center gap-x-8">
              {/* Price */}
              <div className=" text-3xl  text-accent font-semibold">
                R$ {data[0].price}
              </div>
              <button
                onClick={() => addToCart(data, id)}
                className="btn btn-accent"
              >
                Adicionar ao carrinho
              </button>
            </div>
          </div>
        </div>
        {/* Related Products */}
        <RelatedProducts categoryTitle={categoryTitle} />
      </div>
    </div>
  );
};

export default ProductDetails;
