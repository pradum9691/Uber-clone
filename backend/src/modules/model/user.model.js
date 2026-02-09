import mongoose from 'mongoose';
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import {env} from '../../config/env.js'

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: [2, "Name must be at least 2 characters"],
        maxlength: [50, "Name connot exceed 50 characters"]
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    phone: {
        type: String,
        required: [true, "phone number is required"],
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [6, "Password must be at least 6 characters"],
        select: false
    },
    role: {
        type: String,
        enum: {
            values: ["RIDER", "DRIVER"],
            message: "Role must be either RIDER or DRIVER"
        },
        default: "RIDER"
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
})

userSchema.index({email: 1});

userSchema.pre("save", async function () {
    if(!this.isModified("password")){
        return;
    };
    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.generateAuthToken = function () {
    return jwt.sign(
        {
            _id: this._id,
            role: this.role
        },
        env.JWT_SECRET,
        {
            expiresIn: env.JWT_EXPIRES_IN
        }
    )
}

export const User = mongoose.model("User", userSchema);