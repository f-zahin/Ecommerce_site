import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProductDetial from "./pages/ProductDetial";
import Products from "./pages/Products";
import Register from "./User/Register";
import Login from './User/Login';
import { useDispatch, useSelector } from "react-redux";
import { loadUser } from "./features/User/UserSlice";
import { useEffect } from "react";
import UserDashboard from "./User/UserDashboard";
import Profile from "./User/Profile";
import ProtectedRout from "./components/ProtectedRout";
import UpdateProfile from "./User/UpdateProfile";
import UpdatePassword from "./User/UpdatePassword";
import Forgot from "./User/Forgot";
import Cart from "./Cart/Cart";


function App() {
  const {isAuthenticated,user}=useSelector(state=>state.user);
  const dispatch = useDispatch();
  useEffect(()=>{
    if(isAuthenticated){
      dispatch(loadUser())
    }
  },[dispatch])

console.log(isAuthenticated,user);


  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/product/:id" element={<ProductDetial/>} />
        <Route path="/products" element={<Products/>} />
        <Route path="/products/:keyword" element={<Products/>} />
        <Route path="/user/register" element={<Register/>} />
        <Route path="/user/login" element={<Login/>} />
        <Route path="/user/profile"  element={<ProtectedRout element={<Profile/>}/>} />
        <Route path="/user/profile/update"  element={<ProtectedRout element={<UpdateProfile/>}/>} />
        <Route path="/user/password/update"  element={<ProtectedRout element={<UpdatePassword/>}/>} />
        <Route path="/user/password/forgot"  element={<Forgot/>} />
        <Route path="/user/cart"  element={<Cart/>} />


      </Routes>
      {isAuthenticated && <UserDashboard user={user}/>}
    </Router>
  );
}

export default App;