import React from "react";

// UseFetch Hook
import useFetch from "../hooks/useFetch";

// Components
import ProductSlider from "./ProductSlider";

const RelatedProducts = ({ categoryTitle }) => {
  const { data } = useFetch(
    `/products?populate=*&filters[categories][title]=${categoryTitle}`
  );

  return (
    <div className="mb-16">
      <div className="container mx-auto">
        <h2 className="h2 mb-6 text-center xl:text-left">
          Produtos Relacionados
        </h2>
        <ProductSlider data={data} />
      </div>
    </div>
  );
};

export default RelatedProducts;
