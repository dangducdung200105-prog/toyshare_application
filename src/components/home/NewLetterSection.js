// src/components/home/NewsletterSection.jsx

import { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

function NewsletterSection() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    alert(`Thank you for subscribing!\n${email}`);

    setEmail("");
  };

  return (
    <section className="newsletter-section">
      <Container>
        <Row className="justify-content-center">
          <Col lg={8}>
            <div className="newsletter-box">
              <span className="section-tag">STAY CONNECTED</span>

              <h2 className="newsletter-title">Join Our Toy Community</h2>

              <p className="newsletter-description">
                Subscribe to receive the latest shared toys, parenting tips, and
                community events directly in your inbox.
              </p>

              <Form onSubmit={handleSubmit}>
                <div className="newsletter-form">
                  <Form.Control
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />

                  <Button type="submit" variant="dark">
                    Subscribe
                  </Button>
                </div>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default NewsletterSection;
