import React from "react";
import {
  MDBCard,
  MDBRow,
  MDBCol,
  MDBCardImage,
  MDBCardBody,
} from "mdb-react-ui-kit";
import { Link } from "react-router-dom";

const LatestBlog = ({ imageUrl, title, id }) => {
  return (
    <div>
      <Link
        to={`/blog/${id}`}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <MDBCard
          style={{ maxWidth: "300px", height: "80px", cursor: "pointer" }}
          className="mt-2"
        >
          <MDBRow className="g-0">
            <MDBCol md="3">
              <MDBCardImage
                src={imageUrl}
                alt={title}
                fluid
                className="rounded-circle"
                style={{ height: "80px", width: "80px", objectFit: "cover" }}
              />
            </MDBCol>
            <MDBCol md="9">
              <MDBCardBody className="py-2">
                <p
                  className="text-start latest-title mb-0"
                  style={{ fontSize: "18px", fontWeight: "500" }}
                >
                  {title}
                </p>
              </MDBCardBody>
            </MDBCol>
          </MDBRow>
        </MDBCard>
      </Link>
    </div>
  );
};

export default LatestBlog;
