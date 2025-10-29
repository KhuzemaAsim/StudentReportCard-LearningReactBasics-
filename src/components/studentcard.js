import React from "react";

export default function StudentCard({ student }) {
  return (
    <div style={styles.card}>
      <h2 style={styles.title}>🎓 Student Report Card</h2>
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Age:</strong> {student.age}</p>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "#f8f9fa",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
    width: "300px",
    margin: "15px auto",
    textAlign: "left",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    color: "#007bff",
    textAlign: "center",
  }
};
