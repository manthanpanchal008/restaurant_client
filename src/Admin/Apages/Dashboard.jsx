import React from "react";
import Aheader from "../Acoman/Aheader";
import Aheros from "../Acoman/Aheros";

function Dashboard() {
  return (
    <div>
      <Aheader />
      <Aheros name="Dashboard" title="Dashboard" />

      <div className="container py-4">

        {/* 🔹 Stats Cards */}
        <div className="row g-4">

          <div className="col-md-3">
            <div className="card shadow-sm border-0 text-center p-3">
              <h6 className="text-muted">Total Items</h6>
              <h2 className="fw-bold text-primary">120</h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0 text-center p-3">
              <h6 className="text-muted">Orders</h6>
              <h2 className="fw-bold text-success">85</h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0 text-center p-3">
              <h6 className="text-muted">Revenue</h6>
              <h2 className="fw-bold text-warning">₹ 12,500</h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0 text-center p-3">
              <h6 className="text-muted">Users</h6>
              <h2 className="fw-bold text-danger">45</h2>
            </div>
          </div>

        </div>

        {/* 🔹 Quick Actions */}
        <div className="row mt-5">
          <div className="col-md-12">
            <div className="card shadow-sm border-0 p-4">
              <h5 className="mb-3">Quick Actions</h5>

              <div className="d-flex gap-3 flex-wrap">
                <button className="btn btn-primary">
                  ➕ Add Menu Item
                </button>

                <button className="btn btn-success">
                  📦 View Orders
                </button>

                <button className="btn btn-warning text-dark">
                  📊 Reports
                </button>

                <button className="btn btn-dark">
                  ⚙ Settings
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 🔹 Recent Activity */}
        <div className="row mt-5">
          <div className="col-md-12">
            <div className="card shadow-sm border-0 p-4">
              <h5 className="mb-3">Recent Activity</h5>

              <ul className="list-group">
                <li className="list-group-item">
                  🟢 New order placed
                </li>
                <li className="list-group-item">
                  🟡 Menu item updated
                </li>
                <li className="list-group-item">
                  🔵 New user registered
                </li>
              </ul>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;