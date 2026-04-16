document.addEventListener("DOMContentLoaded", function () {

const quizData = [
    {
        question: "Who is making the Web standards?",
        options: ["Mozilla", "The World Wide Web Consortium", "Google", "Microsoft"],
        answer: "The World Wide Web Consortium"
    },
    {
        question: "What does HTML stand for?",
        options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Text Marketing Language", "Hyper Tool Multi Language"],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which tag is used for inserting an image?",
        options: ["<img>", "<image>", "<pic>", "<src>"],
        answer: "<img>"
    },
    {
        question: "Which CSS property controls text size?",
        options: ["font-style", "text-size", "font-size", "text-style"],
        answer: "font-size"
    },
    {
        question: "Inside which HTML element do we put JavaScript?",
        options: ["<script>", "<js>", "<javascript>", "<code>"],
        answer: "<script>"
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "<!-- -->", "#", "**"],
        answer: "//"
    },
    {
        question: "Which property is used to change background color?",
        options: ["color", "bgcolor", "background-color", "background"],
        answer: "background-color"
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<a>", "<link>", "<href>", "<hyper>"],
        answer: "<a>"
    },
    {
        question: "Which method is used to write output in console?",
        options: ["console.log()", "print()", "write()", "log.console()"],
        answer: "console.log()"
    },
    {
        question: "Which CSS property is used for Flexbox?",
        options: ["display:flex", "flexbox", "layout:flex", "box:flex"],
        answer: "display:flex"
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const progressEl = document.getElementById("progress");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

function loadQuestion() {
    const q = quizData[currentQuestion];

    progressEl.innerText = `Question ${currentQuestion + 1} of ${quizData.length}`;
    questionEl.innerText = q.question;

    optionsEl.innerHTML = "";
    selectedAnswer = "";

    q.options.forEach(option => {
        const div = document.createElement("div");
        div.classList.add("option");
        div.innerText = option;

        div.addEventListener("click", () => {
            selectedAnswer = option;

            document.querySelectorAll(".option").forEach(opt => {
                opt.style.background = "#cfcfcf";
            });

            div.style.background = "#90ee90";
        });

        optionsEl.appendChild(div);
    });
}

nextBtn.addEventListener("click", () => {
    if (selectedAnswer === "") {
        alert("Please select an answer!");
        return;
    }

    if (selectedAnswer === quizData[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    document.querySelector(".question-box").style.display = "none";
    nextBtn.style.display = "none";
    progressEl.style.display = "none";

    resultEl.innerHTML = `🎉 Quiz Completed! <br>Your Score: ${score} / ${quizData.length}`;
}

loadQuestion();

});