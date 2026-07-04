import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { FiSearch, FiUser, FiShoppingBag } from "react-icons/fi";

const Header = () => {
  return (
    <>
      {/* Announcement Bar */}
      <div
        className="bg-light text-center py-2 small"
        style={{
          letterSpacing: "1px",
          fontSize: "12px",
          backgroundColor: "#f4f1ea",
        }}
      >
        FREE SHIPPING ON US ORDERS $49+
      </div>

      {/* Main Navigation */}
      <Navbar bg="white" expand="lg" className="py-3 sticky-top border-bottom">
        <Container>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link
                href="#shop"
                className="text-uppercase fw-semibold px-3 text-dark"
              >
                Shop
              </Nav.Link>
              <Nav.Link
                href="#about"
                className="text-uppercase fw-semibold px-3 text-dark"
              >
                Our Story
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>

          <Navbar.Brand
            href="/"
            className="fw-bold fs-3 mx-auto"
            style={{ letterSpacing: "2px", color: "#4a4a4a" }}
          >
            mushie
          </Navbar.Brand>

          <div className="d-flex align-items-center gap-3">
            <FiSearch size={20} className="cursor-pointer" />
            <FiUser size={20} className="cursor-pointer" />
            <div className="position-relative">
              <FiShoppingBag size={20} className="cursor-pointer" />
              <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-dark"
                style={{ fontSize: "10px" }}
              >
                0
              </span>
            </div>
          </div>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;
