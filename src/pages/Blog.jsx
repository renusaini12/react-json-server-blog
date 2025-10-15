import React, { useEffect, useState } from "react";
import {
  MDBIcon,
  MDBContainer,
  MDBRow,
  MDBCol,
  MDBCard,
  MDBCardText,
  MDBCardTitle,
  MDBCardBody,
  MDBCardImage,
  MDBTypography,
  MDBBadge,
} from "mdb-react-ui-kit";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Blog = () => {
  const [blog, setBlog] = useState({});
  const [relatedPost, setRelatedPost] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      getSingleBlog();
    }
  }, [id]);

  const getSingleBlog = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/blogs/${id}`);

      if (response.status === 200) {
        setBlog(response.data);

        const relatedPostData = await axios.get(
          `http://localhost:5000/blogs?category=${response.data.category}&_start=0&_end=3`
        );

        if (relatedPostData.status === 200) {
          const filteredPosts = relatedPostData.data.filter(
            (item) => item.id !== response.data.id
          );
          setRelatedPost(filteredPosts);
        }
      } else {
        toast.error("Something went wrong");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch blog!");
    }
  };

  const excerpt = (str) => {
    if (str.length > 60) {
      str = str.substring(0, 60) + "...";
    }
    return str;
  };

  const styleInfo = {
    display: "inline",
    marginLeft: "5px",
    float: "right",
    marginTop: "7px",
  };

  const formattedDate =
    blog.date ||
    new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const colorKey = {
    Fashion: "primary",
    Travel: "success",
    Fitness: "danger",
    Food: "warning",
    Tech: "info",
    Sports: "dark",
  };

  return (
    <MDBContainer style={{ marginTop: "100px", border: "1px solid #d1ebe8" }}>
      <MDBRow>
        <MDBCol size="12">
          <MDBTypography tag="h2" className="text-center mb-3">
            {blog.title}
          </MDBTypography>
        </MDBCol>

        <MDBCol size="12">
          <MDBCard className="mb-3 shadow-3">
            <MDBCardImage
              src={blog.imageUrl}
              alt={blog.title}
              position="top"
              style={{ width: "100%", maxHeight: "600px" }}
            />
            <MDBCardBody>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div className="text-muted" style={{ fontSize: "15px" }}>
                  <MDBIcon far icon="calendar-alt" className="me-2" />
                  {formattedDate}
                </div>

                <span style={styleInfo}>
                  <Link to="/" style={{ textDecoration: "none" }}>
                    <MDBIcon fas icon="long-arrow-alt-left" size="lg" /> Go Back
                  </Link>
                </span>
              </div>

              <div className="text-center mb-3">
                <MDBBadge
                  color={colorKey[blog.category] || "secondary"}
                  className="px-3 py-2"
                >
                  {blog.category}
                </MDBBadge>
              </div>

              <MDBCardText className="text-center">
                {blog.description}
              </MDBCardText>

              {relatedPost.length > 0 && (
                <div className="related-posts my-4">
                  {relatedPost.length > 1 && <h1>Related Posts</h1>}
                  <MDBRow className="row-cols-1 row-cols-md-3 g-4">
                    {relatedPost.map((item) => (
                      <MDBCol key={item.id}>
                        <MDBCard>
                          <Link to={`/blog/${item.id}`}>
                            <MDBCardImage
                              src={item.imageUrl}
                              alt={item.title}
                              position="top"
                            />
                          </Link>
                          <MDBCardBody>
                            <MDBCardTitle>{item.title}</MDBCardTitle>
                            <MDBCardText>
                              {excerpt(item.description)}
                            </MDBCardText>
                          </MDBCardBody>
                        </MDBCard>
                      </MDBCol>
                    ))}
                  </MDBRow>
                </div>
              )}
            </MDBCardBody>
          </MDBCard>
        </MDBCol>
      </MDBRow>
    </MDBContainer>
  );
};

export default Blog;
