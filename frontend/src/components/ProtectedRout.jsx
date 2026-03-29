import React from 'react'
import { useSelector } from 'react-redux';
import Loader from '../components/Loader';
import { Navigate } from 'react-router-dom';
const ProtectedRout = ({element}) => {
    const  {isAuthenticated,loading}=useSelector(state=>state.user);
    if(loading){
        return <Loader />
    }
    if(!isAuthenticated){
      return  <Navigate to='/user/login' />
    }
  return element;
}

export default ProtectedRout
