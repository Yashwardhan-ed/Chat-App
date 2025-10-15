import Post from "../models/Post.model.js"


const createPost = async (req, res, next) => {
    const { userId, content, image } = req.body;
    if (!userId || !content) {
        return res.status(400).json({ message: "userId and content are required" });
    }
    try {
        const newPost = await Post.create({ user: userId, content, image });
        return res.status(201).json(newPost)
    } catch(error){
        next(error)
    }   
}