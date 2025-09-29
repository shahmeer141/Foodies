import React from "react";
import "./style.css";
import { Button } from "react-bootstrap";

function InsetButton({ children, disabled, ...props }) {
  return (
    <Button
      disabled={disabled}
      className={`inset-button rounded ${props.className}`}
      {...props}
    >
      {children}
    </Button>
  );
}

export default InsetButton;
