import React from "react";

const Filters = () => {
  return (
    <div className="filters">
      <h2>Filter</h2>
      <p><input type="checkbox" /> Men</p>
      <p><input type="checkbox" /> Women</p>
      <p><input type="checkbox" /> Baby & Kids</p>
      <p><input type="checkbox" /> Price: Low to High</p>
      <p><input type="checkbox" /> Price: High to Low</p>
    </div>
  );
};

export default Filters;