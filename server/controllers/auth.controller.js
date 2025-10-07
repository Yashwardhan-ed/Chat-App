import bcrypt from "bcryptjs";
import User from "../models/User.model.js";
import { genSalt } from "bcryptjs";
import generateToken from "../config/token.js";

const signup = async (req, res) => {
    const { username, email, phoneNumber, password } = req.body

    try {
        const user = await User.findOne({
            $or: {
                email: email,
                phoneNumber: phoneNumber
            }
        })
        if(user){
            return res.status(409).json({message: "User already exists"})
        }
        if(password.length < 6){
            return res.status(400).json({message: "Password must be atleast 6 characters long"})
        }
        // for proper password validation, use regex
        // const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,32}$/;
        // strongPasswordRegex.test(password);
        const salt = await genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)
        const newUserObject = {
            username: username,
            password: hashedPassword,
        }
        if(email){
            newUserObject.email = email
        }
        if(phoneNumber){
            newUserObject.phoneNumber = phoneNumber
        }

        const newUser = await User.create(newUserObject)

        const token = generateToken(user._id)
        console.log(token)

        req.cookie('token', token, {
            maxAge : 15 * 24 * 60 * 60 * 1000,
            httpOnly: true,
            sameSite: true
        })

        const safeUser = newUser.toObject();
        delete safeUser.password;

        return res.status(201).json({ message: "User created successfully", user: safeUser });

    } catch(error){
        return res.status(500).json({message: "Internal Server Error"})
    }
}

const signin = async (req, res) => {
    const { email, phoneNumber, password } = req.body;

    try {
        const user = await User.findOne({
            $or: {
                email: email,
                phoneNumber: phoneNumber
            }
        })
        if(!user){
            return res.status(404).json({message: "User not found"})
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(401).json({message: "Invalid Password"})
        }

        const token = generateToken(user._id)

        res.cookie('token', token, {
            httpOnly: true,
            sameSite: true,
            maxAge: 15 * 24 * 60 * 60 * 1000
        })
        
        return res.status(200).json({message: "Login Successful!"})

    } catch(error){
        return res.status(500).json({message: "Internal Server Error"})
    }
}

export default {signup, signin};