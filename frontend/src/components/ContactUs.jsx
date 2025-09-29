import React from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const ContactUs = () => {
  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="p-4 shadow-sm">
            <h2 className="text-center mb-4">Contact Us</h2>
            <p className="text-center">
              Have questions or feedback? We'd love to hear from you!
            </p>
            <Row className="mb-4 text-center">
              <Col>
                <FaEnvelope size={20} className="me-2 text-primary" />
                support@mernshop.com
              </Col>
              <Col>
                <FaPhone size={20} className="me-2 text-success" />
                +91 98765 43210
              </Col>
              <Col>
                <FaMapMarkerAlt size={20} className="me-2 text-danger" />
                Belagavi, Karnataka
              </Col>
            </Row>

            {/* Contact Form */}
            <Form>
              <Form.Group className="mb-3" controlId="name">
                <Form.Label>Name</Form.Label>
                <Form.Control type="text" placeholder="Enter your name" />
              </Form.Group>

              <Form.Group className="mb-3" controlId="email">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" placeholder="Enter your email" />
              </Form.Group>

              <Form.Group className="mb-3" controlId="message">
                <Form.Label>Message</Form.Label>
                <Form.Control as="textarea" rows={4} placeholder="Write your message..." />
              </Form.Group>

              <Button variant="primary" type="submit" className="w-100">
                Send Message
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ContactUs;
