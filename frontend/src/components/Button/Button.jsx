import React from "react";
import { Button as BootstrapButton, Spinner } from "react-bootstrap";

function Button({ text, isLoading, ...props }) {
  return (
    <BootstrapButton
      disabled={isLoading}
      className="inset-button rounded normal-bootstrap-btn"
      {...props}
    >
      {text} {isLoading && <Spinner size="sm" />}
    </BootstrapButton>
  );
}

export default Button;
