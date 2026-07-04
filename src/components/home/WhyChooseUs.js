import { Container, Row, Col } from "react-bootstrap";
import { FaShieldAlt, FaLeaf, FaUsers, FaCheckCircle } from "react-icons/fa";

const benefits = [
  {
    id: 1,
    icon: <FaShieldAlt />,
    title: "Safe Sharing",
    description: "Every toy is reviewed by our community before being shared.",
  },
  {
    id: 2,
    icon: <FaUsers />,
    title: "Trusted Families",
    description: "Connect with verified families in your neighborhood.",
  },
  {
    id: 3,
    icon: <FaCheckCircle />,
    title: "Quality Checked",
    description: "Toys are clean, complete and ready for the next adventure.",
  },
  {
    id: 4,
    icon: <FaLeaf />,
    title: "Eco Friendly",
    description: "Reduce waste by giving toys a second life.",
  },
];

function WhyChooseUs() {
  return (
    <section className="why-section">
      <Container>
        <div className="text-center mb-5">
          <span className="section-tag">WHY TOYSHARE</span>

          <h2 className="section-title mt-2">More Than Just Sharing Toys</h2>

          <p className="section-subtitle">
            Join thousands of families creating a more sustainable and joyful
            childhood.
          </p>
        </div>

        <Row className="g-4">
          {benefits.map((item) => (
            <Col lg={3} md={6} key={item.id}>
              <div className="benefit-card">
                <div className="benefit-icon">{item.icon}</div>

                <h5>{item.title}</h5>

                <p>{item.description}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default WhyChooseUs;
