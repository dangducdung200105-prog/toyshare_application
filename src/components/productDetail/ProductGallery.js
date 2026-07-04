import { useState, useEffect } from "react";
import { Badge } from "react-bootstrap";

function ProductGallery({ images = [], status = "available" }) {
  const [selectedImage, setSelectedImage] = useState("");

  useEffect(() => {
    if (images.length > 0) {
      setSelectedImage(images[0]);
    }
  }, [images]);

  const getStatusVariant = () => {
    switch (status) {
      case "available":
        return "success";

      case "borrowed":
        return "secondary";

      case "reserved":
        return "warning";

      default:
        return "dark";
    }
  };

  const getStatusText = () => {
    switch (status) {
      case "available":
        return "Available";

      case "borrowed":
        return "Borrowed";

      case "reserved":
        return "Reserved";

      default:
        return status;
    }
  };

  return (
    <div className="product-gallery">
      <div className="gallery-wrapper">
        {/* Thumbnail */}

        <div className="thumbnail-list">
          {images.map((img, index) => (
            <div
              key={index}
              className={`thumbnail-item ${
                selectedImage === img ? "active" : ""
              }`}
              onClick={() => setSelectedImage(img)}
            >
              <img src={img} alt={`thumbnail-${index}`} />
            </div>
          ))}
        </div>

        {/* Main Image */}

        <div className="main-image-wrapper">
          <Badge bg={getStatusVariant()} className="product-status">
            {getStatusText()}
          </Badge>

          <img src={selectedImage} alt="toy" className="main-image" />
        </div>
      </div>
    </div>
  );
}

export default ProductGallery;
