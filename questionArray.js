
import MCQuestion from "./classes/MCQuestion.js";
import TFQuestion from "./classes/TFQuestion.js";
export const questions = [
    new MCQuestion(0, "What is the capital of France?", ["Berlin", "Madrid", "Paris", "Lisbon"], "Paris"),
    new MCQuestion(1, "Which planet is known as the Red Planet?", ["Earth", "Mars", "Jupiter", "Saturn"], "Mars"),
    new MCQuestion(2, "What is the largest ocean on Earth?", ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"], "Pacific Ocean"),
    new MCQuestion(3, "Who wrote 'Romeo and Juliet'?", ["Mark Twain", "William Shakespeare", "Charles Dickens", "Jane Austen"], "William Shakespeare"),
    new MCQuestion(4, "What is the smallest prime number?", ["0", "1", "2", "3"], "2"),
    new TFQuestion(5, "The sun rises in the east.", "True"),
    new TFQuestion(6, "JavaScript is a statically typed language.", "False"),
    new MCQuestion(7, "Which is NOT a programming language?", ["Python", "HTML", "Java", "C++"], "HTML"),
    new MCQuestion(8, "Mount Everest is the tallest mountain in the world.", ["True", "False"], "True"),
    new MCQuestion(9, "Which element has the chemical symbol 'O'?", ["Gold", "Oxygen", "Silver", "Iron"], "Oxygen")
];