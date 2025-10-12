import Chat from "../models/Chat.model.js";

// @desc    create new chat 
// @route   /api/chat/
const createChat = async (req, res) => {
    const { userId, name } = req.body;
    if (!userId) {
        return res.status(400).json({ message: "userId is required" });
    }
    try {
        const newChat = await Chat.create({ users: [userId], name: name || "sender"});
        return res.status(201).json(newChat)
    } catch(error){
        return res.status(500).json({message: "Internal Server Error"});
    }
}

// @desc    create a group chat
// @route   /api/chat/newgroupchat
const createGroupChat = async (req, res) => {
    const newGroupchat = req.newGroupChat;
    try {
        const groupChat = await Chat.create(newGroupchat);
        return res.status(201).json(groupChat);
    } catch(error){
        return res.status(500).json({message: "Internal Server Error"})
    }
}

// @desc    access a chat
// @route   /api/chat/accesschat
const accessChat = async (req, res) => {

}

// @desc    fetch all the user chats
// @route   /api/chat/allchats
const fetchChats = async (req, res) => {
    try {
        const chats = await Chat.find({});
        return res.status(200).json(chats);
    } catch(error){
        return res.status(500).json({message: "Internal Server Error"})
    }
}

// @desc    fetch chat by name
// @route   /api/chat/search/:chatName
const searchChat = async (req, res) => {
    const searchTerm = req.params.chatName;
    try {
        const chat = await Chat.find(
            { $text: { $search: searchTerm} },
            { score: { $meta: 'textScore'} }
        ).sort(
            {score: {$meta: 'textScore'} }
        )
        return res.status(200).json(chat)
    } catch(error){
        return res.status(500).json({message: "Internal Server Error"})
    }
}

// @desc    rename the group chat
// @route   /api/chat/renamegroup
const renameGroup = async (req, res) => {
    const { chatId, chatName } = req.body;
    try {
        const updatedChat = await Chat.findByIdAndUpdate(
            chatId,
            { name: chatName },
            { new: true }
        )
        return res.status(200).json(updatedChat);
    } catch(error){
        return res.status(500).json({message: "Internal Server Error"})
    }
}

// @desc    add user to group
// @route   /api/chat/addtogroup
const addToGroup = async (req, res) => {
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
        return res.status(500).json({message: "Internal Server Error"})
    }
}

// @desc    remove a user from a group chat
// @route   /api/chat/removefromgroup
const removeFromGroup = async (req, res) => {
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
        return res.status(500).json({message: "Internal Server Error"})
    }
}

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
    accessChat
};