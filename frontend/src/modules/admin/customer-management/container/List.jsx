/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import React, { useState } from "react";
import { Button, Col, Dropdown, Row } from "react-bootstrap";
import {  Trash } from "react-bootstrap-icons";
import Table from "@/components/AdminTable/Table";
import "../styles/style.css";
import Header from "@/components/AdminHeader/Header";
import { normalDateConvertor } from "@/helpers";
import { AdminAPI } from "@/axiosConfig";

function List() {
  const [pagination, setPagination] = React.useState(null);
  const [selectedPage, setSelectedPage] = React.useState(1);
  const [customer, setCustomer] = React.useState([])
  const [refetch, setRefetch] = React.useState(true);
  const [isLoading, setIsLoading] = React.useState(true)


  const fetchCustomer = async (page) => {
    setIsLoading(true)
    const data = {page}
    try {
      const res = await AdminAPI.handleAllCustomers(data)
      setCustomer( res.data )
      setPagination(res.data.pagination || 0)
    } catch (error) {
      console.error("Failed to fetch customers:", error);
    } finally {
      setIsLoading(false);
    }
  }
  React.useEffect(() => {
    fetchCustomer(selectedPage);
  }, [selectedPage, refetch]);


  

  const DeleteUser = async (id) => {
    try {
      await AdminAPI.handleDeleteUser(id);
      fetchCustomer();
    } catch (error) {
      console.error("Delete user failed:", error);
    }
  };



  const columns = React.useMemo(
    () => [
      {
        Header: "Full Name",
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
        Header: "Contact Number",
        accessor: "contact_number",
        disableSortBy:true,
      },
      {
        Header: "Signup Date",
        accessor: "createdAt",
        disableSortBy:true,
        Cell: ({ row }) => (
          <span>{normalDateConvertor(row.original.createdAt)}</span>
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
                onClick={() => DeleteUser(row.original._id)}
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

  const records = React.useMemo(() => customer?.data || [], [customer?.data]);
  

  return (
    <div className="mx-5">
      <Header
        title="Customer Management"
        heading="List Of Customers"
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
