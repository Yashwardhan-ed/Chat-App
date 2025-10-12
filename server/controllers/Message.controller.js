import User from "../models/User.model.js"
import Chat from "../models/Chat.model.js"
import Message from "../models/Message.model.js"


const postMessage = async (req, res) => {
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
        console.error("Error saving message:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

const getAllMessages = async (req, res) => {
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
        console.error("Error fetching messages:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

// get conversation between two users
const getConversation = async (req, res) => {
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
        .sort({ createdAt: 1});
        return res.status(200).json(messages);
    } catch (error) {
        console.error("Error fetching conversation: ",  error);
        return res.status(500).json({ message: "internal server error"})
    }
}

const getAllConverations = async (req, res) => {
    const { currentUserId } = req.userId;
    if(!currentUserId){
        return res.status(400).json({message: "userId required"});
    }
    try {
        const messages = await Message.find({
            $or: [{ sender: currentUserId }, { recipient: currentUserId}]
        })
        .populate("sender", "username email phoneNumber")
        .populate("recipient", "username email phoneNumber")
                
    } catch(error){
        return res.status(500).json({message: "Internal Server Error"})
    }
}

const markAsRead = async (req, res) => {

}

const methods = { postMessage, getAllMessages, getConversation, getAllConverations, markAsRead }
export default methods;