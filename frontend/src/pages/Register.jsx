import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!username || !password) {
      setError("Wszystkie pola muszą być wypełnione.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.status === 201) {
        alert("Rejestracja udana!");
        navigate("/login");
      } else {
        setError(data.message || "Coś poszło nie tak.");
      }
    } catch (error) {
      setError("Błąd połączenia z serwerem.");
      console.error(error);
    }
  };

  const navigateToLogin = () => {
    navigate("/login");
  };

  return (
    <div className="register">
      <h1>Rejestracja</h1>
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
      <button onClick={handleRegister}>Zarejestruj</button>

      <button onClick={navigateToLogin}>Zaloguj się</button>
    </div>
  );
};

export default Register;
