import React, { useEffect, useState } from "react";
import Aheader from "../Acoman/Aheader";
import Aheros from "../Acoman/Aheros";
import axios from "axios";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import useFetch from "../hooks/useFetch";
import { getMenu, getSignleMenu } from "../services/api";

function MenuManage() {
  const [singleId, setSingleId] = useState(null);
  const { loading, error, data: menu, fetchData } = useFetch(getMenu);
  const { data: singlemenu, loading: singleloading } = useFetch(singleId ? getSignleMenu : null,singleId);
  return (
    <div>
      <Aheader />
      <Aheros name="MenuManage" title="MenuManage" />
      <div className="container">
        <div className="wow bounceInUp" data-wow-delay="0.1s">
          <table className="table align-middle table-hover border">
            <thead className="table-primary text-center py-4">
              <tr>
                <th>#</th>
                <th>Item</th>
                <th>Category</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                 <tr>
                 <td colSpan="5" className="text-center py-4">
                   <Skeleton height={40} count={5} />
                 </td>
               </tr>
              ) : menu.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-4">
                    No menu items found
                  </td>
                </tr>
              ) : (
                menu.map((data, index) => (
                  <tr key={data._id} className="text-center">
                    {/* Index */}
                    <td>{index + 1}</td>

                    {/* Image + Name */}
                    <td>
                      <div className="d-flex align-items-center gap-3 ">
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
                        <span className="fw-semibold">{data.name}</span>
                      </div>
                    </td>

                    {/* Category */}
                    <td>
                      <span className="badge bg-info text-dark">
                        {data.category}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="fw-bold text-success">₹ {data.price}</td>

                    {/* Actions */}
                    <td>
                      <div className="d-flex gap-2 justify-content-center">
                        <button
                          className="btn btn-sm btn-outline-info"
                          data-bs-toggle="modal"
                          data-bs-target="#exampleModal"
                          onClick={() => setSingleId(data._id)}
                        >
                          View
                        </button>

                        <button className="btn btn-sm btn-outline-success">
                          Edit
                        </button>

                        <button className="btn btn-sm btn-outline-danger">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          {/* Modal */}
          <div
            className="modal fade"
            id="exampleModal"
            tabIndex={-1}
            aria-labelledby="exampleModalLabel"
            aria-hidden="true"
          >
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h1 className="modal-title fs-5">
                    {singleloading ? <Skeleton width={150} /> : singlemenu.name}
                  </h1>
                  <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="modal"
                  />
                </div>
                <div className="modal-body">
                  {singleloading ? (
                    <div>
                      <Skeleton height={200} />
                      <Skeleton height={30} className="mt-2" />
                      <Skeleton height={20} />
                      <Skeleton height={20} />
                      <Skeleton height={20} />
                      <Skeleton height={20} />
                    </div>
                  ) : (
                    <div className="card">
                      <img
                        src={singlemenu.img}
                        className="card-img-top"
                        alt=""
                      />
                      <div className="card-body">
                        <h5>{singlemenu.name}</h5>
                        <p>{singlemenu.desc}</p>
                      </div>
                      <ul className="list-group list-group-flush">
                        <li className="list-group-item">
                          Price : {singlemenu.price}
                        </li>
                        <li className="list-group-item">
                          Category : {singlemenu.category}
                        </li>
                        <li className="list-group-item">
                          Rating : {singlemenu.rating}
                        </li>
                        <li className="list-group-item">
                          Popular :{" "}
                          {singlemenu.isPopular ? "Popular" : "Not popular"}
                        </li>
                        <li className="list-group-item">
                          Type : {singlemenu.isVeg ? "VEG" : "NON VEG"}
                        </li>
                      </ul>
                    </div>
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
      </div>
    </div>
  );
}

export default MenuManage;
