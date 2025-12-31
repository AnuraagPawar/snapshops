import React from "react";
import { Link } from "react-router-dom";
import { getCategoryImage } from "../utils/imageUtils";

const CategoryGrid = () => {
  const categories = [
    { name: "Electronics", link: "/products?category=Electronics" },
    { name: "Fashion", link: "/products?category=Fashion" },
    { name: "Home", link: "/products?category=Home" },
    { name: "Beauty", link: "/products?category=Beauty" },
    { name: "Sports", link: "/products?category=Sports" },
    { name: "Books", link: "/products?category=Books" },
    { name: "Toys", link: "/products?category=Toys" },
    { name: "Automotive", link: "/products?category=Automotive" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
                    gap-6 p-4 max-w-[1500px] mx-auto">
      {categories.map((cat) => (
        <div
          key={cat.name}
          className="bg-white p-4 shadow-md rounded-md flex flex-col 
                     hover:shadow-xl transition"
        >
          <h2 className="text-xl font-bold mb-3">{cat.name}</h2>

          <Link to={cat.link} className="flex-grow mb-3 overflow-hidden group">
            <img
              src={getCategoryImage(cat.name)}
              alt={cat.name}
              className="w-full h-full object-cover rounded-md 
                         group-hover:scale-105 transition-transform duration-500"
            />
          </Link>

          <Link
            to={cat.link}
            className="text-snapshop-link text-sm font-semibold hover:text-snapshop-orange"
          >
            See more
          </Link>
        </div>
      ))}
    </div>
  );
};

export default CategoryGrid;
