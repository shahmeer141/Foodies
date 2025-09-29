import React, { useContext } from "react";
import { Col, Container, Row } from "react-bootstrap";
import SideBar from "../components/SideBar";
import "../styles/style.css";
import UserContext from "@/contexts/UserContext";
import FileInput from "@/components/ImageUploader";
import { NoImage } from "@/assets/images";
import { AuthAPI } from "@/axiosConfig";

function SideBarLayout({ children }) {
  const { userData, setUserFlag } = useContext(UserContext);

  const updateImage = async (e) => {
    if (e) {
      let data = {
        profile_image: e,
      };
      try {
        const response = await AuthAPI.handleUpdateProfileApi(data);
        if (response && response.code === 200) {
          setUserFlag((pre) => !pre);
        }
      } catch (error) {
        console.log(error);
      }
    }
  };
  return (
    <div className=" position-relative">
      <Container fluid>
        <Row className="mx-0 text-start mb-4 mt-3">
          <Col
            md={4}
            sm={5}
            lg={3}
            className="avatar-container d-flex justify-content-center justify-content-md-center justify-content-sm-center justify-content-lg-center "
          >
            <div className="position-relative  sidebar-avatar">
              <FileInput
                isRoundPreview={true}
                src={
                  userData?.avatar
                    ? `${process.env.NEXT_PUBLIC_FILES_BASE_URL}${userData?.avatar}`
                    : NoImage
                }
                onFileReady={(e) => updateImage(e)}
              />
            </div>
          </Col>
          <Col md={6} sm={6} lg={6} classsName="d-flex justify-content-center">
            <Row>
              <Col md={12} className="my-3">
                <p className="profile-heading my-0">{userData?.name}</p>
              </Col>
              <Col md={12}>
                <p className="profile-text">
                  {userData?.contact_number} | {userData?.email}
                </p>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
      <Container
        className="d-flex flex-column main-container align-items-center "
        fluid
      >
        <Row className="mx-0 restaurant-container">
          <Col
            lg={3}
            md={5}
            sm={5}
            xs={12}
            className="bg-secondary sidebar-container "
          >
            <SideBar />
          </Col>
          <Col
            lg={9}
            md={7}
            sm={7}
            xs={12}
            className="right-container bg-white"
          >
            {children}
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default SideBarLayout;
