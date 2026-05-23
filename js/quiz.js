let questions = [

    {
        text: "Nel 2023 circa quanti ricavi ha generato l'industria globale dei videogiochi?",
        options: [
            "33 miliardi di dollari",
            "28 miliardi di dollari",
            "184 miliardi di dollari",
            "1,8 miliardi di dollari"
        ],
        correct: 2
    },

    {
        text: "Che cosa sono gli eSport?",
        options: [
            "Competizioni organizzate di videogiochi a livello professionistico",
            "Giochi da tavolo digitali",
            "Programmi per creare videogiochi",
            "Console di nuova generazione"
        ],
        correct: 0
    },

    {
        text: "Che cosa indica il termine Gaming Disorder?",
        options: [
            "Un videogioco violento",
            "Un problema legato alla perdita di controllo sul gioco",
            "Una console difettosa",
            "Una modalità multiplayer"
        ],
        correct: 1
    },

    {
        text: "Secondo le slide, la dopamina si attiva soprattutto quando:",
        options: [
            "Il risultato è incerto",
            "Il gioco è troppo facile",
            "Il gioco è spento",
            "Non ci sono ricompense"
        ],
        correct: 0
    },

    {
        text: "Che cosa sono le loot box?",
        options: [
            "Livelli bonus gratuiti",
            "Contenuti a pagamento con ricompense casuali",
            "Console portatili",
            "Videogiochi educativi"
        ],
        correct: 1
    },

    {
        text: "Quali sono i tre elementi principali del gioco d'azzardo?",
        options: [
            "Grafica, musica e storia",
            "Posta economica, esito incerto e prevalenza del caso",
            "Abilità, allenamento e strategia",
            "Tempo, punteggio e classifica"
        ],
        correct: 1
    },

    {
        text: "Che cosa significa GAP?",
        options: [
            "Gioco Automatico Programmato",
            "Gioco d'Azzardo Patologico",
            "Grande Area Pubblica",
            "Gestione Accesso Privato"
        ],
        correct: 1
    },

    {
        text: "In Italia è consentito vendere giochi d'azzardo ai minori di 18 anni?",
        options: [
            "Sì, sempre",
            "Sì, solo online",
            "No, è vietato",
            "Solo con il permesso dei genitori"
        ],
        correct: 2
    },

    {
        text: "Che cosa indica l'RTP nel gioco d'azzardo?",
        options: [
            "La percentuale di denaro che statisticamente torna ai giocatori",
            "Il numero di giocatori online",
            "Il tempo massimo di gioco",
            "La tassa pagata dal vincitore"
        ],
        correct: 0
    },

    {
        text: "Che cosa ha introdotto il Decreto Dignità del 2018?",
        options: [
            "Il divieto totale di pubblicità per il gioco d'azzardo",
            "L'obbligo di giocare online",
            "La legalizzazione delle loot box",
            "Il divieto di videogiochi violenti"
        ],
        correct: 0
    }

];

let currentQuestion = 0;
let score = 0;

function startQuiz() {
    document.getElementById("start-screen").style.display = "none";
    document.getElementById("question-screen").style.display = "block";
    document.getElementById("result-screen").style.display = "none";

    currentQuestion = 0;
    score = 0;

    loadQuestion();
}

function loadQuestion() {
    let question = questions[currentQuestion];

    document.getElementById("question-number").innerHTML = "Domanda " + (currentQuestion + 1) + " di " + questions.length;
    document.getElementById("question-text").innerHTML = question.text;

    let answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    for(let i = 0; i < question.options.length; i++) {
        answersDiv.innerHTML +=
            '<div class="answer">' +
            '<input type="radio" name="answer" onclick="checkAnswer(' + i + ')">' +
            question.options[i] +
            '</div>';
    }

    document.getElementById("feedback").innerHTML = "";
    document.getElementById("next-button").disabled = true;
}

function checkAnswer(selectedAnswer) {
    let question = questions[currentQuestion];

    let radioButtons = document.getElementsByName("answer");

    for(let i = 0; i < radioButtons.length; i++) {
        radioButtons[i].disabled = true;
    }

    if(selectedAnswer == question.correct) {
        score++;
        document.getElementById("feedback").innerHTML = "Risposta corretta!";
    }
    else {
        document.getElementById("feedback").innerHTML = "Risposta sbagliata. La risposta corretta era: " + question.options[question.correct];
    }

    document.getElementById("next-button").disabled = false;
}

function nextQuestion() {
    currentQuestion++;

    if(currentQuestion < questions.length) {
        loadQuestion();
    }
    else {
        showResult();
    }
}

function showResult() {
    document.getElementById("question-screen").style.display = "none";
    document.getElementById("result-screen").style.display = "block";

    document.getElementById("result-text").innerHTML =
        "Hai risposto correttamente a " + score + " domande su " + questions.length + ".";
}

function restartQuiz() {
    document.getElementById("result-screen").style.display = "none";
    document.getElementById("start-screen").style.display = "block";
}