import { Router } from "express";
import { createQuiz, getAllQuizzes, getQuizById } from "../controllers/quiz.controller.js";

const router = Router()

router.get('/', getAllQuizzes);
router.get('/:id', getQuizById);
router.post('/', createQuiz);


export default router