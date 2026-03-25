import React, { useEffect, useState } from "react";
import Aheader from "../Acoman/Aheader";
import Aheros from "../Acoman/Aheros";
import axios from "axios";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function EventManage() {
  const [events, setevents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [single, setsingle] = useState({});
  const [singleLoading, setSingleLoading] = useState(false);

  useEffect(() => {
    fetchdata();
  }, []);

  const fetchdata = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        "https://returent-backend.onrender.com/api/events"
      );
      setevents(res.data.data);
    } catch (error) {
      console.log("api data not Found", error);
    } finally {
      setLoading(false);
    }
  };

  const singelproduct = async (id) => {
    try {
      setSingleLoading(true);
      const res = await axios.get(
        `https://returent-backend.onrender.com/api/events/${id}`
      );
      setsingle(res.data.data);
    } catch (error) {
      console.log("Api data not Found", error);
    } finally {
      setSingleLoading(false);
    }
  };

  return (
    <div>
      <Aheader />
      <Aheros title="Events Manage" name="Events Manage" />

      <div className="container py-4">

        {/* 🔹 Card Wrapper */}
        <div className="card shadow-sm border-0">
          <div className="card-body">

            <h4 className="mb-4">Events List</h4>

            <div className="table-responsive">
              <table className="table align-middle table-hover text-center">

                <thead className="table-dark">
                  <tr>
                    <th>#</th>
                    <th>Event</th>
                    <th>Category</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    Array(5)
                      .fill()
                      .map((_, i) => (
                        <tr key={i}>
                          <td><Skeleton /></td>
                          <td><Skeleton height={60} /></td>
                          <td><Skeleton /></td>
                          <td><Skeleton /></td>
                        </tr>
                      ))
                  ) : events.length === 0 ? (
                    <tr>
                      <td colSpan="4">No Events Found</td>
                    </tr>
                  ) : (
                    events.map((data, index) => (
                      <tr key={data._id}>

                        {/* Index */}
                        <td>{index + 1}</td>

                        {/* Image + Name */}
                        <td>
                          <div className="d-flex align-items-center gap-3 justify-content-center">
                            <img
                              src={data.img}
                              alt=""
                              style={{
                                width: "60px",
                                height: "60px",
                                objectFit: "cover",
                                borderRadius: "10px",
                              }}
                            />
                            <span className="fw-semibold">
                              Event {index + 1}
                            </span>
                          </div>
                        </td>

                        {/* Category */}
                        <td>
                          <span className="badge bg-info text-dark">
                            {data.category}
                          </span>
                        </td>

                        {/* Actions */}
                        <td>
                          <div className="d-flex gap-2 justify-content-center">

                            <button
                              className="btn btn-sm btn-outline-info"
                              data-bs-toggle="modal"
                              data-bs-target="#exampleModal"
                              onClick={() => singelproduct(data._id)}
                            >
                              👁 View
                            </button>

                            <button className="btn btn-sm btn-outline-success">
                              ✏ Edit
                            </button>

                            <button className="btn btn-sm btn-outline-danger">
                              🗑 Delete
                            </button>

                          </div>
                        </td>

                      </tr>
                    ))
                  )}
                </tbody>

              </table>
            </div>

          </div>
        </div>
      </div>

      {/* 🔥 Modal */}
      <div
        className="modal fade"
        id="exampleModal"
        tabIndex={-1}
      >
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">
                {singleLoading ? (
                  <Skeleton width={120} />
                ) : (
                  `Event ${single.category}`
                )}
              </h5>
              <button className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body text-center">
              {singleLoading ? (
                <Skeleton height={250} />
              ) : (
                <img
                  src={single.img}
                  alt=""
                  style={{
                    width: "100%",
                    height: "250px",
                    objectFit: "cover",
                    borderRadius: "10px",
                  }}
                />
              )}
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                Close
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default EventManage;