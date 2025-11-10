import React, { useMemo } from "react";
import "../styles/cardItem.css";
import { Button } from "antd";

const Item = ({ src, name, value }) => (
  <div className="container-item">
    <div className="imageContainer">
      <img className="image" src={src} alt={name} />
    </div>
    <p className="itemName">{name}</p>
    <p className="itemValue">U${value}</p>
    <p>In cash</p>
    <Button className="buttonItem" type="primary" block>
      Buy
    </Button>
  </div>
);

const CardItem = ({ data = [], activeCategory, searchTerm, priceRange }) => {
  const filteredItems = useMemo(() => {
    return data
      .filter((item) => {
        const matchCategory =
          activeCategory === "All" || item.category === activeCategory;
        const matchName = item.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase());
        const matchPrice =
          item.price >= priceRange.min &&
          item.price <=
            (priceRange.max === Infinity ? Number.MAX_VALUE : priceRange.max);
        return matchCategory && matchName && matchPrice;
      })
      .map((item, index) => (
        <Item key={index} src={item.url} name={item.name} value={item.price} />
      ));
  }, [data, activeCategory, searchTerm, priceRange]);

  return (
    <div className="cardsContainer">
      {filteredItems.length > 0 ? filteredItems : <p>No items found.</p>}
    </div>
  );
};

export default CardItem;
