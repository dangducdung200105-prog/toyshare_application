// src/components/home/TrendingSection.jsx

import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import ProductCard from "./ProducCards";

function TrendingSection({ toys }) {
  return (
    <section className="trending-section">
      <Container>
        <div className="d-flex justify-content-between align-items-end mb-5">
          <div>
            <span className="section-tag">MOST POPULAR</span>

            <h2 className="section-title mt-2">Trending Right Now</h2>

            <p className="section-subtitle">
              Discover the toys families are borrowing the most.
            </p>
          </div>

          <Button
            as={Link}
            to="/shop"
            variant="outline-dark"
            className="rounded-pill px-4"
          >
            View All
          </Button>
        </div>

        <Row className="g-4">
          {toys.map((toy) => (
            <Col key={toy.id} xs={12} sm={6} lg={3}>
              <ProductCard product={toy} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default TrendingSection;
