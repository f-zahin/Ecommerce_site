import React, { use, useEffect, useState } from "react";
import "../UserStyles/Form.css";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/footer";
import { useDispatch, useSelector } from "react-redux";
import {
  loadUser,
  removeErrors,
  UpdatetUserPassword,
} from "../features/User/UserSlice";
import bcrypt from "bcryptjs";
import PageTitle from "../components/PageTitle";
import { toast } from "react-toastify";
const UpdatePassword = () => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { loading, error, success } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const updatePasswordSubmit = (e) => {
    e.preventDefault();
    // const myForm = new FormData();
    // myForm.set('oldPassword',oldPassword);
    // myForm.set('newPassword',newPassword);
    // myForm.set('confirmPassword',confirmPassword)

    dispatch(
      UpdatetUserPassword({ oldPassword, newPassword, confirmPassword }),
    );
  };
  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(removeErrors());
    }
  }, [dispatch, error]);

  useEffect(() => {
    if (success) {
      toast.success(message);
      dispatch(removeErrors());
    }
  }, [dispatch, success]);

  return (
    <>
      <Navbar />
      <PageTitle title={"Update Password"} />
      <div className="form-container container">
        <div className="form-content">
          <form action="" className="form" onSubmit={updatePasswordSubmit}>
            <h2>Update Password</h2>
            <div className="input-group">
              <input
                type="password"
                placeholder="Old Passwrod"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
              />
            </div>
            <div className="input-group">
              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <div className="input-group">
              <input
                type="password"
                placeholder="ConfirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
            <button className="authBtn">Change Password</button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default UpdatePassword;
