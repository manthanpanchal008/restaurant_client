import React, { useEffect, useState } from "react";
import Aheader from "../Acoman/Aheader";
import Aheros from "../Acoman/Aheros";
import {
  getServices,
  getSingleService,
  deleteService,
  editService,
} from "../services/api";
import useMutation from "../hooks/useMutation";

function ServiceMange() {
  const [service, setservice] = useState([]);
  const [single, setSingle] = useState({});
  const [singleId, setSingleId] = useState(null);

  const [editData, setEditData] = useState({
    title: "",
    icon: "",
  });

  const { mutate, loading: actionLoading } = useMutation();

  useEffect(() => {
    fetchdata();
  }, []);

  const fetchdata = async () => {
    try {
      const res = await getServices();
      setservice(res.data.data);
    } catch (error) {
      console.log("Api data not Found", error);
    }
  };

  // 🔹 VIEW
  const handleView = async (id) => {
    try {
      const res = await getSingleService(id);
      setSingle(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  // 🔹 DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      await mutate(() => deleteService(id));
      fetchdata();
      alert("Deleted 🗑");
    } catch (error) {
      console.log(error);
    }
  };

  // 🔹 EDIT CLICK
  const handleEditClick = (item) => {
    setSingleId(item._id);
    setEditData({
      title: item.title,
      icon: item.icon,
    });
  };

  // 🔹 CHANGE
  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  // 🔹 UPDATE
  const handleUpdate = async () => {
    try {
      await mutate(() => editService(editData, singleId));
      fetchdata();
      alert("Updated ✏");

      document.getElementById("closeEditModal").click();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <Aheader />
      <Aheros title="Service Manage" name="Service Manage" />

      <div className="container">
        <div className="wow bounceInUp">
          <h1 className="text-center">Service Manage</h1>

          <table className="table">
            <thead>
              <tr className="table-dark text-center">
                <th>#id</th>
                <th>Title</th>
                <th>Icons</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {service.map((data) => (
                <tr key={data._id} className="text-center">
                  <td>{data._id}</td>
                  <td>{data.title}</td>
                  <td className={`${data.icon} fs-1`}></td>

                  <td>
                    {/* VIEW */}
                    <button
                      className="btn btn-info"
                      data-bs-toggle="modal"
                      data-bs-target="#viewModal"
                      onClick={() => handleView(data._id)}
                    >
                      View
                    </button>

                    {/* EDIT */}
                    <button
                      className="btn btn-success mx-2"
                      data-bs-toggle="modal"
                      data-bs-target="#editModal"
                      onClick={() => handleEditClick(data)}
                    >
                      Edit
                    </button>

                    {/* DELETE */}
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(data._id)}
                    >
                      {actionLoading ? "Deleting..." : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 🔥 VIEW MODAL */}
      <div className="modal fade" id="viewModal">
        <div className="modal-dialog">
          <div className="modal-content text-center p-3">
            <h4>{single.title}</h4>
            <i className={`${single.icon} fs-1`}></i>
          </div>
        </div>
      </div>

      {/* 🔥 EDIT MODAL */}
      <div className="modal fade" id="editModal">
        <div className="modal-dialog">
          <div className="modal-content p-3">

            <div className="modal-header">
              <h5>Edit Service</h5>
              <button
                id="closeEditModal"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <input
              type="text"
              name="title"
              value={editData.title}
              onChange={handleChange}
              className="form-control mb-2"
              placeholder="Title"
            />

            <input
              type="text"
              name="icon"
              value={editData.icon}
              onChange={handleChange}
              className="form-control mb-2"
              placeholder="Icon class"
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
  );
}

export default ServiceMange;