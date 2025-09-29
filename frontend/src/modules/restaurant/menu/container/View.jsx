"use client";
import React, { useEffect } from "react";
import { Badge, Col, Row, Spinner } from "react-bootstrap";
import { ArrowLeftCircle, Pencil, Trash } from "react-bootstrap-icons";
import Modal from "@/components/Modal/Modal";
import Form from "../components/forms/Form";
import { NoImage } from "@/assets/images";
import Image from "next/image";
import Link from "next/link";
import "../styles/styles.css";
import { useParams, useRouter } from "next/navigation";
import MenuSizes from "../../menu-sizes/container/List";
import { FoodManagementAPI } from "@/axiosConfig";

function View() {
  const [isModelOpen, setModelOpen] = React.useState(false);
  const [editingData, setEditingData] = React.useState(false);
  const { menuId } = useParams();
  const router = useRouter();

  const [data, setData] = React.useState(null);
  const [isMenuDetailLoading, setIsMenuDetailLoading] = React.useState(true);
  const [refetch, setRefetch] = React.useState(false);

  const handleDelete = async () => {
    await FoodManagementAPI.handelRemoveMenu(menuId);
    router.replace("/restaurant/food/menus");
  };

  const handleGetMenuDetail = async (id) => {
    setIsMenuDetailLoading(true);
    try {
      const response = await FoodManagementAPI.handelGetMenuDetail(id);
      if (response && response.code === 200) {
        setData(response.data.item);
      }
    } catch (error) {
      console.error("Error fetching menu detail:", error);
    } finally {
      setIsMenuDetailLoading(false);
    }
  };

  useEffect(() => {
    if (menuId) {
      handleGetMenuDetail(menuId);
    }
  }, [menuId, refetch]);

  return (
    <div className="mt-2">
      <Link
        href={"/restaurant/food/menus"}
        className="menus-back-link font-montserrat"
      >
        <ArrowLeftCircle className="me-2" /> Menus
      </Link>
      <Row className="menu-detail-card">
        {isMenuDetailLoading ? (
          <Col
            xs={12}
            className="d-flex justify-content-center align-items-center"
          >
            <Spinner size="lg" variant="primary" />
          </Col>
        ) : (
          <>
            <Col
              sm={4}
              className="d-flex align-items-center position-relative menu-detail-file-container"
            >
              <Image
                src={
                  data?.image
                    ? `${process.env.NEXT_PUBLIC_FILES_BASE_URL}${data?.image}`
                    : NoImage
                }
                alt="menu-pic"
                fill={true}
              />
            </Col>
            <Col sm={8}>
              <Row>
                <Col xs={12} className="d-flex justify-content-end mt-2">
                  <Pencil
                    className="cursor-hover mx-1"
                    onClick={() => {
                      setEditingData(data);
                      setModelOpen(true);
                    }}
                  />
                  <Trash className="cursor-hover mx-1" onClick={handleDelete} />
                </Col>
                <Col xs={12}>
                  <Row className="mt-1">
                    <Col sm={4} xs={6}>
                      <span className="menu-detail-title font-montserrat">
                        Menu Name:
                      </span>
                    </Col>
                    <Col sm={4} xs={6}>
                      <span className="menu-detail-text font-montserrat">
                        {data?.name}
                      </span>
                    </Col>
                  </Row>
                  <Row className="mt-2">
                    <Col sm={4} xs={6}>
                      <span className="menu-detail-title font-montserrat">
                        Category:
                      </span>
                    </Col>
                    <Col sm={4} xs={6}>
                      <span className="menu-detail-text font-montserrat">
                        {data?.category?.name}
                      </span>
                    </Col>
                  </Row>
                  <Row className="mt-2">
                    <Col sm={4} xs={6}>
                      <span className="menu-detail-title font-montserrat">
                        Code:
                      </span>
                    </Col>
                    <Col sm={4} xs={6}>
                      <span className="menu-detail-text font-montserrat">
                        {data?.item_code}
                      </span>
                    </Col>
                  </Row>
                  <Row className="mt-2">
                    <Col sm={4} xs={6}>
                      <span className="menu-detail-title font-montserrat">
                        Status:
                      </span>
                    </Col>
                    <Col sm={4} xs={6}>
                      <Badge pill bg={data?.is_active ? "success" : "danger"}>
                        {data?.is_active ? "Active" : "Inactive"}
                      </Badge>
                    </Col>
                  </Row>
                </Col>
              </Row>
            </Col>
          </>
        )}
      </Row>

      <MenuSizes filter={{ menu: menuId }} menuData={data} />

      <Modal
        size="lg"
        show={isModelOpen}
        onHide={() => {
          setEditingData(null);
          setModelOpen(false);
        }}
        title="Edit Menu"
      >
        <Form
          resource={editingData}
          onClose={() => {
            setModelOpen(false);
            setEditingData(null);
          }}
          onSave={() => {
            setModelOpen(false);
            setEditingData(null);
            setRefetch((pre) => !pre);
          }}
        />
      </Modal>
    </div>
  );
}

export default View;
