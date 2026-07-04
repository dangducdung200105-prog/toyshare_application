// src/pages/Home.jsx

import { useEffect, useState } from "react";
import { Spinner } from "react-bootstrap";

import Hero from "../components/home/Hero";
import CategorySection from "../components/home/Categories";
import TrendingSection from "../components/home/TrendingSection";
import WhyChooseUs from "../components/home/WhyChooseUs";
import CollectionSection from "../components/home/CollectionSection";
// import NewArrivalSection from "../components/home/NewLetterSection";
import StatisticsSection from "../components/home/StaticSection";
// import TestimonialSection from "../components/home/TestimonialSection";
import NewsletterSection from "../components/home/NewLetterSection";

const API = "http://localhost:3000";

function Home() {
  const [loading, setLoading] = useState(true);

  const [banner, setBanner] = useState(null);

  const [categories, setCategories] = useState([]);

  const [toys, setToys] = useState([]);

  const [collections, setCollections] = useState([]);

  const [statistics, setStatistics] = useState({});

  // const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [
          bannerRes,
          categoryRes,
          toyRes,
          collectionRes,
          statisticRes,
          testimonialRes,
        ] = await Promise.all([
          fetch(`${API}/banners`),
          fetch(`${API}/categories`),
          fetch(`${API}/toys`),
          fetch(`${API}/collections`),
          fetch(`${API}/statistics`),
          fetch(`${API}/testimonials`),
        ]);

        const bannerData = await bannerRes.json();
        const categoryData = await categoryRes.json();
        const toyData = await toyRes.json();
        const collectionData = await collectionRes.json();
        const statisticData = await statisticRes.json();
        const testimonialData = await testimonialRes.json();

        setBanner(bannerData[0]);
        setCategories(categoryData);
        setToys(toyData);
        setCollections(collectionData);
        setStatistics(statisticData);
        // setTestimonials(testimonialData);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{
          minHeight: "80vh",
        }}
      >
        <Spinner animation="border" />
      </div>
    );
  }

  const trendingToys = [...toys].sort((a, b) => b.views - a.views).slice(0, 8);

  const newestToys = [...toys]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  return (
    <>
      <Hero banner={banner} />

      <CategorySection categories={categories} />

      <TrendingSection toys={trendingToys} />

      <WhyChooseUs />

      <CollectionSection collection={collections[0]} />

      {/* <NewArrivalSection toys={newestToys} /> */}

      <StatisticsSection statistics={statistics} />

      {/* <TestimonialSection testimonials={testimonials} /> */}

      <NewsletterSection />
    </>
  );
}

export default Home;
