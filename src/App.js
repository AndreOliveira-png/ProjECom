import React, { useEffect, useState, useRef } from "react";
import CardItem from "./components/CardItem";
import ChatBot from "./components/ChatBot";
import SideBar from "./components/SideBar";
import dataCardItens from "./data/dataCardItens.js";
import "./styles/styles.css";

export default function App() {
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [priceRange, setPriceRange] = useState({});
  const inputRef = useRef();

  useEffect(() => {
    const uniqueCategories = [
      ...new Set(dataCardItens.map((item) => item.category)),
    ];

    const getPrices = [...new Set(dataCardItens.map((item) => item.price))];

    Array.prototype.max = function () {
      return Math.max.apply(null, this);
    };

    Array.prototype.min = function () {
      return Math.min.apply(null, this);
    };
    let price = { min: getPrices.min(), max: getPrices.max() };
    setPriceRange(price);

    setCategories(uniqueCategories);
    setActiveCategory("All");

    if (inputRef.current) inputRef.current.focus();
  }, []);

  return (
    <div className="App">
      <SideBar
        ref={inputRef}
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
      />
      <CardItem
        data={dataCardItens}
        activeCategory={activeCategory}
        searchTerm={searchTerm}
        priceRange={priceRange}
      />
      <ChatBot />
    </div>
  );
}
