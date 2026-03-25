import React, { useState } from "react";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    console.log(form);
  };

  return (
    <div className="container-fluid bg-light my-6 ">
      <div className="container">
        <div className="row g-5 align-items-center">

          {/* LEFT SIDE - REGISTER FORM */}
          <div className="col-lg-6 col-md-12">
            <div className=" p-5 rounded shadow">
              <small className="d-inline-block fw-bold text-dark text-uppercase bg-light border border-primary rounded-pill px-4 py-1 mb-3">
                Create Account
              </small>

              <h2 className="mb-4">
                Join <span className="text-primary">CaterServ</span>
              </h2>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">

                  <div className="col-md-6">
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Full Name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="text"
                      name="username"
                      className="form-control"
                      placeholder="Username"
                      value={form.username}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <input
                      type="email"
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
                      type="text"
                      name="phone"
                      className="form-control"
                      placeholder="Phone Number"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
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

                  <div className="col-md-6">
                    <input
                      type="password"
                      name="confirmPassword"
                      className="form-control"
                      placeholder="Confirm Password"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <button
                      type="submit"
                      className="btn btn-primary w-100 rounded-pill py-3"
                    >
                      Register
                    </button>
                  </div>

                </div>
              </form>
            </div>
          </div>

          {/* RIGHT SIDE - IMAGE (UNCHANGED) */}
          <div className="col-lg-6 col-md-12 text-center">
            <img
              src="img/hero.png"
              className="img-fluid rounded"
              alt="hero"
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Register;