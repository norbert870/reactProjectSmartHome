import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Admin from "./pages/Admin";
import "./App.css";

function App() {
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setAuthenticated(true);
    }
  }, []);

  const handleGoHome = () => {
    navigate("/");
  };

  return (
    <Router>
      <div>
        <div className="header">
          <h1>Inteligentny Dom</h1>
        </div>
        <Routes>
          <Route
            path="/login"
            element={<Login setAuthenticated={setAuthenticated} />}
          />
          <Route path="/register" element={<Register />} />
          <Route
            path="/"
            element={authenticated ? <Home /> : <Login setAuthenticated={setAuthenticated} />}
          />
          <Route
            path="/admin"
            element={authenticated ? <Admin /> : <Login setAuthenticated={setAuthenticated} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
