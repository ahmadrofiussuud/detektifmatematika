import { useState, useEffect, useRef } from 'react';

export const useGameTimer = (onTimeUp) => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);
  const callbackRef = useRef(onTimeUp);

  // Keep callback reference updated
  useEffect(() => {
    callbackRef.current = onTimeUp;
  }, [onTimeUp]);

  useEffect(() => {
    if (isRunning && seconds > 0) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            if (callbackRef.current) callbackRef.current();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, seconds]);

  const start = (initialSeconds) => {
    setSeconds(initialSeconds);
    setIsRunning(true);
  };

  const pause = () => {
    setIsRunning(false);
  };

  const resume = () => {
    if (seconds > 0) {
      setIsRunning(true);
    }
  };

  const reset = (initialSeconds) => {
    setSeconds(initialSeconds || 0);
    setIsRunning(false);
  };

  const stop = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  const formatTime = () => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return {
    seconds,
    isRunning,
    start,
    pause,
    resume,
    reset,
    stop,
    formattedTime: formatTime()
  };
};
