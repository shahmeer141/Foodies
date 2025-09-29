import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";
import Input from "@/components/InputField/Input";
import { CalenderIcon } from "@/assets/images";
import Image from "next/image";

function Header({ onDataChange }) {
  const [inputType, setInputType] = useState("text");
  const [placeholder, setPlaceholder] = useState("Filter by date");

  const handleFocus = () => {
    setInputType("date");
    setPlaceholder("Filter by date");
  };

  const handleBlur = (event) => {
    if (!event.target.value) {
      setInputType("text");
      setPlaceholder("Filter by date");
    }
  };

  return (
    <Row className="mx-0 d-flex justify-content-between">
      <Col sm={6} xs={12}>
        <p className="font-montserrat history-title">Orders History</p>
      </Col>
      <Col sm={6} xs={12} className="d-flex justify-content-end">
        <div className="search-container">
          <Input
            type={inputType}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={(e) => onDataChange(e.target.value)}
            placeholder={placeholder}
            max={inputType === "date" ? new Date().toISOString().split("T")[0] : undefined}
          />
          {inputType === "date" && (
            <Image
              src={CalenderIcon}
              alt="Calendar Icon"
              className="order-history-calender-icon"
            />
          )}
        </div>
      </Col>
    </Row>
  );
}

export default Header;
