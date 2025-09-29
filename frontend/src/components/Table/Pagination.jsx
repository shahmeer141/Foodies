import React from "react";
import Pagination from "react-bootstrap/Pagination";
import "./style.css";

function pageRange(page, pageCount) {
  let start = page + 1 - 2;
  let end = page + 1 + 2;

  if (end > pageCount) {
    start -= end - pageCount;
    end = pageCount;
  }

  if (start <= 0) {
    end += (start - 1) * -1;
    start = 1;
  }

  end = end > pageCount ? pageCount : end;

  return { start, end };
}

function range(start, stop, step = 1) {
  const a = [start - 1];
  let b = start - 1;
  while (b < stop - 1) {
    a.push((b += step || 1));
  }
  return a;
}

export default function Paginator({
  canPreviousPage,
  gotoPage,
  pageCount = 0,
  canNextPage,
  previousPage,
  nextPage,
  pageIndex,
  handlePageChange,
  perPage,
  totalRecords = 0,
}) {
  const { start, end } = pageRange(pageIndex, pageCount);
  const _range = range(start, end);

  const onPaginationChange = (index) => {
    handlePageChange({ number: index + 1, size: perPage });
  };

  return (
    <>
      <div className="flex align-items-center justify-content-between py-2">
        <div>
          <span className="total-records font-montserrat">
            Total Records: {totalRecords}
          </span>
        </div>
        <Pagination size={"sm"} className={"justify-content-end my-2"}>
          <Pagination.First
            onClick={() => {
              gotoPage(0);
              onPaginationChange(0);
            }}
            disabled={!canPreviousPage}
          />
          <Pagination.Prev
            onClick={() => {
              previousPage();
              onPaginationChange(pageIndex - 1);
            }}
            disabled={!canPreviousPage}
          />
          {_range.map((idx) => (
            <Pagination.Item
              key={idx}
              onClick={() => {
                gotoPage(idx);
                onPaginationChange(idx);
              }}
              active={pageIndex === idx}
            >
              {Number(idx) + 1}
            </Pagination.Item>
          ))}
          <Pagination.Next
            onClick={() => {
              nextPage();
              onPaginationChange(pageIndex + 1);
            }}
            disabled={!canNextPage}
          />
          <Pagination.Last
            onClick={() => {
              gotoPage(pageCount - 1);
              onPaginationChange(pageCount - 1);
            }}
            disabled={!canNextPage}
          />
        </Pagination>
      </div>
    </>
  );
}
