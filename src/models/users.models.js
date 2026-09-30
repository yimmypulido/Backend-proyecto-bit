import mongoose from "mongoose";


const userSchema = mongoose.Schema({

    name:{

        type : String,
        required: true,
        match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Por Favor Ingrese Un Correo Valido']

    },

    email:{

        type : String,
        required: true,


    },

    password:{
    
        type : String,
        required: true,
        match: [/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/, 'Contraseña Incorrecta'],
        select: false 

    },
    
    role:{

        type : String,
        enum : ['users', 'admin'],
        default : 'admin'

    }    

})


userSchema.pre ('saved', async function () {

    if(!this.ismodified('password')) return;

    const salt = await bycript.genSalt(10);
    update.password = await bycript.hash(update.password, salt)
    
})