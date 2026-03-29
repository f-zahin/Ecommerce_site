import React from "react";
import PageTitle from "../components/PageTitle";
import Navbar from "../components/Navbar";
import Footer from "../components/footer";

import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getProduct, removeErrors } from "../features/Product/ProductSlice.js";
import Product from "../components/Product.jsx";
import "../pageStyles/Products.css";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import NoProducts from "../components/NoProducts.jsx";

const Products = () => {
  const { error, loading, products } = useSelector((state) => state.product);
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);

  const keyword = searchParams.get("keyword");
  const category = searchParams.get("category");

  useEffect(() => {
    dispatch(getProduct({ keyword ,category}));
  }, [dispatch, keyword,category]);

  useEffect(() => {
    console.log("Error from redux:", error);
    if (error) {
      toast.error(error);
      dispatch(removeErrors());
    }
  }, [dispatch, error]);

  const Categoryes = [
    "Laptop",
    "Mobile",
    "shirt",
    "items",
    "Fruites",
    "Devices",
  ];

  const handleCategoryClick=(category)=>{
    const newSearchParams = new URLSearchParams(location.search);
    newSearchParams.set('category',category)
    navigate(`?${newSearchParams.toString()}`)
  }

  return (
    <>
      <PageTitle title={"Products"} />
      <Navbar />
      <div className="products-layout">
        <div className="filter-section">
          <h3 className="filter-heading">Categories</h3>
          <ul>
            {Categoryes.map((category) => {
              return <li key={category} onClick={()=>handleCategoryClick(category)}>{category}</li>;
            })}
          </ul>
        </div>
        <div className="products-section">
          {products.length > 0 ? (
            <div className="products-product-container">
              {products.map((product, index) => (
                <Product product={product} key={index} />
              ))}
            </div>
          ) : (
            <NoProducts keyword={keyword} />
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Products;
