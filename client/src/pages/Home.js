// client/pages/Home.js

import React from "react";
import useFetch from "../hooks/useFetch"; // Import UseFetch Hook

// Components Import
import ProductSlider from "../components/ProductSlider";

const Home = () => {
  // Get New Products
  const { data, isLoading, error } = useFetch(
    "/products?populate=*&filters[isNew]=false"
  );

  if (isLoading) return <div>Carregando...</div>;
  if (error) return <div>Erro ao carregar os produtos</div>;

  return (
    <div className="mb-16">
      <div className="container mx-auto ">
        <h2 className="h2 mb-6 text-center xl:text-left">Ultimos Produtos</h2>
      </div>
      <ProductSlider data={data} />
    </div>
  );
};

export default Home;
