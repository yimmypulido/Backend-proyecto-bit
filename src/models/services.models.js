import mongoose from "mongoose";


const serviceSchema = mongoose.Schema({

    name: { 

        type : String,
        required : true,

    },

    address: {

        type: String,
        required : true

    },

    phone: {

        type: Number,
        required: true 

    },

    product: {

        type: String,
        required: true,

    }


})

export const servicesModel = mongoose.model('services', serviceSchema)