import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import HomePage from "./pages/Home/HomePage.js";
import TodoPage from "./pages/Todo/TodoPage.js";
import LoginPage from "./pages/Login/LoginPage.js";
// Path yang benar sesuai struktur file Anda
import RegisterPage from "./pages/Register/RegisterPage.js"; 

// Components
import ProtectedRoute from "./components/ProtectedRoute.js";

import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        {/* Rute publik yang bisa diakses siapa saja */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* --- Rute yang Dilindungi --- */}
        {/* Gunakan ProtectedRoute untuk membungkus rute privat */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/todos" element={<TodoPage />} />
        </Route>
        
      </Routes>
    </Router>
  );
}

export default App;