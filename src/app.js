import cors from "cors"
import express from "express"

const app = express()

const allowedOrigins = [
    "http://localhost:3000",
    "https://tacnique-frontend.vercel.app",
    "https://tacnique-backend-4iol.onrender.com"
    ]

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}))

app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true, limit:"16kb"}))
app.use(express.static("public"))


// routes import
import quizRouter from "./routes/quiz.routes.js"

app.get("/", (req, res) => {
    res.send("Hello from Tacnique!");
});

// routes declaration
app.use("/api/v1/quizzes", quizRouter)

export {app}