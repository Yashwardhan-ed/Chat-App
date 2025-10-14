import { Router } from "express";
import { sendMessage, getAllMessages, markAsRead } from "../controllers/Message.controller.js"
import isAuth from "../middlewares/isAuth.js";
const messageRouter = Router()

messageRouter.post('/:chatId', isAuth, sendMessage)
messageRouter.get('/:chatId', isAuth, getAllMessages)
messageRouter.patch('/read/:messageId', isAuth, markAsRead)

export default messageRouter;