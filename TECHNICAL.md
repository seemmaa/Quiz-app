# Technical Requirements 

##  Core Features
- Display all questions (**MCQ + True/False**) on a single page.  
- User can select **one answer per question**.  
- Provide **Reset** and **Submit** buttons.  
- On **Submit**, show:  
  - Score (`correct / total`)  
  - Pass/Fail (≥ 70% = Pass).  
- Use **localStorage** to persist answers:  
  - If the user refreshes **during an attempt** → answers remain.  
  - If the user finishes and refreshes → quiz resets to a **new attempt**.  

---

## Object-Oriented Structure

### `Question` class
- Base class with:
  - `id`  
  - `text`  
  - `choices`  
  - `answer`  
  - `isCorrectAnswer()`  

### `MCQuestion` class
- Inherits from **Question**.  
- Supports multiple-choice questions.  

### `TFQuestion` class
- Inherits from **Question**.  
- Always provides choices `["True", "False"]`.  

### `Quiz` class
- Responsibilities:
  - Holds list of questions.  
  - Tracks user answers and quiz completion status.  
- Methods:
  - `answer()`  
  - `reset()`  
  - `submit()`  
  - `getScore()`  
  - `isPassed()`  

### `Storage` class
- `saveAnswers(quiz)`: Stores current user answers.  
- `loadAnswers()`: Loads saved answers from localStorage.  
- `saveFinished(quiz)`: Saves completion state.  
- `loadFinished()`: Loads completion state.  
- `clearStorage()`: Removes all quiz data from localStorage (no parameters required).  

### `QuizUI` class
- Renders questions, choices, buttons, and results.  
- Handles DOM events (**radio selection, reset, submit**).  
- Calls `storage.saveAnswers(quiz)` whenever an answer is chosen.  
- Calls `storage.clearStorage()` after reset/submit.  

