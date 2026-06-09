document.addEventListener('DOMContentLoaded', () => {
    // Lógica de Modo Oscuro
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');
    const html = document.documentElement;

    const updateIcons = (isDark) => {
        if (isDark) {
            sunIcon.classList.remove('hidden');
            moonIcon.classList.add('hidden');
        } else {
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
        }
    };

    // Verificar preferencia guardada o del sistema
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        html.classList.add('dark');
        updateIcons(true);
    } else {
        html.classList.remove('dark');
        updateIcons(false);
    }

    darkModeToggle.addEventListener('click', () => {
        const isDark = html.classList.toggle('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        updateIcons(isDark);
    });

    const menuBtn = document.getElementById('menu-btn');
    const menu = document.getElementById('menu');

    // Funcionalidad para abrir/cerrar el menú en móviles
    menuBtn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
        menu.classList.toggle('flex');
        menu.classList.toggle('flex-col');
    });

    // Efecto de cambio de color en el Header al hacer Scroll
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            // Estado cuando el usuario ha bajado
            header.classList.add('bg-white/95', 'dark:bg-gray-900/95', 'backdrop-blur-sm', 'text-gray-800', 'dark:text-white', 'py-2', 'shadow-lg');
            header.classList.remove('bg-[#2c3e50]', 'dark:bg-gray-950', 'text-white', 'py-4', 'shadow-md');
        } else {
            // Estado inicial en la parte superior
            header.classList.add('bg-[#2c3e50]', 'dark:bg-gray-950', 'text-white', 'py-4', 'shadow-md');
            header.classList.remove('bg-white/95', 'dark:bg-gray-900/95', 'backdrop-blur-sm', 'text-gray-800', 'dark:text-white', 'py-2', 'shadow-lg');
        }
    });

    // Animación de scroll para las tarjetas
    const observerOptions = {
        threshold: 0.1 // Se activa cuando el 10% del elemento es visible
    };

    const observer = new IntersectionObserver((entries) => {
        // Filtramos solo los elementos que están entrando en el área visible
        const visibleEntries = entries.filter(entry => entry.isIntersecting);

        visibleEntries.forEach((entry, index) => {
            // Aplicamos un retraso escalonado (stagger) basado en su orden de aparición
            // 200ms de diferencia entre cada tarjeta es un valor equilibrado
            entry.target.style.transitionDelay = `${index * 200}ms`;
            entry.target.classList.remove('opacity-0', 'translate-y-10', 'scale-95');
            observer.unobserve(entry.target);
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-card').forEach(card => observer.observe(card));

    // Validación del Formulario de Contacto
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            
            let isValid = true;

            // Función auxiliar para mostrar/ocultar errores
            const toggleError = (id, show) => {
                const errorEl = document.getElementById(id);
                if (show) errorEl.classList.remove('hidden');
                else errorEl.classList.add('hidden');
            };

            // Validar Nombre
            if (name.value.trim() === '') {
                toggleError('name-error', true);
                isValid = false;
            } else toggleError('name-error', false);

            // Validar Email (Regex estándar)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                toggleError('email-error', true);
                isValid = false;
            } else toggleError('email-error', false);

            // Validar Mensaje
            if (message.value.trim() === '') {
                toggleError('message-error', true);
                isValid = false;
            } else toggleError('message-error', false);

            if (isValid) {
                // Aquí podrías implementar el envío real (Fetch API, etc.)
                alert('¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.');
                contactForm.reset();
            }
        });
    }

    // Lógica de Galería Lightbox
    const galleryModal = document.getElementById('gallery-modal');
    const modalImg = document.getElementById('modal-img');
    const closeModal = document.getElementById('close-modal');
    const galleryImgs = document.querySelectorAll('.gallery-img');

    galleryImgs.forEach(img => {
        img.addEventListener('click', () => {
            modalImg.src = img.src;
            galleryModal.classList.remove('hidden');
            // Pequeño delay para la animación de escala
            setTimeout(() => modalImg.classList.replace('scale-95', 'scale-100'), 10);
            document.body.style.overflow = 'hidden'; // Bloquear scroll de la página
        });
    });

    const closeLightbox = () => {
        modalImg.classList.replace('scale-100', 'scale-95');
        setTimeout(() => {
            galleryModal.classList.add('hidden');
            document.body.style.overflow = ''; // Restaurar scroll
        }, 200);
    };

    if (closeModal) closeModal.addEventListener('click', closeLightbox);
    if (galleryModal) galleryModal.addEventListener('click', (e) => {
        if (e.target === galleryModal) closeLightbox();
    });

    // Filtros de Galería
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Resetear estilos de botones
                filterBtns.forEach(b => {
                    b.classList.remove('active', 'bg-[#3498db]', 'text-white');
                    b.classList.add('bg-gray-200', 'dark:bg-gray-700');
                });
                
                // Activar botón actual
                btn.classList.add('active', 'bg-[#3498db]', 'text-white');
                btn.classList.remove('bg-gray-200', 'dark:bg-gray-700');

                const filter = btn.getAttribute('data-filter');

                galleryImgs.forEach(img => {
                    const isMatch = filter === 'all' || img.getAttribute('data-category') === filter;
                    
                    if (isMatch) {
                        img.classList.remove('hidden');
                        // Pequeño retardo para que el navegador detecte que ya no es hidden antes de animar
                        setTimeout(() => img.classList.remove('opacity-0', 'scale-95'), 10);
                    } else {
                        img.classList.add('opacity-0', 'scale-95');
                        // Esperamos a que termine la transición (500ms) antes de aplicar hidden
                        setTimeout(() => {
                            if (img.classList.contains('opacity-0')) img.classList.add('hidden');
                        }, 500);
                    }
                });
            });
        });
    }

    // Lógica del Contador de Ofertas (Countdown Timer)
    const initCountdown = () => {
        // Configuramos el objetivo: 24 horas desde el momento actual para la demo
        const targetDate = new Date();
        targetDate.setHours(targetDate.getHours() + 24);

        const updateTimer = () => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance < 0) return; // Oferta terminada

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // Actualizar el DOM con ceros a la izquierda
            const dEl = document.getElementById('days');
            const hEl = document.getElementById('hours');
            const mEl = document.getElementById('minutes');
            const sEl = document.getElementById('seconds');

            if (dEl) dEl.innerText = days.toString().padStart(2, '0');
            if (hEl) hEl.innerText = hours.toString().padStart(2, '0');
            if (mEl) mEl.innerText = minutes.toString().padStart(2, '0');
            if (sEl) sEl.innerText = seconds.toString().padStart(2, '0');
        };

        // Ejecutar inmediatamente y luego cada segundo
        updateTimer();
        setInterval(updateTimer, 1000);
    };

    initCountdown();

    // Lógica del Carrito de Compras
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartToggle = document.getElementById('cart-toggle');
    const closeCart = document.getElementById('close-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartDiscountRow = document.getElementById('cart-discount-row');
    const cartDiscountVal = document.getElementById('cart-discount-val');
    const couponInput = document.getElementById('coupon-input');
    const applyCouponBtn = document.getElementById('apply-coupon');
    const couponMessage = document.getElementById('coupon-message');

    let totalAmount = 0;
    let appliedDiscountPercent = 0;

    const VALID_COUPONS = {
        'TECH10': 0.10,
        'GAMER20': 0.20,
        'BIENVENIDA': 0.05
    };

    const updateCartUI = () => {
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Actualizar contador
        const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
        cartCount.innerText = totalItems;
        cartCount.classList.toggle('hidden', totalItems === 0);

        // Renderizar items
        cartItemsContainer.innerHTML = cart.length === 0 
            ? '<p class="text-center text-gray-500 my-10">Tu carrito está vacío</p>'
            : cart.map(item => `
                <div class="flex items-center gap-4 bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                    <img src="${item.img}" class="w-16 h-16 object-cover rounded">
                    <div class="flex-1">
                        <h4 class="font-bold text-sm">${item.name}</h4>
                        <div class="flex items-center gap-2 mt-1">
                            <button onclick="changeQuantity('${item.id}', -1)" class="w-6 h-6 flex items-center justify-center bg-gray-200 dark:bg-gray-600 rounded-full text-xs font-bold hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">-</button>
                            <span class="text-xs font-bold w-4 text-center">${item.quantity}</span>
                            <button onclick="changeQuantity('${item.id}', 1)" class="w-6 h-6 flex items-center justify-center bg-gray-200 dark:bg-gray-600 rounded-full text-xs font-bold hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">+</button>
                            <span class="text-[#3498db] font-bold text-xs ml-2">$${item.price}</span>
                        </div>
                    </div>
                    <button onclick="removeFromCart('${item.id}')" class="text-red-500 hover:text-red-700">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                </div>
            `).join('');

        // Calcular total
        const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        const discountAmount = subtotal * appliedDiscountPercent;
        totalAmount = subtotal - discountAmount;

        if (cartSubtotal) cartSubtotal.innerText = `$${subtotal.toLocaleString('es-AR')}`;
        if (cartDiscountRow) {
            cartDiscountRow.classList.toggle('hidden', appliedDiscountPercent === 0);
            cartDiscountVal.innerText = `-$${discountAmount.toLocaleString('es-AR')}`;
        }
        
        cartTotal.innerText = `$${totalAmount.toLocaleString('es-AR')}`;
        
        // Lógica de Envío Gratis
        const freeShippingMsg = document.getElementById('free-shipping-msg');
        if (freeShippingMsg) {
            // En ARS, ponemos el envío gratis a partir de $60.000
            freeShippingMsg.classList.toggle('hidden', totalAmount < 60000 || cart.length === 0);
        }

        // Validación de Límite de unidades para productos seleccionados
        const limitedUnits = cart.filter(item => item.limited).reduce((acc, item) => acc + item.quantity, 0);
        const limitMsg = document.getElementById('limit-message');
        const checkoutBtn = document.getElementById('checkout-btn');
        const exceedsLimit = limitedUnits > 5; // Cambia este número por el límite de unidades deseado
        
        if (limitMsg) limitMsg.classList.toggle('hidden', !exceedsLimit);
        if (checkoutBtn) {
            checkoutBtn.disabled = exceedsLimit;
            checkoutBtn.classList.toggle('opacity-50', exceedsLimit);
            checkoutBtn.classList.toggle('cursor-not-allowed', exceedsLimit);
        }

        if (checkoutBtn) {
            checkoutBtn.classList.toggle('hidden', cart.length === 0);
        }
    };

    const addToCart = (product, quantity = 1) => {
        const existing = cart.find(item => item.id === product.id);
        if (existing) {
            existing.quantity += quantity;
        } else {
            cart.push({ ...product, quantity: quantity });
        }
        updateCartUI();
        cartSidebar.classList.remove('translate-x-full'); // Abrir carrito al añadir
    };

    // Exponer funciones al scope global para el HTML dinámico
    window.removeFromCart = (id) => {
        cart = cart.filter(item => item.id !== id);
        updateCartUI();
    };

    window.changeQuantity = (id, delta) => {
        const item = cart.find(i => i.id === id);
        if (item) {
            item.quantity += delta;
            // Si la cantidad llega a 0 o menos, eliminamos el producto
            if (item.quantity <= 0) {
                removeFromCart(id);
            } else {
                updateCartUI();
            }
        }
    };

    // Event Listeners para botones de compra
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.add-to-cart');
        if (btn) {
            const qtyInput = btn.parentElement.querySelector('.product-qty');
            const quantity = qtyInput ? Math.max(1, parseInt(qtyInput.value) || 1) : 1;
            
            const product = {
                id: btn.dataset.id,
                name: btn.dataset.name,
                price: parseFloat(btn.dataset.price),
                img: btn.dataset.img,
                limited: btn.dataset.limited === 'true'
            };
            addToCart(product, quantity);
        }
    });

    // Toggle Sidebar
    cartToggle.addEventListener('click', () => cartSidebar.classList.toggle('translate-x-full'));
    closeCart.addEventListener('click', () => cartSidebar.classList.add('translate-x-full'));

    // Inicializar UI al cargar
    updateCartUI();

    // Lógica de Cupones
    if (applyCouponBtn) {
        applyCouponBtn.addEventListener('click', () => {
            const code = couponInput.value.trim().toUpperCase();
            if (VALID_COUPONS[code]) {
                appliedDiscountPercent = VALID_COUPONS[code];
                couponMessage.innerText = `Cupón aplicado: ${appliedDiscountPercent * 100}% de descuento.`;
                couponMessage.className = "text-xs mt-2 text-green-500 block";
            } else {
                appliedDiscountPercent = 0;
                couponMessage.innerText = "Código de cupón inválido.";
                couponMessage.className = "text-xs mt-2 text-red-500 block";
            }
            updateCartUI();
        });
    }

    // Lógica de Finalizar Compra (reemplazando PayPal)
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            const limitedUnits = cart.filter(item => item.limited).reduce((acc, item) => acc + item.quantity, 0);
            if (limitedUnits > 5) {
                alert("Has superado el límite de 5 unidades para productos en oferta.");
                return;
            }

            // 1. Preparar los detalles del pedido para el correo
            const itemsDetalle = cart.map(item => 
                `- ${item.quantity}x ${item.name} ($${(item.price * item.quantity).toLocaleString('es-AR')})`
            ).join('\n');

            const templateParams = {
                user_name: 'Cliente Nuevo', // Aquí podrías capturar el nombre de un input
                order_details: itemsDetalle,
                subtotal: cart.reduce((acc, item) => acc + (item.price * item.quantity), 0).toLocaleString('es-AR'),
                discount: (appliedDiscountPercent * 100) + '%',
                total_price: totalAmount.toLocaleString('es-AR'),
                user_email: 'cliente@ejemplo.com' // Si tuvieras un campo de email
            };

            // 2. Enviar el correo vía EmailJS
            // Reemplaza 'YOUR_SERVICE_ID' y 'YOUR_TEMPLATE_ID' con tus IDs de EmailJS
            emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
                .then(() => console.log('Correo enviado con éxito'))
                .catch((error) => console.error('Error al enviar correo:', error));

            // 3. Guardar resumen del pedido para gracias.html
            const orderSummary = {
                items: [...cart],
                subtotal: cart.reduce((acc, item) => acc + (item.price * item.quantity), 0),
                discount: appliedDiscountPercent,
                total: totalAmount
            };
            localStorage.setItem('lastOrder', JSON.stringify(orderSummary));

            cart = []; // Limpiar carrito
            updateCartUI();
            // Redirigir a la página de agradecimiento
            window.location.href = 'gracias.html?nombre=Cliente';
        });
    }

    // Sonido de Estática Digital al hacer clic en el título Glitch
    const glitchTitle = document.querySelector('.glitch');
    if (glitchTitle) {
        glitchTitle.addEventListener('click', () => {
            const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3');
            audio.volume = 0.2; // Volumen suave para no asustar al usuario
            audio.play().catch(err => console.log("El navegador bloqueó el audio hasta una interacción manual."));
        });
    }
});