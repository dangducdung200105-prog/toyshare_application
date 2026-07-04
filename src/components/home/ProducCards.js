import React from "react";
import { Card } from "react-bootstrap";

function ProductCard({ product }) {
  return (
    <Card className="product-card border-0 bg-transparent">
      <div className="product-image-wrapper">
        <Card.Img src={product.images?.[0]} />

        <span
          className={`status-badge ${
            product.status === "available" ? "available" : "borrowed"
          }`}
        >
          {product.status}
        </span>
      </div>

      <Card.Body>
        <small className="text-muted">{product.ageRange} Years</small>

        <Card.Title>{product.name}</Card.Title>

        <div className="d-flex justify-content-between align-items-center">
          <span>{product.condition}</span>

          <span>👁 {product.views}</span>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
