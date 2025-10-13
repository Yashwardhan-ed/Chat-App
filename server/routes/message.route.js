import { Router } from "express";
import { getAllConversations, getConversation, postMessage, getAllMessages, markAsRead } from "../controllers/Message.controller.js"
import isAuth from "../middlewares/isAuth.js";
const messageRouter = Router()

messageRouter.post('/:chatId', isAuth, postMessage)
messageRouter.get('/:chatId', isAuth, getAllMessages)
messageRouter.get('/conversation/:userId', isAuth, getConversation)
messageRouter.get('/conversations', isAuth, getAllConversations)
messageRouter.patch('/read/:messageId', isAuth, markAsRead)

export default messageRouter;