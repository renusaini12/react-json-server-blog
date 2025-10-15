import React, { useState } from "react";
import {
  MDBNavbar,
  MDBContainer,
  MDBIcon,
  MDBNavbarNav,
  MDBNavbarItem,
  MDBNavbarLink,
  MDBNavbarToggler,
  MDBNavbarBrand,
  MDBCollapse,
} from "mdb-react-ui-kit";

const Header = () => {
  const [openNavColor, setOpenNavColor] = useState(false);

  return (
    <div>
      {/* Navbar 1 */}
      <MDBNavbar expand="lg" light style={{ backgroundColor: "#541b1b" }}>
        <MDBContainer fluid>
          <MDBNavbarBrand href="/">
            <img src="/images/logo.JPG" alt="logo" style={{ height: "30px" }} />
          </MDBNavbarBrand>
          <MDBNavbarToggler
            type="button"
            aria-label="Toggle navigation"
            style={{ color: "#fff" }}
            onClick={() => setOpenNavColor(!openNavColor)}
          >
            <MDBIcon icon="bars" fas />
          </MDBNavbarToggler>
          <MDBCollapse open={openNavColor} navbar>
            <MDBNavbarNav className="me-auto mb-2 mb-lg-0">
              <MDBNavbarItem className="active">
                <MDBNavbarLink
                  aria-current="page"
                  href="/"
                  style={{ color: "#fff" }}
                >
                  Home
                </MDBNavbarLink>
              </MDBNavbarItem>
              <MDBNavbarItem>
                <MDBNavbarLink href="/addblog" style={{ color: "#fff" }}>
                  Add Blog
                </MDBNavbarLink>
              </MDBNavbarItem>
              <MDBNavbarItem>
                <MDBNavbarLink href="/about" style={{ color: "#fff" }}>
                  About
                </MDBNavbarLink>
              </MDBNavbarItem>
            </MDBNavbarNav>
          </MDBCollapse>
        </MDBContainer>
      </MDBNavbar>
    </div>
  );
};

export default Header;
