import React from "react";
import { NavLink } from "react-router";
import image from "../../assets/user.png";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center ">
      <div></div>
      <div className="nav flex gap-5 text-accent ">
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/about"}>About</NavLink>
        <NavLink to={"/carrer"}>Career</NavLink>
      </div>
      <div className="login-btn flex gap-5">
        <img src={image} alt="" />
        <NavLink to={"/auth/login"}>
          <button className="btn btn-primary px-10">Login</button>
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
