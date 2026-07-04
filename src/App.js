import React from "react";
import { Routes, Route } from "react-router-dom";
import ProductDetail from "./pages/ProductDetail";
import Header from "./components/home/Header";
import Home from "./pages/Home";
import Shop from "./pages/Shop";

import "./styles/home.css";

function App() {
  return (
    <div className="App">
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:id" element={<ProductDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
