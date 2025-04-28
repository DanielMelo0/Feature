// client/pages/Home.js

import React from "react";
import useFetch from "../hooks/useFetch"; // Import UseFetch Hook

// Components Import
import ProductSlider from "../components/ProductSlider";
import LatestProducts from "../components/LatestProducts";

const Home = () => {
  return (
    <section>
      <LatestProducts />
    </section>
  );
};

export default Home;
