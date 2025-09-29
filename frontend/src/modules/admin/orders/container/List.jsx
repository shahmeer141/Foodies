"use client";

import React, { useState } from "react";
import Table from "@/components/AdminTable/Table";
import Header from "@/components/AdminHeader/Header";
import {  normalDateConvertor } from "@/helpers";
import { AdminAPI } from "@/axiosConfig";


function List() {
  const [orders, setOrders] = useState([])
  const [isLoading, setIsLoading] = React.useState(true)
  const [pagination, setPagination] = React.useState(null);
  const [selectedPage, setSelectedPage] = React.useState(1);
  const [refetch, setRefetch] = React.useState(true);
  


  const fetchOrders = async (page) => {
    setIsLoading(true)
    const data = {page}
    try {
      const res = await AdminAPI.handleOrders(data)
      setOrders( res.data.data )
      setPagination(res.data.pagination || 0);

    } catch (error) {
      console.error("Failed to fetch customers:", error);
    } finally {
      setIsLoading(false);
    }
  }
  React.useEffect(() => {
    fetchOrders(selectedPage)
  }, [selectedPage, refetch]);

  const columns = React.useMemo(
    () => [
      {
        Header: "Customer Name",
        accessor: "customer_id.name",
        disableSortBy:true,
        Cell: ({ row }) => (
          <span>
            <span>{row.original.customer_id?.name || "Walking Customer"}</span>
          </span>
        ),
      },
      {
        Header: "Restaurant Name",
        accessor: "restaurant_id.name",
        disableSortBy:true,
      },
      {
        Header: "Customer E-mail",
        accessor: "customer_id.email",
        disableSortBy:true,
        Cell: ({ row }) => (
          <span style={{ textTransform: "lowercase" }}>
            {row.original.customer_id.email}
          </span>
        ),
      },
      {
        Header: "Order Price",
        accessor: "attributes.amount",
        disableSortBy:true,
        Cell: ({ row }) => (
          <span>
            {row.original?.amount}
          </span>
        ),
      },
      {
        Header: "Order ID",
        accessor: "_id",
        disableSortBy:true,
        Cell: ({ row }) => (
          <span style={{ textTransform: "lowercase" }}>
            {row.original._id}
          </span>
        ),
      },
      {
        Header: "Order Status",
        accessor:"status",
        disableSortBy:true,
      },
      {
        Header: "Creation Date",
        accessor: "attributes.createdAt",
        disableSortBy:true,
        Cell: ({ row }) => (
          <span>{normalDateConvertor(row.original.createdAt)}</span>
        ),
      },
    ],
    []
  );

  const records = React.useMemo(() => orders, [orders]);

  return (
    <div className="mx-5">
      <Header
        title="Orders History"
        heading="List Of Orders History"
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
