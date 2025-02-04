import React, { useState, useEffect } from "react";
import './TemperatureControl.css';

const TemperatureControl = () => {
  const [currentTemperature, setCurrentTemperature] = useState(22);
  const [desiredTemperature, setDesiredTemperature] = useState(22);
  const [isAdjusting, setIsAdjusting] = useState(false);

  useEffect(() => {
    const fetchCurrentTemperature = () => {
      setCurrentTemperature(22);
    };

    fetchCurrentTemperature();

    const interval = setInterval(fetchCurrentTemperature, 5000);
    return () => clearInterval(interval);
  }, []);

  const increaseTemperature = () => {
    if (desiredTemperature < 30) {
      setDesiredTemperature(desiredTemperature + 1);
      setIsAdjusting(true);
    }
  };

  const decreaseTemperature = () => {
    if (desiredTemperature > 10) {
      setDesiredTemperature(desiredTemperature - 1);
      setIsAdjusting(true);
    }
  };

  const saveTemperature = () => {
    setIsAdjusting(false);
    alert(`Temperatura została ustawiona na ${desiredTemperature}°C`);
  };

  return (
    <div className="temperature-control">
      <h2>Kontrola temperatury</h2>
      <div className="temperature-display">
        <h3>Bieżąca temperatura</h3>
        <p>{currentTemperature}°C</p>
      </div>

      <div className="temperature-settings">
        <h3>Ustaw żądaną temperaturę</h3>
        <div className="controls">
          <button onClick={decreaseTemperature} disabled={isAdjusting}>-</button>
          <input
            type="number"
            value={desiredTemperature}
            onChange={(e) => setDesiredTemperature(Number(e.target.value))}
            disabled={isAdjusting}
          />
          <button onClick={increaseTemperature} disabled={isAdjusting}>+</button>
        </div>
        <button className="save-button" onClick={saveTemperature} disabled={isAdjusting}>
          Zapisz ustawienie
        </button>
      </div>
    </div>
  );
};

export default TemperatureControl;
