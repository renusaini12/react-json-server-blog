import React from "react";
import {
  MDBCard,
  MDBCardTitle,
  MDBCardText,
  MDBCardBody,
  MDBCardImage,
  MDBCol,
  MDBBtn,
  MDBIcon,
} from "mdb-react-ui-kit";
import { Link } from "react-router-dom";
import Badge from "./Badge";

const Blog = ({
  title,
  category,
  description,
  id,
  imageUrl,
  excerpt,
  handleDelete,
}) => {
  return (
    <MDBCol md="4">
      <MDBCard className="h-100 mt-2" style={{ maxWidth: "22rem" }}>
        <MDBCardImage
          src={imageUrl}
          alt={title}
          position="top"
          style={{ width: "100%", height: "180px", objectFit: "cover" }}
        />
        <MDBCardBody style={{ textAlign: "center" }}>
          <MDBCardTitle>{title}</MDBCardTitle>
          <MDBCardText>
            {excerpt(description)}
            <Link to={`/blog/${id}`}> Read More</Link>
          </MDBCardText>
          <Badge>{category}</Badge>
          <div className="d-flex justify-content-between align-items-center">
            <MDBBtn
              tag="a"
              color="none"
              onClick={() => handleDelete(id)}
              style={{ padding: 0 }}
            >
              <MDBIcon
                fas
                icon="trash"
                style={{ color: "#dd4b39" }}
                size="lg"
              />
            </MDBBtn>

            <Link to={`/editblog/${id}`}>
              <MDBIcon
                fas
                icon="edit"
                style={{ color: "#55acee", marginLeft: "10px" }}
                size="lg"
              />
            </Link>
          </div>
        </MDBCardBody>
      </MDBCard>
    </MDBCol>
  );
};

export default Blog;
