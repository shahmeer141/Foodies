"use client";
import React from "react";
import { Button, Col, Row } from "react-bootstrap";
import { Plus } from "react-bootstrap-icons";

import "./Style.css";

function Header(props) {
  return (
    <>
      <div className="admin-main-container">
        <Row className=" ">
          <Col>
            <span className="admin-heading">{props.title}</span>
          </Col>
          <Col lg={12}>
            <div className="admin-user-list w-100 d-flex flex-flow-row justify-content-between">
              <p className="admin-table-heading">{props.heading}</p>

              <Row className="pe-1" >
                {props.showAddNewButton && (
                  <Col
                    style={{
                      textAlign: "right",
                      marginBottom: "10px",
                    }}
                  >
                    <Button
                      onClick={() => props.setModelOpen(true)}
                      variant="primary"
                      type="submit"
                      className="mt-2 add-button"
                    >
                      Add New
                      <Plus className="plus-icon" />
                    </Button>
                  </Col>
                )}
              </Row>
            </div>
          </Col>
        </Row>
      </div>
    </>
  );
}

export default Header;
