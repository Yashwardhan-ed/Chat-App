import User from "../models/User.model.js"
import Chat from "../models/Chat.model.js"
import Message from "../models/Message.model.js"
import app from "../index.js"


const postMessage = async (req, res, next) => {
    const { chatId, senderId, text } = req.body;
    if (!chatId || !senderId || !text) {
        return res.status(400).json({ message: "All fields are required" });
    }
    try {
        const newMessage = new Message({
            sender: senderId,
            content: text,
            chatroom: chatId,
            readby: senderId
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

// get conversation between two users
const getConversation = async (req, res, next) => {
    const { userId } = req.params;
    const { currentUserId } = req.userId;
    if (!userId || !currentUserId) {
        return res.status(400).json({ message: "All fields are required" });
    }
    try {
        const messages = await Message.find({
            $or: [{ sender: userId }, { recipient: currentUserId }],
            $or: [{ sender: currentUserId }, { recipient: userId }]
        })
            .populate("sender", "username email phoneNumber")
            .populate("recipient", "username email phoneNumber")
            .sort({ createdAt: 1 });
        return res.status(200).json(messages);
    } catch (error) {
        next(error)
    }
}

const getAllConverations = async (req, res, next) => {
    const { currentUserId } = req.userId;
    if (!currentUserId) {
        return res.status(400).json({ message: "userId required" });
    }
    try {
        const messages = await Message.find({
            $or: [{ sender: currentUserId }, { recipient: currentUserId }]
        })
            .populate("sender", "username email phoneNumber")
            .populate("recipient", "username email phoneNumber")
        return res.status(200).json(messages);
    } catch (error) {
        next(error)
    }
}

const markAsRead = async (req, res, next) => {

}

app.use((err, req, res, next) => {
    console.log(err);
    return res.status(500).json({ message: err.message })
})

const methods = { postMessage, getAllMessages, getConversation, getAllConverations, markAsRead }
export default methods;