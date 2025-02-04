import React, { useState } from "react";
import "./LightingControl.css";

const LightingControl = () => {
  const [lightsStatus, setLightsStatus] = useState({
    livingRoom: false,
    kitchen: false,
    bedroom: false,
  });
  const [lightColor, setLightColor] = useState({
    livingRoom: "#ffffff",
    kitchen: "#ffffff",
    bedroom: "#ffffff",
  });

  const toggleLight = (room) => {
    setLightsStatus((prevStatus) => ({
      ...prevStatus,
      [room]: !prevStatus[room],
    }));
  };

  const changeColor = (room, color) => {
    setLightColor((prevColor) => ({
      ...prevColor,
      [room]: color,
    }));
  };

  return (
    <div className="lighting-control">
      <h2>Kontrola Oświetlenia</h2>

      <div className="room-control">
        {["kitchen", "bathroom", "Livingroom"].map((room) => (
          <div key={room} className="room">
            <h3>{room.charAt(0).toUpperCase() + room.slice(1)}</h3>

            <button onClick={() => toggleLight(room)}>
              {lightsStatus[room] ? "Wyłącz światło" : "Włącz światło"}
            </button>

            <div
              className="room-preview"
              style={{
                backgroundColor: lightColor[room],
                opacity: lightsStatus[room] ? 1 : 0.3,
                height: "50px",
                marginTop: "10px",
              }}
            >
              <p>Podgląd: {lightsStatus[room] ? "Światło włączone" : "Światło wyłączone"}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LightingControl;
