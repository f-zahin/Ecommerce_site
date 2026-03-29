import React, { useEffect } from "react";
import "../componentStyles/NoProducts.css";
import { toast } from "react-toastify";



const NoProducts = ({ keyword }) => {

  
  return (
    <div className="no-products-content">
      <div className="no-products-icon"><img src="/images/alert.png" width={50} height={50}/></div>
      <h3 className="no-products-title">Not Found</h3>
      <p className="no-products-message">
        {keyword
          ? `\nWe couldnot find any products matching "${keyword}" .try Using d
          ifferent keyword our browse our complete catelog:`
          : "No Products are avaialble Please Check back later"}
      </p>
    </div>
  );
};

export default NoProducts;
