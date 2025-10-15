import User from "../models/User.model.js"
import Chat from "../models/Chat.model.js"
import Message from "../models/Message.model.js"
import app from "../index.js"
import uploadToCloud from "../config/cloudinary.js"

const sendMessage = async (req, res, next) => {
    const { chatId, senderId, text } = req.body;
    let mediaUrl = null;
    if(req.file) {
        mediaUrl = await uploadToCloud(req.file.path);
    }
    if (!chatId || !senderId || !text) {
        return res.status(400).json({ message: "Invalid data passed into request" });
    }
    try {
        const newMessage = new Message({
            sender: senderId,
            text: text,
            chatroom: chatId,
            readby: senderId,
            attachment: {
                url: mediaUrl ? mediaUrl.secure_url : null,
                filetype: mediaUrl ? req.file.mimetype.split('/')[0] : null
            }
        });
        const savedMessage = await newMessage.save();
        await savedMessage.populate("sender", "username email phoneNumber");
        await savedMessage.populate("chatroom");
        await User.populate(savedMessage, { path: "readby", select: "username email phoneNumber" });
        res.status(201).json(savedMessage);
    } catch (error) {
        next(error)
    }
}

const getAllMessages = async (req, res, next) => {
    const { chatId } = req.params;
    if (!chatId) {
        return res.status(400).json({ message: "Chat ID is requried" });
    }
    try {
        const messages = await Message.find({ chatroom: chatId })
            .populate("sender", "username email phoneNumber")
            .populate("readby", "username email phoneNumber")
            .populate("chatroom");
        return res.status(200).json(messages);
    } catch (error) {
        next(error)
    }
}

const getMessages = async (req, res, next) => {
    const chatId = req.params.chatId;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    try {
        const skip = (page - 1) * limit;

        const messages = await Message.find( { chatroom: chatId })
        .populate("sender", "username email")
        .sort( {createdAt: -1} )
        .skip(skip)
        .limit(limit)

        return res.status(200).json(messages);
    } catch (error) {
        next(error);
    }
}

const markAsRead = async (req, res, next) => {
    const currentUserId = req.user_id;
    const chatId = req.params.chatId;
    try {
        const message = await Message.updateMany(
            { chatroom: chatId },
            { sender: { $ne: currentUserId } },
            { readby: { $ne: currentUserId } },
            { $addToSet: { readby: currentUserId } }
        )
        res.status(200).json({message: "Message marked as read"});
        
    } catch(error) {
        next(error)
    }
}

app.use((err, req, res, next) => {
    console.log(err);
    return res.status(500).json({ message: err.message })
})

const methods = { sendMessage, getAllMessages, markAsRead, getMessages }
export default methods;