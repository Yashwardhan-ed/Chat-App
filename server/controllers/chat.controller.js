import Chat from "../models/Chat.model.js";
// do not import app here to avoid circular dependency with server/index.js
import User from "../models/User.model.js";
import Message from "../models/Message.model.js";

// @desc    create new chat 
// @route   /api/chat/
const createChat = async (req, res, next) => {
    const { userId, name } = req.body;
    if (!userId) {
        return res.status(400).json({ message: "userId is required" });
    }
    try {
        const newChat = await Chat.create({ users: [userId], name: name || "sender"});
        return res.status(201).json(newChat)
    } catch(error){
        next(error)
    }
}

// @desc    create a group chat
// @route   /api/chat/newgroupchat
const createGroupChat = async (req, res, next) => {
    const newGroupchat = req.newGroupChat;
    try {
        const groupChat = await Chat.create(newGroupchat);
        return res.status(201).json(groupChat);
    } catch(error){
        next(error)
    }
}

// @desc    create or fetch one-one chat
// @route   /api/chat/accesschat
const accessChat = async (req, res, next) => {
    const userId = req.user_id;
    const currentUserId = req.params.id;

    if(!userId) {
        return res.status(400).json({message: "userId param not sent"});
    }
    let isChat = await Chat.find({
        $and: [
            {groupChat: false},
            { users: { $all: [currentUserId, userId] } }
        ]
    })

    if(isChat) {
        isChat = await User.populate(isChat, {
            path: "latestMessage.sender",
            select: "username email"
        })
        return res.status(200).json(isChat);
    } else {
        var newChatObject = {
            name: "sender",
            users: [userId, currentUserId],
            groupChat: false
        }
    }

    try {
        const newChat = await Chat.create(newChatObject)
        const fullChat = await Chat.findOne({ _id: newChat._id})
        .populate("users")
        .populate("-password")
        return res.status(201).json(fullChat);
    } catch(error) {
        next(error);
    }
}

// @desc    fetch all the user chats
// @route   /api/chat/allchats
const fetchChats = async (req, res, next) => {
    try {
        const chats = await Chat.find({}).sort({updatedAt : -1})
        .populate("users")
        .populate("latestMessage")
        return res.status(200).json(chats);
    } catch(error){
        next(error)
    }
}

// @desc    search within a chat
// @route   /api/chat/search/:chatId
const searchChat = async (req, res, next) => {
    const searchTerm = req.query.searchTerm;
    const chatId = req.params.chatId;
    try {
        const chat = await Message.find(
            { chatroom: chatId },
            { $text: { $search: searchTerm} },
            { score: { $meta: 'textScore'} }
        ).sort(
            {score: {$meta: 'textScore'} }
        )
        return res.status(200).json(chat)
    } catch(error){
        next(error)
    }
}

// @desc    rename the group chat
// @route   /api/chat/renamegroup
const renameGroup = async (req, res, next) => {
    const { chatId, chatName } = req.body;
    try {
        const updatedChat = await Chat.findByIdAndUpdate(
            chatId,
            { name: chatName },
            { new: true }
        )
        return res.status(200).json(updatedChat);
    } catch(error){
        next(error)    
    }
}

// @desc    add user to group
// @route   /api/chat/addtogroup
const addToGroup = async (req, res, next) => {
    const { chatId, userId } = req.body;
    try {
        const updatedChat = await Chat.findByIdAndUpdate(
            chatId, 
            { $addToSet: { users: userId } },
            { new: true }
        )
        .populate("users", "-password")
        .populate("groupAdmin", "-password")
        if(!updatedChat){
            return res.status(404).json({message: "User not found"})
        }
        return res.status(200).json({message: "User added to Group"});
    } catch(error){
        next(error)
    }
}

// @desc    validate group chat
async function validateGroupChat(req, res, next) {
    const chatId = req.body;
    try {
        const chat = await Chat.findById(chatId);
        if(!chatId) {
            return res.status(400).json({message: "chatId param not sent"})
        }
        const { groupChat } = chat;
        if(!groupChat) {
            return res.status(409).json({message: "Not a group chat"})
        } 
        next();
    } catch(error) {
        next(error);
    }
}

// @desc    remove a user from a group chat
// @route   /api/chat/removefromgroup
const removeFromGroup = async (req, res, next) => {
    const { chatId, userId } = req.body;
    try {
        const updatedChat = await Chat.findByIdAndUpdate(
            chatId, 
            { $pull: { users: userId } },
            { new: true }
        )
        .populate("users", "-password")
        .populate("groupAdmin", "-password")
        if(!updatedChat){
            return res.status(404).json({message: "User not found"})
        }
        return res.status(200).json({message: "User removed from Group"});
    } catch(error){
        next(error)
    }
}

// Controller should not register app-level middleware. Error handling is
// centralized in server/index.js to avoid circular imports.

export default { 
    createChat, 
    createGroupChat, 
    fetchChats,
    searchChat,
    renameGroup,
    addToGroup,
    removeFromGroup,
    accessChat
};

export {
    createChat,
    createGroupChat,
    fetchChats,
    searchChat,
    renameGroup,
    addToGroup,
    removeFromGroup,
    accessChat,
};