// ---------------------
// Bootstrap tooltips
// ---------------------
document.addEventListener('DOMContentLoaded', function() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

// ---------------------
// Kelime Kartları (Flip Cards)
// ---------------------
const words = [
    { ru: "Спасибо", tr: "Teşekkürler", ok: "Spasibo" },
    { ru: "Здравствуйте", tr: "Merhaba", ok: "Zdravstvuyte" },
    { ru: "Да", tr: "Evet", ok: "Da" },
    { ru: "Нет", tr: "Hayır", ok: "Nyet" },
    { ru: "Пожалуйста", tr: "Lütfen", ok: "Pozhaluysta" },
    { ru: "Привет", tr: "Selam", ok: "Privet" },
    { ru: "До свидания", tr: "Hoşça kal", ok: "Do svidaniya" },
    { ru: "Я", tr: "Ben", ok: "Ya" },
    { ru: "Ты", tr: "Sen", ok: "Ty" },
    { ru: "Дом", tr: "Ev", ok: "Dom" },
];

const wordCards = document.getElementById('wordCards');

words.forEach((word, i) => {
    const col = document.createElement('div');
    col.className = 'col-sm-6 col-lg-4 mb-3';
    col.innerHTML = `
        <div class="card-flip" id="flip${i}">
            <div class="card-inner">
                <div class="card-front">${word.ru}</div>
                <div class="card-back">
                    <div>
                        <strong>${word.tr}</strong><br>
                        <em>${word.ok}</em>
                    </div>
                </div>
            </div>
        </div>
    `;
    wordCards.appendChild(col);

    // Flip kart işlevi
    col.querySelector('.card-flip').addEventListener('click', function() {
        this.classList.toggle('flipped');
    });
});

// ---------------------
// Quiz Bölümü
// ---------------------
const quizQuestions = [
    { question: "Aşağıdaki Rusça kelime hangisidir: 'Teşekkürler'?", options: ["Спасибо", "Пожалуйста", "Да", "Нет"], answer: "Спасибо" },
    { question: "'Hayır' kelimesinin Rusçası nedir?", options: ["Да", "Нет", "Привет", "До свидания"], answer: "Нет" },
    { question: "Aşağıdaki Türkçe anlamı 'Hoşça kal' olan Rusça kelime hangisidir?", options: ["До свидания", "Здравствуйте", "Пожалуйста", "Спасибо"], answer: "До свидания" },
    { question: "'Ben' kelimesi Rusçada nasıl yazılır?", options: ["Ты", "Я", "Дом", "Нет"], answer: "Я" }
];

let currentQ = 0;
let score = 0;

const questionDiv = document.getElementById('question');
const answersDiv = document.getElementById('answers');
const quizResult = document.getElementById('quizResult');
const nextBtn = document.getElementById('nextBtn');

function showQuestion(idx) {
    const q = quizQuestions[idx];
    questionDiv.textContent = q.question;
    answersDiv.innerHTML = "";
    quizResult.textContent = "";
    nextBtn.style.display = "none";

    // Seçenekleri karıştır
    const shuffledOptions = [...q.options].sort(() => 0.5 - Math.random());
    shuffledOptions.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-outline-primary m-2';
        btn.textContent = opt;
        btn.onclick = () => checkAnswer(opt);
        answersDiv.appendChild(btn);
    });
}

function checkAnswer(selected) {
    const correct = quizQuestions[currentQ].answer;
    if (selected === correct) {
        quizResult.innerHTML = '<span class="text-success">✅ Doğru!</span>';
        score++;
    } else {
        quizResult.innerHTML = `<span class="text-danger">❌ Yanlış! Doğru cevap: ${correct}</span>`;
    }
    // Sonraki soru butonu
    nextBtn.style.display = currentQ < quizQuestions.length - 1 ? "inline-block" : "none";
}

// Sonraki soru
nextBtn.onclick = function() {
    currentQ++;
    if (currentQ < quizQuestions.length) {
        showQuestion(currentQ);
    } else {
        questionDiv.textContent = `🎉 Quiz bitti! Toplam skor: ${score} / ${quizQuestions.length}`;
        answersDiv.innerHTML = "";
        quizResult.innerHTML = "";
        nextBtn.style.display = "none";
    }
};

// Başlangıçta ilk soruyu göster
showQuestion(currentQ);