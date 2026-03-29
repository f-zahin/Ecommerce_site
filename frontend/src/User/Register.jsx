import React, { useState ,useEffect} from "react";
import "../UserStyles/Form.css";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useSelector, useDispatch } from "react-redux";
import { register, removeErrors, removeSuccess } from "../features/User/UserSlice";

const Register = () => {
  const navigate  = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [avatar, setAvatar] = useState("/images/prof2.png");
  const [avatarPreview, setAvatarPrevew] = useState("/images/prof1.png");
  const { name, email, password } = user;
  const { success, loading, error } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const handleChangeValue = (e) => {
    if (e.target.name === "avatar") {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.readyState === 2) {
          setAvatarPrevew(reader.result);
          setAvatar(reader.result);
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    } else {
      setUser({ ...user, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error("Please fulfill all fields");
      return;
    }

    const myForm = new FormData();
    myForm.set("name", name);
    myForm.set("email", email);
    myForm.set("password", password);
    myForm.set("avatar", avatar);
    // for(let fail of myForm.entries()){
    //   console.log(fail[0]+" "+fail[1])
    // }

    dispatch(register({ name, email, password,avatar }));
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(removeErrors());
    }
  }, [dispatch, error]);

  useEffect(() => {
    if (success) {
      toast.success('Successfully Registarion done');
      dispatch(removeSuccess());
      console.log('Loginend')
      navigate('/');
    }
  }, [dispatch, success]);




  return (
    <div className="form-container container">
      <div className="form-content">
        <form
          action=""
          className="form"
          onSubmit={handleSubmit}
          encType="multipart/form-data"
        >
          <h2>Sign up</h2>
          <div className="input-group">
            <input
              type="text"
              placeholder="userName"
              name="name"
              onChange={handleChangeValue}
            />
          </div>
          <div className="input-group">
            <input
              type="email"
              placeholder="Email"
              name="email"
              onChange={handleChangeValue}
            />
          </div>
          <div className="input-group">
            <input
              type="password"
              placeholder="*******"
              name="password"
              onChange={handleChangeValue}
            />
          </div>
          <div className="input-group avatar-group">
            <input
              type="file"
              className="file-input"
              accept="image/"
              onChange={handleChangeValue}
              name="avatar"
            />
            <img src={avatarPreview} alt="Avatar Preiview" className="avatar" />
          </div>
          <button className="authBtn">Sign UP</button>
          <p className="form-link">
            ALreay have accoute? <Link to="/user/login">Sign in here</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
