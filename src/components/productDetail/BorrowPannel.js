import { useState } from "react";
import { Card, Form, Button, Alert } from "react-bootstrap";
import { FaCalendarAlt, FaTruck, FaStore, FaHeart } from "react-icons/fa";

function BorrowPanel({ toy }) {
  const [duration, setDuration] = useState(toy.borrowOptions?.[0] || 7);

  const [pickupMethod, setPickupMethod] = useState(
    toy.pickupMethods?.[0] || "pickup",
  );

  const [borrowDate, setBorrowDate] = useState("");

  const handleBorrow = () => {
    if (!borrowDate) {
      alert("Please select a borrow date.");
      return;
    }

    alert(
      `Borrow Request Submitted

Toy: ${toy.name}

Duration: ${duration} days

Method: ${pickupMethod}

Date: ${borrowDate}`,
    );
  };

  return (
    <Card className="borrow-panel">
      <Card.Body>
        <h4 className="borrow-title">Borrow This Toy</h4>

        {toy.status !== "available" && (
          <Alert variant="warning" className="mt-3">
            This toy is currently unavailable.
          </Alert>
        )}

        {/* Duration */}

        <Form.Group className="mb-4">
          <Form.Label>Borrow Duration</Form.Label>

          <Form.Select
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
          >
            {toy.borrowOptions.map((day) => (
              <option key={day} value={day}>
                {day} Days
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        {/* Pickup */}

        <Form.Group className="mb-4">
          <Form.Label>Pickup Method</Form.Label>

          {toy.pickupMethods.includes("pickup") && (
            <Form.Check
              type="radio"
              name="pickup"
              id="pickup"
              value="pickup"
              checked={pickupMethod === "pickup"}
              onChange={(e) => setPickupMethod(e.target.value)}
              label={
                <>
                  <FaStore className="me-2" />
                  Pickup
                </>
              }
            />
          )}

          {toy.pickupMethods.includes("delivery") && (
            <Form.Check
              type="radio"
              name="pickup"
              id="delivery"
              value="delivery"
              checked={pickupMethod === "delivery"}
              onChange={(e) => setPickupMethod(e.target.value)}
              label={
                <>
                  <FaTruck className="me-2" />
                  Delivery
                </>
              }
            />
          )}
        </Form.Group>

        {/* Borrow Date */}

        <Form.Group className="mb-4">
          <Form.Label>Borrow Date</Form.Label>

          <div className="date-input">
            <FaCalendarAlt />

            <Form.Control
              type="date"
              value={borrowDate}
              onChange={(e) => setBorrowDate(e.target.value)}
            />
          </div>
        </Form.Group>

        <Button
          className="borrow-btn w-100"
          disabled={toy.status !== "available"}
          onClick={handleBorrow}
        >
          Borrow Now
        </Button>

        <Button variant="outline-dark" className="save-btn w-100 mt-3">
          <FaHeart className="me-2" />
          Save Toy
        </Button>
      </Card.Body>
    </Card>
  );
}

export default BorrowPanel;
