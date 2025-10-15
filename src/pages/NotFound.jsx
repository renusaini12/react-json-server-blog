import React from "react";

const NotFound = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f9fafb",
      }}
    >
      <img src="/images/404.jpg" alt="Not Found" style={{ width: "600px" }} />
    </div>
  );
};

export default NotFound;
