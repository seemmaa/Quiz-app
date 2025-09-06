
export default class Quiz {
    constructor(questions, storage) {
        this.questions = questions;
         this.storage = storage;
        this.userAnswers = storage.loadAnswers();
        this.finished = storage.loadFinished();
    }

    answer(questionId, userAnswer) {
        this.userAnswers[questionId] = userAnswer;
        this.storage.saveAnswers(this);
    }

    reset() {
        this.userAnswers = {};
        this.finished = false;
        this.storage.saveAnswers(this);
        this.storage.saveFinished(this);
    }

    submit() {
        this.finished = true;
        this.storage.saveFinished(this);
    }

    getScore() {
        let score = 0;
        this.questions.forEach(q => {
            if (this.userAnswers[q.id] && q.isCorrectAnswer(this.userAnswers[q.id])) {
                score++;
            }
        });
        return score;
    }

    isPassed() {
        return this.getScore() / this.questions.length >= 0.7;
    }
}