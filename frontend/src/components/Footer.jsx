import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{ background: 'linear-gradient(90deg, #ff99cc, #ff66b2)' }}
      className="text-white mt-5 pt-4"
    >
      <Container>
        <Row>
          {/* About Us */}
          <Col md={4} className="mb-3">
            <h5 className="fw-bold">About Us</h5>
            <p>
              E-Store is your one-stop shop for the latest products at the best
              prices. We focus on quality, trust, and customer satisfaction.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={4} className="mb-3">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <Link
                  to="/about"
                  className="text-white fw-bold text-decoration-none"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-white fw-bold text-decoration-none"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/wishlist"
                  className="text-white fw-bold text-decoration-none"
                >
                  Wishlist
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="text-white fw-bold text-decoration-none"
                >
                  Cart
                </Link>
              </li>
            </ul>
          </Col>

          {/* Contact Info */}
          <Col md={4} className="mb-3">
            <h5 className="fw-bold">Contact</h5>
            <p className="fw-bold">
              <FaMapMarkerAlt className="me-2" /> Belagavi, Karnataka, India
            </p>
            <p className="fw-bold">
              <FaPhone className="me-2" /> +91 9876543210
            </p>
            <p className="fw-bold">
              <FaEnvelope className="me-2" /> support@estore.com
            </p>

            {/* Social Icons */}
            <div className="d-flex gap-3 mt-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="text-white fs-5 fw-bold"
              >
                <FaFacebook />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="text-white fs-5 fw-bold"
              >
                <FaTwitter />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-white fs-5 fw-bold"
              >
                <FaInstagram />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="text-white fs-5 fw-bold"
              >
                <FaLinkedin />
              </a>
            </div>
          </Col>
        </Row>

        <Row className="pt-3">
          <Col className="text-center">
            <p className="mb-0 fw-bold">MERN Shop &copy; {currentYear}</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
