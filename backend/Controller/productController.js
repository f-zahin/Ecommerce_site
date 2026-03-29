import { productModle } from "../models/productModel.js";
import { userModel } from "../models/UserModel.js";
import { apiFunctionality } from "../util/apiFunctionality.js";
import { sendToken } from "../util/jwtToken.js";

const createProduct = async (req, res) => {
  try {
    req.body.user = req.user.id;
    const Product = await productModle.create(req.body);
    return res.status(201).json({ success: true, Product });
  } catch (error) {
    console.log(error.message);
  }
};

const getProducts = async (req, res) => {
  try {
    const ApiFunctionality = new apiFunctionality(
      productModle.find(),
      req.query,
    ).search();

    const products = await ApiFunctionality.query;
    return res.status(200).json({ success: true, products });
  } catch (error) {
    console.log('no product found');
    return res.status(505).json({ success: false, message:'no product found' });
  }
};

const updateProduct = async (req, res) => {
  try {
    const id = req.params.id;
    let updateProduct = await productModle.findByIdAndUpdate(id, req.body, {
      runValidators: true,
    });
    if (!updateProduct) {
      return res
        .status(500)
        .json({ success: false, message: "ProductNotFound " });
    }

    return res.status(200).json({ success: true, updateProduct });
  } catch (error) {}
};

const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;
    let deleteProduct = await productModle.findByIdAndDelete(id);
    if (!deleteProduct) {
      return res
        .status(500)
        .json({ success: false, message: "Not exist to Delete the product" });
    }
    return res
      .status(200)
      .json({ success: true, message: "Deleted Succesfully" });
  } catch (error) {}
};

const getSingleProduct = async (req, res) => {
  try {
    const id = req.params.id;

    let product = await productModle.findById(id);
    if (!product) {
      return res
        .status(500)
        .json({ success: false, message: "not Retrived Single Product" });
    }

    return res.status(200).json({ success: true, product });
  } catch (error) {
    return res.status(505).json({ success: false, message:'Not found product detial' });
  }
};

const getAllProducts = async (req, res) => {
  const products = await productModle.find();
  return res.status(200).json({
    success: true,
    message: "Retrived All products as admin",
    products,
  });
};

const getSingleUser = async (req, res) => {
  const id = req.params.id;
  const user = await userModel.findById(id);
  if (!user) {
    return res
      .status(500)
      .json({ success: false, message: "not found user id is wrong ", user });
  }
  return res
    .status(200)
    .json({ success: true, message: "Retrived  Users  admin", user });
};

const changingUserRole = async (req, res) => {
  const { role } = req.body;
  const newRoleUpdate = {
    role,
  };
  const user = await userModel.findByIdAndUpdate(req.user.id, newRoleUpdate, {
    new: true,
    runValidators: true,
  });

  if (!user) {
    return res
      .status(500)
      .json({ success: false, message: "not found user to change role" });
  }
  return res
    .status(200)
    .json({ success: true, message: "successfuly updatd role" });
};

const deleteUser = async (req, res) => {
  const user = await userModel.findByIdAndDelete(req.params.id);
  return res
    .status(200)
    .json({ success: true, message: "Successfully Deleted the User" });
};

const createReviewsForProduct = async (req, res) => {
  const { comment, rating, productId } = req.body;

  const Review = {
    user: req.user._id,
    name: req.user.name,
    rating: Number(rating),
    comment,
  };

  const product = await productModle.findById(productId);
  const reviewExists = product.reviews.find(
    (review) => review.user.toString() === req.user.id,
  );
  if (reviewExists) {
    product.reviews.forEach((reveiw) => {
      if (reveiw.user.toString() === req.user.id) {
        ((reveiw.rating = rating), (reveiw.comment = comment));
      }
    });
  } else {
    product.reviews.push(Review);
  }
  product.numberOfReviews = product.reviews.length;
  let sum = 0;
  product.reviews.forEach((reivew) => {
    sum += reivew.rating;
  });
  product.rating =
    sum / product.reviews.length > 0 ? product.reviews.length : 0;

  await product.save({ validateBeforeSave: false });
  return res.status(200).json({ success: true, product });
};

const getReviews = async (req, res) => {
  try {
    const product = await productModle.findById(req.query.id);
    if (!product) {
      res
        .status(500)
        .json({ success: false, message: "not found product get reviews" });
    }

    return res.status(200).json({ success: true, reviews: product.reviews });
  } catch (error) {
    return res
      .status(500)
      .json({ success: true, message: "could not retrived Reviews" });
  }
};

const deleteReviews = async (req,res)=>{
  try{

    const product=await productModle.findById(req.query.productId);
    const reviews = product.reviews.filter(review=>review._id.toString() !== req.query.reviewId.toString())

    let sum=0;
    reviews.forEach(review => {
        sum+=review.rating
    });
    const rating = reviews.length>0?reviews.length:0;
    const numberOfReviews=reviews.length;
    await productModle.findByIdAndUpdate(req.query.productId,{
      reviews,
      rating,
      numberOfReviews
    },{
      new:true,
      runValidators:true
    })

    return res.status(200).json({success:true,message:'Successfully Deleted reviews'})


  }catch(error){
    console.log(error)
  }
}

export {
  createProduct,
  getProducts,
  updateProduct,
  deleteProduct,
  getSingleProduct,
  getAllProducts,
  getSingleUser,
  changingUserRole,
  deleteUser,
  createReviewsForProduct,
  getReviews,
  deleteReviews
};
