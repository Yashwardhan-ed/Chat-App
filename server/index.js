import mongoose from "mongoose";
import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import authRouter from "./routes/auth.route.js";
import cookieParser from "cookie-parser"
import userRouter from "./routes/User.route.js";
import chatRouter from "./routes/chat.route.js";
dotenv.config();

const app = express()
const PORT = process.env.PORT || 8080;

connectDB();

// middlewares
app.use(express.json())
app.use(cookieParser())

// routes
app.use('/api/auth', authRouter)
app.use('/api/user', userRouter)
app.use('/api/chat', chatRouter)

// basic routes
app.get('/', (req, res) => {
    res.send("Hello World")
})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})

export default app;

