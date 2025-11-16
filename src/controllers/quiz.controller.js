import { Quiz } from "../models/quiz.model.js"

// Get all quizzes
const getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find().select('title');
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get quiz by id
const getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ error: 'Quiz not found' });
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create new quiz
const createQuiz = async (req, res) => {
  try {
    const { title, questions } = req.body;
    if (!title || !questions || !questions.length)
      return res.status(400).json({ error: 'Title and questions required' });

    const quiz = new Quiz({ title, questions });
    await quiz.save();
    res.status(201).json(quiz);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export {
    getAllQuizzes,
    getQuizById,
    createQuiz
}
