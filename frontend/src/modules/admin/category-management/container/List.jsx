"use client";
import React, { useState, useEffect } from "react";
import { Button, Col, Dropdown, Row, Badge, } from "react-bootstrap";
import { Pencil, Trash } from "react-bootstrap-icons";
import Table from "@/components/AdminTable/Table";
import "../styles/style.css";
import Header from "@/components/AdminHeader/Header";
import Modal from "@/components/AdminModel/Modal";
import Form from "../components/Form";
import { AdminAPI } from "@/axiosConfig";



function CategoryTable() {
  const [isModelOpen, setModelOpen] = React.useState(false);
  const [editingData, setEditingData] = React.useState(false);
  const [category, setCategory] = useState([])
  const [isLoading, setIsLoading] = React.useState(true)
  const [pagination, setPagination] = React.useState(null);
  const [selectedPage, setSelectedPage] = React.useState(1);
  const [refetch, setRefetch] = React.useState(true);



  const fetchCategory = async (page) => {

    try {
      setIsLoading(true)
      const data = { page }
      const response = await AdminAPI.handleUnusedCategories(data);
      setCategory(response.data.data || []);
      setPagination(response.data.pagination || null);
      

    } catch (error) {
      console.error("Failed to fetch category:", error);
    } finally {
      setIsLoading(false);
    }
  }

  React.useEffect(() => {
    fetchCategory(selectedPage);
  }, [selectedPage, refetch]);

  const Deletecategory = async (id) => {
    try {
       await AdminAPI.handleCategoryRemove(id);
       fetchCategory()
    } catch (error) {
      console.error("Delete category failed:", error);
    }
  };


  const columns = React.useMemo(
    () => [
      // {
      //   Header: "ID",
      //   accessor: "_id",
      //   disableSortBy: true,
      // },
      {
        Header: "Category Name",
        accessor: "name",
        disableSortBy: true,
        Cell: ({ row }) => (
          <div className="d-flex align-items-center">
            {row.original.name}
          </div>
        ),
      },

      {
        Header: "Status",
        accessor: "is_active",
        disableSortBy: true,
        Cell: ({ row }) => (
          <Badge bg={row?.original.is_active ? "success" : "primary"} className="m-1">
            {row?.original.is_active ? "Active" : "Inactive"}
          </Badge>
        ),
      },
      {
        Header: "Options",
        disableSortBy: true,
        accessor: "",
        Cell: ({ row }) => (
          <Row className="option-btn-main">
            <Col>
              <Button
                onClick={() => {
                  setEditingData(row.original);
                  setModelOpen(true);
                }}
                className="purple-table-btn mx-2"
              >
                <Pencil />
              </Button>
              <Button
                onClick={() => Deletecategory(row.original._id)}
                className="yellow-admin-btn mx-2"
              >
                <Trash />
              </Button>
            </Col>
          </Row>
        ),
      },
    ],
    []
  );

  const records = React.useMemo(() => category, [category]);

  return (
    <div className="mx-5">
      <Header
        title="Category Management"
        heading="List of Categories"
        showAddNewButton={true}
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
      <Modal
        size="lg"
        show={isModelOpen}
        onHide={() => {
          setModelOpen(false);
          setEditingData(null);
        }}
        title="Category Management"
      >
        <Form
          resource={editingData}
          onClose={() => {
            setModelOpen(false);
            setEditingData(null);
          }}
          onSubmit={() => {
            setModelOpen(false);
            setEditingData(null);
            setRefetch((pre) => !pre);
          }}
        />
      </Modal>
    </div>
  );
}

export default CategoryTable;



