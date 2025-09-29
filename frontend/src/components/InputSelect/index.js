import React from "react";
import { Form } from "react-bootstrap";
import Select, { createFilter } from "react-select";
import "./style.css";


export default function InputSelect({
  options = [],
  label,
  required,
  error,
  ...props
}) {
  const customStyles = {
    control: (base) => ({
      ...base,
      backgroundColor: "transparent",
      border: "2px solid #a3a3a3",
      boxShadow: "none",
      paddingLeft: "0.6rem",
      paddingTop: "0.12rem",
      paddingBottom: "0.12rem",
      fontSize: "16px",
      borderRadius: "3px",
      color: "#2b2b2b",
      width: "100%",
      minHeight: "max-content",
      outline: "none",
      cursor: "pointer",
      "&:hover": {
        border: "2px solid #ef563f",
        outline: "none",
      },
      "&:focus": {
        border: "2px solid #ef563f",
        outline: "none",
        boxShadow: "0 0 0 1px #ef563f !important",
        color: "#ef563f",
      },
    }),
  };

  return (
    <>
      <Form.Group
        className="text-start react-select-container"
        controlId="formBasicText"
      >
        {label && (
          <Form.Label className="input-label my-0 font-montserrat">
            {label}
            {required && <span className="required">*</span>}
          </Form.Label>
        )}
        <Select
          filterOption={createFilter({ ignoreAccents: false })}
          classNamePrefix="react-select"
          options={options || []}
          components={{
            IndicatorSeparator: () => null,
            // ...(isComplex && !!options.length && { MenuList }), Need to be uncomment when have large number of list
          }}
          styles={customStyles}
          {...props}
        />
        <div className="field-error">{error}</div>
      </Form.Group>
    </>
  );
}
