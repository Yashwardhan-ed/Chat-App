import { Router } from "express";
import isAuth from "../middlewares/isAuth.js"
import { createChat, createGroupChat, fetchChats, searchChat, renameGroup, addToGroup, removeFromGroup, accessChat } from "../controllers/chat.controller.js"
import validateGroupChat from "../middlewares/validateGroupChat.js";
const chatRouter = Router()

chatRouter.post('/', isAuth, createChat)
chatRouter.get('/:userId', isAuth, fetchChats)
chatRouter.post('/group', isAuth, validateGroupChat, createGroupChat)
chatRouter.get('/accesschat', isAuth, accessChat)
chatRouter.get('/search/:chatId', isAuth, searchChat)
chatRouter.patch('/renamegroup', isAuth, validateGroupChat, renameGroup)
chatRouter.post('/addtogroup', isAuth, validateGroupChat, addToGroup)
chatRouter.post('/removefromgroup', isAuth, validateGroupChat, removeFromGroup)

export default chatRouter;