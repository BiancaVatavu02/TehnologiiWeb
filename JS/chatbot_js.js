let questions = [
    {
        question: "Te-ai apucat de ideea de proiect?",
        options: {
            a: "Da, am deja o schita!",
            b: "Nu inca, dar ma gandesc la ceva",
            c: "Nu prea stiu ce sa fac..."
        },
        corectAnswer: "a",
        correctResponse: "Excelent! Abia astept sa vad ce iese!",
        incorrectResponse: "Nu-i nimic! Discutam idei impreuna"
    },

    {
        question: "Cum merge echipa ta la proiect?",
        options: {
            a: "Ne organizam bine!",
            b: "Mai greu cu sincronizarea...",
            c: "Sunt singur"
        }, 
        corectAnswer: "a",
        correctResponse: "Foarte tare! Munca in echipa e cheia succesului!",
        incorrectResponse: "O sa gasim solutii impreuna, nu-ti face griji!"
    },

    {
        question: "Cat de pregatit te simti pentru prezentare?",
        options: {
            a: "Sunt pregatit si increzator!",
            b: "Mai am de lucrat la cateva aspecte",
            c: "Sunt destul de stresat..."
        },
        corectAnswer: "a",
        correctResponse: "Perfect! Increderea e jumatate din efort!",
        incorrectResponse: "Nu te ingrijora, vei reusi sa faci o treaba grozava!"
    },

    {
        question: "Vei participa la sesiunea de feedback dupa proiect?",
        options: {
            a: "Da, cu siguranta!",
            b: "Probabil voi veni",
            c: "Nu cred"
        },
        corectAnswer: "a",
        correctResponse: "Minunat! Feedback-ul este esential pentru imbunatatire!",
        incorrectResponse: "Ar fi bine sa participi, vei invata multe lucruri noi!"
    }
];

let currentQuestionIndex = 0;
let chatContainer = document.getElementById("chat-container");
let chatForm = document.getElementById("chat-form");
let userInput = document.getElementById("user-input");

displayQuestion();

function displayQuestion() {
    let currentQuestion = questions[currentQuestionIndex];
    let optionsHTML = Object.keys(currentQuestion.options)
    .map(key => `${key}. ${currentQuestion.options[key]}`).join("|");

    let botResponse = document.createElement("div");
    botResponse.classList.add("message");
    botResponse.innerHTML = `<strong>Bot:</strong> ${currentQuestion.question}<br>${optionsHTML}`;

    chatContainer.appendChild(botResponse);
    scrollChatContainerToBottom();
    }

function scrollChatContainerToBottom() {
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

chatForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let userResponse = userInput.value.trim().toLowerCase().trim();
    if (userResponse === "") return;

    let userMessage = document.createElement("div");
    userMessage.classList.add("message");
    userMessage.innerHTML = `<strong>You:</strong> ${userResponse}`;
    chatContainer.appendChild(userMessage);

    let currentQuestion = questions[currentQuestionIndex];
    let botResponse = document.createElement("div");
    botResponse.classList.add("message");
    botResponse.innerHTML = `<strong>Bot:</strong> `;

    if (userResponse === currentQuestion.corectAnswer) {
        botResponse.innerHTML += currentQuestion.correctResponse;
    } else {
        botResponse.innerHTML += currentQuestion.incorrectResponse;
    }

    chatContainer.appendChild(botResponse);

    currentQuestionIndex = (currentQuestionIndex + 1) % questions.length;
    userInput.value = "";

    setTimeout(() => {
        displayQuestion();
        scrollChatContainerToBottom();
    }, 800);
});
