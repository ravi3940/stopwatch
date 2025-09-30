import React, { useState, useEffect } from "react";
import "./Stopwatch.css";

function Stopwatch() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (running) {
      timer = setInterval(() => setTime((t) => t + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [running]);

  const formatTime = (t) => {
    const hours = String(Math.floor(t / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((t % 3600) / 60)).padStart(2, "0");
    const seconds = String(t % 60).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  };

  return (
    <div className="stopwatch-container">
      <h1 className="stopwatch-time">{formatTime(time)}</h1>
      <div className="stopwatch-buttons">
        <button onClick={() => setRunning(true)}>Start</button>
        <button onClick={() => setRunning(false)}>Stop</button>
        <button onClick={() => { setRunning(false); setTime(0); }}>Reset</button>
      </div>
    </div>
  );
}

export default Stopwatch;
