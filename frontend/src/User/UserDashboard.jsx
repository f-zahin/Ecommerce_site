import React from "react";
import "../UserStyles/UserDashboard.css";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { logoutuser, removeErrors, removeSuccess } from "../features/User/UserSlice";
import { useState } from "react";

const UserDashboard = ({ user }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const[menuVisible,setMenuVisible]=useState(false);

    function ToggleMenu(){
      setMenuVisible(!menuVisible);
    }
  const options = [
    { name: "Orders", funcName: orders },
    { name: "Account", funcName: account },
    { name: "Logout", funcName: logout },
  ];

  if(user.role ==='admin'){
    options.unshift({
        name:'Admin Dashboard',funcName:Dashboard
    })
  }

  function orders(){
    navigate('/user/orders')
  }
  function account(){
    navigate('/user/profile')
  }
  function logout(){
    dispatch(logoutuser())
    .unwrap()
    .then(()=>{
      toast.success('Logout Successfully ')
      dispatch(removeSuccess())
      navigate('/user/login')
    })
    .catch((error)=>{
      toast.success('Faild to logout  ')
    })


  }
  function Dashboard(){
    navigate('/admin/dashboard')
  }
  return (
    <>
     <div className={`overlay ${menuVisible?'show':''}`} onClick={ToggleMenu}></div>
    <div className="dashboard-container">
      <div className="profile-header" onClick={ToggleMenu}>
        <img src={user.avatar.url} className="profile-avatar" />
        <span className="profile-name">{user.name}</span>
      </div>
      {menuVisible && (<div className="menu-options" >
        {options.map((item) => (
          <button type="" className="menu-option-btn" onClick={item.funcName} key={item.name}>
            {item.name}
          </button>
        ))}
      </div>)}
    </div>
    </>
  );
};

export default UserDashboard;
