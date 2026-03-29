import React, { useEffect, useState } from "react";
import "../UserStyles/Form.css";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login, removeErrors, removeSuccess } from "../features/User/UserSlice";
import { toast } from "react-toastify";

const Logi = () => {
  const [loginEamil, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const navigate = useNavigate();

  const { loading, success, error, isAuthenticated } = useSelector(
    (state) => state.user,
  );
  const dispatch = useDispatch();

  const loginSubmit = (e) => {
    e.preventDefault();
    dispatch(login({ email: loginEamil, password: loginPassword }));
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(removeErrors());
    }
  }, [dispatch, error]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (success) {
      toast.success("Login Successfully");
      navigate('/')
      dispatch(removeSuccess());
    }
  }, [success, dispatch]);

  return (
    <>
   
    <div className="form-container container">
      <div className="form-content">
        <form action="" className="form" onSubmit={loginSubmit}>
          <div className="input-group">
            <input
              type="email"
              placeholder="Email"
              value={loginEamil}
              onChange={(e) => setLoginEmail(e.target.value)}
            />
          </div>
          <div className="input-group">
            <input
              type="password"
              placeholder="*******"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
            />
          </div>
          <button className="authBtn">Sign In</button>
          <p className="form-links">
            Forgot your Password <Link to="/user/password/forgot">Reset here</Link>
          </p>
          <p className="form-links">
            Dont have an accoutn? <Link to="/user/register">Sign up here</Link>
          </p>
        </form>
      </div>
    </div>
    </>
  );
};

export default Logi;
