import React from "react";
import "./style.css";
import { Button } from "react-bootstrap";

function ThemeButton({ children, disabled, ...props }) {
  return (
    <Button
      disabled={disabled}
      {...props}
      className={`theme-button ${props.className}`}
    >
      {children}
    </Button>
  );
}

export default ThemeButton;
