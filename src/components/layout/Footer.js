import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <Container>
        <Row className="gy-5">
          <Col lg={4}>
            <h2 className="footer-logo">ToyShare</h2>

            <p className="footer-text">
              Giving every toy a second adventure. Join our community and make
              playtime more sustainable for every family.
            </p>
          </Col>

          <Col xs={6} lg={2}>
            <h6 className="footer-title">Explore</h6>

            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>

              <li>
                <Link to="/shop">Shop</Link>
              </li>

              <li>
                <Link to="/share">Share Toy</Link>
              </li>

              <li>
                <Link to="/about">About</Link>
              </li>
            </ul>
          </Col>

          <Col xs={6} lg={3}>
            <h6 className="footer-title">Support</h6>

            <ul className="footer-links">
              <li>
                <Link to="/contact">Contact</Link>
              </li>

              <li>
                <Link to="/faq">FAQ</Link>
              </li>

              <li>
                <Link to="/privacy">Privacy Policy</Link>
              </li>

              <li>
                <Link to="/terms">Terms of Service</Link>
              </li>
            </ul>
          </Col>

          <Col lg={3}>
            <h6 className="footer-title">Follow Us</h6>

            <div className="footer-social">
              <a href="/">
                <FaFacebookF />
              </a>

              <a href="/">
                <FaInstagram />
              </a>

              <a href="/">
                <FaTwitter />
              </a>

              <a href="/">
                <FaYoutube />
              </a>
            </div>
          </Col>
        </Row>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          <p>© 2026 ToyShare. All Rights Reserved.</p>

          <p>Made with React & Bootstrap</p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
