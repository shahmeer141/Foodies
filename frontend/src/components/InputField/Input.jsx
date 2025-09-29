import React, { useState } from "react";
import { Form } from "react-bootstrap";
import { Eye, EyeSlash } from "react-bootstrap-icons";
import "./style.css";

function Input({ required, error, label, type, showToggle = true, ...props }) {
  const [showPassword, setShowPassword] = useState(false);

  const inputType = type === "password" && showToggle ? showPassword ? "text" : "password" : type;

  return (
    <Form.Group className="text-start" controlId="formBasicText">
      {label && (
        <Form.Label className="input-label my-0 font-montserrat">
          {label}
          {required && <span className="required">*</span>}
        </Form.Label>
      )}

      <div
        className={`input-wrapper ${type === "password" && showToggle ? "has-toggle" : ""}`}
      >
        <input
          type={inputType}
          className={`form-control input-container ${props.className}`}
          {...props}
        />
        {type === "password" && showToggle && (
          <span
            className="toggle-password"
          >
            {showPassword ? <EyeSlash onClick={() => setShowPassword(!showPassword)} />  : <Eye onClick={() => setShowPassword(!showPassword)} />}
          </span>
        )}
      </div>

      {error && <span className="field-error">{error}</span>}
    </Form.Group>
  );
}

export default Input;
