// Quiz Questions Array
const quizQuestions = [
    { question: "What is the capital of India?", answer: "delhi" },
    { question: "Which planet is known as the Red Planet?", answer: "mars" },
    { question: "HTML stands for?", answer: "hyper text markup language" },
    { question: "Which language is used for styling webpages?", answer: "css" },
    { question: "Which keyword is used to declare a variable in JavaScript?", answer: "let" }
];

// Function to run the Quiz
function runQuiz() {
    let score = 0; // Score Initialization

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question); // Prompt for User Input

        // Normalize input
        userAnswer = userAnswer.toLowerCase().trim();

        // Check the Answer
        if (userAnswer === quizQuestions[i].answer) {
            alert("Correct Answer! 🎉");
            score++;
        } else {
            alert("Wrong Answer ❌\nCorrect Answer: " + quizQuestions[i].answer);
        }
    }

    // Display Final Score
    alert("Quiz Completed!\nYour Score: " + score + " / " + quizQuestions.length);
}

// Run the quiz
runQuiz();
