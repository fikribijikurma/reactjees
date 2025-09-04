// src/components/TodoForm.js
import React, { useState } from "react";

const TodoForm = ({ onAddTodo }) => {
  const [newTask, setNewTask] = useState("");
  const [isHovered, setIsHovered] = useState(false);

  const handleInputChange = (e) => {
    setNewTask(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTask.trim()) {
      onAddTodo(newTask);
      setNewTask("");
    }
  };

  // --- Gaya CSS Baru (dalam bentuk objek JavaScript) ---
  const formContainerStyle = {
    marginBottom: "30px",
    padding: "30px",
    backgroundColor: "#f9fbfd",
    borderRadius: "15px",
    boxShadow: "5px 5px 15px rgba(0, 0, 0, 0.08), -5px -5px 15px #ffffff",
    transition: "box-shadow 0.3s ease",
  };

  const headingStyle = {
    fontSize: "1.5em",
    fontWeight: "600",
    color: "#5a7bd5",
    marginBottom: "20px",
    textAlign: "center",
  };

  const formStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  };

  const inputStyle = {
    padding: "12px 18px",
    borderRadius: "10px",
    border: "1px solid #d1d9e6",
    backgroundColor: "#eef1f6",
    boxSizing: "border-box",
    boxShadow: "inset 2px 2px 5px #babecc, inset -5px -5px 10px #ffffff",
    transition: "all 0.3s ease",
  };

  const buttonStyle = {
    padding: "12px 20px",
    backgroundColor: isHovered ? "#4a68c0" : "#5a7bd5", // Efek hover
    color: "#ffffff",
    border: "none",
    borderRadius: "10px",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "3px 3px 8px rgba(0, 0, 0, 0.1), -3px -3px 8px #ffffff",
    transition: "all 0.3s ease",
  };
  // ----------------------------------------------------

  return (
    <div style={formContainerStyle}>
      <h2 style={headingStyle}>Tambah Tugas Baru</h2>
      <form onSubmit={handleSubmit} style={formStyle}>
        <input
          type="text"
          name="task"
          placeholder="Tambahkan tugas baru..."
          value={newTask}
          onChange={handleInputChange}
          required
          style={inputStyle}
        />
        <button
          type="submit"
          style={buttonStyle}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          Tambah
        </button>
      </form>
    </div>
  );
};

export default TodoForm;