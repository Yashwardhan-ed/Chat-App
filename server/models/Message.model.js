import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    recipient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    chatroom: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Chat", 
        required: true
    },
    content: {
        type: String,
        enum: ['video', 'image', 'text'],
        required: true        
    },
    readby: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }],
}, { timestamps: true } )

const Message = mongoose.model("Message", messageSchema)

export default Message;