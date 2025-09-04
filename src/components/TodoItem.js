// src/components/TodoItem.js

import React, { useState } from "react";

const TodoItem = ({ todo, onToggleCompleted, onDeleteTodo, onUpdateTodo }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.task);

  // States untuk efek hover pada tombol
  const [isUpdateHovered, setIsUpdateHovered] = useState(false);
  const [isCompleteHovered, setIsCompleteHovered] = useState(false);
  const [isDeleteHovered, setIsDeleteHovered] = useState(false);
  const [isSaveHovered, setIsSaveHovered] = useState(false);
  const [isCancelHovered, setIsCancelHovered] = useState(false);

  const handleSave = () => {
    if (editText.trim()) {
      onUpdateTodo(todo.id, editText);
      setIsEditing(false);
    }
  };

  // --- Objek Gaya CSS ---
  const itemStyle = {
    marginBottom: "15px",
    padding: "20px",
    borderRadius: "12px",
    backgroundColor: "#eef1f6",
    boxShadow: "5px 5px 15px rgba(0, 0, 0, 0.08), -5px -5px 15px #ffffff",
    display: "flex",
    flexDirection: "column",
    transition: "all 0.3s ease",
  };

  const completedItemStyle = {
    ...itemStyle,
    backgroundColor: "#d1dbe5",
    color: "#aebecd",
  };

  const contentWrapperStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    width: "100%",
    gap: "10px",
  };

  const taskTextStyle = {
    margin: 0,
    fontSize: "1.1em",
    fontWeight: "500",
    color: todo.completed ? "#aebecd" : "#334e68",
    textDecoration: todo.completed ? "line-through" : "none",
    flexGrow: 1,
    wordBreak: "break-word",
  };

  const buttonGroupStyle = {
    display: "flex",
    flexDirection: "row", // PERUBAHAN: Kembali ke baris
    flexWrap: "wrap", // PERUBAHAN: Izinkan tombol menumpuk
    gap: "10px",
    marginTop: "10px",
    width: "100%",
    justifyContent: "flex-end", // PERUBAHAN: Ratakan tombol ke kanan
  };

  const baseButtonStyle = {
    padding: "8px 15px",
    borderRadius: "8px",
    border: "none",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "2px 2px 5px rgba(0, 0, 0, 0.1), -2px -2px 5px #ffffff",
    transition: "all 0.3s ease",
    flexShrink: 0, // Mencegah tombol menyusut
  };

  const updateButtonStyle = {
    ...baseButtonStyle,
    backgroundColor: isUpdateHovered ? "#4a68c0" : "#5a7bd5",
    color: "#ffffff",
  };

  const completeButtonStyle = {
    ...baseButtonStyle,
    backgroundColor: todo.completed
      ? isCompleteHovered
        ? "#e53e3e"
        : "#d1495b"
      : isCompleteHovered
      ? "#38a169"
      : "#48bb78",
    color: "#ffffff",
  };

  const deleteButtonStyle = {
    ...baseButtonStyle,
    backgroundColor: isDeleteHovered ? "#d1495b" : "#ef4444",
    color: "#ffffff",
  };

  const saveButtonStyle = {
    ...baseButtonStyle,
    backgroundColor: isSaveHovered ? "#38a169" : "#48bb78",
    color: "#ffffff",
  };

  const cancelButtonStyle = {
    ...baseButtonStyle,
    backgroundColor: isCancelHovered ? "#e53e3e" : "#ef4444",
    color: "#ffffff",
  };

  const editInputStyle = {
    ...taskTextStyle,
    padding: "8px",
    borderRadius: "8px",
    border: "1px solid #d1d9e6",
    backgroundColor: "#eef1f6",
    boxShadow: "inset 2px 2px 5px #babecc, inset -5px -5px 10px #ffffff",
    marginRight: "10px",
    width: "100%",
  };

  if (isEditing) {
    return (
      <li style={itemStyle}>
        <div style={contentWrapperStyle}>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            style={editInputStyle}
          />
        </div>
        <div style={buttonGroupStyle}>
          <button
            onClick={handleSave}
            onMouseEnter={() => setIsSaveHovered(true)}
            onMouseLeave={() => setIsSaveHovered(false)}
            style={saveButtonStyle}
          >
            Simpan
          </button>
          <button
            onClick={() => setIsEditing(false)}
            onMouseEnter={() => setIsCancelHovered(true)}
            onMouseLeave={() => setIsCancelHovered(false)}
            style={cancelButtonStyle}
          >
            Batal
          </button>
        </div>
      </li>
    );
  }

  return (
    <li style={todo.completed ? completedItemStyle : itemStyle}>
      <div style={contentWrapperStyle}>
        <h3 style={taskTextStyle}>{todo.task}</h3>
        <div style={buttonGroupStyle}>
          <button
            onClick={() => setIsEditing(true)}
            onMouseEnter={() => setIsUpdateHovered(true)}
            onMouseLeave={() => setIsUpdateHovered(false)}
            style={updateButtonStyle}
          >
            Update
          </button>
          <button
            onClick={() => onToggleCompleted(todo.id, todo.completed)}
            onMouseEnter={() => setIsCompleteHovered(true)}
            onMouseLeave={() => setIsCompleteHovered(false)}
            style={completeButtonStyle}
          >
            {todo.completed ? "Belum Selesai" : "Selesai"}
          </button>
          <button
            onClick={() => onDeleteTodo(todo.id)}
            onMouseEnter={() => setIsDeleteHovered(true)}
            onMouseLeave={() => setIsDeleteHovered(false)}
            style={deleteButtonStyle}
          >
            Hapus
          </button>
        </div>
      </div>
    </li>
  );
};

export default TodoItem;