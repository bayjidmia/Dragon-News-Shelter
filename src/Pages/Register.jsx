import React from "react";
import { NavLink } from "react-router";

const Register = () => {
  const handleRegister = (e) => {
    e.preventDefault();
    console.log(e.target);
  };
  return (
    <div>
      <div className="flex justify-center items-center min-h-screen">
        <div className="card bg-base-100 w-full max-w-md shrink-0 shadow-2xl">
          <h1 className="font-bold text-xl  text-center mt-7">
            Login your account
          </h1>
          <form onSubmit={handleRegister} className="card-body">
            <fieldset className="fieldset  ">
              <label className="label">Your Name</label>
              <input
                name="name"
                type="text"
                className="input w-full "
                placeholder="Name"
              />

              <label className="label">Photo URL</label>
              <input
                name="url"
                type="text"
                className="input w-full "
                placeholder="url"
              />

              {/* email */}
              <label className="label">Email</label>
              <input
                name="email"
                type="email"
                className="input w-full "
                placeholder="Email"
              />

              {/* password */}
              <label className="label ">Password</label>
              <input
                name="password"
                type="password"
                className="input w-full "
                placeholder="Password"
              />
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button type="submit" className="btn btn-neutral mt-4">
                Login
              </button>
              <p className="font-semibold text-center mt-3">
                Already Have an account ?{" "}
                <NavLink className={"text-secondary"} to={"/auth/login"}>
                  Login
                </NavLink>
              </p>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
