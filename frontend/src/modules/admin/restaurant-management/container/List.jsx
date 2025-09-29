"use client";
import React, { useState } from "react";
import { Button, Col, Dropdown, Row } from "react-bootstrap";
import { Trash } from "react-bootstrap-icons";
import Table from "@/components/AdminTable/Table";
import "../styles/style.css";
import Header from "@/components/AdminHeader/Header";
import Modal from "@/components/AdminModel/Modal";
import { normalDateConvertor } from "@/helpers";
import Image from "next/image";
import { NoImage } from "@/assets/images";
import { AdminAPI } from "@/axiosConfig";


function List() {
  const [isModelOpen, setModelOpen] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true)
  const [restaurant, setRestaurant] = React.useState([])
  const [pagination, setPagination] = React.useState(null);
  const [selectedPage, setSelectedPage] = React.useState(1);
  const [refetch, setRefetch] = React.useState(true);


  const fetchRestaurant = async (page) => {
    setIsLoading(true)
    const data = {page}
    try {
      const response = await AdminAPI.handleAllRestaurants(data)
      setRestaurant(response.data)
      setPagination(response.data.pagination || 0);

    } catch (error) {
      console.error("Failed to fetch customers:", error);
    } finally {
      setIsLoading(false);
    }
  }

  React.useEffect(() => {
    fetchRestaurant(selectedPage);
  }, [selectedPage,refetch]);



  const handleStatusSelect = async (status, data) => {
    try {
      const payload = {
        attributes: {
          is_active: status === "Active"
        }
      };
      await AdminAPI.handleRestaurantStatus(data._id, payload);
      fetchRestaurant();
    } catch (error) {
      console.error("Failed to update restaurant status:", error);
    }
  };

  const DeleteUser = async (id) => {
    try {
      await AdminAPI.handleDeleteUser(id);
      fetchRestaurant();
    } catch (error) {
      console.error("Delete user failed:", error);
    }
  };


  const columns = React.useMemo(
    () => [

      {
        Header: "Restaurant Logo",
        accessor: "avatar",
        disableSortBy:true,
        Cell: ({ row }) => (
          <Image
            src={
              row.original.avatar ? `${process.env.NEXT_PUBLIC_FILES_BASE_URL}${row.original.avatar}` : NoImage
            }
            alt="restaurant-logo"
            width={50}
            height={50}
            style={{ borderRadius: "50%" }}
          />
        ),
      },
      {
        Header: "Restaurant Name",
        accessor: "name",
        disableSortBy:true,
      },
      {
        Header: "E-mail",
        accessor: "email",
        disableSortBy:true,
        Cell: ({ row }) => (
          <span style={{ textTransform: "lowercase" }}>
            {row.original.email}
          </span>
        ),
      },
      {
        Header: "contact number",
        accessor: "contact_number",
        disableSortBy:true,
      },
      {
        Header:"Location",
        accessor:"address",
        disableSortBy:true,
      },
      {
        Header: "Status",
        accessor: "is_active",
        disableSortBy:true,
        Cell: ({ row }) => (
          <Dropdown>
            <Dropdown.Toggle
              className={
                row.original.is_active ? "admin-dropdown-btn-active" : "admin-dropdown-btn-inactive"
              }
            >
              {row.original.is_active ? "Active" : "Inactive"}
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item
                onClick={() => {
                  handleStatusSelect("Active", row.original);
                }}
              >
                Active
              </Dropdown.Item>
              <Dropdown.Item
                onClick={() => handleStatusSelect("Inactive", row.original)}
              >
                InActive
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        ),
      },
      {
        Header: "Date",
        accessor: "created_at",
        disableSortBy:true,
        Cell: ({ row }) => (
          <span>{normalDateConvertor(row.original.createdAt)}</span>
        ),
      },
      {
        Header: "Option ",
        disableSortBy: true,
        accessor: "",
        Cell: ({ row }) => (
          <>
            <div>
              <Row className="option-btn-main">
                <Col>
                  <Button
                    onClick={() => DeleteUser(row.original._id)}
                    className="yellow-admin-btn mx-2"
                  >
                    <Trash />
                  </Button>
                </Col>
              </Row>
            </div>
          </>
        ),
      },
    ],


  );

  const records = React.useMemo(() => restaurant?.data || [], [restaurant?.data]);

  return (
    <div className="mx-5">
      <Header
        title="Restaurant Management"
        heading="List Of Restaurant"
        showActiveButton={false}
        showInActiveButton={false}
        setModelOpen={setModelOpen}
      />


      <Table
        columns={columns}
        data={records}
        isLoading={isLoading}
        pagination={pagination}
        selectedPage={selectedPage}
        setSelectedPage={setSelectedPage}
      />
    </div>
  );
}

export default List;
