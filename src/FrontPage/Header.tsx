import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Button, Navbar, Nav, Container, Dropdown } from 'react-bootstrap';

// Add this if TypeScript still complains about process
declare var process: {
  env: {
    [key: string]: string | undefined;
  };
};

export default function Header() {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName');

  const handleLogout = () => {
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    navigate('/login');
  };

  return (
    <Navbar expand="lg" className="custom-navbar">
      <Container fluid>
        <Navbar.Brand href="#" className='heading'>
          {/* <img
            src={`../assets/Images/withoutbg.png`}
            alt="Logo"
            style={{ marginTop: '-5px' }}
          /> */}
          Gujarat Essential Goods Service
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarContent" />
        <Navbar.Collapse id="navbarContent" className="justify-content-end">
          <Nav>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `nav-link ms-0 custom-hover ${isActive ? 'visited-link' : 'text-white'}`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/Help"
              className={({ isActive }) =>
                `nav-link ms-5 custom-hover ${isActive ? 'visited-link' : 'text-white'}`
              }
            >
              Help ?
            </NavLink>

            <NavLink
              to="/feedback"
              className={({ isActive }) =>
                `nav-link ms-5 custom-hover ${isActive ? 'visited-link' : 'text-white'}`
              }
            >
              Feedback
            </NavLink>

            <NavLink
              to="/alllisting"
              className={({ isActive }) =>
                `nav-link ms-5 custom-hover ${isActive ? 'visited-link' : 'text-white'}`
              }
            >
              Explore Listings
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `nav-link ms-5 custom-hover ${isActive ? 'visited-link' : 'text-white'}`
              }
            >
              Contact
            </NavLink>

            {!userName ? (
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `nav-link ms-5 custom-hover ${isActive ? 'visited-link' : 'text-white'}`
                }
              >
                <i className="fa-solid fa-right-to-bracket"></i>&nbsp; Login
              </NavLink>
            ) : (
              <Dropdown className="ms-5">
                <Dropdown.Toggle
                  variant="dark"
                  id="dropdown-basic"
                  className="text-white border-0"
                >
                  <i className="fa-solid fa-user"></i>&nbsp; {userName}
                </Dropdown.Toggle>
                <Dropdown.Menu className="dropdown-menu-dark">
                  <Dropdown.Item onClick={handleLogout}>Logout</Dropdown.Item>
                  <Dropdown.Item>
                    <NavLink to="/profile" className="text-decoration-none text-white">
                      View Profile
                    </NavLink>
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            )}

            <NavLink to="/packages" className="nav-link ms-5">
              <Button variant="warning" className="warning listing">
                <i className="fa-solid fa-plus"></i> Add Listing
              </Button>
            </NavLink>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
