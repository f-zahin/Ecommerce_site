import { profile } from "console";
import { userModel } from "../models/UserModel.js";
import { sendToken } from "../util/jwtToken.js";
import { sendEmail } from "../util/sendEmail.js";
import crypto from "crypto";
import nodemailer from 'nodemailer';

const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await userModel.create({
      name,
      email,
      password,
      avatar: {
        public_id: "this is temp id",
        url: "this temp url",
      },
    });


    return res.status(200).json({ success: true, user });
  } catch (error) {
    console.log(error.message);
  }
};

//---------------

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email or password not provided",
      });
    }

    const user = await userModel.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    const token = user.getJWTToken();
    sendToken(user, 200, res);
    res.status(200).json({ success: true, user, token });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "not retrived user" });
  }
};

//-------------

const getUser = async (req, res) => {
  try {
    const user = await userModel.find();
    res.status(200).json({ success: true, user });
  } catch (error) {
    console.log(error.message);
  }
};

const logoutUser = async (req, res, next) => {
  try {
    res.cookie("token", null, {
      expires: new Date(Date.now()),
      httpOnly: true,
    });

    res
      .status(200)
      .json({ success: true, message: "Successfully Logout User" });
  } catch (error) {
    console.log(error.message);
  }
};

// ---------------for got password------------
const requestPasswordReset = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const resetToken = user.generatePasswordToken();

    await user.save({ validateBeforeSave: false });

    const resetUrl = `http://localhost:3000/reset/${resetToken}`;

    const message = `Use the following link to reset your password: ${resetUrl}.\n\n
    this link will expire in 30 minutes \n\n if you didnot request a password reset please igoner this message`;

    await sendEmail({
      email: user.email,
      subject: "Password Recovery",
      message,
    });

    return res.status(200).json({
      success: true,
      message: "Email sent successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//--------------------------Reset Password

const resetPassword = async (req, res) => {
  const resetPasswordToken = crypto
    .createHash("sha256")
    .update(req.params.token)
    .digest("hex");

  const user = await userModel.findOne({
    resetPasswordToken,
    resetPasswordExpire: { $gt: Date.now() },
  });

  if (!user) {
    return res
      .status(500)
      .json({ success: false, message: "Invalid or User Token Expired" });
  }
  const { password, confirmpassword } = req.body;

  if (password !== confirmpassword) {
    return res
      .status(500)
      .json({ success: false, message: "Not matched password" });
  }
  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  await user.save();

  return res.status(200).json({
    success: true,
    message: "Updated Successfully",
    user,
  });
};

// get usr detial

const getUserDetials = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id);

    res.status(200).json({ success: true, user });
  } catch (error) {
    console.log(error.message);
  }
};

const updatePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword, confirmPassword } = req.body;

    // ✅ check fields
    if (!oldPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const user = await userModel
      .findById(req.user.id)
      .select("+password");

    // ✅ check old password
    const checkPassword = await user.verifyPassword(oldPassword);

    if (!checkPassword) {
      return res.status(400).json({
        success: false,
        message: "Old password is incorrect",
      });
    }

    // ✅ check new password match
    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match",
      });
    }

    // ✅ set new password
    user.password = newPassword;

    await user.save(); // will hash if middleware exists

    return res.status(200).json({
      success: true,
      message: "Password updated successfully",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const updateProfile = async (req, res) => {
  const { name, email } = req.body;
  
  const updateUserDetial = {
    name,
    email,
  };

  const user = await userModel.findByIdAndUpdate(req.user.id,
    updateUserDetial,
    {
      new: true,
      runValidators: true,
    },
  );
  return res.status(200).json({ success: true,message:'Update Profile success', user });
};

export {
  createUser,
  getUser,
  logoutUser,
  loginUser,
  requestPasswordReset,
  resetPassword,
  getUserDetials,
  updatePassword,
  updateProfile
};
