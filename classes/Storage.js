export default class Storage {

    saveAnswers(quiz) {
        localStorage.setItem("quiz_userAnswers", JSON.stringify(quiz.userAnswers));
    }

    loadAnswers() {
        const data = localStorage.getItem("quiz_userAnswers");
        return data ? JSON.parse(data) : {};
    }

    saveFinished(quiz) {
        localStorage.setItem("quiz_finished", JSON.stringify(quiz.finished));
    }

    loadFinished() {
        const data = localStorage.getItem("quiz_finished");
        return data ? JSON.parse(data) : false;
    }

    clearStorage() {
        localStorage.removeItem("quiz_userAnswers");
        localStorage.removeItem("quiz_finished");
    }
}