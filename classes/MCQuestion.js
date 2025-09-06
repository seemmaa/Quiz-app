import Question from "./Question.js";

export default class MCQuestion extends Question{

    constructor(id, text, choices, answer){
        super(id, text, choices, answer)
    }

}