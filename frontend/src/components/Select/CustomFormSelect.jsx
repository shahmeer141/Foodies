import React from "react";
import "./style.css";
import { Form } from "react-bootstrap";

function CustomFormSelect({ children, label, error, required, ...props }) {
  return (
    <Form.Group className="text-start" controlId="formBasicText">
      {label && (
        <Form.Label className="input-label my-0 font-montserrat">
          {label}
          {required && <span className="required">*</span>}
        </Form.Label>
      )}
      <select {...props} className={`${props.className} custom-form-select`}>
        {children}
      </select>
      {error && <span className="field-error">{error}</span>}
    </Form.Group>
  );
}

export default CustomFormSelect;
