import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Spinner,
  Form,
  Pagination,
} from "react-bootstrap";
import ProductCard from "../components/home/ProducCards";

const Shop = () => {
  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 8;
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCatergoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const indexOfLast = currentPage * itemsPerPage;

  const indexOfFirst = indexOfLast - itemsPerPage;

  const currentProducts = products.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(products.length / itemsPerPage);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const resProducts = await fetch("http://localhost:3000/toys");
        const resCategories = await fetch("http://localhost:3000/categories");

        const dataProducts = await resProducts.json();
        const dataCategories = await resCategories.json();

        setProducts(dataProducts);
        setAllProducts(dataProducts);
        setCategories(dataCategories);
        setLoading(false);
      } catch (error) {
        console.error("Can't call API", error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    let filtered = [...allProducts];

    // Search
    if (search.trim()) {
      filtered = filtered.filter((item) =>
        item.name?.toLowerCase().includes(search.toLowerCase()),
      );
    }

    // Category
    if (categoryFilter !== "all") {
      filtered = filtered.filter(
        (item) => item.categoryId === Number(categoryFilter),
      );
    }

    // Sort
    switch (sortBy) {
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;

      case "popular":
        filtered.sort((a, b) => b.views - a.views);
        break;

      case "favorite":
        filtered.sort((a, b) => b.favorites - a.favorites);
        break;

      default:
        filtered.sort((a, b) => b.id - a.id);
    }

    setProducts(filtered);

    setCurrentPage(1);
  }, [search, categoryFilter, sortBy, allProducts]);
  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" />
      </div>
    );
  }
  return (
    <Container className="my-5">
      <div className="text-center mb-5">
        <h1 className="text-uppercase fw-light ">All Products</h1>
        <p className="text-muted small">
          Showing {currentProducts.length} of {products.length} toys
        </p>
      </div>
      <Row className="align-items-center mb-5 ">
        <Col xs={12} lg={4}>
          <Form.Control
            className="rounded-pill shadow-sm border-0 px-4"
            placeholder="Search toys..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>

        <Col xs={12} lg={8}>
          <div className="d-flex justify-content-end gap-3">
            <Form.Select
              className="rounded-pill shadow-sm"
              value={categoryFilter}
              onChange={(e) => setCatergoryFilter(e.target.value)}
              style={{ width: 220 }}
            >
              <option value="all">All Categories</option>

              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </Form.Select>

            <Form.Select
              className="rounded-pill shadow-sm"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{ width: 220 }}
            >
              <option value="featured">Featured</option>

              <option value="popular">Most Viewed</option>

              <option value="favorite">Most Favorite</option>

              <option value="name">Name A-Z</option>
            </Form.Select>
          </div>
        </Col>
      </Row>

      <Row className="g-4">
        {currentProducts.map((product) => (
          <Col key={product.id} xs={6} md={3} className="d-flex ">
            <ProductCard product={product} />
          </Col>
        ))}
      </Row>

      <Pagination className="justify-content-center mt-5">
        <Pagination.Prev
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        />

        {[...Array(totalPages)].map((_, index) => (
          <Pagination.Item
            key={index}
            active={currentPage === index + 1}
            onClick={() => setCurrentPage(index + 1)}
          >
            {index + 1}
          </Pagination.Item>
        ))}

        <Pagination.Next
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        />
      </Pagination>
    </Container>
  );
};

export default Shop;
