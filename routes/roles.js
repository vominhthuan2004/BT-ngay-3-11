const express = require("express");
const router = express.Router();

const Role = require("../schemas/role.schema");
const User = require("../schemas/user.schema");


// CREATE ROLE
router.post("/", async(req,res)=>{
    try{

        const role = new Role(req.body);

        await role.save();

        res.json(role);

    }catch(err){
        res.status(500).json(err.message);
    }
});


// GET ALL ROLE
router.get("/", async(req,res)=>{
    try{

        const roles = await Role.find();

        res.json(roles);

    }catch(err){
        res.status(500).json(err.message);
    }
});


// GET ROLE BY ID
router.get("/:id", async(req,res)=>{
    try{

        const role = await Role.findById(req.params.id);

        res.json(role);

    }catch(err){
        res.status(500).json(err.message);
    }
});


// UPDATE ROLE
router.put("/:id", async(req,res)=>{
    try{

        const role = await Role.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );

        res.json(role);

    }catch(err){
        res.status(500).json(err.message);
    }
});


// DELETE ROLE
router.delete("/:id", async(req,res)=>{
    try{

        await Role.findByIdAndDelete(req.params.id);

        res.json({message:"Role deleted"});

    }catch(err){
        res.status(500).json(err.message);
    }
});


// GET USERS BY ROLE
router.get("/:id/users", async(req,res)=>{
    try{

        const users = await User.find({
            role:req.params.id,
            deleted:false
        }).populate("role");

        res.json(users);

    }catch(err){
        res.status(500).json(err.message);
    }
});


module.exports = router;