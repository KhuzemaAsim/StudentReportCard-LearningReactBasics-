import React from "react";

export default function StudentDetails({ grades }) {
  return (
    <div style={styles.container}>
      <h3 style={styles.subtitle}>📚 Subject Grades</h3>
      <ul style={styles.list}>
        <li>Math: <strong>{grades.math}</strong></li>
        <li>Science: <strong>{grades.science}</strong></li>
        <li>English: <strong>{grades.english}</strong></li>
      </ul>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.05)",
    width: "300px",
    margin: "10px auto",
    fontFamily: "Arial, sans-serif",
  },
  subtitle: {
    color: "#28a745",
    textAlign: "center",
  },
  list: {
    listStyleType: "none",
    padding: 0,
    lineHeight: "1.8em",
  },
};
