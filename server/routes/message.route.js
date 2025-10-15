import { Router } from "express";
import { sendMessage, getAllMessages, markAsRead } from "../controllers/Message.controller.js"
import isAuth from "../middlewares/isAuth.js";
import upload from "../middlewares/multer.js";
const messageRouter = Router()

messageRouter.post('/:chatId', isAuth, upload.single('attachment'), sendMessage)
messageRouter.get('/:chatId', isAuth, getAllMessages)
messageRouter.patch('/read/:messageId', isAuth, markAsRead)

export default messageRouter;