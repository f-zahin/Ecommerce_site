import mongoose from "mongoose";


export const  dbConnection =()=> {
    mongoose.connect(process.env.DB_URL).then((data)=>{
        console.log(`Mongo DB Connection Done ${data.connection.host}`);

    }).catch((error)=>{
        console.log(error.message)
    })
}