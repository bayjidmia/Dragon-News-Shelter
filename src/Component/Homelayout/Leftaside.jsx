import React, { Suspense } from "react";
import Categories from "../Categories/Categories";

const Leftaside = () => {
  return (
    <div>
      <Suspense
        fallback={
          <span className="loading loading-spinner text-secondary"></span>
        }
      >
        <Categories></Categories>
      </Suspense>
    </div>
  );
};

export default Leftaside;
