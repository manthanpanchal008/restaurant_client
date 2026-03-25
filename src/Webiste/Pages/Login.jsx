import React, { useState } from "react";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <div className="container-fluid bg-light my-6 ">
      <div className="container">
        <div className="row g-5 align-items-center">

          {/* LEFT SIDE - IMAGE */}
          <div className="col-lg-6 col-md-12 text-center">
            <img
              src="img/hero.png"
              className="img-fluid rounded"
              alt="hero"
            />
          </div>

          {/* RIGHT SIDE - LOGIN FORM */}
          <div className="col-lg-6 col-md-12">
            <div className="p-5 rounded shadow">

              <small className="d-inline-block fw-bold text-dark text-uppercase bg-light border border-primary rounded-pill px-4 py-1 mb-3">
                Welcome Back
              </small>

              <h2 className="mb-4">
                Login to <span className="text-primary">CaterServ</span>
              </h2>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">

                  <div className="col-12">
                    <input
                      type="text"
                      name="email"
                      className="form-control"
                      placeholder="Email Address"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="Password"
                      value={form.password}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12 text-end">
                    <small className="text-primary" style={{ cursor: "pointer" }}>
                      Forgot Password?
                    </small>
                  </div>

                  <div className="col-12">
                    <button
                      type="submit"
                      className="btn btn-primary w-100 rounded-pill py-3"
                    >
                      Login
                    </button>
                  </div>

                </div>
              </form>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;