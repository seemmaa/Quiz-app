
import Quiz from "./classes/Quiz.js";
import QuizUI from "./classes/QuizUI.js";
import Storage from "./classes/Storage.js";
import { questions } from "./questionArray.js";



document.addEventListener('DOMContentLoaded', () => {
    let storage = new Storage();
    let quiz = new Quiz(questions,storage);
    
    if (quiz.finished) {
        storage.clearStorage(quiz);
        quiz = new Quiz(questions,storage);
    }
    QuizUI.render(quiz,storage);
});