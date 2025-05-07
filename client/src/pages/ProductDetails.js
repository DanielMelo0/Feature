import React from "react";

// useParams Hook
import { useParams } from "react-router-dom";

// useFetch Hook
import useFetch from "../hooks/useFetch";

// Context
import { CartContext } from "../context/CartContext";

// RelatedProducts
import RelatedProducts from "../components/RelatedProducts";

const ProductDetails = () => {
  const { id } = useParams();
  console.log(id);

  // Get Product data Based on the Id
  const { data } = useFetch(`/products?populate=*&filters[id][$eq]=${id}`);
  console.log(data);

  return <div className="mb-16 pt-44 lg:pt-[30px] xl:pt-0">ProductDetails</div>;
};

export default ProductDetails;
