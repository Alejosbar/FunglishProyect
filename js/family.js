document.addEventListener('DOMContentLoaded', function() {
    const startFamilyGameBtn = document.getElementById('startFamilyGame');
    const familyGameSection = document.getElementById('familyGameSection');
    const resetFamilyGameBtn = document.getElementById('resetFamilyGame');

    const questionEl = document.getElementById('familyQuestion');
    const optionsEl = document.getElementById('familyOptions');
    const resultEl = document.getElementById('familyResult');
    const scoreEl = document.getElementById('familyScore');

    const familyMembers = [
        { name: "Father", emoji: "👨", spanish: "Papá" },
        { name: "Mother", emoji: "👩", spanish: "Mamá" },
        { name: "Brother", emoji: "👦", spanish: "Hermano" },
        { name: "Sister", emoji: "👧", spanish: "Hermana" },
        { name: "Grandfather", emoji: "👴", spanish: "Abuelo" },
        { name: "Grandmother", emoji: "👵", spanish: "Abuela" },
        { name: "Uncle", emoji: "🧔", spanish: "Tío" },
        { name: "Aunt", emoji: "👩‍🦰", spanish: "Tía" },
        { name: "Cousin", emoji: "🧒", spanish: "Primo/a" }
    ];

    let score = 0;
    let currentAnswer = "";
    let gameInProgress = false;

    if (startFamilyGameBtn) {
        startFamilyGameBtn.addEventListener('click', startGame);
    }

    if (resetFamilyGameBtn) {
        resetFamilyGameBtn.addEventListener('click', startGame);
    }

    function startGame() {
        // --- VERIFICACIÓN DEL TEMPORIZADOR DE ACTIVIDAD ---
        if (window.isActivityTimeUp && window.isActivityTimeUp()) {
            window.showTimeUpAlert();
            return;
        }
        // Si el tiempo está OK, iniciamos el temporizador.
        if (window.startDailyActivityTimer) window.startDailyActivityTimer();

        // Ocultar otras secciones de juego si estuvieran visibles
        document.querySelectorAll('.game-section').forEach(section => {
            section.classList.add('d-none');
        });

        familyGameSection.classList.remove('d-none');
        familyGameSection.scrollIntoView({ behavior: 'smooth' });
        
        score = 0;
        gameInProgress = true;
        updateScore();
        newQuestion();
    }

    function newQuestion() {
        if (!gameInProgress) return;

        const randomMember = familyMembers[Math.floor(Math.random() * familyMembers.length)];
        currentAnswer = randomMember.name;
        questionEl.textContent = `¿Quién es '${randomMember.spanish}'?`;

        // Mezclar opciones
        const shuffled = [...familyMembers].sort(() => 0.5 - Math.random()).slice(0, 4);
        
        // Asegurarse de que la respuesta correcta esté entre las opciones
        const hasCorrectAnswer = shuffled.some(member => member.name === currentAnswer);
        if (!hasCorrectAnswer) {
            shuffled[Math.floor(Math.random() * 4)] = randomMember;
        }

        optionsEl.innerHTML = "";
        shuffled.forEach(member => {
            const card = document.createElement("div");
            card.className = "family-card";
            card.innerHTML = `<div class="family-emoji">${member.emoji}</div><div>${member.name}</div>`;
            card.onclick = () => checkAnswer(member.name);
            optionsEl.appendChild(card);
        });

        resultEl.textContent = "";
    }

    function checkAnswer(selected) {
        if (!gameInProgress) return;

        if (selected === currentAnswer) {
            resultEl.textContent = "🎉 ¡Muy bien!";
            resultEl.style.color = '#28a745'; // Verde éxito
            score++;
        } else {
            resultEl.textContent = "❌ ¡Inténtalo de nuevo!";
            resultEl.style.color = '#dc3545'; // Rojo error
        }
        updateScore();

        // Deshabilitar clics temporalmente y pasar a la siguiente pregunta
        gameInProgress = false;
        setTimeout(() => {
            gameInProgress = true;
            newQuestion();
        }, 1500);
    }

    function updateScore() {
        scoreEl.textContent = `Score: ${score}`;
    }
});