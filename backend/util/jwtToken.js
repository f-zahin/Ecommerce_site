
export const  sendToken = (user,status,res)=>{

    const token = user.getJWTToken();

    // for Cookies setting
    const options ={
        expires :new Date(Date.now()+process.env.COOKIE_EXPIRE*24*60*60*1000),
        httpOnly:true
    }
    
    return res.status(status).cookie('token',token,user);
    
}