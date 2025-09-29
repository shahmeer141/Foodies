
import React, { Fragment } from "react";
import {
  useTable,
  usePagination,
} from "react-table";
import NoDataFound from "../NoDataFound";
import Pagination from "./Pagination";
import Spinner from "react-bootstrap/Spinner";
import Table from "react-bootstrap/Table";

export default function Index({
  columns,
  data = [],
  paginate = true,
  noRecordMsg = "",
  setSelectedPage,
  manualPagination = true,
  isLoading = false,
  pagination,
}) {
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    page,
    prepareRow,
    canPreviousPage,
    canNextPage,
    pageOptions,
    pageCount,
    gotoPage,
    nextPage,
    previousPage,
    state: { pageIndex },
  } = useTable(
    {
      columns,
      data,
      pageSize: pagination?.limit ?? 10,
      manualPagination,
      autoResetExpanded: true,
      autoResetPage: false,
      ...(pagination && {
        pageCount: Math.ceil(pagination?.totalPages ?? 0 / pagination?.limit ?? 10),
      }),
    },
    usePagination
  );

  const handleChangePage = (e) => {
    setSelectedPage(e.number);
  };

  return (
    <>
      <div className="text-capitalize clearfix ">
        <Table
          className={"w-100 p-10"}
          bordered
          style={{ border: "2px solid #ebedf3" }}
          striped
          responsive
          hover
          {...getTableProps()}
        >
          <thead style={{ marginLeft: 10, border: "2px solid #ebedf3" }}>
            {headerGroups.map((headerGroup, idx) => (
              <tr
                style={{ padding: "10px !important" }}
                key={idx}
                className="datatable-row"
                {...headerGroup.getHeaderGroupProps()}
              >
                {headerGroup.headers.map((column) => (
                  <th
                    className="table-heading-wrapper"
                    {...column.getHeaderProps()}
                  >
                    <span className="w-100 table-cell text-nowrap font-montserrat">
                      {column.render("Header")}
                    </span>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody {...getTableBodyProps()}>
            {page.length > 0 && !isLoading ? (
              page.map((row, row_idx) => {
                prepareRow(row);
                return (
                  <Fragment key={row_idx}>
                    <tr {...row.getRowProps()} key={row_idx}>
                      {row.cells.map((cell, cellIndex) => (
                        <td
                          style={{ border: "2px solid #ebedf3" }}
                          key={cellIndex}
                          {...cell.getCellProps()}
                          className="font-montserrat"
                        >
                          {cell.render("Cell")}
                        </td>
                      ))}
                    </tr>
                  </Fragment>
                );
              })
            ) : isLoading ? (
              <tr>
                <td className="text-center" colSpan={columns.length}>
                  <div className="relative">
                    <Spinner
                      variant="primary"
                      animation="border"
                      className="text-blue app-blue"
                    />
                  </div>
                </td>
              </tr>
            ) : (
              <tr>
                <td
                  className="text-center p-0 bg-white"
                  colSpan={columns.length}
                >
                  <span className={"text-muted text-transform-none"}>
                    <NoDataFound header={noRecordMsg || "No Data Found"} />
                  </span>
                </td>
              </tr>
            )}
          </tbody>
        </Table>
        {paginate && (
          <Pagination
            canPreviousPage={canPreviousPage}
            canNextPage={canNextPage}
            pageOptions={pageOptions}
            pageCount={pageCount}
            totalRecords={pagination?.totalItems ?? 0}
            gotoPage={gotoPage}
            nextPage={nextPage}
            previousPage={previousPage}
            pageIndex={pageIndex}
            handlePageChange={handleChangePage}
            perPage={pagination?.limit ?? 10}
          />
        )}
      </div>
    </>
  );
}

