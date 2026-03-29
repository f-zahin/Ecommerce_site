import jwt from "jsonwebtoken";
import { userModel } from "../models/UserModel.js";

export const verifyUserAuth = async (req, res, next) => {
  const { token } = req.cookies;

  if (!token) {
    return next(
      res.status(500).json({ success: false, message: "please login to access resource" }),
    );
  }
  const decodedData = jwt.verify(token, process.env.JWT_SECRET_KEY);
  req.user = await userModel.findById(decodedData.id);
  next();
};

export const roleBaseAuth = (...roles) => {
  try {
    return (req, res, next) => {
      if (!roles.includes(req.user.role)) {
        return res
          .status(200)
          .json({ success: true, message: "Not Access Rolebased" });
      }
      next();
    };
    
  } catch (error) {
    console.log(error.message);
  }
};
