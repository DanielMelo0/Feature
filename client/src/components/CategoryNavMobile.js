import React from "react";

// Icons Import
import { FiX } from "react-icons/fi";

// Link Import
import { Link } from "react-router-dom";

// UseFetch Hook
import useFetch from "../hooks/useFetch";

const CategoryNavMobile = ({ setCatNavMobile }) => {
  // Get Categories
  const { data } = useFetch("/categories");

  return (
    <div className="w-full h-full bg-primary p-8">
      {/* Close Icon */}
      <div
        onClick={() => setCatNavMobile(false)}
        className="flex justify-end mb-8 cursor-pointer"
      >
        <FiX className="text-3xl" />
      </div>
      <div className="flex flex-col gap-y-8">
        {data?.map((category) => {
          return (
            <Link
              onClick={() => setCatNavMobile(false)}
              to={`/products/${category.id}`}
              className="font-medium uppercase"
              key={category.id}
            >
              Cameras {category.title}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryNavMobile;
