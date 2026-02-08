
export default function(req,res,next){
  const {productId, quantity} = req.body;
  if(!productId || quantity<=0){
    return res.status(400).json({message:"Invalid cart data"});
  }
  next();
}
