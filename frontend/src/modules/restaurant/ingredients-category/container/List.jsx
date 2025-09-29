"use client";
import React from "react";
import { Badge, Container } from "react-bootstrap";
import { Pencil, Trash } from "react-bootstrap-icons";
import Table from "@/components/Table/Table";
import Title from "@/components/PageTitle/Title";
import InsetButton from "@/components/Button/InsetButton";
import Modal from "@/components/Modal/Modal";
import Form from "../components/forms/Form";
import { FoodManagementAPI } from "@/axiosConfig";

function List() {
  const [isModelOpen, setModelOpen] = React.useState(false);
  const [editingData, setEditingData] = React.useState(false);

  const [ingredientCategories, setIngredientCategories] = React.useState([]);
  const [pagination, setPagination] = React.useState(null);
  const [selectedPage, setSelectedPage] = React.useState(1);
  const [isLoading, setIsLoading] = React.useState(true);
  const [refetch, setRefetch] = React.useState(true);

  const getIngredientCategoruies = async (page) => {
    try {
      setIsLoading(true);
      const data = { page };
      const response = await FoodManagementAPI.handelGetIngredientCategories(data);
      if (response && response.code === 200) {
        setIngredientCategories(response.data.items);
        setPagination(response.data.pagination);
        setIsLoading(false);
      }
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    getIngredientCategoruies(selectedPage);
  }, [selectedPage, refetch]);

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

  const records = React.useMemo(
    () => ingredientCategories || [],
    [ingredientCategories]
  );

  // delete 

  const handleDelete = async (id) => {
    try {
      const response = await FoodManagementAPI.handelRemoveCategory(id);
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
          title="Ingredient Categories"
          description="Manage the categories for ingredients used in your menu."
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
          title="Create or Edit Ingredient Category"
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
