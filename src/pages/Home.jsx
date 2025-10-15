import React, { useEffect, useState } from "react";
import axios from "axios";
import { MDBTypography, MDBContainer, MDBCol, MDBRow } from "mdb-react-ui-kit";
import { toast } from "react-toastify";
import Blog from "../components/Blog";
import Search from "../components/Search";
import Category from "../components/Category";
import LatestBlog from "../components/LatestBlog";
import Pagination from "../components/Pagination";

const Home = () => {
  const [data, setData] = useState([]);
  const [latestBlog, setLatestBlog] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [totalBlog, setTotalBlog] = useState(0);
  const [pageLimit] = useState(5);

  const options = ["Travel", "Fashion", "Fitness", "Sports", "Food", "Tech"];

  useEffect(() => {
    loadBlogsData(0, pageLimit, 0);
    fetchLatestBlog();
  }, []);

  //  Load Blogs with Pagination
  const loadBlogsData = async (start, end, increase) => {
    try {
      const totalResponse = await axios.get("http://localhost:5000/blogs");
      setTotalBlog(totalResponse.data.length);

      const response = await axios.get(
        `http://localhost:5000/blogs?_start=${start}&_end=${end}`
      );

      if (response.status === 200) {
        setData(response.data);
        setCurrentPage((prev) => prev + increase);
      } else {
        toast.error("Failed to load blogs");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error loading blogs!");
    }
  };

  //  Fetch Latest 4 Blogs
  const fetchLatestBlog = async () => {
    try {
      const totalBlog = await axios.get("http://localhost:5000/blogs");
      const start = totalBlog.data.length - 4;
      const end = totalBlog.data.length;
      const response = await axios.get(
        `http://localhost:5000/blogs?_start=${start}&_end=${end}`
      );
      if (response.status === 200) {
        setLatestBlog(response.data);
      } else {
        toast.error("Failed to fetch latest blogs");
      }
    } catch (error) {
      toast.error("Error fetching latest blogs!");
    }
  };

  //  Delete Blog
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      try {
        const response = await axios.delete(
          `http://localhost:5000/blogs/${id}`
        );
        if (response.status === 200) {
          toast.success("Blog Deleted Successfully");
          loadBlogsData(0, pageLimit, 0);
        }
      } catch (error) {
        toast.error("Error deleting blog!");
      }
    }
  };

  //  Short Description
  const excerpt = (str) => {
    if (str.length > 50) {
      str = str.substring(0, 50) + "...";
    }
    return str;
  };

  //  Search Input Change
  const onInputChange = (e) => {
    if (!e.target.value) {
      loadBlogsData(0, pageLimit, 0);
    }
    setSearchValue(e.target.value);
  };

  //  Search Blog
  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.get(
        `http://localhost:5000/blogs?q=${searchValue}`
      );
      if (response.status === 200) {
        setData(response.data);
      } else {
        toast.error("Something went wrong");
      }
    } catch (error) {
      toast.error("Error searching blogs!");
    }
  };

  // Category Filter
  const handleCategory = async (category) => {
    try {
      const response = await axios.get(
        `http://localhost:5000/blogs?category=${category}`
      );
      if (response.status === 200) {
        setData(response.data);
      } else {
        toast.error("Something went wrong");
      }
    } catch (error) {
      toast.error("Error filtering category!");
    }
  };

  return (
    <>
      {/*  Search Bar */}
      <Search
        searchValue={searchValue}
        onInputChange={onInputChange}
        handleSearch={handleSearch}
      />

      <MDBRow className="mt-3">
        {/* Left Section (Blogs) */}
        <MDBCol md="9">
          {data.length === 0 ? (
            <MDBTypography className="text-center mb-0" tag="h2">
              No Blog Found
            </MDBTypography>
          ) : (
            <MDBContainer>
              <MDBRow>
                {data.map((item, index) => (
                  <Blog
                    key={index}
                    {...item}
                    excerpt={excerpt}
                    handleDelete={handleDelete}
                  />
                ))}
              </MDBRow>
            </MDBContainer>
          )}
        </MDBCol>

        {/* Right Section (Latest + Category) */}
        <MDBCol md="3">
          <h4 className="text-start mb-3">Latest Posts</h4>
          {latestBlog &&
            latestBlog.map((item, index) => (
              <LatestBlog key={index} {...item} />
            ))}
          <Category options={options} handleCategory={handleCategory} />
        </MDBCol>
      </MDBRow>

      {/*  Pagination */}
      <Pagination
        currentPage={currentPage}
        pageLimit={pageLimit}
        loadBlogData={loadBlogsData}
        data={data}
        totalBlog={totalBlog}
      />
    </>
  );
};

export default Home;
