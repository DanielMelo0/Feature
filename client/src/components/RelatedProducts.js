import React from "react";

// UseFetch Hook
import useFetch from "../hooks/useFetch";

// Components
import ProductSlider from "./ProductSlider";

const RelatedProducts = ({ categoryTitle }) => {
  const { data } = useFetch(
    `/products?populate=*&filters[categories][title]=${categoryTitle}`
  );

  return <div>RelatedProducts</div>;
};

export default RelatedProducts;
