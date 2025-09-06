export default class Question {
    constructor(id, text, choices, answer) {
        this.id = id;
        this.text = text;
        this.choices = choices;
        this.answer = answer;
    }

    isCorrectAnswer(userChoice) {
        return this.answer === userChoice;
    }
}