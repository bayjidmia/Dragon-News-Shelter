import React from "react";
import Marquee from "react-fast-marquee";

const Latestnews = () => {
  return (
    <div className="flex items-center bg-base-200 p-3 gap-5">
      <p className="text-base-100 bg-secondary px-3 py-2">latest</p>

      <Marquee className="flex gap-3">
        <p className="font-bold">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci,
          laboriosam.
        </p>
        <p className="font-bold">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci,
          laboriosam.
        </p>
        <p className="font-bold">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci,
          laboriosam.
        </p>
      </Marquee>
    </div>
  );
};

export default Latestnews;
