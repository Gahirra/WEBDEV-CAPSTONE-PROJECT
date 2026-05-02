import { useState, useEffect } from "react";

function Timer({ addSession }) {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (running) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [running]);

  const start = () => setRunning(true);
  const stop = () => {
    setRunning(false);
    addSession(seconds);
    setSeconds(0);
  };

  const reset = () => {
    setRunning(false);
    setSeconds(0);
  };

  return (
    <div className="timer">
      <h2>
       {Math.floor(seconds / 60)}:
       {seconds % 60 < 10 ? "0" : ""}
       {seconds % 60}
       </h2>

      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default Timer;