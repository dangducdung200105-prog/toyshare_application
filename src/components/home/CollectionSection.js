import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

function CollectionSection({ collection }) {
  if (!collection) return null;

  return (
    <section className="collection-section">
      <Container>
        <Row className="align-items-center g-5">
          <Col lg={7}>
            <div className="collection-image-wrapper">
              <img
                src={collection.image}
                alt={collection.title}
                className="collection-image"
              />
            </div>
          </Col>

          <Col lg={5}>
            <span className="section-tag">FEATURED COLLECTION</span>

            <h2 className="collection-title">{collection.title}</h2>

            <p className="collection-description">{collection.description}</p>

            <ul className="collection-list">
              <li>✔ Carefully selected educational toys</li>

              <li>✔ Safe & child-friendly materials</li>

              <li>✔ Shared by trusted local families</li>

              <li>✔ Perfect for learning through play</li>
            </ul>

            <Button
              as={Link}
              to="/shop"
              variant="dark"
              className="collection-btn"
            >
              Explore Collection
              <FaArrowRight className="ms-2" />
            </Button>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default CollectionSection;
