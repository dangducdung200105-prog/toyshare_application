// src/components/home/CategorySection.jsx

import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

import {
  FaCubes,
  FaBookOpen,
  FaBasketballBall,
  FaCarSide,
  FaPuzzlePiece,
  FaGift,
} from "react-icons/fa";

const iconMap = {
  "building-toys": <FaCubes />,
  "plush-toys": <FaGift />,
  educational: <FaBookOpen />,
  vehicles: <FaCarSide />,
  outdoor: <FaBasketballBall />,
  puzzles: <FaPuzzlePiece />,
};

function CategorySection({ categories }) {
  return (
    <section className="category-section">
      <Container>
        <div className="text-center mb-5">
          <h2 className="section-title">Shop by Category</h2>

          <p className="section-subtitle">
            Explore toys for every age and imagination.
          </p>
        </div>

        <Row className="g-4 justify-content-center">
          {categories.map((category) => (
            <Col xs={6} md={4} lg={2} key={category.id}>
              <Link
                to={`/shop?category=${category.id}`}
                className="text-decoration-none"
              >
                <div className="category-card">
                  <div className="category-icon">{iconMap[category.slug]}</div>

                  <h6>{category.name}</h6>
                </div>
              </Link>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default CategorySection;
