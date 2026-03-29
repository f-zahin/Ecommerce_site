import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/footer";
import "../UserStyles/Form.css";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { removeErrors, removeSuccess, UpdatetUserProfile } from "../features/User/UserSlice";

const UpdateProfile = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatar, setAvatar] = useState("");
  const [avatarPreview, setAvatarPreview] = useState("./images/prof1.png");

  const { user, error, success, loading } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const ProfileImageUpdate = (e) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (reader.readyState === 2) {
        setAvatarPreview(reader.result);
        setAvatar(reader.result);
      }
    };
    reader.readAsDataURL(e.target.files[0]);
  };

  const updateSubmit = (e) => {
    e.preventDefault();
    const myForm = new FormData();
    myForm.set("name", name);
    myForm.set("email", email);
    myForm.set("avatar", avatar);
    dispatch(UpdatetUserProfile(myForm));
  };

  useEffect(()=>{
    if(user){
        setName(user.name);
        setEmail(user.email);
        setAvatarPreview(user?.avatar?.url || "/images/prof1.png")
    }
  },[useDispatch])

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(removeErrors());
    }
  }, [dispatch, error]);

  useEffect(() => {
    if (success) {
      toast.success(success);
      dispatch(removeSuccess());
      navigate('/user/profile')
    }
  }, [dispatch, success]);

  return (
    <>
      <Navbar />
      <div className="container update-container">
        <div className="form-content">
          <form
            className="form"
            encType="multipart/form-data"
            onSubmit={updateSubmit}
          >
            <h2>Update Profile</h2>
            <div className="input-group avatar-group">
              <input
                type="file"
                accept="image/"
                className="file-input"
                onChange={ProfileImageUpdate}
              />
              <img src={avatar} alt="User Profile" className="avatar" name="avatar" />
            </div>
            <div className="input-group">
              <input
                name="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="input-group">
              <input
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <button className="authBtn">Update </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default UpdateProfile;
