export default class QuizUI {
    static render(quiz, storage) {
        const app = document.getElementById("quiz");
        app.innerHTML = "";

     
        quiz.questions.forEach(q => {
            const qDiv = document.createElement("div");
            qDiv.className = "question-block";
            qDiv.innerHTML = `<div class="question-text"><b>Q${q.id + 1}:</b> ${q.text}</div>`;
            q.choices.forEach(choice => {
                const choiceId = `q${q.id}_choice_${choice}`;
                const checked = quiz.userAnswers[q.id] === choice ? "checked" : "";
                const disabled = quiz.finished ? "disabled" : "";
                qDiv.innerHTML += `
                    <label>
                        <input type="radio" name="question${q.id}" value="${choice}" id="${choiceId}" ${checked} ${disabled}>
                        ${choice}
                    </label>
                `;
            });
            app.appendChild(qDiv);
        });

      
        const btnDiv = document.createElement("div");
        btnDiv.className = "quiz-buttons";
        btnDiv.innerHTML = `
            <button id="resetBtn">Reset</button>
            <button id="submitBtn" ${quiz.finished ? "disabled" : ""}>Submit</button>
        `;
        app.appendChild(btnDiv);

      
        if (quiz.finished) {
            const score = quiz.getScore();
            const passed = quiz.isPassed();
            const resultDiv = document.createElement("div");
            resultDiv.className = "quiz-result";
            resultDiv.innerHTML = `
                <h2>Your score: ${score} / ${quiz.questions.length}</h2>
                <h3 style="color:${passed ? 'green' : 'red'}">${passed ? "Passed 🎉" : "Failed 😢"}</h3>
            `;
            app.appendChild(resultDiv);
        }

     
        quiz.questions.forEach(q => {
            q.choices.forEach(choice => {
                const choiceId = `q${q.id}_choice_${choice}`;
                const input = document.getElementById(choiceId);
                if (input) {
                    input.addEventListener("change", () => {
                        quiz.answer(q.id, choice);
                    });
                }
            });
        });

        document.getElementById("resetBtn").onclick = () => {
            quiz.reset();
            storage.clearStorage();
            QuizUI.render(quiz,storage);
        };

        document.getElementById("submitBtn").onclick = () => {
            quiz.submit();
            storage.saveFinished(quiz);
            QuizUI.render(quiz,storage);
           
            setTimeout(() => {
                storage.clearStorage(quiz);
            }, 100);
        };
    }
}
