import ThemeButton from "@/components/Button/ThemeButton";
import "../styles/style.css"
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";
import { Col, Row } from "react-bootstrap";

function Card({ i, res }) {
  const router = useRouter();

  return (
    <Col lg={3} md={4} sm={6} xs={10} className="mb-5" key={i}>
      <Row className="mx-0 card-container d-flex flex-column mx-auto">
        <Col
          xs={12}
          className="px-0 position-relative profile-image-container"
          onClick={() => router.push(`/restaurants/detail/${res._id}`)}
        > 
          <Image
             src={
                res?.avatar
                  ? `${process.env.NEXT_PUBLIC_FILES_BASE_URL}${res.avatar}`
                  : "/no-image.png" 
              }
            alt="profile"
            className="restaurant-profile-image"
            width={300}
            height={200}
          />
        </Col>
        <Col className="mt-2 d-flex restaurant-text flex-column py-2"> 
          <ThemeButton
           onClick={() => router.push(`/restaurants/detail/${res._id}`)}>{res.name}</ThemeButton>
            <span className="restaurant-location font-montserrat mt-2">
            {res.address}
          </span>
        </Col>
        
      </Row>
    </Col>
  );
}

export default Card;
