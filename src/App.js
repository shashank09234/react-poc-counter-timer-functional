import React, { useState } from "react";
import { ThemeContext } from "./Context/ThemeContext";
import CounterTimerFunctional from "./Timer/CounterTimerFunctional";
import PostsModule from "./Post/PostsModule";
import UsersModule from "./Users/UsersModule";

function App() {
  const [theme, setTheme] = useState("light");
  const [activeModule, setActiveModule] = useState("counter"); // Track selected module

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={theme}>
      <div
        style={{
          padding: "1rem",
          background: theme === "dark" ? "#222" : "#fafafa",
          color: theme === "dark" ? "#fff" : "#000",
          minHeight: "100vh",
        }}
      >
        {/* Topbar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1rem",
          }}
        >
          <div>
            <button
              onClick={() => setActiveModule("counter")}
              style={{
                marginRight: "10px",
                padding: "0.5rem 1rem",
                cursor: "pointer",
              }}
            >
              Counter
            </button>
            <button
              onClick={() => setActiveModule("posts")}
              style={{
                marginRight: "10px",
                padding: "0.5rem 1rem",
                cursor: "pointer",
              }}
            >
              Posts
            </button>
            <button
              onClick={() => setActiveModule("users")}
              style={{
                marginRight: "10px",
                padding: "0.5rem 1rem",
                cursor: "pointer",
              }}
            >
              Users
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            style={{
              padding: "0.5rem 1rem",
              cursor: "pointer",
            }}
          >
            Toggle Theme (Current: {theme})
          </button>
        </div>

        {/* Dynamic Module Rendering */}
        {activeModule === "counter" && <CounterTimerFunctional />}
        {activeModule === "posts" && <PostsModule />}
        {activeModule === "users" && <UsersModule />}
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
