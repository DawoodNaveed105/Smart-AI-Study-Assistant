import mongoose from "mongoose";

const { Schema } = mongoose;

const productSchema = new Schema({
  product: {
    Obtype: mongoose.Schema.Types.ObjectId,
    ref: "userProduct",
    required: true,
  },
});

const Product = mongoose.model("Product", userSchema);
export default Product;
