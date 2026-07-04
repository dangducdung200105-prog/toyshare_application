// src/components/home/StatisticsSection.jsx

import { Container, Row, Col } from "react-bootstrap";
import { FaCube, FaUsers, FaExchangeAlt, FaMapMarkerAlt } from "react-icons/fa";

function StatisticsSection({ statistics }) {
  const stats = [
    {
      id: 1,
      icon: <FaCube />,
      number: statistics.sharedToys,
      title: "Shared Toys",
    },
    {
      id: 2,
      icon: <FaUsers />,
      number: statistics.families,
      title: "Happy Families",
    },
    {
      id: 3,
      icon: <FaExchangeAlt />,
      number: statistics.successfulBorrows,
      title: "Successful Borrows",
    },
    {
      id: 4,
      icon: <FaMapMarkerAlt />,
      number: statistics.cities,
      title: "Cities Connected",
    },
  ];

  return (
    <section className="statistics-section">
      <Container>
        <div className="text-center mb-5">
          <span className="section-tag">OUR COMMUNITY</span>

          <h2 className="section-title mt-2">Growing Together Every Day</h2>

          <p className="section-subtitle">
            Every shared toy creates a new smile and helps build a stronger
            community.
          </p>
        </div>

        <Row className="g-4">
          {stats.map((item) => (
            <Col lg={3} md={6} key={item.id}>
              <div className="stat-card">
                <div className="stat-icon">{item.icon}</div>

                <h2>{item.number.toLocaleString()}+</h2>

                <p>{item.title}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default StatisticsSection;
