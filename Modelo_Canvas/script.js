document.addEventListener("DOMContentLoaded", function () {
  const canvasSectionsData = [
    { id: "propuesta-valor", title: "Propuesta de Valor", description: "Funglish facilita el aprendizaje del inglés en niños de 3 a 5 años a través de experiencias lúdicas, dinámicas y efectivas. Los niños aprenden de manera natural mientras fortalecen sus habilidades lingüísticas, cognitivas y sociales, preparándose para un futuro con más oportunidades.", content: [ "Clases lúdicas y visuales que estimulan la imaginación",
    "Actividades interactivas con arte, música y movimiento",
    "Aprendizaje natural del idioma a través de la repetición y el juego",
    "Ambiente seguro y amoroso que fomenta la confianza y la curiosidad"], icon: "bi-heart-fill", imageUrl:"Propuestadevalor.png" },
    { id: "relaciones-clientes", title: "Relaciones con Clientes", description: "Mantenemos una relación cercana con docentes y padres mediante acompañamiento constante, soporte técnico y orientación pedagógica.", content: [  "Atención personalizada por chat o correo electrónico",
      "Retroalimentación y encuestas para mejorar la experiencia",
      "Recomendaciones pedagógicas adaptadas a cada usuario",
      "Comunidad educativa activa para compartir experiencias",], icon: "bi-people-fill", imageUrl: "Relacionconlosclientes.png" },
    { id: "segmentos-cliente", title: "Segmentos de Cliente", description: "Funglish está dirigido a instituciones educativas, docentes y familias que buscan herramientas para enriquecer el aprendizaje del inglés en la primera infancia.", content: [  "Jardines infantiles y colegios con enfoque en primera infancia",
      "Docentes que imparten clases de inglés a niños de 3 a 5 años",
      "Padres interesados en apoyar el aprendizaje en casa",
      "Programas y entidades que promuevan el bilingüismo temprano"], icon: "bi-bullseye", imageUrl: "segmentodeclientes.jpg" },
    { id: "canales", title: "Canales", description: "Usamos medios digitales y educativos para llegar a instituciones, docentes y familias, compartiendo nuestros materiales y recursos interactivos.", content: [ "Plataforma web oficial con acceso a materiales, recursos y descargas",
      "Redes sociales (Instagram, TikTok y Facebook) con tips y contenido educativo",                                               
      "Alianzas con jardines infantiles y programas de bilingüismo",
      "Eventos, ferias y presentaciones pedagógicas"]
    , icon: "bi-lightning-charge-fill", imageUrl: "Canales.png" },
    { id: "actividades-clave", title: "Actividades Clave", description: "Desarrollamos y actualizamos materiales educativos digitales que complementan la enseñanza tradicional del inglés.", content: [ "Diseño y actualización de contenidos pedagógicos digitales",
      "Creación de guías, cuentos, audios y flashcards",
      "Pruebas y retroalimentación con docentes y estudiantes",
      "Promoción del uso responsable y lúdico de la tecnología"], icon: "bi-activity", imageUrl: "Actividadclave.png" },
    { id: "socios-clave", title: "Socios Clave", description: "Colaboramos con aliados estratégicos que fortalecen la propuesta pedagógica, tecnológica y social de Funglish.", content: [      "Equipo pedagógico especializado en primera infancia",
      "Diseñadores y programadores web", "Instituciones educativas",
      ], icon: "bi-person-arms-up", imageUrl: "sociosclave.png" },
    { id: "recursos-clave", title: "Recursos Clave", description:  "Los elementos esenciales que hacen posible el desarrollo y la operación de Funglish como plataforma educativa.", content: [  "Equipo pedagógico especializado en primera infancia",
      "Recursos digitales multimedia (audios, ilustraciones, juegos)",
      "Infraestructura tecnológica para el alojamiento y mantenimiento del sitio", "Recurso humano"], icon: "bi-database-fill", imageUrl: "recursosclave.png" },
    { id: "estructura-costes", title: "Estructura de Costes", description: "Los costos principales se relacionan con el desarrollo, mantenimiento y difusión de la plataforma educativa.", content: [  "Desarrollo y actualización del sitio web y su contenido",
      "Diseño gráfico, ilustraciones y recursos multimedia",
      "Gastos operativos, de dominio y hosting",
      "Promoción y mantenimiento de canales digitales"], icon: "bi-graph-down-arrow", imageUrl: "https://images.unsplash.com/photo-1725258080098-727051947997?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3N0JTIwc3RydWN0dXJlJTIwZmluYW5jZXxlbnwxfHx8fDE3NTg3MTM5MjR8MA&ixlib.rb-4.1.0&q=80&w=1080" },
    { id: "fuentes-ingreso", title: "Fuentes de Ingreso", description: "Nuestro modelo de sostenibilidad se basa en planes de suscripción y colaboraciones con instituciones educativas y proyectos de bilingüismo.", content: [ "Planes trimestrales o bienales para familias y colegios",
      "Licencias institucionales con acceso ampliado a materiales",
      "Colaboraciones con entidades educativas y gubernamentales",
      "Publicidad educativa y alianzas estratégicas"], icon: "bi-graph-up-arrow", imageUrl: "fuentesdeingresos.png" }
  ];

  const canvasContainer = document.getElementById('canvas-sections-container');
  canvasSectionsData.forEach((section, index) => {
    const sectionEl = document.createElement('section');
    sectionEl.id = section.id;
    sectionEl.className = 'min-vh-100 d-flex align-items-center canvas-section';
    sectionEl.innerHTML = `
      <div class="container">
        <div class="row align-items-center g-5">
          <div class="col-lg-6 order-lg-${index % 2 === 0 ? '2' : '1'} animated-item" data-animation="fade-in-up">
            <img src="${section.imageUrl}" class="img-fluid rounded-3 shadow-lg" alt="${section.title}">
          </div>
          <div class="col-lg-6 order-lg-${index % 2 === 0 ? '1' : '2'} animated-item" data-animation="fade-in-up" data-delay="200">
            <div class="d-flex align-items-center mb-4">
              <div class="icon-wrapper bg-primary text-white me-3">
                <i class="bi ${section.icon} fs-4"></i>
              </div>
              <h2 class="display-5 fw-bold mb-0">${section.title}</h2>
            </div>
            <p class="lead text-muted mb-4">${section.description}</p>
            <ul class="list-group list-group-flush fs-5">
              ${section.content.map(item => `<li class="list-group-item"><i class="bi bi-check-circle-fill text-primary me-2"></i>${item}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    `;
    canvasContainer.appendChild(sectionEl);
  });

  // --- Estado y Elementos ---
  let currentSectionIndex = -1; // -1 para la introducción
  const sections = document.querySelectorAll("section");
  const navigation = document.getElementById("navigation");
  const startButton = document.getElementById("startButton");
  const prevButton = document.getElementById("prevButton");
  const nextButton = document.getElementById("nextButton");
  const currentSectionTitle = document.getElementById("currentSectionTitle");
  const sectionTitlesList = document.getElementById("section-titles-list");

  const sectionTitles = ["Introducción", ...canvasSectionsData.map(s => s.title), "Contacto"];

  // --- Funciones ---
  function scrollToSection(index) {
    sections[index].scrollIntoView({ behavior: "smooth" });
  }

  function updateNavigation(index) {
    currentSectionIndex = index - 1; // la intro es -1, el primer canvas es 0
    
    if (currentSectionIndex >= 0 && currentSectionIndex < canvasSectionsData.length) {
        currentSectionTitle.textContent = canvasSectionsData[currentSectionIndex].title;
    } else if (currentSectionIndex === -1) {
        currentSectionTitle.textContent = "Introducción";
    } else {
        currentSectionTitle.textContent = "Contacto";
    }

    prevButton.disabled = currentSectionIndex <= -1;
    nextButton.disabled = currentSectionIndex >= canvasSectionsData.length;
  }

  // --- Event Listeners (Escuchas de eventos) ---
  startButton.addEventListener("click", () => {
    navigation.style.display = "block";
    scrollToSection(1); // Desplazarse a la primera sección del canvas
  });

  nextButton.addEventListener("click", () => {
    if (currentSectionIndex < canvasSectionsData.length) {
      scrollToSection(currentSectionIndex + 2); // +2 porque el índice 0 es la primera sección, y necesitamos el índice del elemento en sections (1 para la primera sección)
    }
  });

  prevButton.addEventListener("click", () => {
    if (currentSectionIndex >= 0) {
      scrollToSection(currentSectionIndex); // Retrocede al índice actual
    }
  });

  // Rellenar el menú desplegable
  sectionTitles.forEach((title, index) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.className = 'dropdown-item';
    a.href = '#';
    a.textContent = title;
    a.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToSection(index);
    });
    li.appendChild(a);
    sectionTitlesList.appendChild(li);
  });

  // --- Manejo de Scroll y Animación ---
  const scrollContainer = document.querySelector('.scroll-container');
  const animatedItems = document.querySelectorAll('.animated-item');

  function checkVisibility() {
    const triggerBottom = window.innerHeight / 5 * 4; // Punto de activación para la animación

    animatedItems.forEach(item => {
      const itemTop = item.getBoundingClientRect().top;
      if (itemTop < triggerBottom) {
        const delay = item.dataset.delay || 0;
        setTimeout(() => {
            item.classList.add('is-visible');
        }, delay);
      }
    });

    // Actualizar la sección actual para la navegación
    let activeSectionFound = false;
    sections.forEach((section, index) => {
        const sectionTop = section.getBoundingClientRect().top;
        const sectionBottom = section.getBoundingClientRect().bottom;
        
        if (!activeSectionFound && sectionTop <= window.innerHeight / 2 && sectionBottom >= window.innerHeight / 2) {
            updateNavigation(index);
            activeSectionFound = true;
        }
    });
  }

  scrollContainer.addEventListener('scroll', checkVisibility);
  
  // Comprobación inicial al cargar la página
  checkVisibility();
});