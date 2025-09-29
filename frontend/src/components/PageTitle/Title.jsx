import React from "react";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import "./style.css";

export default function Title({ Button, description, title }) {
  return (
    <>
      <Row className="py-3">
        <Col>
          <div className="my-2 flex-wrap text-capitalize div-class">
            {title && (
              <div className="card-title">
                <h3 className="card-label font-montserrat">
                  <span>{title}</span>
                  {description && (
                    <span className="d-block text-muted pt-2 font-size-sm">
                      {description}
                    </span>
                  )}
                </h3>
              </div>
            )}

            {Button}
          </div>
        </Col>
      </Row>
    </>
  );
}
