import mongoose from "mongoose"

const {Schema} = mongoose

const storeSchema = new Schema({
    store:{
        Obtype: mongoose.Schema.Types.ObjectId,
        ref: "Store",
        required: true
    },
    product:{
        name:{
            type: String,
            required: true,
        },
        category:{
            type: String,
            required: true
        },
        barcode:{
            type: String,
            // required: true
        },
        price:{
            type: Number,
            required: true
        },

    },
    user:{
        Obtype: mongoose.Schema.Types.ObjectId,
        ref: "Store",
        required: true
    }
},);

const Store = mongoose.model("User", userSchema)
export default Store