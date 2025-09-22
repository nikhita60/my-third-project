function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    if (user === "student" && pass === "1234") {
        document.getElementById("login-container").classList.add("hidden");
        document.getElementById("quiz-container").classList.remove("hidden");
        loadQuestion();
    } else {
        alert("Invalid Credentials! Use Username: student, Password: 1234");
    }
}

// --- Quiz Data ---
const questions = [
    { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlink Markup Language", "None"], answer: 0 },
    { q: "What does CSS stand for?", options: ["Cascading Style Sheets", "Computer Style System", "Color Style Sheet", "None"], answer: 0 },
    { q: "Inside which HTML element do we put JavaScript?", options: ["<script>", "<js>", "<javascript>", "<code>"], answer: 0 },
    { q: "Which symbol is used for comments in JavaScript?", options: ["//", "/* */", "#", "<!-- -->"], answer: 0 },
    { q: "Which company developed JavaScript?", options: ["Netscape", "Microsoft", "Google", "Sun"], answer: 0 },
];

let shuffled = questions.sort(() => 0.5 - Math.random()); // randomize
let index = 0;
let score = 0;

function loadQuestion() {
    if (index < 5) {
        let q = shuffled[index];
        document.getElementById("question").innerText = (index + 1) + ". " + q.q;
        let optionsHtml = "";
        q.options.forEach((opt, i) => {
            optionsHtml += <label><input type="radio" name="option" value="${i}"> ${opt}</label>;
        });
        document.getElementById("options").innerHTML = optionsHtml;
    } else {
        showResult();
    }
}

function nextQuestion() {
    let selected = document.querySelector('input[name="option"]:checked');
    if (selected) {
        if (parseInt(selected.value) === shuffled[index].answer) {
            score += 10;
        }
        index++;
        loadQuestion();
    } else {
        alert("Please select an answer!");
    }
}

function showResult() {
    document.getElementById("quiz-container").classList.add("hidden");
    document.getElementById("result-container").classList.remove("hidden");
    document.getElementById("result").innerText = "Your Score: " + score + " / 100";
}