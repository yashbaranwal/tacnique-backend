import mongoose, {Schema} from "mongoose";

const questionSchema = new Schema({
  type: { type: String, enum: ['mcq', 'truefalse', 'text'], required: true },
  question: { type: String, required: true },
  options: [String], // Only for MCQ
  answer: { type: String }, // Correct answer
});

const quizSchema = new Schema({
  title: { type: String, required: true },
  questions: { type: [questionSchema], required: true },
}, { timestamps: true });

export const Quiz = mongoose.model('Quiz', quizSchema);
