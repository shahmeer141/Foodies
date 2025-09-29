import React, {  useRef, useState } from "react";

import { Col, Form, Row, Spinner } from "react-bootstrap";
import Image from "next/image";
import {
  LeftHeaderImage,
  RightHeaderImage,
} from "@/assets/images";
import InsetButton from "@/components/Button/InsetButton";
import { useRouter } from "next/navigation";
import "../styles/style.css";



function LandingHead() {
  
  const router = useRouter();
  
  const [isLoading, setLoading] = useState(false);

  const [searchValue,setSearchValue]=useState("")

  const handleSubmit = (e)=>{
    e.preventDefault();
    if(!searchValue) return
    setLoading(true)
    router.push(`/restaurants?query=${searchValue}`)

  }

  
  return (
    <div className="landing-head-container bg-secondary">
      <Row className="mx-0 landing-row d-flex justify-content-between">
        <Col md={2} className="left-header-img d-md-block d-none px-0">
          <Image src={LeftHeaderImage} alt="header" className="left-img" />
        </Col>
        <Col md={8}>
          <Row className="mx-0 d-flex flex-column justify-content-center text-center mt-md-5 mt-3">
            <Col className="mt-5">
              <p className="landing-heading mt-5">
                Choose , Order & Enjoy
              </p>
            </Col>
            <Col className="mt-4 ">
              <Row className="mx-0 landing-search-container">
                <Form
                  className="landing-form-wrapper"
                  onSubmit={handleSubmit}
                >
                  <Col
                    sm={7}
                    xs={6}
                    xl={8}
                    md={6}
                    lg={7}
                    xxl={8}
                    className="h-100 d-flex align-items-center px-0 position-relative"
                  >
                    <input
                      type="text"
                      name="search"
                      value={searchValue}
                      onChange={(e)=>setSearchValue(e.target.value)}
                      placeholder="Enter Restaurant Name or address"
                      className="landing-search-field font-montserrat"
                    />
                    
                  </Col>
                  <Col
                    md={6}
                    lg={5}
                    xxl={4}
                    xl={4}
                    sm={7}
                    xs={8}
                    className="h-100 px-0 d-flex align-items-center justify-content-center "
                  >
                    <div className="search-button-container">
                      <InsetButton
                        className="font-montserrat search-button h-100 w-100"
                        style={{
                          height: "100% !important",
                        }}
                        type="submit"
                      >
                        Search Restaurnat
                        {isLoading && (
                          <Spinner
                            size="sm"
                            animation="border"
                            className="ms-1"
                            variant="light"
                          />
                        )}
                      </InsetButton>
                    </div>
                  </Col>
                </Form>
              </Row>       
            </Col>
          </Row>
        </Col>
        <Col
          md={2}
          className="h-md-100 h-sm-50 h-xs-25 d-flex flex-column justify-content-end align-items-end position-relative px-0">
          <Image
            src={RightHeaderImage}
            alt="burger"
            className="landing-right-burger"
          />
        </Col>
      </Row>
    </div>
  );
}

export default LandingHead;
