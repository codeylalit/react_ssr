import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import HelloSSR from "./HelloSSR";
import Login from "./Login";

export default function App({ message }) {
  return (
    <div>
      <nav style={{ padding: "10px", background: "#f3f3f3" }}>
        <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
        <Link to="/login">Login</Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <div style={{ textAlign: "center", marginTop: "50px" }}>
              <h1>Vite + React (SSR)</h1>
              <HelloSSR message={message} />
            </div>
          }
        />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}