import mongoose from "mongoose";
import validator from "validator";


const userSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true,
        validate: {
            validator: (value) => /^[a-zA-Z\s]+$/.test(value), 
            message: (props) => `${props.value} is not a valid name! Only letters and spaces are allowed.`
        } 
    },
    email: {
        type: String,
        required: true,
        unique: true,
        validate: {
            validator: (value) => validator.isEmail(value), 
            message: (props) => `${props.value} is not a valid email!`
        }
    },
    password: { 
        type: String, 
        required: true, 
        minlength: 6,
        validate: {
            validator: function(value) {
                // At least one lowercase, one uppercase, one digit, one special char, min 6 chars
                const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{6,}$/;
                // Password must not be the same as name or email
                if (!strongRegex.test(value)) return false;
                if (this.name && value === this.name) return false;
                if (this.email && value === this.email) return false;
                return true;
            },
            message: (props) => 
                `Password must be at least 6 characters long, contain at least one uppercase letter, one lowercase letter, one number, one special character, and must not be the same as your name or email.`
        }
    },
    role: {
        type: String,
        enum: ['user', 'admin', 'moderator'],
        default: 'user'
    },
    birthdate: {    
        type: Date, 
        validate: {
            validator: (value) => {
                if (!value) return true;    
                const ageDifMs = Date.now() - value.getTime();
                const ageDate = new Date(ageDifMs); 
                const age = Math.abs(ageDate.getUTCFullYear() - 1970);
                return age >= 13; 
            },
            message: (props) => `User must be at least 13 years old.`
        }
    }, age: {
        type: Number,
        min: [13, 'Age must be at least 13'],
        max: [120, 'Age must be at most 120'],
        validate: {
            validator: Number.isInteger,
            message: (props) => `${props.value} is not an integer value`
        }
    },
    enrolledCourses: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course'
    }],
    createdAt: { type: Date, default: Date.now }

});


export const User = mongoose.model("User", userSchema);