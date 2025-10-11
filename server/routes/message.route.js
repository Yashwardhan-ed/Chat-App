import { Router } from "express";
import { getAllConversations, getConversation, postMessage, getAllMessages, markAsRead } from "../controllers/Message.controller.js"
const messageRouter = Router()

messageRouter.post('/:chatId', postMessage)
messageRouter.get('/:chatId', getAllMessages)
messageRouter.get('/conversation/:userId', getConversation)
messageRouter.get('/conversations', getAllConversations)
messageRouter.patch('/read/:messageId', markAsRead)

export default messageRouter;