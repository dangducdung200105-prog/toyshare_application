// src/components/home/Hero.jsx

import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function Hero({ banner }) {
  if (!banner) return null;

  return (
    <section className="hero-section">
      <Container>
        <Row className="align-items-center gy-5">
          <Col lg={6}>
            <span className="hero-badge">COMMUNITY TOY SHARING</span>

            <h1 className="hero-title">{banner.title}</h1>

            <p className="hero-description">{banner.subtitle}</p>

            <div className="hero-buttons">
              <Button
                as={Link}
                to="/shop"
                variant="dark"
                className="hero-btn-dark"
              >
                Browse Toys
              </Button>

              <Button
                as={Link}
                to="/share"
                variant="light"
                className="hero-btn-light"
              >
                Share Your Toy
              </Button>
            </div>
          </Col>

          <Col lg={6}>
            <div className="hero-image-wrapper">
              <img
                src={banner.image}
                alt={banner.title}
                className="hero-image"
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Hero;
