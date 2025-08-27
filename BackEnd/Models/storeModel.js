import mongoose from "mongoose";

import mongoose from "mongoose"

const {Schema} = mongoose

const storeSchema = new Schema({
    name:{
        type: String,
        required: true,
        unique: true
    },
    address:{
        type: String,
        required: true
    },
    location:{
        type: {
            type: String,
            // enum: ['Point'], // 'location.type' must be 'Point'
            required: true
        },
        coordinates: {
            type: [Number], // [longitude, latitude]
            required: true
        }
    }
},);

const Store = mongoose.model("Store", userSchema)
export default Store