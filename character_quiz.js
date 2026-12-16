
const questions = [
    {
        question: "Unexpected Crisis. What to do?",
        options: [
            { text: "Gather data, run tests, figure out the problem.", points: 1 },
            { text: "Grab tools and start to work", points: 2 },
            { text: "Delegate responsibilities", points: 3 },
            { text: "Take complete control, make decisions on your own, you know what to do", points: 4 }
        ]
    },
    {
        question: "What do you do in high-stress times?",
        options: [
            { text: "Crack jokes, laugh, try to not seem stressed", points: 1 },
            { text: "Keep your head down and work nonstop", points: 2 },
            { text: "Lean on Dark Humor, and camaraderie of the people around you", points: 3 },
            { text: "Suppress all emotions", points: 4 }
        ]
    },
    {
        question: "Greatest strength in group projects?",
        options: [
            { text: "Creative improvsations", points: 1 },
            { text: "Untoucable technical skills", points: 2 },
            { text: "Keeping morals up", points: 3 },
            { text: "Ruthless efficiency", points: 4 }
        ]
    },
    {
        question: "Personal Flaw? (Be Honest)",
        options: [
            { text: "Doubting yourself", points: 1 },
            { text: "Pushing yourself too far", points: 2 },
            { text: "Hiding your emotions when in stress", points: 3 },
            { text: "Caring about results over other people and even yourself", points: 4 }
        ]
    },
    {
        question: "How would people describe you?",
        options: [
            { text: "Enthusiastic, and conversaional", points: 1 },
            { text: "Blunt", points: 2 },
            { text: "respectful, proffesional", points: 3 },
            { text: "Direct, authorative, need to know everything", points: 4 }
        ]
    },
    {
        question: "What would have motivated you to be part of the project?",
        options: [
            { text: "Curiosity", points: 1 },
            { text: "Loyalty to people", points: 2 },
            { text: "Honour and proffesional duty", points: 3 },
            { text: "Logical necessity", points: 4 }
        ]
    },
    {
        question: "Free time activity?",
        options: [
            { text: "Reading or learning something new", points: 1 },
            { text: "Working on something you like", points: 2 },
            { text: "Being with your friends for a meal or hangout", points: 3 },
            { text: "Whats free time?", points: 4 }
        ]
    },
    {
        question: "What kind of show would you like to watch?",
        options: [
            { text: "Mystery or Science Fiction", points: 1 },
            { text: "Something unknown", points: 2 },
            { text: "Classical dramas or something dark", points: 3 },
            { text: "Thrillers and dramas", points: 4 }
        ]
    },
    {
        question: "Whats your role in the friend group??",
        options: [
            { text: "Knows everything and guides the group, Smart one", points: 1 },
            { text: "Reliable one, probably the therapist friend", points: 2 },
            { text: "Brings good vibes and keeps everyone balanced, the glue", points: 3 },
            { text: "The organised one who prepared for everything, the mom friend", points: 4 }
        ]
    },
    {
        question: "What kind of legacy would you like to leave behind?",
        options: [
            { text: "Someone who was curious and helped others and never gave up", points: 1 },
            { text: "Your friends loved you because you were always there for them", points: 2 },
            { text: "Someone who lived with integrity, excellance, and courage", points: 3 },
            { text: "Someone who did not care if people hated her as long as people lived and benifited", points: 4 }
        ]
    }
];

function startQuiz() {

    document.getElementById("intro-screen").style.display = "none";

    document.getElementById("quiz-screen").style.display = "block";

    showQuestion();
}

let currentQuestion = 0;
let score = 0;
let selectedPoints = null;

function showQuestion() {

    selectedPoints = null;

    let q = questions[currentQuestion];

    document.getElementById("question-number").textContent =
        "Question " + (currentQuestion + 1) + " / " + questions.length;

    document.getElementById("question").textContent = q.question;

    let optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach(option => {

        let button = document.createElement("button");

        button.textContent = option.text;
        button.classList.add("option-btn");

        button.onclick = function() {

            selectedPoints = option.points;

            document.querySelectorAll(".option-btn").forEach(btn => {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");
        };

        optionsDiv.appendChild(button);
    });
}

function nextQuestion() {

    if (selectedPoints === null) {
        alert("Please select an answer!");
        return;
    }

    score += selectedPoints;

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

    let character = "";
    let imageUrl = "";

    if (score <= 14) {
        character = "Ryland Grace";
        imageUrl="image/Ryland Grace.jpg"
    } else if (score <= 19) {
        character = "Rocky";
        imageUrl="image/ROCKY.jpg"
    } else if (score <= 24) {
        character = "Martin DuBois";
        imageUrl="image/Martin_Dubois.jpg"
    } else if (score <= 29) {
        character = "Olesya Ilyukhina";
        imageUrl="image/Olesya Ilyukhina.jpg"
    } else if (score <= 34) {
        character = "Commander Yáo Li-Jie";
        imageUrl="image/Commander Yáo Li-Jie.jpg"
    } else {
        character = "Eva Stratt";
        imageUrl="image/Eva_Stratt.jpg"
    }
    document.getElementById("result").innerHTML = 
        "<strong>You got: " + character + "!</strong>" +
        "<img src='" + imageUrl + "' alt='" + character + "' style='max-width: 200px; border-radius: 10px;'>";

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

