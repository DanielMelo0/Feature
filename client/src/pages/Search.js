import React from "react";

// useLocation Hook
import { useLocation } from "react-router-dom";
// useFetch Hook
import useFetch from "../hooks/useFetch";
// Component
import CategoryNav from "../components/CategoryNav";
import Product from "../components/Product";

const Search = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchTerm = searchParams.get("query");
  console.log(searchTerm);

  // get Products based on Search Term
  const { data } = useFetch(
    `/products?populate=*&filters[title][$contains]=${searchTerm}`
  );
  console.log(data);

  return (
    <div>
      <div className="container mx-auto">
        <div>
          {/* Products Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
            {data?.map((product) => {
              return <Product product={product} />;
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;
