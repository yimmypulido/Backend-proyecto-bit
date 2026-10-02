import mongoose from "mongoose";
import bycript from "bcrypt";


const userSchema = mongoose.Schema({

    name:{

        type : String,
        required: true,
        

    },

    email:{

        type : String,
        required: true,
        match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Por Favor Ingrese Un Correo Valido'],
        trim: true

    },

    password:{
    
        type : String,
        required: true,
        match: [/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/, 'Contraseña Incorrecta'],
        select: true,
        trim:true

    },
    
    role:{

        type : String,
        enum : ['users', 'admin'],
        default : 'users'

    }    

})


userSchema.pre('save', async function () {

    if(!this.isModified('password')) return;

    const salt = await bycript.genSalt(10);
    this.password = await bycript.hash(this.password, salt)
    
});

userSchema.pre ('findOneAndUpdate', async function () {

    const update = this.getUpdate();
    if (!update || !update.password) return;
    const salt = await bycript.genSalt(10);
    update.password = await bycript.hash(update.password, salt)
    
} )


export const usersModel = mongoose.model('users', userSchema)