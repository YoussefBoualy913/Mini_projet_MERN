import User  from "../models/User.js";

export async  function getAll(req,res){
     try {
          const users = await User.find();
          res.status(200).json(users);
     } catch (error) {
          res.status(500).json({message:"errur de server"});
     }
};

export async  function grtUserBuId(req,res){
     try {
          const user = await User.findById(req.params.id);
          if (!user) return res.status(404).json({message:"user not found"})
          res.status(200).json(user);
     } catch (error) {
          res.status(500).json({message:"errur de server"});
     }
};



export async  function create(req,res){
    try {
     const {name,email} = req.body;
     
     const newUser = new User({name,email});
     console.log(req.body);
     await newUser.save();
          res.status(201).json({message:"user creted avec sucsuful"});
    } catch (error) {
     res.status(500).json({message:"errur en cree de user",error});
    }
};




export async function update(req,res){

    try {
     const {name,email} = req.body;
     await User.findByIdAndUpdate(req.params.id,{name,email},{new:true});

      res.status(200).json({message:"user updated avec sucsuful"});
    } catch (error) {
      res.status(500).json({message:"errur en update de user",errur});
    }
};

export async function destroy(req,res){

    try {
     const deleteUser = await User.findByIdAndDelete(req.params.id);

      res.status(200).json({message:"user delete avec sucsuful"});
    } catch (error) {
      res.status(500).json({message:"errur en delete de user",errur});
    }
};

