import Image from "next/image";
import React, { useState } from "react";
import { Badge, Col, Row } from "react-bootstrap";
import ThemeButton from "@/components/Button/ThemeButton";
import "../styles/style.css";
import { NoImage } from "@/assets/images";
import { Format } from "@/helpers";
import Modal from "@/components/Modal/Modal";
import SizesPopup from "./SizesPopup";

function ProductCard({ card, key, data, }) {
  const [isSizeModelOpen, setSizeModelOpen] = useState(false);

  return (
    <Row className="mx-0 food-card d-flex mx-auto mb-3" key={key}>
      <Modal
        size="lg"
        show={isSizeModelOpen}
        onHide={() => {
          setSizeModelOpen(false);
        }}
        title={"Add Product"}
      >
        <SizesPopup
          data={card}
          onClose={() => setSizeModelOpen(false)}
          restaurantData={data}
        />
      </Modal>

      <Col
        md={3}
        xs={12}
        className="px-0 d-flex justify-content-start align-items-center border-1 h-100"
      >
        <Image
          src={
            card?.image
              ? `${process.env.NEXT_PUBLIC_FILES_BASE_URL}${card?.image}`
              : NoImage
          }
          alt="food-image"
          width={300}
          height={300}
          className="menu-card-image"
        />
      </Col>

      <Col md={8} className="mt-md-0 mt-3">
        <Row className="mx-0 d-flex flex-column">
          <Col className="d-flex justify-content-between flex-sm-row flex-column">
            <div className="d-flex flex-column">
              <p className="font-montserrat mb-0 food-title-ingrediant">
                {card?.is_active ? "Available" : "Not Available"}
              </p>

              <p className="food-price font-montserrat mb-2 text-primary">
                Category: {card?.category?.name || "N/A"}
              </p>
              <p className="font-montserrat mb-0 food-card-title">
                {card?.name}
              </p>
              <span className="food-title-ingrediant font-montserrat">
                Item Code : {card?.item_code}
              </span>
            </div>

            <div className="add-btn-container">
              <ThemeButton
                onClick={() => {
                  setSizeModelOpen(true);
                }}
              >
                Add to Cart
              </ThemeButton>
            </div>
          </Col>
        </Row>
      </Col>
    </Row>
  );
}

export default ProductCard;
