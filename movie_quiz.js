
const questions = [
    {
        question: "What is eating the suns energy?",
        options: ["Astrophage", "Tauamoeba", "Eradian", "Blip-A"],
        answer: "Astrophage"
    },
    {
        question: "Who is the commander of Hail Mary?",
        options: ["Yáo Li-Jie", "Olesya Ilyukhina", "Ryland Grace", "Dimitri Komorov"],
        answer: "Yáo Li-Jie"
    },
    {
        question: "When was the Movie released?",
        options: ["March 2026", "May 2026", "March 2025", "April 2026"],
        answer: "March 2026"
    },
    {
        question: "What was Ryland Grace's proffesion before the mission?",
        options: ["Researched of Science", "Microbiologist", "School Science Teacher", "Astronoaunt"],
        answer: "School Science Teacher"
    },
    {
        question: "What Star System is Rocky from?",
        options: ["Alpha Eridani", "Centauri", "Tau Ceti", "40 Eridani"],
        answer: "40 Eridani"
    },
    {
        question: "What super-strong material is Rocky's ship made from?",
        options: ["Eridianium", "Xenonite", "Titanium", "Steel"],
        answer: "Xenonite"
    },
    {
        question: "What kills Rocky's original crew?",
        options: ["Cold", "Starvation", "Hull Breach", "Radiation"],
        answer: "Radiation"
    },
    {
        question: "Which genre best describes Project Hail Mary?",
        options: ["Mundane Science Fiction", "Hard Science Fiction", "Dystopian Fiction", "Space Opera"],
        answer: "Hard Science Fiction"
    },
    {
        question: "Why did Ryland Grace originally leave academia before the start of the story?",
        options: ["He published a contriversial paper on life not requiring water", "Funding was cut on the discovery of Petrova line", "He falsified reports", "He wanted a carrer change"],
        answer: "He published a contriversial paper on life not requiring water"
    },
    {
        question: "How does Rocky and other Eridians perceive the world around him?",
        options: ["Infrared thermal vision", "Sonar / Echolocation", "Electroreception", "Magnetic field sensing"],
        answer: "Sonar / Echolocation"
    }
    
];

function startQuiz() {

    document.getElementById("intro-screen").style.display = "none";

    document.getElementById("quiz-screen").style.display = "block";

    showQuestion();
}

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

function showQuestion() {

    selectedAnswer = null;

    let q = questions[currentQuestion];

    document.getElementById("question-number").textContent =
        "Question " + (currentQuestion + 1) + " / " + questions.length;

    document.getElementById("question").textContent = q.question;

    let optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach(option => {

        let button = document.createElement("button");

        button.textContent = option;
        button.classList.add("option-btn");

        button.onclick = function() {

            selectedAnswer = option;

            document.querySelectorAll(".option-btn").forEach(btn => {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");
        };

        optionsDiv.appendChild(button);
    });
}

function nextQuestion() {

    if (selectedAnswer === null) {
        alert("Please select an answer!");
        return;
    }

    if (selectedAnswer === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        endQuiz();
    }
}

function endQuiz() {

    document.getElementById("question").textContent = "Quiz Completed!";

    document.getElementById("question-number").textContent = "";

    document.getElementById("options").innerHTML = "";

    document.getElementById("next-btn").style.display = "none";

    document.getElementById("result").textContent =
        "Your Score: " + score + " / " + questions.length;

    document.getElementById("restart-btn").style.display = "inline-block";
}

function restartQuiz() {

    currentQuestion = 0;
    score = 0;

    document.getElementById("next-btn").style.display = "inline-block";

    document.getElementById("restart-btn").style.display = "none";

    document.getElementById("result").textContent = "";

    showQuestion();
}
