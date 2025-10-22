// stories.js

document.addEventListener('DOMContentLoaded', function() {
    // --- VERIFICACIÓN DEL TEMPORIZADOR DE ACTIVIDAD ---
    const storyButtons = document.querySelectorAll('.read-story');
    const storyReader = document.getElementById('storyReader');
    const closeStoryBtn = document.getElementById('closeStory');
    const storiesList = document.querySelector('.stories-list');

    // Elementos de la sección de introducción para actualizarlos dinámicamente
    const storiesIntroSection = document.querySelector('.stories-intro');
    const storySectionTitle = storiesIntroSection ? storiesIntroSection.querySelector('h1') : null;
    const storySectionDescription = storiesIntroSection ? storiesIntroSection.querySelector('p.lead') : null;

    // Guardamos los textos originales para restaurarlos después
    const originalTitle = storySectionTitle ? storySectionTitle.textContent : '';
    const originalDescription = storySectionDescription ? storySectionDescription.textContent : '';

    // Elementos del lector de cuentos
    const storyImage = document.getElementById('storyImage');
    const storyText = document.getElementById('storyText');
    const prevPageBtn = document.getElementById('prevPage');
    const nextPageBtn = document.getElementById('nextPage');
    const currentPageSpan = document.getElementById('currentPage');
    const totalPagesSpan = document.getElementById('totalPages');

    let currentStory = null;
    let currentPage = 0;
    let storyAudioPlayer = null; // Variable para el reproductor de audio del cuento

    // Base de datos de cuentos, ahora organizada por edad
    const storiesData = {
        '3': { // Cuentos para 3 años
            '1': {
                title: 'Risitos de Oro',
                storyAudio: 'goldilocks 3 (1).m4a',
                pages: [
                    { image: '../img/cuentos/3-anos/risitos/risitos_portada.jpg', text: 'Risitos de Oro' },
                    { image: '../img/cuentos/3-anos/risitos/r1.jpg', text: 'Ricitos come sopa.' },
                    { image: '../img/cuentos/3-anos/risitos/r2.jpg', text: 'Ricitos se sienta en la silla.' },
                    { image: '../img/cuentos/3-anos/risitos/r3.jpg', text: 'Ricitos duerme en la cama.' },
                    { image: '../img/cuentos/3-anos/risitos/r4.jpg', text: 'Llegan los osos.' },
                    { image: '../img/cuentos/3-anos/risitos/r5.jpg', text: 'Ricitos corre.' },
                    { image: '../img/cuentos/3-anos/risitos/final.jpg', text: 'Fin.' },
                ]
            },
            '2': {
                title: 'Caperucita Roja',
                storyAudio: '3 red (1).m4a',
                pages: [
                    { image: '../img/cuentos/3-anos/caperucita_roja/cr0.jpg', text: 'Caperucita Roja' },
                    { image: '../img/cuentos/3-anos/caperucita_roja/cr1.jpg', text: 'Caperucita camina.' },
                    { image: '../img/cuentos/3-anos/caperucita_roja/cr2.jpg', text: 'El lobo corre.' },
                    { image: '../img/cuentos/3-anos/caperucita_roja/cr3.jpg', text: 'El lobo en la cama.' },
                    { image: '../img/cuentos/3-anos/caperucita_roja/cr4.jpg', text: 'Llega el cazador.' },
                    { image: '../img/cuentos/3-anos/caperucita_roja/cr5.jpg', text: 'La abuelita a salvo.' },
                    { image: '../img/cuentos/3-anos/caperucita_roja/cr6.jpg', text: 'El Fin.' },
                ]
            },
            '3': {
                title: 'Patito Feo',
                storyAudio: 'duck 3 (1).m4a',
                pages: [
                    { image: '../img/cuentos/3-anos/patito_feo/portada_patito.jpg', text: 'El Patito Feo' },
                    { image: '../img/cuentos/3-anos/patito_feo/pt1.jpg', text: 'El patito feo triste.' },
                    { image: '../img/cuentos/3-anos/patito_feo/pt2.jpg', text: 'Los patos se ríen.' },
                    { image: '../img/cuentos/3-anos/patito_feo/pt3.jpg', text: 'El patito crece.' },
                    { image: '../img/cuentos/3-anos/patito_feo/pt4.jpg', text: '¡Es un cisne!' },
                    { image: '../img/cuentos/3-anos/patito_feo/pt5.jpg', text: 'Ahora es feliz.!' },
                    { image: '../img/cuentos/3-anos/patito_feo/pt6.jpg', text: 'Fin.' },
                ]
            },
            '4': {
                title: 'Los 3 Cerditos',
                storyAudio: 'pigs 3 (1).m4a',
                pages: [
                    { image: '../img/cuentos/3-anos/3_cerditos/portada_3cerditos.jpg', text: 'Los 3 Cerditos.' },
                    { image: '../img/cuentos/3-anos/3_cerditos/c1.jpg', text: 'The first pig built a house of straw.' },
                    { image: '../img/cuentos/3-anos/3_cerditos/c2.jpg', text: 'The second pig built a house of sticks.' },
                    { image: '../img/cuentos/3-anos/3_cerditos/c3.jpg', text: 'The third pig built a house of bricks.' },
                    { image: '../img/cuentos/3-anos/3_cerditos/c4.jpg', text: 'The big bad wolf came.' },
                    { image: '../img/cuentos/3-anos/3_cerditos/c5.jpg', text: 'He huffed and puffed and blew the houses down.' },
                    { image: '../img/cuentos/3-anos/3_cerditos/c6.jpg', text: 'But the brick house was strong. The end.' },
                ]
            }
        },
        '4': { 
            '1': {
                title: 'Risitos de Oro',
                storyAudio: 'Goldilocks 4 (1).m4a',
                pages: [
                    { image: '../img/cuentos/4-anos/risitos/risitos_portada.jpg', text: 'Ricitos de Oro' },
                    { image: '../img/cuentos/4-anos/risitos/cr1.jpg', text: 'Ricitos vio una casa.' },
                    { image: '../img/cuentos/4-anos/risitos/cr2.jpg', text: 'Comió el tazón pequeño de sopa.' },
                    { image: '../img/cuentos/4-anos/risitos/cr3.jpg', text: 'Se sentó en la silla pequeña.' },
                    { image: '../img/cuentos/4-anos/risitos/cr4.jpg', text: 'Durmió en la cama pequeña.' },
                    { image: '../img/cuentos/4-anos/risitos/cr5.jpg', text: '¡Los osos llegaron a casa!' },
                    { image: '../img/cuentos/4-anos/risitos/cr6.jpg', text: 'Fin.' },
                ]
            },
            '2': {
                title: 'Caperucita Roja',
                storyAudio: 'red 4 (1).m4a',
                pages: [
                    { image: '../img/cuentos/4-anos/caperucita_roja/cr0.jpg', text: 'Caperucita Roja.' },
                    { image: '../img/cuentos/4-anos/caperucita_roja/cr1.jpg', text: 'Caperucita va a la casa de la abuela.' },
                    { image: '../img/cuentos/4-anos/caperucita_roja/cr2.jpg', text: 'El lobo corre primero.' },
                    { image: '../img/cuentos/4-anos/caperucita_roja/cr3.jpg', text: '¡Qué ojos tan grandes tienes!' },
                    { image: '../img/cuentos/4-anos/caperucita_roja/cr4.jpg', text: 'Llega el cazador.' },
                    { image: '../img/cuentos/4-anos/caperucita_roja/cr5.jpg', text: 'La abuela y Caperucita están felices.' },
                    { image: '../img/cuentos/4-anos/caperucita_roja/cr6.jpg', text: 'Fin.' },
                ]
            },
            '3': {
                title: 'Patito Feo',
                storyAudio: 'duck 4 (1).m4a',
                pages: [
                    { image: '../img/cuentos/4-anos/patito_feo/portada_patito.jpg', text: 'El Patito Feo.' },
                    { image: '../img/cuentos/4-anos/patito_feo/pf1.jpg', text: 'Un patito era diferente.' },
                    { image: '../img/cuentos/4-anos/patito_feo/pf2.jpg', text: 'Los otros patos se rieron de él.' },
                    { image: '../img/cuentos/4-anos/patito_feo/pf3.jpg', text: 'Estaba triste y solo' },
                    { image: '../img/cuentos/4-anos/patito_feo/pf4.jpg', text: 'Un día, creció y cambió.' },
                    { image: '../img/cuentos/4-anos/patito_feo/pf5.jpg', text: 'Se convirtió en un hermoso cisne.' },
                    { image: '../img/cuentos/4-anos/patito_feo/pf6.jpg', text: 'Fin.' },
                ]
            },
            '4': {
                title: 'Los 3 Cerditos',
                storyAudio: 'pigs 4 (1).m4a',
                pages: [
                    { image: '../img/cuentos/4-anos/3_cerditos/portada_3cerditos.jpg', text: 'Los 3 Cerditos.' },
                    { image: '../img/cuentos/4-anos/3_cerditos/c1.jpg', text: 'Un cerdito hizo una casa de paja.' },
                    { image: '../img/cuentos/4-anos/3_cerditos/c2.jpg', text: 'El lobo sopló y cayó.' },
                    { image: '../img/cuentos/4-anos/3_cerditos/c3.jpg', text: 'Otro cerdito hizo una casa de madera.' },
                    { image: '../img/cuentos/4-anos/3_cerditos/c4.jpg', text: 'El lobo sopló y cayó.' },
                    { image: '../img/cuentos/4-anos/3_cerditos/c5.jpg', text: 'La casa de ladrillo era fuerte.' },
                    { image: '../img/cuentos/4-anos/3_cerditos/c6.jpg', text: 'Fin.' },
                ]
            },
        },
        '5': { 
            '1': {
                title: 'Risitos de Oro',
                storyAudio: 'goldilocks 5 (1).m4a',
                pages: [
                    { image: '../img/cuentos/5-anos/risitos/risitos_portada.jpg', text: 'Ricitos de oro.' },
                    { image: '../img/cuentos/5-anos/risitos/r1.jpg', text: 'Ricitos era curiosa. Entró a la casa de los osos.' },
                    { image: '../img/cuentos/5-anos/risitos/r2.jpg', text: 'Probó el tazón grande, el mediano y el pequeño.' },
                    { image: '../img/cuentos/5-anos/risitos/r3.jpg', text: 'Se sentó en las sillas, pero la pequeña se rompió.' },
                    { image: '../img/cuentos/5-anos/risitos/r4.jpg', text: 'Se acostó en la cama pequeña y se durmió.' },
                    { image: '../img/cuentos/5-anos/risitos/r5.jpg', text: '¡Los osos la encontraron! Ricitos despertó y corrió.' },
                    { image: '../img/cuentos/5-anos/risitos/r6.jpg', text: 'Fin.' },
                ]
            },
            '2': {
                title: 'Caperucita Roja',
                storyAudio: 'red 5 (2).m4a',
                pages: [
                    { image: '../img/cuentos/5-anos/caperucita_roja/cr0.jpg', text: 'Caperucita Roja.' },
                    { image: '../img/cuentos/5-anos/caperucita_roja/cr1.jpg', text: 'Caperucita era una niña dulce. Fue a visitar a su abuela.' },
                    { image: '../img/cuentos/5-anos/caperucita_roja/cr2.jpg', text: 'El lobo era grande y rápido. Llegó primero a la casa de la abuela.' },
                    { image: '../img/cuentos/5-anos/caperucita_roja/cr3.jpg', text: '¡Abuelita, qué dientes tan grandes tienes!” dijo Caperucita.' },
                    { image: '../img/cuentos/5-anos/caperucita_roja/cr4.jpg', text: '¡Son para comerte mejor!” dijo el lobo.' },
                    { image: '../img/cuentos/5-anos/caperucita_roja/cr5.jpg', text: 'Pero el cazador salvó a la abuela y a Caperucita. Estaban a salvo.' },
                    { image: '../img/cuentos/5-anos/caperucita_roja/cr6.jpg', text: 'Fin.' },
                ]
            },
            '3': {
                title: 'Patito Feo',
                storyAudio: 'duck 5 (1).m4a',
                pages: [
                    { image: '../img/cuentos/5-anos/patito_feo/portada_patito.jpg', text: 'Patito Feo' },
                    { image: '../img/cuentos/5-anos/patito_feo/p1.jpg', text: 'Había un patito. Era gris y diferente.' },
                    { image: '../img/cuentos/5-anos/patito_feo/p2.jpg', text: 'Los animales de la granja lo llamaban feo.' },
                    { image: '../img/cuentos/5-anos/patito_feo/p3.jpg', text: 'Se fue de la granja, sintiéndose triste.' },
                    { image: '../img/cuentos/5-anos/patito_feo/p4.jpg', text: 'Con las estaciones, creció.' },
                    { image: '../img/cuentos/5-anos/patito_feo/p5.jpg', text: 'Al fin, vio su reflejo: era un hermoso cisne.' },
                    { image: '../img/cuentos/5-anos/patito_feo/p6.jpg', text: 'Fin.' },
                ]
            },
            '4': {
                title: 'Los 3 Cerditos',
                storyAudio: 'pigs 5 (1).m4a',
                pages: [
                    { image: '../img/cuentos/5-anos/3_cerditos/c0.jpg', text: 'Los 3 Cerditos' },
                    { image: '../img/cuentos/5-anos/3_cerditos/c1.jpg', text: 'El primer cerdito hizo una casa pequeña de paja.' },
                    { image: '../img/cuentos/5-anos/3_cerditos/c2.jpg', text: 'El segundo cerdito hizo una casa de palos. Era débil.' },
                    { image: '../img/cuentos/5-anos/3_cerditos/c3.jpg', text: 'El lobo derribó las casas soplando.' },
                    { image: '../img/cuentos/5-anos/3_cerditos/c4.jpg', text: 'Pero la casa de ladrillo era grande y fuerte.' },
                    { image: '../img/cuentos/5-anos/3_cerditos/c5.jpg', text: 'Los cerditos estaban a salvo dentro. El lobo se fue.' },
                    { image: '../img/cuentos/5-anos/3_cerditos/c6.jpg', text: 'Fin.' },
                ]
            },
        },
    }; // Se agregó la llave de cierre '}' y se corrigió el punto y coma.

    // Detectar la edad desde la URL de la página actual
    const path = window.location.pathname;
    const ageMatch = path.match(/(\d+)-anos\.html/);
    const currentAge = ageMatch ? ageMatch[1] : null;

    storyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const storyId = this.dataset.story;
            openStory(storyId);
        });
    });

    if (closeStoryBtn) {
        closeStoryBtn.addEventListener('click', closeStory);
    }

    function openStory(storyId) {
        if (!currentAge || !storiesData[currentAge]) {
            console.error('No se pudo determinar la edad o no hay cuentos para esta edad.');
            return;
        }

        // --- VERIFICACIÓN DEL TEMPORIZADOR DE ACTIVIDAD ---
        if (window.isActivityTimeUp && window.isActivityTimeUp()) {
            window.showTimeUpAlert();
            return; // Detiene la carga si el tiempo se agotó.
        }
        // Si el tiempo está OK, iniciamos el temporizador.
        if (window.startDailyActivityTimer) window.startDailyActivityTimer();

        currentStory = storiesData[currentAge][storyId];
        if (!currentStory) {
            console.error(`No se encontraron datos para el cuento con ID ${storyId} para la edad ${currentAge}.`);
            return;
        }

        currentPage = 0;
        storiesList.classList.add('d-none');
        storyReader.classList.remove('d-none');

        // Actualizamos el título y la descripción de la sección
        if (storySectionTitle) {
            storySectionTitle.textContent = currentStory.title;
        }
        if (storySectionDescription) {
            storySectionDescription.style.display = 'none'; // Ocultamos el elemento para eliminar el espacio
        }

        // Crear y configurar el reproductor de audio para todo el cuento
        if (currentStory.storyAudio) {
            storyAudioPlayer = new Audio(`../audio/${currentStory.storyAudio}`);
            const audioBtn = document.createElement('button');
            audioBtn.className = 'btn story-audio-btn';
            audioBtn.id = 'storyAudioControlBtn';
            audioBtn.setAttribute('aria-label', 'Reproducir narración del cuento');
            audioBtn.innerHTML = '<i class="bi bi-play-fill"></i>';

            audioBtn.addEventListener('click', () => {
                if (storyAudioPlayer.paused) {
                    storyAudioPlayer.play().catch(e => console.error("Error al reproducir audio:", e));
                    audioBtn.innerHTML = '<i class="bi bi-pause-fill"></i>';
                } else {
                    storyAudioPlayer.pause();
                    audioBtn.innerHTML = '<i class="bi bi-play-fill"></i>';
                }
            });

            // Cuando el audio termine, volver al ícono de Play
            storyAudioPlayer.onended = () => {
                audioBtn.innerHTML = '<i class="bi bi-play-fill"></i>';
            };

            // Insertar el botón después de la imagen
            storyImage.after(audioBtn);
        }

        displayPage();
    }

    function closeStory() {
        if (storySectionTitle) {
            storySectionTitle.textContent = originalTitle;
        }
        if (storySectionDescription) {
            storySectionDescription.textContent = originalDescription;
            storySectionDescription.style.display = ''; // Restauramos la visibilidad del elemento
        }
        storyReader.classList.add('d-none');
        storiesList.classList.remove('d-none');

        // Detener y limpiar el audio al cerrar el cuento
        if (storyAudioPlayer) {
            storyAudioPlayer.pause();
            storyAudioPlayer = null;
        }
        const audioBtn = document.getElementById('storyAudioControlBtn');
        if (audioBtn) {
            audioBtn.remove();
        }

        currentStory = null;
    }

    function displayPage() {
        if (!currentStory) return;

        const pageData = currentStory.pages[currentPage];
        storyImage.src = pageData.image;
        storyText.textContent = pageData.text;

        currentPageSpan.textContent = currentPage + 1;
        totalPagesSpan.textContent = currentStory.pages.length;

        // Habilitar/deshabilitar botones de navegación
        prevPageBtn.disabled = currentPage === 0;
        nextPageBtn.disabled = currentPage === currentStory.pages.length - 1;
    }

    if (nextPageBtn) {
        nextPageBtn.addEventListener('click', () => {
            if (currentStory && currentPage < currentStory.pages.length - 1) {
                currentPage++;
                displayPage();
            }
        });
    }

    if (prevPageBtn) {
        prevPageBtn.addEventListener('click', () => {
            if (currentStory && currentPage > 0) {
                currentPage--;
                displayPage();
            }
        });
    }
});