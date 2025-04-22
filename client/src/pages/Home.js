// client/pages/Home.js

import React from "react";
import useFetch from "../hooks/useFetch";

const Home = () => {
  const { data, isLoading, error } = useFetch("/products");

  if (isLoading) return <div>Carregando...</div>;
  if (error) return <div>Erro ao carregar os produtos</div>;

  console.log(data);

  return <div></div>;
};

export default Home;
