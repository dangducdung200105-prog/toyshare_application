import { Tabs, Tab, Card } from "react-bootstrap";
import { FaStar } from "react-icons/fa";

function ProductTabs({ toy, reviews }) {
  return (
    <section className="product-tabs-section">
      <Tabs
        defaultActiveKey="description"
        className="product-tabs mb-4"
        justify
      >
        {/* DESCRIPTION */}

        <Tab eventKey="description" title="Description">
          <Card className="tab-card">
            <Card.Body>
              <h4>About this toy</h4>

              <p>{toy.description}</p>

              <p>
                This toy is shared by a local family through our community
                platform. It has been checked and is ready for another child to
                enjoy.
              </p>

              <ul>
                <li>Recommended age: {toy.ageRange} years</li>

                <li>Condition: {toy.condition}</li>

                <li>Pickup location: {toy.location}</li>

                <li>Available for short-term borrowing.</li>
              </ul>
            </Card.Body>
          </Card>
        </Tab>

        {/* SAFETY */}

        <Tab eventKey="safety" title="Safety & Care">
          <Card className="tab-card">
            <Card.Body>
              <h4>Safety Information</h4>

              <ul>
                <li>Always supervise children while playing.</li>

                <li>Clean the toy before first use.</li>

                <li>Keep away from fire and excessive heat.</li>

                <li>Suitable for children aged {toy.ageRange}.</li>
              </ul>

              <h5 className="mt-4">Care Instructions</h5>

              <p>
                Wipe with a damp cloth. Do not soak in water unless specified by
                the manufacturer.
              </p>
            </Card.Body>
          </Card>
        </Tab>

        {/* OWNER */}

        <Tab eventKey="owner" title="Owner Notes">
          <Card className="tab-card">
            <Card.Body>
              <h4>Notes from the Owner</h4>

              <p>
                This toy has been carefully maintained and all parts are
                included.
              </p>

              <p>
                Please return it clean and in the same condition so other
                families can enjoy it too.
              </p>
            </Card.Body>
          </Card>
        </Tab>

        {/* REVIEW */}

        <Tab eventKey="reviews" title={`Reviews (${reviews.length})`}>
          <Card className="tab-card">
            <Card.Body>
              {reviews.length === 0 ? (
                <p>No reviews yet.</p>
              ) : (
                reviews.map((review) => (
                  <div className="review-item" key={review.id}>
                    <div className="review-header">
                      <strong>{review.user}</strong>

                      <div className="review-stars">
                        {[...Array(review.rating)].map((_, i) => (
                          <FaStar key={i} color="#F4B400" />
                        ))}
                      </div>
                    </div>

                    <p>{review.comment}</p>

                    <small>{review.date}</small>
                  </div>
                ))
              )}
            </Card.Body>
          </Card>
        </Tab>
      </Tabs>
    </section>
  );
}

export default ProductTabs;
