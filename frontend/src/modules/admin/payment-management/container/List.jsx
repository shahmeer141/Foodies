"use client";
import React, { useState } from "react";
import Table from "@/components/AdminTable/Table";
// import "../styles/style.css";
import Header from "@/components/AdminHeader/Header";
import { AdminAPI } from "@/axiosConfig";
import { normalDateConvertor } from "@/helpers";


function List() {
  const [payment, setPayment] = useState([])
  const [isLoading, setIsLoading] = React.useState(true)
  const [pagination, setPagination] = React.useState(null);
  const [selectedPage, setSelectedPage] = React.useState(1);
  const [refetch, setRefetch] = React.useState(true);


  const fetchPayment = async (page) => {
    setIsLoading(true)
    const data = { page }
    try {
      const res = await AdminAPI.handlePayments(data)
      setPayment(res.data.data)
      setPagination(res.data?.pagination || 0);

    } catch (error) {
      console.error("Failed to fetch customers:", error);
    } finally {
      setIsLoading(false);
    }
  }
  React.useEffect(() => {
    fetchPayment(selectedPage);
  }, [selectedPage, refetch]);


  const columns = React.useMemo(
    () => [
      {
        Header: " Customer Name",
        accessor: "customer_id.name",
         disableSortBy: true,
        Cell: ({ row }) => <span>{row.original.customer_id?.name || "N\A"}</span>
      },
      {
        Header: "Restaurant Name",
        accessor: "restaurant_id.name",
         disableSortBy: true,
        Cell: ({ row }) => <span>{row.original.restaurant_id?.name || "N/A"}</span>

      },
      {
        Header: "payment method",
        accessor: "method",
         disableSortBy: true,
        Cell: ({ row }) => <span>{row.original.method || "N/A"}</span>,
      },
      {
        Header: "Amount",
        accessor: "amount",
         disableSortBy: true,
        Cell: ({ row }) => <span>Rs. {row.original.amount || 0}</span>,
      },
      {
        Header: "Payment status",
        accessor: "status",
         disableSortBy: true,
        Cell: ({ row }) => <span>{row.original.status}</span>
      },

      {
        Header: "Log Date",
        accessor: "createdAt",
         disableSortBy: true,
        Cell: ({ row }) => (
          <span>{normalDateConvertor(row.original.createdAt)}</span>
        ),
      },
    ],
    [],
  );

  const records = React.useMemo(() => payment,[payment]);

  return (
    <div className="mx-5">
      <Header
        title="Payment History"
        heading="List of Payment History"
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
