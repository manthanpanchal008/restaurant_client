import React, { useState } from "react";
import Aheader from "../Acoman/Aheader";
import Aheros from "../Acoman/Aheros";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

import useFetch from "../hooks/useFetch";
import useMutation from "../hooks/useMutation";

import {
  getBlogs,
  getSingleBlog,
  deleteBlog,
  editBlog,
} from "../services/api";

function BlogManage() {
  const [singleId, setSingleId] = useState(null);

  const { data: blogs, loading, fetchData } = useFetch(getBlogs);

  const { data: singleBlog, loading: singleLoading } = useFetch(
    singleId ? getSingleBlog : null,
    singleId
  );

  const { mutate, loading: actionLoading } = useMutation();

  const [editData, setEditData] = useState({
    topic: "",
    desc: "",
    img: null,
  });

  // 🔹 DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this blog?")) return;

    try {
      await mutate(() => deleteBlog(id));
      fetchData();
      alert("Deleted 🗑");
    } catch (error) {
      console.log(error);
    }
  };

  // 🔹 EDIT CLICK
  const handleEditClick = (item) => {
    setSingleId(item._id);
    setEditData({
      topic: item.topic,
      desc: item.desc,
      img: null,
    });
  };

  // 🔹 CHANGE
  const handleChange = (e) => {
    if (e.target.name === "img") {
      setEditData({ ...editData, img: e.target.files[0] });
    } else {
      setEditData({ ...editData, [e.target.name]: e.target.value });
    }
  };

  // 🔹 UPDATE
  const handleUpdate = async () => {
    try {
      const formData = new FormData();
      formData.append("topic", editData.topic);
      formData.append("desc", editData.desc);

      if (editData.img) {
        formData.append("img", editData.img);
      }

      await mutate(() => editBlog(formData, singleId));

      fetchData();
      alert("Updated ✏");

      document.getElementById("closeEditModal").click();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <Aheader />
      <Aheros title="Blog Manage" name="Blog Manage" />

      <div className="container py-4">

        <table className="table text-center">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Image</th>
              <th>Topic</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4">
                  <Skeleton height={40} count={5} />
                </td>
              </tr>
            ) : blogs.length === 0 ? (
              <tr>
                <td colSpan="4">No Blogs Found</td>
              </tr>
            ) : (
              blogs.map((item, index) => (
                <tr key={item._id}>
                  <td>{index + 1}</td>

                  {/* Image */}
                  <td>
                    <img
                      src={item.img}
                      alt=""
                      style={{
                        width: "80px",
                        height: "60px",
                        objectFit: "cover",
                        borderRadius: "8px",
                      }}
                    />
                  </td>

                  {/* Topic */}
                  <td>{item.topic}</td>

                  {/* Actions */}
                  <td>
                    <button
                      className="btn btn-info btn-sm"
                      data-bs-toggle="modal"
                      data-bs-target="#viewModal"
                      onClick={() => setSingleId(item._id)}
                    >
                      View
                    </button>

                    <button
                      className="btn btn-success btn-sm mx-2"
                      data-bs-toggle="modal"
                      data-bs-target="#editModal"
                      onClick={() => handleEditClick(item)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(item._id)}
                      disabled={actionLoading}
                    >
                      {actionLoading ? "Deleting..." : "Delete"}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* 🔥 VIEW MODAL */}
        <div className="modal fade" id="viewModal">
          <div className="modal-dialog">
            <div className="modal-content p-3">

              {singleLoading ? (
                <Skeleton height={200} />
              ) : (
                <>
                  <img
                    src={singleBlog.img}
                    alt=""
                    style={{
                      width: "100%",
                      height: "200px",
                      objectFit: "cover",
                      borderRadius: "10px",
                    }}
                  />

                  <h4 className="mt-3">{singleBlog.topic}</h4>
                  <p>{singleBlog.desc}</p>
                </>
              )}

            </div>
          </div>
        </div>

        {/* 🔥 EDIT MODAL */}
        <div className="modal fade" id="editModal">
          <div className="modal-dialog">
            <div className="modal-content p-3">

              <div className="modal-header">
                <h5>Edit Blog</h5>
                <button
                  id="closeEditModal"
                  className="btn-close"
                  data-bs-dismiss="modal"
                ></button>
              </div>

              <input
                type="text"
                name="topic"
                value={editData.topic}
                onChange={handleChange}
                className="form-control mb-2"
                placeholder="Topic"
              />

              <textarea
                name="desc"
                value={editData.desc}
                onChange={handleChange}
                className="form-control mb-2"
                placeholder="Description"
              />

              <input
                type="file"
                name="img"
                onChange={handleChange}
                className="form-control mb-2"
              />

              <button
                className="btn btn-success"
                onClick={handleUpdate}
                disabled={actionLoading}
              >
                {actionLoading ? "Updating..." : "Update"}
              </button>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default BlogManage;