document.addEventListener('DOMContentLoaded', () => {
    // --- LIMPIEZA DE DATOS v3 ---
    // Este bloque limpia todos los datos de usuario, progreso y temporizadores.
    // Se ejecuta una sola vez. Para forzar otra limpieza, cambia 'v3' a 'v4'.
    if (localStorage.getItem('db_cleaned_v3') === null) {
        // Eliminar datos de usuarios y sesión
        localStorage.removeItem('funenglish_users');
        localStorage.removeItem('funenglish_currentUser');
        
        // Eliminar datos de progreso
        localStorage.removeItem('funenglish_progress');

        // Eliminar todos los temporizadores guardados
        Object.keys(localStorage).forEach(key => {
            if (key.startsWith('funenglish_timer_')) {
                localStorage.removeItem(key);
            }
        });

        localStorage.setItem('db_cleaned_v3', 'true');
        console.log('Base de datos local limpiada (v3). Todos los usuarios y sus datos han sido eliminados.');
    }

    const registerForm = document.getElementById('registerForm');
    const loginForm = document.getElementById('loginForm');
    const mainNav = document.getElementById('main-nav');
    const currentPage = window.location.pathname.split('/').pop();
    const verificationForm = document.getElementById('verificationForm');

    // Simulación de base de datos de usuarios en localStorage
    const getUsers = () => JSON.parse(localStorage.getItem('funenglish_users') || '[]');
    const saveUsers = (users) => localStorage.setItem('funenglish_users', JSON.stringify(users));
    const getCurrentUser = () => localStorage.getItem('funenglish_currentUser');
    const setCurrentUser = (email) => localStorage.setItem('funenglish_currentUser', email);

    // --- LÓGICA DE RUTA MEJORADA ---
    // Comprueba si la ruta actual contiene alguna de las carpetas de subdirectorios.
    const subdirectories = ['/cuentos/', '/flashcards/', '/guias/', '/juegos/'];
    const isSubdirectory = subdirectories.some(subdir => window.location.pathname.includes(subdir));
    const pathPrefix = isSubdirectory ? '../' : ''; // Si es un subdirectorio, el prefijo es '../', si no, es vacío.

    // Lista de avatares por defecto para nuevos usuarios
    const defaultAvatars = [
        'img/avatars/avatar1.png',
        'img/avatars/avatar2.png',
        'img/avatars/avatar3.png',
        'img/avatars/avatar4.png',
        'img/avatars/default.png'
    ];
    const logoutUser = () => {
        localStorage.removeItem('funenglish_currentUser');
        window.location.href = `${pathPrefix}index.html`;
    };

    // --- MANEJO DE FORMULARIOS (SOLO EN LOGIN.HTML) ---
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('registerName').value;
            const childName = document.getElementById('registerChildName').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            const parentPassword = document.getElementById('registerParentPassword').value;
            const errorDiv = document.getElementById('registerError');
            const successDiv = document.getElementById('registerSuccess');

            // Validación de contraseña numérica para padres
            if (!/^\d+$/.test(parentPassword)) {
                errorDiv.textContent = 'La contraseña de padres debe ser solo números.';
                errorDiv.classList.remove('d-none');
                return;
            }
            const users = getUsers();
            if (users.find(user => user.email === email)) {
                errorDiv.textContent = 'Este correo electrónico ya está registrado.';
                errorDiv.classList.remove('d-none');
                successDiv.classList.add('d-none');
                return;
            }

            const newUser = {
                name,
                childName,
                email,
                password, // En una app real, esto debería estar hasheado
                parentPassword,
                subscription: null, // Sin suscripción al registrarse
                avatar: defaultAvatars[Math.floor(Math.random() * defaultAvatars.length)],
                paymentInfo: null // Información de pago inicial
            };

            users.push(newUser);
            saveUsers(users);

            successDiv.textContent = '¡Registro exitoso! Ahora puedes iniciar sesión.';
            successDiv.classList.remove('d-none');
            errorDiv.classList.add('d-none');
            registerForm.reset();
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const errorDiv = document.getElementById('loginError');

            const users = getUsers();
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                // El usuario y la contraseña son correctos, iniciar sesión directamente.
                setCurrentUser(user.email);
                // Redirigir a la página de estudiantes.
                window.location.href = 'estudiantes.html';
            } else {
                errorDiv.textContent = 'Correo o contraseña incorrectos.';
                errorDiv.classList.remove('d-none');
            }
        });
    }

    // El formulario de verificación ya no es necesario, se puede eliminar su lógica.
    if (verificationForm) { }

    // --- LÓGICA DE LA BARRA DE NAVEGACIÓN (EN TODAS LAS PÁGINAS) ---
    const navLinks = [
        // Usamos pathPrefix para asegurar que los enlaces siempre funcionen desde cualquier nivel de directorio
        { href: `${pathPrefix}index.html`, text: 'Inicio', id: 'index.html' },
        { href: `${pathPrefix}estudiantes.html`, text: 'Estudiantes' },
        { href: `${pathPrefix}progresos.html`, text: 'Progresos' },
        { href: `${pathPrefix}servicios.html`, text: 'Servicios' },
        { href: `${pathPrefix}contacto.html`, text: 'Contacto' }
    ];

    if (mainNav) {
        let navHTML = '';
        navLinks.forEach(link => {
            const isActive = (currentPage === (link.id || link.text.toLowerCase() + '.html')) || (currentPage === '' && link.id === 'index.html');
            navHTML += `
                <li class="nav-item">
                    <a class="nav-link ${isActive ? 'active' : ''}" href="${link.href}" ${isActive ? 'aria-current="page"' : ''}>${link.text}</a>
                </li>
            `;
        });

        const currentUserEmail = getCurrentUser();
        if (currentUserEmail) {
            const users = getUsers(); // Asegúrate de obtener los usuarios aquí
            const user = users.find(u => u.email === currentUserEmail) || {};
            const avatar = user.avatar || 'img/avatars/default.png';

            // Usuario logueado
            const isActive = currentPage === 'perfil.html';
            navHTML += `
                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle ${isActive ? 'active' : ''}" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        <img src="${pathPrefix}${avatar}" alt="Avatar" class="navbar-avatar me-2"> Mi Perfil
                    </a>
                    <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
                        <li><a class="dropdown-item" href="${pathPrefix}perfil.html">Ver Perfil</a></li>
                        <li><hr class="dropdown-divider"></li>
                        <li><button class="dropdown-item" id="logoutBtn">Cerrar Sesión</button></li>
                    </ul>
                </li>
            `;
        } else {
            // Usuario no logueado
            const isActive = currentPage === 'login.html';
            navHTML += `
                <li class="nav-item">
                    <a class="nav-link ${isActive ? 'active' : ''}" href="${pathPrefix}login.html">Login</a>
                </li>
            `;
        }
        mainNav.innerHTML = navHTML;

        // Añadir evento al botón de logout si existe
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', logoutUser);
        }
    }

    // --- LÓGICA DE LA PÁGINA DE PERFIL (SOLO EN PERFIL.HTML) ---
    if (currentPage === 'perfil.html') {
        const currentUserEmail = getCurrentUser();
        if (!currentUserEmail) {
            window.location.href = 'login.html'; // Si no hay sesión, redirigir a login
            return;
        }

        const users = getUsers();
        const user = users.find(u => u.email === currentUserEmail);

        if (user) {
            document.getElementById('profileChildName').textContent = user.childName;
            document.getElementById('profileName').textContent = user.name; // Nombre del padre/madre
            document.getElementById('profileAvatar').src = user.avatar; // Avatar del niño/a
            document.getElementById('profileEmail').textContent = user.email; // Email del padre/madre

            // --- LÓGICA PARA CAMBIAR AVATAR ---
            const avatarSelectionContainer = document.getElementById('avatarSelection');
            const availableAvatars = [
                'img/avatars/avatar1.png',
                'img/avatars/avatar2.png',
                'img/avatars/avatar3.png',
                'img/avatars/avatar4.png'
            ];

            availableAvatars.forEach(avatarPath => {
                const img = document.createElement('img');
                img.src = `${pathPrefix}${avatarPath}`;
                img.className = 'avatar-option';
                img.dataset.path = avatarPath;
                if (user.avatar === avatarPath) {
                    img.classList.add('selected');
                }
                avatarSelectionContainer.appendChild(img);
            });

            avatarSelectionContainer.addEventListener('click', (e) => {
                if (e.target.classList.contains('avatar-option')) {
                    const selectedAvatarPath = e.target.dataset.path;
                    
                    // Actualizar en la base de datos local
                    const userIndex = users.findIndex(u => u.email === currentUserEmail);
                    if (userIndex !== -1) {
                        users[userIndex].avatar = selectedAvatarPath;
                        saveUsers(users);

                        // Actualizar visualmente en la página
                        document.getElementById('profileAvatar').src = selectedAvatarPath;
                        document.querySelector('.navbar-avatar').src = `${pathPrefix}${selectedAvatarPath}`;
                        
                        // Actualizar selección visual
                        avatarSelectionContainer.querySelectorAll('.avatar-option').forEach(opt => opt.classList.remove('selected'));
                        e.target.classList.add('selected');

                        // Mostrar mensaje de éxito
                        const successDiv = document.getElementById('avatarChangeSuccess');
                        successDiv.classList.remove('d-none');
                        setTimeout(() => successDiv.classList.add('d-none'), 3000);
                    }
                }
            });

            const profilePaymentInfoDiv = document.getElementById('profilePaymentInfo');
            if (user.paymentInfo) {
                profilePaymentInfoDiv.innerHTML = `
                    <p><strong>Tipo de Tarjeta:</strong> ${user.paymentInfo.cardType}</p>
                    <p><strong>Últimos 4 dígitos:</strong> **** ${user.paymentInfo.last4Digits}</p>
                    <p><strong>Próxima Facturación:</strong> ${new Date(user.paymentInfo.nextBillingDate).toLocaleDateString()}</p>
                    <button class="btn btn-sm btn-outline-primary mt-2">Actualizar Datos de Pago</button>
                `;
            } else {
                profilePaymentInfoDiv.innerHTML = `
                    <p>No hay información de pago registrada.</p>
                    <a href="${pathPrefix}servicios.html" class="btn btn-primary">Suscribirse Ahora</a>
                `;
            }

            const subscriptionDiv = document.getElementById('profileSubscription');
            if (user.subscription && new Date(user.subscription.endDate) > new Date()) {
                subscriptionDiv.innerHTML = `
                    <p><strong>Plan:</strong> ${user.subscription.type}</p>
                    <p><strong>Vence el:</strong> ${new Date(user.subscription.endDate).toLocaleDateString()}</p>
                    <div class="alert alert-success">Tu suscripción está activa.</div>
                `;
            } else {
                 subscriptionDiv.innerHTML = `
                    <p><strong>Plan:</strong> Ninguno</p>
                    <div class="alert alert-warning">No tienes una suscripción activa. ¡Explora nuestros planes para desbloquear todo el contenido!</div>
                    <a href="servicios.html" class="btn btn-primary">Ver Planes</a>
                `;
            }
        }

        const changePassForm = document.getElementById('changeParentPasswordForm');
        changePassForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newPassword = document.getElementById('newParentPassword').value;
            const successDiv = document.getElementById('passwordChangeSuccess');

            const users = getUsers();
            const userIndex = users.findIndex(u => u.email === currentUserEmail);

            if (userIndex !== -1) {
                users[userIndex].parentPassword = newPassword;
                saveUsers(users);
                successDiv.classList.remove('d-none');
                changePassForm.reset();
                setTimeout(() => successDiv.classList.add('d-none'), 3000);
            }
        });
    }

    // --- FUNCIÓN GLOBAL PARA VERIFICAR SUSCRIPCIÓN ---
    window.checkSubscription = () => {
        const currentUserEmail = getCurrentUser();
        if (!currentUserEmail) return null; // No hay usuario, no hay suscripción

        const users = getUsers();
        const user = users.find(u => u.email === currentUserEmail);

        if (user && user.subscription) {
            const endDate = new Date(user.subscription.endDate);
            if (endDate > new Date()) {
                return user.subscription; // Devuelve la suscripción si es válida
            }
        }
        return null; // No hay suscripción válida
    };

    // --- FUNCIÓN GLOBAL PARA OBTENER DATOS DEL USUARIO ACTUAL ---
    window.getActiveUser = () => {
        const currentUserEmail = getCurrentUser();
        if (!currentUserEmail) return null;
        const users = getUsers();
        return users.find(u => u.email === currentUserEmail) || null;
    };

    // --- FUNCIÓN GLOBAL PARA ACTUALIZAR LA SUSCRIPCIÓN ---
    window.updateUserSubscription = (planType) => {
        const currentUserEmail = getCurrentUser();
        if (!currentUserEmail) return false; // Si no hay usuario, simplemente retorna falso.
        const users = getUsers();
        const userIndex = users.findIndex(u => u.email === currentUserEmail);

        if (userIndex !== -1) {
            const now = new Date();
            const endDate = new Date(now.setDate(now.getDate() + 30)); // Suscripción por 30 días

            users[userIndex].subscription = {
                type: planType,
                startDate: new Date().toISOString(),
                endDate: endDate.toISOString()
            };
            // Simular información de pago al suscribirse
            users[userIndex].paymentInfo = {
                cardType: 'Visa', // Ejemplo
                last4Digits: '1234', // Ejemplo
                nextBillingDate: endDate.toISOString() // La misma fecha de fin de suscripción
            };
            saveUsers(users);
            return true;
        }
        return false;
    };

    // La inicialización de EmailJS ya no es necesaria para el login.

    // --- LÓGICA DEL TEMPORIZADOR DE ACTIVIDAD DIARIA ---
    const ACTIVITY_TIME_LIMIT = 15 * 60 * 1000; // 15 minutos en milisegundos
    let activityTimerInterval = null; // Variable para el intervalo del temporizador visual

    /**
     * Inicia el temporizador diario para el usuario actual si no ha comenzado.
     */
    window.startDailyActivityTimer = () => {
        const currentUserEmail = getCurrentUser();
        if (!currentUserEmail) return;

        const timerKey = `funenglish_timer_${currentUserEmail}`;
        const timerData = JSON.parse(localStorage.getItem(timerKey) || '{}');
        const today = new Date().toISOString().split('T')[0]; // Formato YYYY-MM-DD

        // Si no hay datos del temporizador para hoy, lo iniciamos.
        if (timerData.date !== today) {
            localStorage.setItem(timerKey, JSON.stringify({
                startTime: Date.now(),
                date: today
            }));
            console.log('Temporizador de actividad diaria iniciado.');
            displayActivityTimer(); // Mostramos el temporizador visual
        } else {
            // Si el temporizador ya existe para hoy, solo nos aseguramos de que sea visible.
            displayActivityTimer();
        }
    };

    /**
     * Verifica si el tiempo de actividad del usuario se ha agotado.
     * @returns {boolean} - Devuelve true si el tiempo se ha agotado, de lo contrario false.
     */
    window.isActivityTimeUp = () => {
        const currentUserEmail = getCurrentUser();
        if (!currentUserEmail) return false; // Si no hay usuario, no bloqueamos nada.

        const timerKey = `funenglish_timer_${currentUserEmail}`;
        const timerData = JSON.parse(localStorage.getItem(timerKey) || '{}');
        const today = new Date().toISOString().split('T')[0];

        // Si no hay datos del temporizador, el tiempo no ha terminado.
        if (!timerData.startTime || timerData.date !== today) {
            return false;
        }

        const elapsedTime = Date.now() - timerData.startTime;

        if (elapsedTime >= ACTIVITY_TIME_LIMIT) {
            console.log('El tiempo de actividad diario se ha agotado.');
            return true;
        }

        return false;
    };

    /**
     * Muestra un modal de alerta indicando que el tiempo se ha agotado.
     */
    window.showTimeUpAlert = () => {
        hideActivityTimer(); // Ocultamos el temporizador
        alert('¡Tu tiempo de juego por hoy ha terminado! Vuelve mañana para seguir divirtiéndote.');
        // Opcionalmente, redirigir a una página menos "activa"
        window.location.href = `${pathPrefix}estudiantes.html`;
    };

    /**
     * Muestra y actualiza el temporizador en la pantalla.
     */
    function displayActivityTimer() {
        const timerContainer = document.getElementById('activityTimerContainer');
        const timerDisplay = document.getElementById('activityTimerDisplay');
        if (!timerContainer || !timerDisplay) return;

        const currentUserEmail = getCurrentUser();
        if (!currentUserEmail) return;

        const timerKey = `funenglish_timer_${currentUserEmail}`;
        const timerData = JSON.parse(localStorage.getItem(timerKey) || '{}');

        if (!timerData.startTime) return;

        timerContainer.classList.remove('d-none');

        // Limpiamos cualquier intervalo anterior para evitar duplicados
        if (activityTimerInterval) clearInterval(activityTimerInterval);

        activityTimerInterval = setInterval(() => {
            const elapsedTime = Date.now() - timerData.startTime;
            const remainingTime = ACTIVITY_TIME_LIMIT - elapsedTime;

            if (remainingTime <= 0) {
                timerDisplay.textContent = '00:00';
                clearInterval(activityTimerInterval);
                window.showTimeUpAlert();
            } else {
                const minutes = Math.floor(remainingTime / 60000);
                const seconds = Math.floor((remainingTime % 60000) / 1000);
                timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
            }
        }, 1000);
    }

    /**
     * Oculta el temporizador de la pantalla.
     */
    function hideActivityTimer() {
        const timerContainer = document.getElementById('activityTimerContainer');
        if (timerContainer) timerContainer.classList.add('d-none');
        if (activityTimerInterval) clearInterval(activityTimerInterval);
    }

    // Al cargar la página, si ya hay un temporizador activo para hoy, lo mostramos.
    const timerData = JSON.parse(localStorage.getItem(`funenglish_timer_${getCurrentUser()}`) || '{}');
    if (timerData.date === new Date().toISOString().split('T')[0] && !isActivityTimeUp()) {
        displayActivityTimer();
    }
});