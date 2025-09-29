"use client";
import React from "react";
import { Badge, Container } from "react-bootstrap";
import Table from "@/components/Table/Table";
import Title from "@/components/PageTitle/Title";
import { PaymentAPI } from "@/axiosConfig";
import Image from "next/image";
import { NoImage } from "@/assets/images";

function Size() {
  const [paymentLogs, setPaymentLoga] = React.useState([]);
  const [pagination, setPagination] = React.useState(null);
  const [selectedPage, setSelectedPage] = React.useState(1);
  const [isLoading, setIsLoading] = React.useState(true);
  const [refetch, setRefetch] = React.useState(true);

  const getpaymentLogs = async (page) => {
    try {
      setIsLoading(true);
      const data = { page };
      const response = await PaymentAPI.getPaymentLogs(data);
      if (response && response.code === 200) {
        setPaymentLoga(response.data.items);
        setPagination(response.data.pagination);
        setIsLoading(false);
      }
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    getpaymentLogs(selectedPage);
  }, [selectedPage, refetch]);

  const columns = React.useMemo(
    () => [
      {
        Header: "Customer Name",
        accessor: "customer_id.name",
        disableSortBy: true,
      },
      {
        Header: "Customer Contact",
        accessor: "customer_id.contact_number",
        disableSortBy: true,
      },
        {
        Header: "Payment Reference",
        accessor: "reference",
        disableSortBy: true,
      },
      {
        Header: "Order #",
        accessor: "order_id.order_number",
        disableSortBy: true,
      },
      {
        Header: "Amount",
        accessor: "amount",
        disableSortBy: true,
      },
        {
          Header: "Status",
          accessor: "status",
          disableSortBy: true,
          Cell: ({ row }) => (
            <Badge bg={row?.original.status == "succeeded" ? "success" : "primary"}>
              <span className="text-capitalize">{row?.original.status}</span>
            </Badge>
          ),
        }
    ],
    []
  );

  const records = React.useMemo(() => paymentLogs || [], [paymentLogs]);

  return (
    <>
      <Container className="bg-white mt-3 table-container border-6">
        <Title
          title="Received Payments"
          description="All Received Payments for Orders"
        />
        <Table
          columns={columns}
          data={records}
          isLoading={isLoading}
          pagination={pagination}
          selectedPage={selectedPage}
          setSelectedPage={setSelectedPage}
        />
      </Container>
    </>
  );
}

export default Size;
