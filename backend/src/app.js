import express from 'express';  
import router  from './routes/UserseRoutes.js';
import {connect}  from '../config/db.js';
import dotenv from "dotenv";
import ratelimiter from './middleware/ratelimiter.js';
import cors from "cors";


  const app = express();
  dotenv.config();
  
  

//middleware
app.use(cors({
  origin:"http://localhost:5173",
}))
app.use(express.json());
app.use(ratelimiter);

app.use((req,res,next) => {
  console.log("her is a middleware");
  next();
});

app.use("/api/users" ,router);


connect().then(()=>{
  
  app.listen(process.env.PORT, ()=>{
      console.log("server run in port:5001");
      
  })
})

        