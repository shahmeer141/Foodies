import React from "react";
import { Col, Row, Spinner } from "react-bootstrap";
import Card from "./Card";
import "../styles/style.css"


function Restaurants({ restaurants, isLoading }) {
  return (
    <Row className="mx-0 d-flex flex-column px-0">
      {isLoading ? (
        <Col
          xs={12}
          className="d-flex justify-content-center align-items-center py-5"
        >
          <Spinner size="lg" animation="border" variant="primary" />
        </Col>
      ) : (
        <>
          <Col className="my-4 px-0">
            <span className="restaurants-count font-museo-bold">
              {restaurants.items?.length} Restaurants
            </span>
          </Col>
          <Col>
            <Row className="mx-0 d-flex flex-row justify-content-sm-start justify-content-center">
              {restaurants?.items?.length > 0 ? (
                restaurants.items.map((res, i) => (
                  <Card key={i} res={res} />
                ))
              ) : (
                <Col xs={12} className="d-flex justify-content-center align-items-center my-5">
                  <span className="not-found">
                    <i>Restaurants not Found.</i>
                  </span>
                </Col>
              )}
            </Row>
          </Col>
        </>
      )}
    </Row>
  );
}

export default Restaurants;
