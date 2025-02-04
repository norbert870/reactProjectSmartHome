import React from "react";
import { useNavigate } from "react-router-dom";

const Logout = ({ setAuthenticated }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    window.location.reload();
  };
  return <button onClick={handleLogout}>Wyloguj</button>;
};

export default Logout;