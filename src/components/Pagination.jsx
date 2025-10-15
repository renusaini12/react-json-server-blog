import React from "react";
import {
  MDBPagination,
  MDBPaginationItem,
  MDBPaginationLink,
  MDBBtn,
} from "mdb-react-ui-kit";

const Pagination = ({ currentPage, pageLimit, loadBlogData, totalBlog }) => {
  const totalPages = Math.ceil(totalBlog / pageLimit);

  const handlePrev = () => {
    if (currentPage > 0) {
      const start = (currentPage - 1) * pageLimit;
      const end = start + pageLimit;
      loadBlogData(start, end, -1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      const start = (currentPage + 1) * pageLimit;
      const end = start + pageLimit;
      loadBlogData(start, end, 1);
    }
  };

  // 🔹 Pagination UI
  return (
    <div className="d-flex justify-content-center mt-4">
      <MDBPagination className="mb-0">
        <MDBPaginationItem disabled={currentPage === 0}>
          <MDBPaginationLink href="#">
            <MDBBtn
              color="primary"
              rounded
              size="sm"
              onClick={handlePrev}
              disabled={currentPage === 0}
            >
              Prev
            </MDBBtn>
          </MDBPaginationLink>
        </MDBPaginationItem>

        <MDBPaginationItem>
          <MDBPaginationLink href="#">
            <span style={{ fontWeight: "bold", fontSize: "16px" }}>
              Page {currentPage + 1} of {totalPages}
            </span>
          </MDBPaginationLink>
        </MDBPaginationItem>

        <MDBPaginationItem disabled={currentPage === totalPages - 1}>
          <MDBPaginationLink href="#">
            <MDBBtn
              color="primary"
              rounded
              size="sm"
              onClick={handleNext}
              disabled={currentPage === totalPages - 1}
            >
              Next
            </MDBBtn>
          </MDBPaginationLink>
        </MDBPaginationItem>
      </MDBPagination>
    </div>
  );
};

export default Pagination;
