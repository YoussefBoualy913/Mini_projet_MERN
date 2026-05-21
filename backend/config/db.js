import mongoose from "mongoose";

export const connect = async () =>{


    
    try{
       await  mongoose.connect(process.env.MONGO_URL); 
       console.log("connection succeful");
       
    }catch (error) {
   console.log("errur",error);

    }
}