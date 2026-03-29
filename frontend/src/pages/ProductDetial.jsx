import Footer from "../components/footer";
import Navbar from "../components/Navbar";
import PageTitle from "../components/PageTitle";
import Rating from "../components/Rating";
import "../pageStyles/ProductDetails.css";
import { useDispatch, useSelector } from "react-redux";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getSingleProductDetial,
  removeErrors,
} from "../features/Product/ProductSlice";
import { toast } from "react-toastify";
import Loader from "../components/Loader";
import { addItemsToCart, removeMessage } from "../features/Cart/CartSlice";

const ProductDetial = () => {
  const { product, error, loading } = useSelector((state) => state.product);
  const {
    loading: cartLoading,
    error: cartError,
    success,
    message,
    cartItems,
  } = useSelector((state) => state.cart);
console.log('cartItems here: ',cartItems)
  const dispatch = useDispatch();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      dispatch(getSingleProductDetial(id));
    }
    return () => {
      dispatch(removeErrors());
    };
  }, [dispatch, id]);

  useEffect(() => {
    if (cartError) {
      toast.error(error.message );
      dispatch(removeErrors());
    }
  }, [dispatch, cartError]);

  useEffect(() => {
    if (success) {
      toast.success(message);
      dispatch(removeMessage());
    }
  }, [dispatch, success,message]);

  const addToCart = () => {
    dispatch(addItemsToCart({ id, quantity }));
  };

  const [userRating, setuserRating] = useState(0);
  const handleChangeRating = (newRating) => {
    setuserRating(newRating);
  };

  const [quantity, setQuantity] = useState(1);
  const increaseQuantity = (e) => {
    if (product.stock <= quantity) {
      toast.error("Cannot exceed available items");
      return;
    }
    setQuantity((qty) => qty + 1);
  };
  const decreaseQuantity = (e) => {
    if (quantity <= 1) {
      toast.error("Quantity cannot be less than one ");
      return;
    }
    setQuantity((qty) => qty - 1);
  };

//-----------------
  return (
    <>
      <PageTitle title={`${product.name} - Detial`} />
      <Navbar />
      <div className="product-details-container">
        <div className="product-detail-container">
          <div className="product-image-container">
            <img
              src={product?.image?.[0]?.url?.replace("./", "/")}
              alt={product?.name}
              className="product-detail-image"
            />
          </div>
          <div className="product-info">
            <h2>{product.name}</h2>
            <p className="product-description">{product.description}</p>
            <p className="product-price">{product.price}</p>
            <div className="product-rating">
              <Rating value={product.Rating} disabled={false} />
              <span className="productCardSpan">
                ({product.numberOfReviews}{" "}
                {product.numberOfReviews <= 1 ? "Review" : "Reviews"})
              </span>
            </div>
            <div className="stock-status">
              <span className={product.stock > 0 ? `in-stock` : `out-of-stock`}>
                {product.stock > 0
                  ? `in Stock ${product.stock} Avialable`
                  : `Out of Stock`}
              </span>
            </div>
            {product.stock > 0 && (
              <>
                <div className="quantity-controls">
                  <span className="quantity-label">Quantity:</span>
                  <button
                    className="quantity-button"
                    onClick={decreaseQuantity}
                  >
                    -
                  </button>
                  <input
                    type="text "
                    value={quantity}
                    readOnly
                    className="quantity-value"
                  />
                  <button
                    className="quantity-button"
                    onClick={increaseQuantity}
                  >
                    +
                  </button>
                </div>
                
                <button className="add-to-cart-btn" onClick={addToCart} disabled={cartLoading}>
                 {cartLoading?'Adding':' Add To Cart'}
                </button>
              </>
            )}

            <form action="" className="review-form">
              <h3>Write a Reveiw</h3>
              <Rating
                value={0}
                disabled={false}
                onRatingChange={handleChangeRating}
              />
              <textarea
                placeholder="write your review here"
                className="review-input"
              ></textarea>
              <button className="submit-review-btn">Submit Reivew</button>
            </form>
          </div>
        </div>

        <div className="reviews-container">
          <h3>Customer Review</h3>
          {product.reviews && product.reviews.length > 0 ? (
            <div className="reviews-section">
              {product.reviews.map((review, index) => (
                <div className="review-item" key={index}>
                  <div className="reveiw-header">
                    <Rating value={review.rating} disabled={false} />
                  </div>
                  <p className="review-comment">{review.comment}</p>
                  <p className="review-name">By: {review.name} </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-reviews">
              No Reviews yet Be the first to write the reveiw
            </p>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ProductDetial;
