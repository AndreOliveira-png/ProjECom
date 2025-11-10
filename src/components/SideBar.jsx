import React from "react";
import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import TextField from "@mui/material/TextField";
import "../styles/sideBar.css";

const SideBar = React.forwardRef(
  (
    {
      categories,
      activeCategory,
      onSelectCategory,
      searchTerm,
      setSearchTerm,
      priceRange,
      setPriceRange,
    },
    ref
  ) => {
    const [value, setValue] = React.useState([priceRange.min, priceRange.max]);
    Array.prototype.max = function () {
      return Math.max.apply(null, this);
    };

    Array.prototype.min = function () {
      return Math.min.apply(null, this);
    };

    function valuetext(value) {
      return `${value}°C`;
    }
    const handleChange = (event, newValue) => {
      let price = {
        min: Array.from(newValue).min(),
        max: Array.from(newValue).max(),
      };
      setValue(newValue);
      setPriceRange(price);
    };

    return (
      <div className="sidebar sideBarContainer" ref={ref}>
        <br></br>
        <h3>Categories</h3>
        <br></br>

        <br></br>
        <br></br>
        <ul>
          <li
            className={activeCategory === "All" ? "active" : ""}
            onClick={() => onSelectCategory("All")}
          >
            All
          </li>
          {categories.map((cat, index) => (
            <li
              key={index}
              className={cat === activeCategory ? "active" : ""}
              onClick={() => onSelectCategory(cat)}
            >
              {[cat.charAt(0).toUpperCase() + cat.slice(1)]}
            </li>
          ))}
        </ul>
        <br></br>
        <br></br>
        <h4>Filter by price</h4>
        <Box sx={{ width: 300 }}>
          <Slider
            className="slider"
            getAriaLabel={() => "Temperature range"}
            value={value}
            onChange={handleChange}
            getAriaValueText={valuetext}
            valueLabelDisplay="on"
          />
        </Box>
        <br></br>
        <TextField
          inputProps={{ style: { fontSize: "1.1vw" } }} // font size of input text
          InputLabelProps={{ style: { fontSize: "1.1vw" } }} // font size of input label
          className="textField"
          id="standard-search"
          label="Search by Name"
          type="search"
          variant="standard"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    );
  }
);

export default SideBar;
