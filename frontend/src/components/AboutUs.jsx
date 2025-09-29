import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const AboutUs = () => {
  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="p-4 shadow-sm">
            <h2 className="text-center mb-4">About Us</h2>
            <p>
              Welcome to <strong>MERN Shop</strong>, your one-stop destination for quality
              products at the best prices. We are passionate about providing a
              smooth shopping experience with secure payments and fast delivery.
            </p>
            <p>
              Our mission is to bring convenience and trust to online shopping.
              With a wide range of products and excellent customer service, we
              aim to make your shopping journey delightful.
            </p>
            <p>
              Thank you for choosing us and being a part of our growing family!
            </p>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AboutUs;
