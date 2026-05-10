import express from "express";
import mongoose from "mongoose";
import routes from "./Routes/TodoRoute.js";
import cors from "cors"
import dotenv from "dotenv";
import dbConnect from "./config/dataBase.js";


dotenv.config();
dbConnect();

const app = express();
const PORT = process.env.PORT || 5000;


app.use(express.json())
app.use(cors())
app.use(routes)

app.listen(PORT, () => {
  console.log("server is running");
});
