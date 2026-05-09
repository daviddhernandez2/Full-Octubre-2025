import { useState, useRef, useEffect } from "react";
import "./TimerWithRef.css";

function TimerWithRef() {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef(null);

  const startTimer = () => {
    if (intervalRef.current !== null) return;

    intervalRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  };

  const stopTimer = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const resetTimer = () => {
    stopTimer();
    setSeconds(0);
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <div className="timer-card">
      <h3 className="timer-card__title">4. Temporizador estilo Apple Watch</h3>
      <p className="timer-card__subtitle">Minimal, limpio y centrado en el tiempo.</p>

      <div className="timer-watch">
        <div className="timer-watch__body">
          <div className="timer-watch__crown" />
          <div className="timer-watch__screen">
            <div className="timer-watch__ring">
              <span className="timer-watch__seconds">{seconds}</span>
              <span className="timer-watch__unit">sec</span>
            </div>
          </div>
        </div>
      </div>

      <div className="timer-controls">
        <button
          onClick={startTimer}
          className="timer-controls__button timer-controls__button--primary"
        >
          Start
        </button>
        <button
          onClick={stopTimer}
          className="timer-controls__button timer-controls__button--ghost"
        >
          Stop
        </button>
        <button
          onClick={resetTimer}
          className="timer-controls__button timer-controls__button--ghost"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default TimerWithRef;