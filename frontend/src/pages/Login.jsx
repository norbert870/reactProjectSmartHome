import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = ({ setAuthenticated }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!username || !password) {
      setError("Wszystkie pola muszą być wypełnione.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.status === 200) {
        localStorage.setItem("token", data.token);

        localStorage.setItem("userId", data.userId);

        setAuthenticated(true);

        alert("Zalogowano pomyślnie!");
        navigate("/");
      } else {
        setError(data.message || "Coś poszło nie tak.");
      }
    } catch (error) {
      setError("Błąd połączenia z serwerem.");
      console.error(error);
    }
  };

  const navigateToRegister = () => {
    navigate("/register");
  };

  return (
    <div className="login">
      <h1>Logowanie</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div>
        <label>Username:</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>
      <div>
        <label>Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button onClick={handleLogin}>Zaloguj</button>
      <button onClick={navigateToRegister}>Zarejestruj się</button>
    </div>
  );
};

export default Login;
