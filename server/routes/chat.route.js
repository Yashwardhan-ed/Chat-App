import { Router } from "express";
import { createChat, getUserchats, createGroupChat } from "../controllers/chat.controller.js"
import validateGroupChat from "../middlewares/validateGroupChat.js";
const chatRouter = Router()

chatRouter.post('/', createChat)
chatRouter.get('/:userId', getUserchats)
chatRouter.post('/group', validateGroupChat, createGroupChat)

export default chatRouter;