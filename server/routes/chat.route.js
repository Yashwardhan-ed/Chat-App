import { Router } from "express";
import { createChat, createGroupChat, fetchChats, searchChat, renameGroup, addToGroup, removeFromGroup, accessChat } from "../controllers/chat.controller.js"
import validateGroupChat from "../middlewares/validateGroupChat.js";
const chatRouter = Router()

chatRouter.post('/', createChat)
chatRouter.get('/:userId', fetchChats)
chatRouter.post('/group', validateGroupChat, createGroupChat)
chatRouter.get('/accesschat', accessChat)
chatRouter.get('/:chatName', searchChat)
chatRouter.patch('/renamegroup', renameGroup)
chatRouter.post('/addtogroup', addToGroup)
chatRouter.post('/removefromgroup', removeFromGroup)

export default chatRouter;