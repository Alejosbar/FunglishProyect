document.addEventListener('DOMContentLoaded', function() {
    document.body.addEventListener('click', function(e) {
        // Nos aseguramos de que el clic fue en un botón de descarga dentro de una lista de guías
        if (e.target && e.target.classList.contains('download-btn')) {
            e.preventDefault(); // Prevenimos la acción por defecto del enlace

            const fileName = e.target.dataset.file;
            if (!fileName) {
                console.error('El botón no tiene un atributo data-file con el nombre del archivo.');
                alert('No se pudo encontrar el archivo para descargar.');
                return;
            }

            // La ruta al PDF es relativa a la página HTML actual (que está en /guias/).
            const filePath = `pdf/${fileName}`; // Busca en /guias/pdf/

            // Creamos un enlace temporal para iniciar la descarga
            const link = document.createElement('a');
            link.href = filePath;
            link.download = fileName; // El nombre que tendrá el archivo al ser descargado
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    });

    // --- Lógica de filtrado ---
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const guideItems = document.querySelectorAll('.guide-item');
    
    // Detectar si estamos en una página de edad específica (ej. 3-anos.html)
    const path = window.location.pathname;
    const ageMatch = path.match(/(\d+)-anos\.html/);
    const ageCategory = ageMatch ? `edad-${ageMatch[1]}` : null;

    function filterGuides() {
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        const selectedCategory = categoryFilter ? categoryFilter.value : '';

        guideItems.forEach(item => {
            // MEJORA: Ahora una guía puede tener varias categorías separadas por comas.
            // ej: data-category="hogar,edad-3,edad-4"
            const categories = item.dataset.category.split(',').map(c => c.trim());
            const title = item.querySelector('.card-title').textContent.toLowerCase();
            const text = item.querySelector('.card-text').textContent.toLowerCase();

            const matchesSearch = title.includes(searchTerm) || text.includes(searchTerm);
            // Comprueba si la categoría seleccionada está en la lista de categorías del item.
            // Si estamos en una página de edad, forzamos el filtro por esa edad.
            const finalCategory = ageCategory || selectedCategory;
            const matchesCategory = finalCategory === '' || categories.includes(finalCategory);

            if (matchesSearch && matchesCategory) {
                item.style.display = ''; // Muestra la tarjeta
            } else {
                item.style.display = 'none'; // Oculta la tarjeta
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', filterGuides);
    }
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterGuides);
    }

    // Ejecutar el filtro inicial al cargar la página
    filterGuides();
});