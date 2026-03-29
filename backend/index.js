import express from 'express';
import dotenv from 'dotenv';
import {dbConnection} from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import Userrouter from "./routes/UserRoutes.js";
import Orderrouter from './routes/OrderRoutes.js';
import cookieParser from "cookie-parser";
import { verifyUserAuth } from "./util/userAuth.js";
import cors from "cors";
//-------------
dotenv.config({path:'backend/config/.env'})
dbConnection()



const port = process.env.port;
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use('/api/product',productRoutes)
app.use('/api/user',Userrouter)
app.use('/api/order',Orderrouter)

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});