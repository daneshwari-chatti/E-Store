import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar, Nav, Container, Badge, NavDropdown, Form, InputGroup } from 'react-bootstrap';
import { FaShoppingCart, FaUser, FaHeart, FaSearch } from 'react-icons/fa';
import { LinkContainer } from 'react-router-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { useLogoutMutation } from '../slices/usersApiSlice';
import { logout } from '../slices/authSlice';
import { toast } from 'react-toastify';

const SearchBox = () => {
  const [keyword, setKeyword] = React.useState('');
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/search/${keyword}`);
    } else {
      navigate('/');
    }
  };

  return (
    <Form onSubmit={submitHandler} className="me-2">
      <InputGroup>
        <Form.Control
          type="text"
          placeholder="Search Products..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{ backgroundColor: 'white', borderRadius: '50px' }}
        />
        <InputGroup.Text
          style={{ backgroundColor: 'white', borderRadius: '50px' }}
        >
          <FaSearch color="grey" />
        </InputGroup.Text>
      </InputGroup>
    </Form>
  );
};

const Header = () => {
  const { cartItems } = useSelector((state) => state.cart);
  const { wishlistItems } = useSelector((state) => state.wishlist);
  const { userInfo } = useSelector((state) => state.auth);
  const [logoutApiCall] = useLogoutMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      await logoutApiCall().unwrap();
      dispatch(logout());
      navigate('/login');
      toast.success('Logout successful');
    } catch (error) {
      toast.error(error?.data?.message || error.error);
    }
  };

  return (
    <Navbar
      expand="md"
      collapseOnSelect
      className="fixed-top"
      style={{
        background: 'linear-gradient(90deg, #ff99cc, #ff66b2)',
        boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
      }}
      variant="light"
    >
      <Container>
        <LinkContainer to="/">
          <Navbar.Brand className="d-flex align-items-center gap-2 text-white fw-bold">
            <img
              src="https://res.cloudinary.com/diwieth7j/image/upload/v1759070725/gradient-logo-ecommerce-business_667318-36_xnyvqm.avif"
              alt="Logo"
              width="40"
              height="40"
              className="d-inline-block align-top rounded-circle shadow-sm"
            />
            E-Store
          </Navbar.Brand>
        </LinkContainer>

        <Navbar.Toggle aria-controls="basic-navbar-nav" className="border-0" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto m-2 align-items-center gap-3">

            {/* Search Box */}
            <SearchBox />

            {/* Cart */}
            <LinkContainer to="/cart">
              <Nav.Link className="d-flex align-items-center fw-bold text-white">
                <FaShoppingCart className="me-1" color="white" />
                Cart
                {cartItems.length > 0 && (
                  <Badge pill bg="light" text="dark" className="ms-2">
                    {cartItems.reduce((acc, item) => acc + item.qty, 0)}
                  </Badge>
                )}
              </Nav.Link>
            </LinkContainer>

            {/* Wishlist */}
            <LinkContainer to="/wishlist">
              <Nav.Link className="d-flex align-items-center fw-bold text-white">
                <FaHeart className="me-1" color="white" />
                Wishlist
                {wishlistItems.length > 0 && (
                  <Badge pill bg="light" text="danger" className="ms-2">
                    {wishlistItems.reduce((acc, item) => acc + 1, 0)}
                  </Badge>
                )}
              </Nav.Link>
            </LinkContainer>

            {/* User Dropdown */}
            {userInfo ? (
              <NavDropdown
                title={`Hello👋, ${userInfo.name}`}
                id="username"
                menuVariant="light"
              >
                <LinkContainer to="/profile">
                  <NavDropdown.Item>Profile</NavDropdown.Item>
                </LinkContainer>
                <NavDropdown.Item onClick={logoutHandler}>
                  Logout
                </NavDropdown.Item>
              </NavDropdown>
            ) : (
              <LinkContainer to="/login">
                <Nav.Link className="fw-bold text-white">
                  <FaUser className="me-1" color="white" />
                  Sign In
                </Nav.Link>
              </LinkContainer>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
