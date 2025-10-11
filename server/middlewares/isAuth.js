import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
    const token = req.cookies.token;

    try {
        if(!token){
            return res.status(400).json({message: "Token not found"})
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log(decoded);
        req.userId = decoded.id;
        next()
    } catch(error){
        return res.status(400).json({message: "token is not valid"})
    }
}

export default isAuth;