import mongoose from "mongoose";
import { productModle } from "../models/productModel.js";
import { userModel } from "../models/UserModel.js";
import { orderModel } from "../models/OrderModel.js";

const createOrdr = async (req, res) => {
  const {
    shippingInfo,
    orderItems,
    paymentInfo,
    itemPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
  } = req.body;
  const order = await orderModel.create({
    shippingInfo,
    orderItems,
    paymentInfo,
    itemPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
    paidAt: Date.now(),
    user: req.user._id,
  });
  return res.status(200).json({ succes: true, order });
};

const getSingleOrder = async (req, res) => {
  const id = req.params.id;
  const order = await orderModel.findById(id).populate("user", "name email");
  return res.status(200).json({ succes: true, order });
};

// all orders as user id
const getAllUserOrder = async (req, res) => {
  const order = await orderModel.find({ user: req.user._id });

  return res.status(200).json({ succes: true, order });
};

// all orders as admin

const AllOrder = async (req, res) => {
  const order = await orderModel.find();
  let totalamount = 0;
  order.forEach((order) => {
    totalamount += order.totalPrice;
  });
  return res.status(200).json({ succes: true, order, totalamount });
};

// update order status

const updateOrderStatus = async (req, res) => {
  const order = await orderModel.findById(req.params.id);
  if (order.orderStatus === "Delivered") {
    return res
      .status(500)
      .json({ succes: false, message: "item Deliverd already" });
  }

  await Promise.all(
    order.orderItems.map((item) => updateQunatity(item.product, item.quantity)),
  );

  order.orderStatus = req.body.status;
  if (order.orderStatus === "Delivered") {
    order.deliverdAt = Date.now();
  }
  await order.save({ validateBeforeSave: false });
  return res.status(200).json({ succes: true, order });
};

async function updateQunatity(id, quantity) {
  const product = await productModle.findById(id);

  product.stock -=quantity;
  await product.save({validateBeforeSave:false})
}

const deleteOrder = async (req,res)=>{
    const order = await orderModel.findById(req.params.id);
    if(order.orderStatus!=="Delivered"){
        return res.status(500).json({succes:true,message:'order is under Proccessing cannot be deleted'})

    }
        await order.deleteOne({_id:req.params.id})
    return res.status(200).json({succes:true,message:'Successfully Delete order'})
}

export {
  createOrdr,
  getSingleOrder,
  getAllUserOrder,
  AllOrder,
  updateOrderStatus,
  deleteOrder
};
