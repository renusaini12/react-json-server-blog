import React, { useEffect, useState } from "react";
import {
  MDBValidation,
  MDBValidationItem,
  MDBInput,
  MDBBtn,
  MDBTextArea,
} from "mdb-react-ui-kit";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

const initialState = {
  title: "",
  description: "",
  category: "",
  imageUrl: "",
};

const options = ["Travel", "Fashion", "Fitness", "Sports", "Food", "Tech"];

const AddEditBlog = () => {
  const [formValue, setFormValue] = useState(initialState);
  const [categoryErrMsg, setCategoryErrMsg] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const { title, description, category, imageUrl } = formValue;

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      setEditMode(true);
      getSingleBlog(id);
    } else {
      setEditMode(false);
      setFormValue({ ...initialState });
    }
  }, [id]);

  const getSingleBlog = async (id) => {
    try {
      const response = await axios.get(`http://localhost:5000/blogs/${id}`);
      if (response.status === 200) {
        setFormValue({ ...response.data });
      } else {
        toast.error("Something went wrong");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch blog details!");
    }
  };

  const getDate = () => {
    let today = new Date();
    let dd = String(today.getDate()).padStart(2, "0");
    let mm = String(today.getMonth() + 1).padStart(2, "0");
    let yyyy = today.getFullYear();
    return mm + "/" + dd + "/" + yyyy;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!category) {
      setCategoryErrMsg("Please select a category");
      return;
    }

    if (!title || !description || !category || (!imageUrl && !editMode)) {
      toast.error("Please fill all the fields and upload an image!");
      return;
    }

    const currentDate = getDate();
    const blogData = { ...formValue, date: currentDate };

    try {
      if (editMode) {
        const response = await axios.put(
          `http://localhost:5000/blogs/${id}`,
          blogData
        );
        if (response.status === 200) {
          toast.success("Blog updated successfully!");
          navigate("/");
        }
      } else {
        const response = await axios.post(
          "http://localhost:5000/blogs",
          blogData
        );
        if (response.status === 201 || response.status === 200) {
          toast.success("Blog submitted successfully!");
          setFormValue(initialState);
          navigate("/");
        }
      }
    } catch (error) {
      console.error("Error while submitting:", error);
      toast.error("Something went wrong while submitting!");
    }
  };

  const onInputChange = (e) => {
    let { name, value } = e.target;
    setFormValue({ ...formValue, [name]: value });
  };

  const onUploadImage = (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "jnecgtem");

    axios
      .post("https://api.cloudinary.com/v1_1/dofhvgboq/image/upload", formData)
      .then((resp) => {
        toast.info("Image uploaded successfully!");
        setFormValue({ ...formValue, imageUrl: resp.data.url });
      })
      .catch(() => {
        toast.error("Something went wrong while uploading image!");
      });
  };

  const onCategoryChange = (e) => {
    setCategoryErrMsg(null);
    setFormValue({ ...formValue, category: e.target.value });
  };

  return (
    <MDBValidation
      className="row g-3"
      style={{ marginTop: "100px" }}
      noValidate
      onSubmit={handleSubmit}
    >
      <p className="fs-2 fw-bold text-center">
        {editMode ? "Update Blog" : "Add Blog"}
      </p>

      <div
        style={{
          margin: "auto",
          padding: "15px",
          maxWidth: "400px",
          alignContent: "center",
        }}
      >
        {/* Title */}
        <MDBValidationItem feedback="Please provide a title" invalid>
          <MDBInput
            value={title}
            name="title"
            type="text"
            onChange={onInputChange}
            required
            label="Title"
          />
        </MDBValidationItem>

        <br />

        {/* Description */}
        <MDBValidationItem feedback="Please provide a description" invalid>
          <MDBTextArea
            value={description}
            name="description"
            onChange={onInputChange}
            required
            label="Description"
            rows={4}
          />
        </MDBValidationItem>

        <br />

        {/* Image */}
        {!editMode && (
          <>
            <MDBValidationItem feedback="Please upload an image" invalid>
              <MDBInput
                type="file"
                onChange={(e) => onUploadImage(e.target.files[0])}
                required
              />
            </MDBValidationItem>
            <br />
          </>
        )}

        {/* Category */}
        <select
          className="categoryDropdown form-select"
          onChange={onCategoryChange}
          value={category}
          required
        >
          <option value="">Please select category</option>
          {options.map((option, index) => (
            <option value={option} key={index}>
              {option}
            </option>
          ))}
        </select>

        {categoryErrMsg && (
          <div
            className="categoryErrorMsg"
            style={{ fontSize: "14px", color: "red" }}
          >
            {categoryErrMsg}
          </div>
        )}

        <br />

        <MDBBtn type="submit" style={{ marginRight: "10px" }}>
          {editMode ? "Update Blog" : "Add Blog"}
        </MDBBtn>
        <MDBBtn
          color="danger"
          style={{ marginRight: "10px" }}
          onClick={() => navigate("/")}
        >
          Go Back
        </MDBBtn>
      </div>
    </MDBValidation>
  );
};

export default AddEditBlog;
