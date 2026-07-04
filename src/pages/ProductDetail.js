import { useEffect, useState } from "react";
import { Container, Row, Col, Spinner, Breadcrumb } from "react-bootstrap";
import { useParams } from "react-router-dom";

import ProductGallery from "../components/productDetail/ProductGallery";
import ProductInfo from "../components/productDetail/ProductInfo";
import BorrowPanel from "../components/productDetail/BorrowPannel";
import ProductTabs from "../components/productDetail/ProductTabs";
import SimilarProducts from "../components/productDetail/SimilarProducts";

const API = "http://localhost:3000";

function ProductDetail() {
  const { id } = useParams();

  const [loading, setLoading] = useState(true);

  const [toy, setToy] = useState(null);

  const [owner, setOwner] = useState(null);

  const [reviews, setReviews] = useState([]);

  const [similarToys, setSimilarToys] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const toyRes = await fetch(`${API}/toys/${id}`);

        const toyData = await toyRes.json();

        setToy(toyData);

        const [ownerRes, reviewRes, toyListRes] = await Promise.all([
          fetch(`${API}/users/${toyData.ownerId}`),
          fetch(`${API}/reviews?toyId=${toyData.id}`),
          fetch(`${API}/toys?categoryId=${toyData.categoryId}`),
        ]);

        const ownerData = await ownerRes.json();

        const reviewData = await reviewRes.json();

        const toyListData = await toyListRes.json();

        setOwner(ownerData);

        setReviews(reviewData);

        setSimilarToys(
          toyListData.filter((item) => item.id !== toyData.id).slice(0, 4),
        );
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="loading-wrapper">
        <Spinner animation="border" />
      </div>
    );
  }

  if (!toy) {
    return (
      <Container className="py-5">
        <h2>Product not found.</h2>
      </Container>
    );
  }

  return (
    <div className="product-detail-page">
      <Container>
        {/* Breadcrumb */}

        <Breadcrumb className="pt-4 pb-3">
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>

          <Breadcrumb.Item href="/shop">Toys</Breadcrumb.Item>

          <Breadcrumb.Item active>{toy.name}</Breadcrumb.Item>
        </Breadcrumb>

        {/* Main */}

        <Row className="gy-5">
          <Col lg={7}>
            <ProductGallery images={toy.images} status={toy.status} />
          </Col>

          <Col lg={5}>
            <ProductInfo toy={toy} owner={owner} reviews={reviews} />

            <BorrowPanel toy={toy} />
          </Col>
        </Row>

        {/* Tabs */}

        <ProductTabs toy={toy} reviews={reviews} />

        {/* Similar */}

        <SimilarProducts toys={similarToys} />
      </Container>
    </div>
  );
}

export default ProductDetail;
