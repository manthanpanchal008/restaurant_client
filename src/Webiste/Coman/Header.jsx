import React from 'react'
import { NavLink } from 'react-router-dom'

function Header() {
    return (
        <div className="container-fluid fixed-top    nav-bar px-0">
            <div className="container">
                <nav className=" navbar navbar-light navbar-expand-lg py-3">

                    {/* LOGO */}
                    <NavLink to="/" className="navbar-brand m-0">
                        <h1 className="text-primary fw-bold mb-0 fs-4">
                            Cater<span className="text-dark">Serv</span>
                        </h1>
                    </NavLink>

                    {/* TOGGLER */}
                    <button
                        className="navbar-toggler py-2 px-3"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarCollapse"
                    >
                        <span className="fa fa-bars text-primary" />
                    </button>

                    {/* NAVBAR */}
                    <div className="collapse navbar-collapse" id="navbarCollapse">

                        {/* NAV LINKS */}
                        <div className="navbar-nav mx-auto text-center">

                            <NavLink to="/" className="nav-item nav-link">Home</NavLink>
                            <NavLink to="/about" className="nav-item nav-link">About</NavLink>
                            <NavLink to="/service" className="nav-item nav-link">Services</NavLink>
                            <NavLink to="/event" className="nav-item nav-link">Events</NavLink>
                            <NavLink to="/menu" className="nav-item nav-link">Menu</NavLink>

                            {/* DROPDOWN */}
                            <div className="nav-item dropdown">
                                <span
                                    className="nav-link dropdown-toggle"
                                    data-bs-toggle="dropdown"
                                    style={{ cursor: "pointer" }}
                                >
                                    Pages
                                </span>

                                <div className="dropdown-menu bg-light">
                                    <NavLink to="/book" className="dropdown-item">Booking</NavLink>
                                    <NavLink to="/blog" className="dropdown-item">Our Blog</NavLink>
                                    <NavLink to="/team" className="dropdown-item">Our Team</NavLink>
                                    <NavLink to="/test" className="dropdown-item">Testimonial</NavLink>
                                </div>
                            </div>

                            <NavLink to="/contact" className="nav-item nav-link">Contact</NavLink>

                            {/* ✅ MOBILE BUTTONS */}
                            <div className="d-lg-none mt-3 px-3">
                                <NavLink
                                    to="/register"
                                    className="btn btn-primary w-100 mb-2 rounded-pill"
                                >
                                    Register
                                </NavLink>

                                <NavLink
                                    to="/login"
                                    className="btn btn-outline-primary w-100 rounded-pill"
                                >
                                    Login
                                </NavLink>
                            </div>

                        </div>

                        {/* ✅ DESKTOP BUTTONS */}
                        <div className="d-none d-lg-flex gap-2">
                            <NavLink
                                to="/register"
                                className="btn btn-primary py-2 px-4 rounded-pill"
                            >
                                Register
                            </NavLink>

                            <NavLink
                                to="/login"
                                className="btn btn-outline-primary py-2 px-4 rounded-pill"
                            >
                                Login
                            </NavLink>
                        </div>

                    </div>
                </nav>
            </div>
        </div>
    )
}

export default Header   