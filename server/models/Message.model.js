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
    text: {
        type: String, 
        trim: true
    },
    // for frontend rendering purpose
    messageType: {
        type: String, 
        enum: ['text', 'mediaUrl'],
    },
    attachment: {
        url: {type: String},
        filetype: {
            type: String,
            enum: ['image', 'video', 'audio', 'document']
        }    
    },
    readby: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }],
}, { timestamps: true } )

const Message = mongoose.model("Message", messageSchema)

export default Message;