import React, { useState, useEffect } from "react";

// UseParams Hook
import { useParams } from "react-router-dom";

// UseFetch
import useFetch from "../hooks/useFetch";

// Components
import CategoryNav from "../components/CategoryNav";
import Product from "../components/Product";

const Products = () => {
  const { id } = useParams();

  // Get Products based on Category Id
  const { data } = useFetch(
    `/products?populate=*&filters[categories][id][$eq]=${id}`
  );

  const [title, setTitle] = useState(null);
  // Set The Title When the data is Fetched
  useEffect(() => {
    if (data) {
      setTitle(data[0].categories[0].title);
    }
  });

  return (
    <div className="mb-16 pt-40 lg:pt-0">
      <div className="container mx-auto">
        <div className="flex gap-x-[30px]">
          <CategoryNav />
          <main>
            {/* Title */}
            <div className="py-3 text-xl uppercase text-center lg:text-left">
              Cameras {title}
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-[15px] md:gap-[30px]">
              {data?.map((product) => {
                return <Product product={product} key={product.id} />;
              })}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Products;
