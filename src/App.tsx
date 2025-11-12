import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import "./App.css";

export default function App() {
  return (
    <div className="App">
      {/* Navbar stays the same on all pages */}
      <Navbar />

      {/* Home page contains your personal details */}
      <Home />
    </div>
  );
}
