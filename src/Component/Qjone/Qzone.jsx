import React from "react";
import swim from "../../assets/swimming.png";
import clas from "../../assets/class.png";
import play from "../../assets/playground.png";

const Qzone = () => {
  return (
    <div className="bg-base-200">
      <h1 className="font-bold p-2 ">Q-Zone</h1>
      <div className="w-full">
        <img className="w-full p-2 " src={swim} alt="" />
        <img className="w-full p-2" src={clas} alt="" />
        <img className="w-full p-2" src={play} alt="" />
      </div>
    </div>
  );
};

export default Qzone;
