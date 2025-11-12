import React from "react";

interface ToastProps {
  message: string;
  show: boolean;
  type?: "success" | "error";
}

const Toast: React.FC<ToastProps> = ({ message, show, type = "success" }) => {
  if (!show) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 20,
        right: 20,
        backgroundColor: type === "success" ? "#4CAF50" : "#F44336",
        color: "white",
        padding: "10px 16px",
        borderRadius: 6,
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      {message}
    </div>
  );
};

export default Toast;
