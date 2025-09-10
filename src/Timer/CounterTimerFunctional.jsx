import React, {
  useState,
  useEffect,
  useReducer,
  useRef,
  useMemo,
  useCallback,
  useContext,
} from "react";
import { ThemeContext } from "../Context/ThemeContext"; 

// Reducer for counter
const counterReducer = (state, action) => {
  switch (action.type) {
    case "INCREMENT":
      return state + 1;
    case "DECREMENT":
      return state - 1;
    case "RESET":
      return 0;
    default:
      return state;
  }
};

const CounterTimerFunctional = () => {
  // useReducer for counter
  const [counter, dispatch] = useReducer(counterReducer, 0);

  // useState for timer
  const [timer, setTimer] = useState(0);

  // useState for pause/resume
  const [isRunning, setIsRunning] = useState(true);

  // useRef for interval ID (mutable reference that survives re-renders)
  const intervalRef = useRef(null);

  // useContext for theme
  const theme = useContext(ThemeContext);

  // useEffect for timer
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (isRunning) {
        setTimer((t) => t + 1);
      }
    }, 1000);

    return () => clearInterval(intervalRef.current); // cleanup
  }, [isRunning]);

  // useCallback for button handlers (memoized)
  const increment = useCallback(() => dispatch({ type: "INCREMENT" }), []);
  const decrement = useCallback(() => dispatch({ type: "DECREMENT" }), []);
  const reset = useCallback(() => dispatch({ type: "RESET" }), []);

  // useMemo for expensive calculation demo
  const doubleCounter = useMemo(() => {
    console.log("Computing doubleCounter...");
    return counter * 2;
  }, [counter]);

  return (
    <div
      style={{
        border: "2px solid teal",
        padding: "1rem",
        margin: "1rem",
        background: theme === "dark" ? "#333" : "#eee",
        color: theme === "dark" ? "#fff" : "#000",
      }}
    >
      <h2>Functional Component with Hooks</h2>
      <p>Counter: {counter}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>

      <p>Double Counter (useMemo): {doubleCounter}</p>

      <p>Timer: {timer} sec</p>
      <button onClick={() => setIsRunning((r) => !r)}>
        {isRunning ? "Pause" : "Resume"}
      </button>
    </div>
  );
};

export default CounterTimerFunctional;
