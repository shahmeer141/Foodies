"use client";
import React from "react";
import { Badge, Container } from "react-bootstrap";
import { Pencil, Trash } from "react-bootstrap-icons";
import Table from "@/components/Table/Table";
import Title from "@/components/PageTitle/Title";
import InsetButton from "@/components/Button/InsetButton";
import Modal from "@/components/Modal/Modal";
import { useQuery } from "@tanstack/react-query";
import "../styles/styles.css";
import Form from "../components/forms/Form";
import { Format } from "@/helpers";
import { FoodManagementAPI } from "@/axiosConfig";

function List({ menuData,filter }) {
  const [isModelOpen, setModelOpen] = React.useState(false);
  const [editingData, setEditingData] = React.useState(false);

  const [menuSizes, setMenuSizes] = React.useState([]);
  const [pagination, setPagination] = React.useState(null);
  const [selectedPage, setSelectedPage] = React.useState(1);
  const [isLoading, setIsLoading] = React.useState(true);
  const [refetch, setRefetch] = React.useState(true);
  

  const columns = React.useMemo(
    () => [
      // {
      //   Header: "Id",
      //   accessor: "_id",
      //   disableSortBy: true,
      // },
      {
        Header: "Size",
        accessor: "size.name",
        disableSortBy: true,
      },
      {
        Header: "Ingredients",
        accessor: "",
        disableSortBy: true,
        Cell: ({ row }) =>
          row.original.ingredients?.map((item, i) => (
            <Badge key={i} bg={"primary"} className="m-1">
              {item.name}
            </Badge>
          )),
      },
      {
        Header: "Purchase Price",
        accessor: "buying_cost",
        disableSortBy: true,
      },
      {
        Header: "Sale Price",
        accessor: "selling_price",
        disableSortBy: true,
      },
      {
        Header: "Quantity",
        accessor: "quantity",
        disableSortBy: true,
      },
      {
        Header: "Status",
        accessor: "is_active",
        disableSortBy: true,
        Cell: ({ row }) => (
          <Badge
            bg={row?.original.is_active ? "success" : "primary"}
            className="m-1"
          >
            {row?.original.is_active ? "Active" : "Inactive"}
          </Badge>
        ),
      },
      {
        Header: "Actions",
        disableSortBy: true,
        accessor: "",
        Cell: ({ row }) => (
          <div>
            <Pencil
              className="cursor-hover mx-1"
              onClick={() => {
                setEditingData(row.original);
                setModelOpen(true);
              }}
            />
            <Trash
              className="cursor-hover mx-1"
              onClick={() => handleDelete(row.original._id)}
            />
          </div>
        ),
      },
    ],
    []
  );

  const records = React.useMemo(() => menuSizes || [], [menuSizes]);

  const getMenuSizes = async (page) => {
    try {
      setIsLoading(true);
      const data = { page ,menu_id:filter.menu};
      const response = await FoodManagementAPI.handelGetMenuSizes(data);
      if (response && response.code === 200) {
        setMenuSizes(response.data.items);
        setPagination(response.data.pagination);
        setIsLoading(false);
      }
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    getMenuSizes(selectedPage);
  }, [selectedPage, refetch]);

  // delete

  const handleDelete = async (id) => {
    try {
      const response = await FoodManagementAPI.handelRemoveMenuSize(id);
      if (response && response.code === 200) {
        setRefetch((pre) => !pre);
      }
    } catch (error) {
      console.error("Error deleting ingredient category:", error);
    }
  };

  return (
    <Container className="bg-white mt-3 table-container border-6">
      <Title
        title="Menu Sizes"
        description="List of available menu sizes"
        Button={
          <div className="add-ingredient-btn px-3">
            <InsetButton
              className="py-2"
              onClick={() => {
                setModelOpen(true);
              }}
            >
              Add New
            </InsetButton>
          </div>
        }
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
          setEditingData(null);
          setModelOpen(false);
        }}
        title={editingData ? "Update Menu Size" : "Create Menu Size"}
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
          menuData={menuData}
        />
      </Modal>
    </Container>
  );
}

export default List;
