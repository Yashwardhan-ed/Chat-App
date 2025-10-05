import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
    members: [{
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
})

const Chat = mongoose.model("Chat", chatSchema)

export default Chat;