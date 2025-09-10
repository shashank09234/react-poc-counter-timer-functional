# React POC – Functional Components (Hooks)

## 📌 Project Overview
This project demonstrates a React application built using **functional components** and **React hooks**.

### Features:
- ✅ Counter & Timer (with pause/resume functionality)  
- ✅ Posts Module (API fetch, search, pagination, refresh)  
- ✅ Users Module (API fetch, search, modal for details)  
- ✅ Theme Context (light/dark mode toggle)  

---

## ⚙️ Implementation Details

- **State Management:** `useState` & `useReducer`  
- **Lifecycle Handling:** `useEffect` for mount, update, and cleanup  
- **Context Consumption:** `useContext` for theme switching  
- **Refs:** `useRef` to focus search input  
- **Optimizations:** `useMemo` for filtered posts, `useCallback` for memoized event handlers  

---

## 🪝 Hooks Usage

| Hook        | Purpose & Usage |
|-------------|-----------------|
| `useState`  | Counter, timer, search input, page, loading, error |
| `useReducer`| Counter increment/decrement/reset logic |
| `useEffect` | API fetch, start/cleanup timer, input focus |
| `useContext`| Consume theme for light/dark mode |
| `useRef`    | Reference to search input for auto-focus |
| `useMemo`   | Memoize filtered posts to optimize rendering |
| `useCallback`| Memoize event handlers (search, refresh button) |

---

## 🔍 Observations

- Functional components are **concise** and **modular**.  
- Lifecycle is handled using a **single `useEffect` hook** instead of multiple methods.  
- Hooks allow **easy optimization** with `useMemo` and `useCallback`.  
- State and side effects are easier to reason about compared to class components.  

---

## 🚧 Challenges Faced

1. **Timer cleanup** → solved with `useEffect` cleanup function.  
2. **Search optimization** → solved with `useMemo` for filtered posts.  
3. **Event handler re-creation** → solved with `useCallback`.  

---

## ▶️ How to Run

```bash
# Install dependencies
npm install

# Start development server
npm start


#Folder Structure
src/
├── AppFunctional.js
├── Context/ThemeContext.js
├── Timer/CounterTimerFunctional.js
├── Post/PostsModule.js
├── Users/UsersModule.js
