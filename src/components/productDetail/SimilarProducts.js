import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import ProductCard from "../home/ProducCards";

function SimilarProducts({ toys }) {
  if (!toys || toys.length === 0) return null;

  return (
    <section className="similar-products">
      <Container>
        <div className="section-heading">
          <span className="section-subtitle">Discover More</span>

          <h2>You May Also Like</h2>

          <p>Explore more toys shared by our wonderful community.</p>
        </div>

        <Row className="g-4">
          {toys.map((toy) => (
            <Col key={toy.id} lg={3} md={6} xs={6}>
              <Link to={`/product/${toy.id}`} className="text-decoration-none">
                <ProductCard product={toy} />
              </Link>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default SimilarProducts;
