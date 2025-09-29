import React from "react";
import { Modal } from "react-bootstrap";
import "./style.css";

function Index({ size, show, onHide, title, children, ...props }) {
  return (
    <Modal size={size} show={show} onHide={onHide} {...props}>
      <Modal.Header closeButton>
        <Modal.Title className="font-montserrat modal-title">
          {title}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>{children}</Modal.Body>
      <Modal.Footer className="custom-modal-footer me-3"></Modal.Footer>
    </Modal>
  );
}

export default Index;
