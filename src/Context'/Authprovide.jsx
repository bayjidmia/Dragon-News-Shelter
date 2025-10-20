import React, { createContext, useState } from "react";

const AuthContext = createContext();

const Authprovide = ({ children }) => {
  const [user, setuser] = useState(null);

  const authData = {
    user,
    setuser,
  };

  return <AuthContext value={authData}>{children}</AuthContext>;
};

export default Authprovide;
