import jwt from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config() 

const generateToken = (id) => {
    try {
        const token = jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: '15d'})
        return token;
    } catch(error){
        throw new Error("Could not generate a token");
    }
}

export default generateToken;