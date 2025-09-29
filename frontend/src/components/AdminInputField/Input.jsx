import React from "react";
import { Form } from "react-bootstrap";

import "./style.css";

function Input({ required, error, label, ...props }) {
  return (
    <Form.Group className="text-start" controlId="formBasicText">
      {label && (
        <Form.Label className="input-label my-0 font-montserrat">
          {label}
          {required && <span className="required">*</span>}
        </Form.Label>
      )}

      <input
        type={props.type}
        className={`form-control input-container ${props.className}`}
        {...props}
      />

      {error && <span className="field-error">{error}</span>}
    </Form.Group>
  );
}

export default Input;
