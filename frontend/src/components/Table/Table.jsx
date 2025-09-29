/* eslint-disable react/jsx-key */
import React, { useRef, Fragment } from "react";
import {
  useTable,
  useRowSelect,
  usePagination,
  useSortBy,
  useExpanded,
  useGlobalFilter,
} from "react-table";
import NoDataFound from "../NoDataFound";
import Pagination from "./Pagination";
import Spinner from "react-bootstrap/Spinner";
import Table from "react-bootstrap/Table";
import { SortAlphaDown, Funnel, SortAlphaDownAlt } from "react-bootstrap-icons";

const IndeterminateCheckbox = React.forwardRef(
  ({ indeterminate, ...rest }, ref) => {
    const defaultRef = React.useRef();
    const resolvedRef = ref || defaultRef;

    React.useEffect(() => {
      resolvedRef.current.indeterminate = indeterminate;
    }, [resolvedRef, indeterminate]);

    return (
      <>
        <input type="checkbox" ref={resolvedRef} {...rest} />
      </>
    );
  }
);

IndeterminateCheckbox.displayName = "IndeterminateCheckbox";

export default function Index({
  columns,
  onChangeSort,
  manualSortBy = true,
  data = [],
  onRowSelect,
  paginate = true,
  noRecordMsg = "",
  manualPagination = true,
  selection = false,
  hiddenColumns = [...(!selection ? ["selection"] : [])],
  isLoading = false,
  selectedPage,
  setSelectedPage,
  pagination,
}) {
  const sortByRef = useRef();
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    page,
    prepareRow,
    selectedFlatRows,
    canPreviousPage,
    canNextPage,
    pageOptions,
    pageCount,
    gotoPage,
    nextPage,
    previousPage,
    state: { pageIndex, sortBy },
  } = useTable(
    {
      columns,
      data,
      initialState: {
        hiddenColumns: [
          ...(!selection ? [...hiddenColumns, "selection"] : hiddenColumns),
        ],
        pageIndex: 0,
      },
      pageSize: pagination?.limit ?? 10,
      manualPagination,
      manualSortBy: manualSortBy,
      autoResetSortBy: false,
      autoResetExpanded: true,
      autoResetPage: false,
      ...(pagination && {
        pageCount: Math.ceil(pagination?.totalPages ?? 0 / pagination?.limit ?? 10),
      }),
    },
    useGlobalFilter,
    useSortBy,
    useExpanded,
    usePagination,
    useRowSelect,
    (hooks) => {
      hooks.visibleColumns.push((columns) => [
        {
          id: "selection",
          Header: ({ getToggleAllRowsSelectedProps }) => (
            <IndeterminateCheckbox {...getToggleAllRowsSelectedProps()} />
          ),
          Cell: ({ row }) => (
            <span>
              <IndeterminateCheckbox {...row.getToggleRowSelectedProps()} />
            </span>
          ),
        },
        ...columns,
      ]);
    }
  );

  React.useEffect(() => {
    if (sortByRef.current) {
      let obj = {};
      for (let key of sortBy) {
        obj = {
          sortBy: key.id,
          orderBy: key.desc ? "desc" : "asc",
        };
      }
      onChangeSort?.(obj);
    } else {
      sortByRef.current = true;
    }
  }, [sortBy]);

  const _rowSelect = () => {
    onRowSelect?.(() => selectedFlatRows);
  };

  React.useEffect(() => {
    if (selection) _rowSelect();
  }, [selectedFlatRows]);

    const handleChangePage = (e) => {
    setSelectedPage(e.number);
  };

  return (
    <>
      <div className="text-capitalize clearfix">
        <Table
          className={"w-100"}
          borderless
          striped
          responsive
          hover
          {...getTableProps()}
        >
          <thead>
            {headerGroups.map((headerGroup, idx) => (
              <tr
                key={idx}
                className="datatable-row"
                {...headerGroup.getHeaderGroupProps()}
              >
                {headerGroup.headers.map((column, i) => (
                  <th
                    className={`table-heading-wrapper ${
                      i == 0 && "curve-left-border"
                    } ${
                      i == headerGroup.headers.length - 1 &&
                      "curve-right-border"
                    }`}
                    key={i}
                    {...column.getHeaderProps(column.getSortByToggleProps())}
                  >
                    <span className="w-100 table-cell text-nowrap font-montserrat">
                      {column.render("Header")}
                      {!column.disableSortBy && (
                        <span>
                          {column.isSorted ? (
                            column.isSortedDesc ? (
                              <SortAlphaDownAlt />
                            ) : (
                              <SortAlphaDown />
                            )
                          ) : (
                            <Funnel />
                          )}
                        </span>
                      )}
                    </span>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody {...getTableBodyProps()} className="global-table-body">
            {page.length > 0 && !isLoading ? (
              page.map((row, row_idx) => {
                prepareRow(row);
                return (
                  <Fragment key={row_idx}>
                    <tr {...row.getRowProps()} key={row_idx}>
                      {row.cells.map((cell, cellIndex) => (
                        <td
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
