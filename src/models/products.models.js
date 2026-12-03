import mongoose from "mongoose";

const productSchema = mongoose.Schema({

    name: {

        type: String,
        unique: true,
        required: true

    },

    price: {

        type: Number,
        required: true,
        minLength: [1, 'El Precio No Puede Ser Cero']

    },

    description: {

        type: String,
        required: true

    },

    image:{

        type: String,
        required: true

    },
    category: {
        type: String,
        enum: ['salado', 'dulce', 'especialidad'],
        trim: true,
        lowercase: true
    },
    badge: { type: String, trim: true },
    tags: [{ type: String, trim: true }],
    homePrice: { type: Number, min: 0 }

})

export const productsModel = mongoose.model('products', productSchema)