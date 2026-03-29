import React from "react";
import PageTitle from "../components/PageTitle";
import Navbar from "../components/Navbar";
import Footer from "../components/footer";
import "../CartStyles/Cart.css";

const Cart = () => {
  return (
    <div>
      <PageTitle title={"Cart"} />
      <Navbar />
      <div className="cart-page">
        <div className="cart-items">
        <h3>Your Cart</h3>
          <div className="cart-items-heading">
            <div className="cart-table">
              <div className="cart-table-header">
                <div className="header-product">Product</div>
                <div className="header-quantity">Quantity</div>
                <div className="header-total item-total-heading">
                  Item Total
                </div>
                <div className="header-action">Actions</div>
              </div>

              {/* Cart Items*/}
              <div className="cart-item">
                <div className="item-info">
                  <img src="" alt="Product-Image" className="item-image" />
                  <div className="item-details">
                    <h3 className="item-name">Mobile</h3>
                    <p className="item-price">
                      <strong>Price:</strong>200/-
                    </p>
                    <p className="item-quantity">
                      <strong>Quantity:</strong>5
                    </p>
                  </div>
                </div>

                {/* Quantity Controls*/}
                <div className="quantity-controls">
                  <button className="quantity-button decrease-btn">-</button>
                  <input
                    type="text"
                    value={1}
                    readOnly
                    className="quantity-input"
                  />
                  <button className="quantity-button increase-btn">+</button>
                </div>

                <div className="item-total">
                    <span className="item-total-price">200.00/</span>
                </div>
                <div className="item-actions">
                    <button className="update-item-btn">Update</button>
                    <button className="remove-item-btn">Update</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Price Summary*/}
            <div className="price-summary">
                <h3 className="price-summary-heading">Price Summary</h3>
                <div className="summary-item">
                    <p className="summary-label">SubToal:</p>
                    <p className="summary-value">200/-</p>
                </div>
                <div className="summary-item">
                    <p className="summary-label">Tax(18%):</p>
                    <p className="summary-value">10/-</p>
                </div>
                <div className="summary-item">
                    <p className="summary-label">Shipping:</p>
                    <p className="summary-value">50/-</p>
                </div>
                <div className="summary-total">
                    <p className="to-label">Total:</p>
                    <p className="summary-value">50/-</p>
                </div>
                <button className="checkout-btn">Proceed to Checkout</button>

            </div>
      </div>
      <Footer />
    </div>
  );
};

export default Cart;
