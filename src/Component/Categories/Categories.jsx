import React, { use } from "react";
import { NavLink } from "react-router";

const categorypromise = fetch("/categories.json").then((res) => res.json());

const Categories = () => {
  const categorys = use(categorypromise);
  console.log(categorys);
  return (
    <div>
      <h1 className="font-bold"> All Categories ({categorys.length}) </h1>

      <div className="grid grid-cols-1 my-3 gap-3">
        {categorys.map((category) => (
          <NavLink
            className={
              "btn bg-base-100 border-none hover:bg-base-200 font-semibold text-accent "
            }
            key={category.id}
            to={`/category/${category.id}`}
          >
            {category.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Categories;
