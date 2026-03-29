import React from "react";
import "../UserStyles/Profile.css";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import PageTitle from "../components/PageTitle";

const Profile = () => {
  const { loading, isAuthenticated, user } = useSelector((state) => state.user);
  
 

  return (
    
    <div className="profile-container">
         <PageTitle title={`${user.name} Profile`}/>
      <div className="profile-image">
        <h1 className="profile-heading">My Profile</h1>

        <img
          src={user?.avatar?.url || "/images/prof1.png"}
          className="profile-image"
          alt="User Profile"
        />

        <Link to="/user/profile/update">Update</Link>
      </div>

      <div className="profile-details">
        <div className="profile-detail">
          <h2>UserName:</h2>
          <p>{user?.name}</p>
        </div>

        <div className="profile-detail">
          <h2>Email:</h2>
          <p>{user?.email}</p>
        </div>

        <div className="profile-detail">
          <h2>Joined On:</h2>
          <p>
            {user?.createdAt ? String(user.createdAt).substring(0, 10) : "N/A"}
          </p>
        </div>
      </div>

      <div className="profile-buttons">
        <Link to="/user/orders">My Orders</Link>
        <Link to="/user/password/update">Update Password</Link>
      </div>
    </div>
  );
};

export default Profile;
