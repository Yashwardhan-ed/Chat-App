import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
    users: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    }],
    name: {
        type: String, 
        requried: true
    },
    description: {
        type: String, 
        required: true
    },
    groupchat: {
        type: boolean,
        default: false
    },
    latestMessage,
    groupAdmin : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
}, {timestamps: true})

const Chat = mongoose.model("Chat", chatSchema)

export default Chat;