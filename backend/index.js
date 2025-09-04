import express from "express";
import dotenv from  'dotenv';
import mongoose from "mongoose";
import cors from 'cors';

import chatbotRoutes from './routes/chatbot.route.js';

const app = express();
dotenv.config()

const port = process.env.PORT || 3000;

//middleware is used to parse the json data in a secured format
app.use(express.json());
app.use(cors())

//Database connection code is written here kindly proceed below for the connection
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
console.log("Connected to mongoDB")
}).catch((error)=>{
  console.log("Error connected to mongoDB:", error)
})
app.get('/', (req, res) => {
  res.send('Hello World!')
})


// now herr we will be defining the routes which we have created
app.use("/bot/v1/", chatbotRoutes)
app.listen(port, () => {
  console.log(`Server app listening on port ${port}`);
});
