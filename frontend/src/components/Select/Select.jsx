import React from "react";
import { CaretDownFill } from "react-bootstrap-icons";
import "./style.css";

function Select({ children, variant = "red", ...props }) {
  const selectClass =
    variant === "red" ? "custom-select-red" : "custom-select-blue";

  return (
    <div className="select-wrapper">
      <select {...props} className={`${props.className} ${selectClass}`}>
        {children}
      </select>
      <CaretDownFill className="arrow-icon" />
    </div>
  );
}

export default Select;
