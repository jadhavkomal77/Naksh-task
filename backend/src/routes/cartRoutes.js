
import express from "express";
import validateCart from "../middleware/validateCart.js";
const router = express.Router();
router.post("/", validateCart, (req,res)=>{
  res.json({message:"Added to cart", data:req.body});
});
export default router;
