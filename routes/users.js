var express = require("express");
var router = express.Router();

const User = require("../schemas/user.schema");

// CREATE USER
router.post("/", async (req, res) => {
  try {

    const user = new User(req.body);

    await user.save();

    res.json(user);

  } catch (err) {
    res.status(500).json(err.message);
  }
});


// GET ALL USERS
router.get("/", async (req, res) => {
  try {

    const users = await User.find().populate("role");

    res.json(users);

  } catch (err) {
    res.status(500).json(err.message);
  }
});


// GET USER BY ID
router.get("/:id", async (req, res) => {
  try {

    const user = await User.findById(req.params.id).populate("role");

    res.json(user);

  } catch (err) {
    res.status(500).json(err.message);
  }
});


// UPDATE USER
router.put("/:id", async (req, res) => {
  try {

    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(user);

  } catch (err) {
    res.status(500).json(err.message);
  }
});


// DELETE USER (soft delete)
router.delete("/:id", async (req, res) => {
  try {

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { deleted: true },
      { new: true }
    );

    res.json({ message: "User deleted" });

  } catch (err) {
    res.status(500).json(err.message);
  }
});

// ENABLE USER
router.post("/enable", async (req,res)=>{
  try{

    const user = await User.findOneAndUpdate(
      {
        username:req.body.username,
        email:req.body.email
      },
      { status:true },
      { new:true }
    );

    if(!user){
      return res.status(404).json({message:"User not found"});
    }

    res.json(user);

  }catch(err){
    res.status(500).json(err.message);
  }
});


// DISABLE USER
router.post("/disable", async (req,res)=>{
  try{

    const user = await User.findOneAndUpdate(
      {
        username:req.body.username,
        email:req.body.email
      },
      { status:false },
      { new:true }
    );

    if(!user){
      return res.status(404).json({message:"User not found"});
    }

    res.json(user);

  }catch(err){
    res.status(500).json(err.message);
  }
});
module.exports = router;