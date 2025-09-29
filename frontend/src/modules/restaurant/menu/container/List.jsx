"use client";
import React from "react";
import { Badge, Container } from "react-bootstrap";
import { Pencil, Trash } from "react-bootstrap-icons";
import Table from "@/components/Table/Table";
import Title from "@/components/PageTitle/Title";
import InsetButton from "@/components/Button/InsetButton";
import Modal from "@/components/Modal/Modal";
import Form from "../components/forms/Form";
import { NoImage } from "@/assets/images";
import Image from "next/image";
import Link from "next/link";
import "../styles/styles.css";
import { FoodManagementAPI } from "@/axiosConfig";

function List() {
  const [isModelOpen, setModelOpen] = React.useState(false);
  const [editingData, setEditingData] = React.useState(false);

  const columns = React.useMemo(
    () => [
      // {
      //   Header: "ID",
      //   accessor: "_id",
      //   disableSortBy: true,
      // },
      {
        Header: "Image",
        accessor: "image",
        disableSortBy: true,
        Cell: ({ value }) => (
          <Image
            src={
              value
                ? `${process.env.NEXT_PUBLIC_FILES_BASE_URL}${value}`
                : NoImage
            }
            alt="Product Image"
            width={50}
            height={50}
          />
        ),
      },
      {
        Header: "Name",
        accessor: "name",
        disableSortBy: true,
        Cell: ({ row }) => (
          <span className="font-montserrat">
            <Link
              href={`/restaurant/food/menus/${row.original._id}`}
              className="menu-item-link"
            >
              {row.original.name}
            </Link>
          </span>
        ),
      },
      {
        Header: "Category",
        accessor: "category.name",
        disableSortBy: true,
      },
      {
        Header: "Code",
        accessor: "item_code",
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

  const [data, setData] = React.useState([]);
  const [pagination, setPagination] = React.useState(null);
  const [selectedPage, setSelectedPage] = React.useState(1);
  const [isLoading, setIsLoading] = React.useState(true);
  const [refetch, setRefetch] = React.useState(true);

  const getMenus = async (page) => {
    try {
      setIsLoading(true);
      const data = { page };
      const response = await FoodManagementAPI.handelGetMenus(data);
      if (response && response.code === 200) {
        setData(response.data.items);
        setPagination(response.data.pagination);
        setIsLoading(false);
      }
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    getMenus(selectedPage);
  }, [selectedPage, refetch]);

  const records = React.useMemo(() => data || [], [data]);

  // delete

  const handleDelete = async (id) => {
    try {
      const response = await FoodManagementAPI.handelRemoveMenu(id);
      if (response && response.code === 200) {
        setRefetch((pre) => !pre);
      }
    } catch (error) {
      console.error("Error deleting ingredient category:", error);
    }
  };

  return (
    <>
      <Container className="bg-white mt-3 table-container border-6">
        <Title
          title="Menus"
          description="Manage and organize your restaurant menus"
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
          title="Create or Edit Menu"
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
      </Container>
    </>
  );
}

export default List;
