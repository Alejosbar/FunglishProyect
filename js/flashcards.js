document.addEventListener('DOMContentLoaded', function() {

    // --- Base de datos de Flashcards por Edad ---
    // AQUÍ ES DONDE DEBES PONER EL CONTENIDO DE TUS TARJETAS
    const flashcardsData = {
        '3': [
            { word: 'Orange', translation: 'Naranja', emoji: '🍊' },
            { word: 'Cat', translation: 'Gato', emoji: '🐱' },
            { word: 'Dog', translation: 'Perro', emoji: '🐶' },
            { word: 'Sun', translation: 'Sol', emoji: '☀️' },
            { word: 'Blue', translation: 'Azul', emoji: '🟦' },
            { word: 'Red', translation: 'Rojo', emoji: '🟥'},
        ],
        '4': [
            { word: 'Car', translation: 'Carro', emoji: '🚗' },
            { word: 'Book', translation: 'Libro', emoji: '📖' },
            { word: 'Tree', translation: 'Árbol', emoji: '🌳' },
            { word: 'Ball', translation: 'Pelota', emoji: '⚽' },
            { word: 'Happy', translation: 'Feliz', emoji: '😊' },
            { word: 'Sad', translation: 'Triste', emoji: '😢' },
            { word: 'Apple', translation: 'Manzana', emoji: '🍎' },
            { word: 'Cat', translation: 'Gato', emoji: '🐱' },
            { word: 'Dog', translation: 'Perro', emoji: '🐶' },
            { word: 'Sun', translation: 'Sol', emoji: '☀️' },
            { word: 'Blue', translation: 'Azul', emoji: '🟦' },
            { word: 'Red', translation: 'Rojo', emoji: '🟥'},
        ],
        '5': [
            { word: 'Rocket', translation: 'Cohete', emoji: '🚀' },
            { word: 'Globe', translation: 'Globo Terráqueo', emoji: '🌍'},
            { word: 'Microscope', translation: 'Microscopio', emoji: '🔬'},
            { word: 'Family', translation: 'Familia', emoji: '👨‍👩‍👧‍👦' },
            { word: 'School', translation: 'Escuela', emoji: '🏫'},
            { word: 'Friend', translation: 'Amigo/a', emoji: '🤗' },
            { word: 'Apple', translation: 'Manzana', emoji: '🍎'},
            { word: 'Cat', translation: 'Gato', emoji: '🐱'},
            { word: 'Dog', translation: 'Perro', emoji: '🐶' },
            { word: 'Sun', translation: 'Sol', emoji: '☀️'},
            { word: 'Blue', translation: 'Azul', emoji: '🟦' },
            { word: 'Red', translation: 'Rojo', emoji: '🟥'},
            { word: 'Car', translation: 'Carro', emoji: '🚗' },
            { word: 'Book', translation: 'Libro', emoji: '📖' },
            { word: 'Tree', translation: 'Árbol', emoji: '🌳'},
            { word: 'Ball', translation: 'Pelota', emoji: '⚽' },
            { word: 'Happy', translation: 'Feliz', emoji: '😊' },
            { word: 'Sad', translation: 'Triste', emoji: '😢'},
        ]
    };

    // --- Lógica del Visor de Flashcards ---

    const flashcardContainer = document.getElementById('flashcardContainer');
    if (!flashcardContainer) return; // No ejecutar si no estamos en una página de flashcards

    const exploreImage = document.getElementById('exploreImage');
    const exploreWord = document.getElementById('exploreWord');
    const exploreTranslation = document.getElementById('exploreTranslation');
    const flipCardBtn = document.getElementById('flipCardBtn');
    const flashcard = document.getElementById('exploreCard');

    const prevCardBtn = document.getElementById('prevCard');
    const nextCardBtn = document.getElementById('nextCard');

    // Detectar la edad desde la URL
    const path = window.location.pathname;
    const ageMatch = path.match(/(\d+)-anos\.html/);
    const currentAge = ageMatch ? ageMatch[1] : null;

    // --- VERIFICACIÓN DEL TEMPORIZADOR DE ACTIVIDAD ---
    // Se ejecuta al cargar la página de flashcards.
    if (window.isActivityTimeUp && window.isActivityTimeUp()) {
        window.showTimeUpAlert();
        return; // Detiene la carga del resto del script si el tiempo se agotó.
    }
    // Si el tiempo está OK, iniciamos el temporizador.
    if (window.startDailyActivityTimer) window.startDailyActivityTimer();

    if (!currentAge || !flashcardsData[currentAge]) {
        flashcardContainer.innerHTML = '<p class="text-center">No se encontraron flashcards para esta edad. Por favor, selecciona una edad desde la página de <a href="../estudiantes.html">Estudiantes</a>.</p>';
        return;
    }

    // Función para barajar el array de tarjetas (Algoritmo Fisher-Yates)
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    const fullDeckForAge = [...flashcardsData[currentAge]]; // Copia del mazo completo para la edad
    shuffleArray(fullDeckForAge); // Barajamos todas las tarjetas disponibles

    // Determinar el número de tarjetas por partida según la edad
    let numberOfCards;
    switch (currentAge) {
        case '4':
            numberOfCards = 8;
            break;
        case '5':
            numberOfCards = 12;
            break;
        default: // 3 años y por defecto
            numberOfCards = 5;
            break;
    }

    // Seleccionar un subconjunto de tarjetas para la partida actual, asegurando no pedir más de las que hay
    const currentDeck = fullDeckForAge.slice(0, Math.min(numberOfCards, fullDeckForAge.length));
    let currentIndex = 0;

    function displayCard() {
        const cardData = currentDeck[currentIndex];
        // Cambiamos la imagen por el emoji
        const flashcardFront = flashcard.querySelector('.flashcard-front');

        exploreImage.textContent = cardData.emoji;
        exploreImage.setAttribute('aria-label', cardData.word);

        exploreWord.textContent = cardData.word;
        exploreTranslation.textContent = cardData.translation;

        // Eliminar botón de audio anterior si existe
        const existingBtn = flashcardFront.querySelector('.play-audio-btn');
        if (existingBtn) existingBtn.remove();

        // Añadir nuevo botón de audio si la tarjeta tiene uno
        if (cardData.audio) {
            const audioBtn = document.createElement('button');
            audioBtn.className = 'btn play-audio-btn';
            audioBtn.setAttribute('aria-label', 'Reproducir audio');
            audioBtn.innerHTML = '<i class="bi bi-volume-up-fill"></i>';
            audioBtn.dataset.audio = cardData.audio;
            exploreImage.insertAdjacentElement('afterend', audioBtn);
        }

        flashcard.classList.remove('is-flipped');

        // Habilitar/deshabilitar botones
        prevCardBtn.disabled = currentIndex === 0;
        nextCardBtn.disabled = currentIndex === currentDeck.length - 1;
    }

    // --- Event Listeners ---

    prevCardBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            displayCard();
        }
    });

    nextCardBtn.addEventListener('click', () => {
        if (currentIndex < currentDeck.length - 1) {
            currentIndex++;
            displayCard();
        }
    });

    flipCardBtn.addEventListener('click', () => {
        flashcard.classList.toggle('is-flipped');
    });

    // Evento para reproducir el audio al hacer clic en el botón
    flashcardContainer.addEventListener('click', function(e) {
        const audioBtn = e.target.closest('.play-audio-btn');
        if (audioBtn && audioBtn.dataset.audio) {
            const audioPath = `../audio/${audioBtn.dataset.audio}`;
            const audio = new Audio(audioPath);
            audio.play().catch(err => console.error("Error al reproducir audio:", err));
        }
    });

    // Cargar la primera tarjeta
    displayCard();
});