import React, { useState } from "react";
import Aheader from "../Acoman/Aheader";
import Aheros from "../Acoman/Aheros";
import useFetch from "../hooks/useFetch";
import useMutation from "../hooks/useMutation";
import {
  getTeam,
  deleteTeam,
  getSingleTeam,
} from "../services/api";

function TeamManage() {
  const [singleId, setSingleId] = useState(null);

  const { data: team, loading, fetchData } = useFetch(getTeam);
  const { data: single, loading: singleLoading } = useFetch(
    singleId ? getSingleTeam : null,
    singleId
  );

  const { mutate } = useMutation();

  const handleDelete = async (id) => {
    if (!window.confirm("Delete member?")) return;

    await mutate(() => deleteTeam(id));
    fetchData();
  };

  return (
    <div>
      <Aheader />
      <Aheros title="Team Manage" name="Team Manage" />

      <div className="container py-4">

        <table className="table text-center">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Profile</th>
              <th>Name</th>
              <th>Position</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {team?.map((item, index) => (
              <tr key={item._id}>
                <td>{index + 1}</td>

                <td>
                  <img
                    src={item.profile}
                    alt=""
                    style={{ width: 60, height: 60, borderRadius: "50%" }}
                  />
                </td>

                <td>{item.name}</td>
                <td>{item.position}</td>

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
                    className="btn btn-danger btn-sm ms-2"
                    onClick={() => handleDelete(item._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* VIEW MODAL */}
        <div className="modal fade" id="viewModal">
          <div className="modal-dialog">
            <div className="modal-content p-3 text-center">

              {singleLoading ? (
                <p>Loading...</p>
              ) : (
                <>
                  <img
                    src={single?.profile}
                    alt=""
                    style={{
                      width: 120,
                      height: 120,
                      borderRadius: "50%",
                    }}
                  />

                  <h4 className="mt-2">{single?.name}</h4>
                  <p>{single?.position}</p>

                  <div>
                    <a href={single?.socialmedia?.insta}>Insta</a> |{" "}
                    <a href={single?.socialmedia?.x}>X</a> |{" "}
                    <a href={single?.socialmedia?.facebook}>Facebook</a>
                  </div>
                </>
              )}

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default TeamManage;