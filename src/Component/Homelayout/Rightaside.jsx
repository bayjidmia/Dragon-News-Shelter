import React from "react";
import SocialLogin from "./SocialLogin";
import FindOus from "../FindOus/FindOus";
import Qzone from "../Qjone/Qzone";

const Rightaside = () => {
  return (
    <div className="space-y-7">
      <SocialLogin></SocialLogin>
      <FindOus></FindOus>
      <Qzone></Qzone>
    </div>
  );
};

export default Rightaside;
