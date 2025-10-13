import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
    users: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    }],
    name: {
        type: String, 
        required: true
    },
    description: {
        type: String, 
        required: false
    },
    groupChat: {
        type: Boolean,
        default: false
    },
    latestMessage: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Message"
    },
    groupAdmin : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    updatedAt: {
        type: String,
    }
}, {timestamps: true})

chatSchema.index({name: 'text'})

const Chat = mongoose.model("Chat", chatSchema)

export default Chat;