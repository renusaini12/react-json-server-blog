import React from "react";
import { MDBBadge } from "mdb-react-ui-kit";

const Badge = ({ children, styleInfo }) => {
  const colorKey = {
    Fashion: "primary",
    Travel: "success",
    Fitness: "danger",
    Food: "warning",
    Tech: "info",
    Sport: "dark",
  };
  return (
    <div>
      <h5 style={styleInfo}>
        <MDBBadge color={colorKey[children]}>{children}</MDBBadge>
      </h5>
    </div>
  );
};

export default Badge;
