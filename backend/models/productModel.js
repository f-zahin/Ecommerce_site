import mongoose, { Mongoose } from "mongoose";

 const  ProductSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true,'please Enter Name']
    },
    description:{
        type:String,
        required:[true,'please enter Description']
    },
    price:{
        type:Number,
        required:[true,'please enter price'],
        maxLenght:[7,'price must not excess out to 7 digit']
    },
    rating:{
        type:Number,
        default:0
    },
    image:[
        {
            public_id:{
                type:String,
                required:true
            },
            url:{
                type:String,
                required:true
            }
        }
    ],
    category:{
        type:String,
        required:[true,'please enter product category']
    },
    stock:{
        type:Number,
        required:[true,'please enter product Stock'],
        maxLenght:[5],
        default:1
    },
    numberOfReviews:{
       type:Number,
       default:0
    },
    reviews:[
        { user:{
            type:mongoose.Schema.ObjectId,
            ref:'User',
            required:true
        },
            name:{
                type:String,
                required:true,
            },
            rating:{
                type:Number,
                required:true,
            },
            comment:{
                type:String,
                required:true,
            }
        }
    ],
    user:{
        type:mongoose.Schema.ObjectId,
        ref:'User',
        required:true
    },
    createtAt:{
        type:Date,
        default:Date.now
    }
})

const productModle = mongoose.model('Product',ProductSchema);

export  {productModle};