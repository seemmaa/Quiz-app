import Question from "./Question.js";

export default class TFQuestion extends Question{
   
    constructor(id, text, answer){
        super(id, text,["True", "False"], answer)
    }


}