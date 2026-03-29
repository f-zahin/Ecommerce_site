import React, { useEffect, useState } from "react";
import "../UserStyles/Form.css";
import Navbar from "../components/Navbar";
import PageTitle from "../components/PageTitle";
import Footer from "../components/footer";
import { useDispatch, useSelector } from "react-redux";
import { forgotPassword, removeErrors } from "../features/User/UserSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Forgot = () => {
  const {loading, error, success, user} = useSelector(state=>state.user);
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
    const navigate =useNavigate();

  const ForgotPassword = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.set("email", email);
    dispatch(forgotPassword(formData));
  };

  useEffect(() => {
    if (error) {
      toast.error(error.message);
      dispatch(removeErrors());
    }
  }, [dispatch, error]);


  useEffect(() => {
      if (success) {
        toast.success(message);
        dispatch(removeErrors());
        navigate('/')
      }
    }, [dispatch, success]);

  return (
    <>
      <Navbar />
      <PageTitle title={"Forgot Password"} />
      <div className="container forgot-container">
        <div className="form-content email-group">
          <form action="" className="form" onSubmit={ForgotPassword}>
            <h2>Forgot Password</h2>
            <div className="input-group">
              <input
                type="email"
                placeholder="Enter your Registerd Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button className="authBtn">Send</button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Forgot;
