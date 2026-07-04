import { Card, Badge } from "react-bootstrap";
import {
  FaStar,
  FaEye,
  FaHeart,
  FaMapMarkerAlt,
  FaUserCircle,
  FaBoxOpen,
} from "react-icons/fa";

function ProductInfo({ toy, owner, reviews }) {
  if (!toy) return null;

  const reviewCount = reviews?.length || 0;

  const conditionMap = {
    excellent: {
      text: "Excellent",
      bg: "success",
    },
    very_good: {
      text: "Very Good",
      bg: "primary",
    },
    good: {
      text: "Good",
      bg: "warning",
    },
  };

  const condition = conditionMap[toy.condition] || {
    text: toy.condition,
    bg: "secondary",
  };

  return (
    <div className="product-info">
      {/* Rating */}

      <div className="product-rating">
        <FaStar className="star-icon" />

        <span className="rating-score">{toy.rating}</span>

        <span className="rating-review">({reviewCount} Reviews)</span>
      </div>

      {/* Title */}

      <h1 className="product-title">{toy.name}</h1>

      {/* Badge */}

      <div className="product-badges">
        <Badge bg={condition.bg}>{condition.text}</Badge>

        <Badge bg="light" text="dark">
          {toy.ageRange} Years
        </Badge>
      </div>

      {/* Description */}

      <p className="product-description">{toy.description}</p>

      {/* Stats */}

      <div className="product-stats">
        <div>
          <FaEye />

          <span>{toy.views} Views</span>
        </div>

        <div>
          <FaHeart />

          <span>{toy.favorites} Favorites</span>
        </div>

        <div>
          <FaBoxOpen />

          <span>{toy.borrowCount} Borrows</span>
        </div>
      </div>

      {/* Owner */}

      <Card className="owner-card">
        <Card.Body>
          <div className="owner-header">
            <img src={owner.avatar} alt={owner.name} className="owner-avatar" />

            <div>
              <h5>{owner.name}</h5>

              <small>Member since {owner.joined}</small>
            </div>
          </div>

          <div className="owner-meta">
            <div>
              <FaStar />

              <span>{owner.rating}</span>
            </div>

            <div>
              <FaUserCircle />

              <span>{owner.shareCount} Shares</span>
            </div>

            <div>
              <FaMapMarkerAlt />

              <span>{toy.location}</span>
            </div>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}

export default ProductInfo;
