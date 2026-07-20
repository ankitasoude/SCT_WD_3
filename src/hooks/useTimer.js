import { useState, useEffect, useRef, useCallback } from 'react';

export const useTimer = (initialSeconds, autoStart = false, onComplete = null) => {
  const [time, setTime] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(autoStart);
  const intervalRef = useRef(null);

  const start = useCallback(() => {
    if (!isRunning && time > 0) {
      setIsRunning(true);
    }
  }, [isRunning, time]);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setTime(initialSeconds);
  }, [initialSeconds]);

  const set = useCallback((seconds) => {
    setTime(seconds);
  }, []);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => {
          const newTime = prev - 1;
          if (newTime <= 0) {
            setIsRunning(false);
            if (onComplete) onComplete();
            return 0;
          }
          return newTime;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, onComplete]);

  return { time, isRunning, start, pause, reset, set };
};