document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. NAV-BAR SCROLL & MOBILE MENU
       ========================================================================== */
    const header = document.getElementById('main-header');
    const menuToggle = document.getElementById('menu-toggle-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-links a');

    // Scroll effect on header
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Transform toggle bars
            const spans = menuToggle.querySelectorAll('span');
            if (menuToggle.classList.contains('active')) {
                header.classList.add('menu-open');
                // Open drawer effect (styled inline or via active states)
                navMenu.style.display = 'flex';
                navMenu.style.flexDirection = 'column';
                navMenu.style.position = 'absolute';
                navMenu.style.top = '100%';
                navMenu.style.left = '0';
                navMenu.style.width = '100%';
                navMenu.style.backgroundColor = 'var(--bg-base)';
                navMenu.style.padding = '2rem';
                navMenu.style.borderBottom = '1px solid var(--border-color)';
                navMenu.style.boxShadow = 'var(--shadow-md)';
                navMenu.style.gap = '1.5rem';
                spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
            } else {
                header.classList.remove('menu-open');
                navMenu.style.display = '';
                spans[0].style.transform = '';
                spans[1].style.opacity = '';
                spans[2].style.transform = '';
            }
        });
    }

    // Scroll spy for active navigation item
    const sections = document.querySelectorAll('section[id]');
    
    function scrollSpy() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.nav-links a[href*=${sectionId}]`)?.classList.add('active');
            } else {
                document.querySelector(`.nav-links a[href*=${sectionId}]`)?.classList.remove('active');
            }
        });
    }
    window.addEventListener('scroll', scrollSpy);

    // Smooth navigation close mobile drawer
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navMenu.style.display = '';
                menuToggle.classList.remove('active');
                header.classList.remove('menu-open');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = '';
                spans[1].style.opacity = '';
                spans[2].style.transform = '';
            }
        });
    });

    /* ==========================================================================
       2. INTERACTIVE BEFORE-AFTER DRAG SLIDER
       ========================================================================== */
    const rangeControl = document.getElementById('slider-range-control');
    const beforeContainer = document.getElementById('slider-before-img-container');
    const dividerBar = document.getElementById('slider-divider-bar');
    const dragHandle = document.getElementById('slider-drag-handle');

    // Handle range input changes
    if (rangeControl && beforeContainer && dividerBar && dragHandle) {
        rangeControl.addEventListener('input', (e) => {
            const sliderVal = e.target.value;
            // Update clip-path & positions
            beforeContainer.style.clipPath = `polygon(0 0, ${sliderVal}% 0, ${sliderVal}% 100%, 0 100%)`;
            dividerBar.style.left = `${sliderVal}%`;
            dragHandle.style.left = `${sliderVal}%`;
        });
    }

    /* ==========================================================================
       3. GUIDED CLINIC DIAGNOSIS WIZARD
       ========================================================================== */
    const diagWizard = document.getElementById('guided-diag-wizard');
    const diagPrevBtn = document.getElementById('diag-btn-prev');
    const diagNextBtn = document.getElementById('diag-btn-next');
    const diagProgressFill = document.getElementById('diag-progress-fill');
    const diagStepIndicator = document.getElementById('diag-step-indicator');
    const diagWizardFooter = document.getElementById('diag-wizard-footer');
    
    let currentDiagStep = 1;
    const totalDiagSteps = 3;

    function showDiagStep(step) {
        // Toggle step panels
        document.querySelectorAll('#guided-diag-wizard .wizard-step-panel').forEach(panel => {
            panel.classList.remove('active');
        });
        
        if (step === 'recommendation') {
            document.getElementById('diag-step-rec').classList.add('active');
            diagStepIndicator.textContent = 'Orientación Clinica';
            diagProgressFill.style.width = '100%';
            diagWizardFooter.style.display = 'none';
            calculateDiagnosis();
            return;
        }

        document.getElementById(`diag-step-${step}`).classList.add('active');
        diagStepIndicator.textContent = `Paso ${step} de ${totalDiagSteps}`;
        diagProgressFill.style.width = `${(step / totalDiagSteps) * 100}%`;
        
        // Disable prev on step 1
        diagPrevBtn.disabled = step === 1;
        
        // Change text on final step
        if (step === totalDiagSteps) {
            diagNextBtn.textContent = 'Obtener Recomendación';
        } else {
            diagNextBtn.textContent = 'Siguiente';
        }
    }

    function calculateDiagnosis() {
        const concern = document.querySelector('input[name="diag-concern"]:checked').value;
        const goal = document.querySelector('input[name="diag-goal"]:checked').value;
        const time = document.querySelector('input[name="diag-time"]:checked').value;
        
        const recTitle = document.getElementById('diag-rec-title');
        const recText = document.getElementById('diag-rec-text');
        
        let title = "Valoración Especializada Recomendada";
        let recommendation = "";

        if (concern === 'implantes') {
            title = "Planificación de Restauración Dental Completa";
            recommendation = "Por lo que nos indicas, te preocupa la falta o el mal estado de tus dientes y tu objetivo prioritario es recuperar la capacidad de comer con comodidad. Te recomendamos una consulta clínica completa con TAC 3D. La Dra. Diana y David Molero Ruiz podrán planificar tu caso con técnicas de implantes de carga inmediata fabricados en nuestro propio laboratorio, permitiéndote volver a hacer vida normal de inmediato.";
        } else if (concern === 'ortodoncia') {
            title = "Estudio Digital de Alineación Invisible";
            recommendation = "Presentas interés en corregir el apiñamiento o alineación de tus dientes de forma estética. Tu recomendación clínica es un estudio de Ortodoncia Invisible. En tu primera cita gratuita en Neodentis, te realizaremos un escaneo digital intraoral sin moldes molestos para planificar el movimiento progresivo de tus dientes con alineadores invisibles.";
        } else if (concern === 'estetica') {
            title = "Rehabilitación de Estética Dental Personalizada";
            recommendation = "Buscas mejorar la armonía visual de tu sonrisa. Un tratamiento combinado de blanqueamiento clínico y carillas de porcelana o composite es lo ideal. En nuestro laboratorio propio, David Molero Ruiz modelará la forma y tono exacto de tus carillas para que luzcas una sonrisa blanca y totalmente natural sin esperas prolongadas.";
        } else if (concern === 'dolor') {
            title = "Revisión Conservadora Urgente";
            recommendation = "Sientes dolor al masticar o sensibilidad térmica constante. Te recomendamos concertar una cita de exploración prioritaria para detectar caries avanzadas o afectación en las encías. Actuar a tiempo mediante odontología conservadora nos permite salvar tus dientes naturales y evitar la necesidad de cirugías complejas.";
        } else {
            title = "Higiene y Diagnóstico Preventivo Completo";
            recommendation = "Tu prioridad es el mantenimiento preventivo general. Te aconsejamos una limpieza bucal profunda con ultrasonidos combinada con un diagnóstico radiográfico básico para asegurar que tus encías y dientes estén saludables y libres de placa bacteriana a largo plazo.";
        }

        if (time === 'inmediato') {
            recommendation += " Dado que deseas comenzar lo antes posible, te sugerimos agendar tu valoración esta misma semana para bloquear hueco prioritario.";
        }

        recTitle.textContent = title;
        recText.textContent = recommendation;
    }

    if (diagNextBtn && diagPrevBtn) {
        diagNextBtn.addEventListener('click', () => {
            if (currentDiagStep < totalDiagSteps) {
                currentDiagStep++;
                showDiagStep(currentDiagStep);
            } else if (currentDiagStep === totalDiagSteps) {
                showDiagStep('recommendation');
            }
        });

        diagPrevBtn.addEventListener('click', () => {
            if (currentDiagStep > 1) {
                currentDiagStep--;
                showDiagStep(currentDiagStep);
            }
        });
    }

    /* ==========================================================================
       4. TESTIMONIALS SLIDER CAROUSEL
       ========================================================================== */
    const testimonialsTrack = document.getElementById('testimonials-track');
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const tPrevBtn = document.getElementById('carousel-btn-prev');
    const tNextBtn = document.getElementById('carousel-btn-next');
    
    let currentSlide = 0;
    const totalSlides = testimonialSlides.length;
    let autoSlideInterval;

    function updateSlidePosition() {
        if (testimonialsTrack) {
            testimonialsTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        }
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlidePosition();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSlidePosition();
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 6000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    if (tNextBtn && tPrevBtn && testimonialsTrack) {
        tNextBtn.addEventListener('click', () => {
            nextSlide();
            stopAutoSlide();
            startAutoSlide();
        });

        tPrevBtn.addEventListener('click', () => {
            prevSlide();
            stopAutoSlide();
            startAutoSlide();
        });

        // Pause autoslide on mouse hover
        const carouselBox = document.getElementById('testimonials-slider-box');
        if (carouselBox) {
            carouselBox.addEventListener('mouseenter', stopAutoSlide);
            carouselBox.addEventListener('mouseleave', startAutoSlide);
        }

        startAutoSlide();
    }

    /* ==========================================================================
       5. FAQ ACCORDION INTERACTION
       ========================================================================== */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        const content = item.querySelector('.faq-content');

        if (trigger && content) {
            trigger.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all other accordions
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-content').style.maxHeight = '0px';
                });

                if (!isActive) {
                    item.classList.add('active');
                    content.style.maxHeight = `${content.scrollHeight + 30}px`; // dynamic height transition
                } else {
                    item.classList.remove('active');
                    content.style.maxHeight = '0px';
                }
            });
        }
    });

    /* ==========================================================================
       6. MULTI-STEP BOOKING WIZARD FORM
       ========================================================================== */
    const bookingWizard = document.getElementById('appointment-booking-wizard');
    const bookingForm = document.getElementById('booking-main-form');
    const bookingPrevBtn = document.getElementById('booking-btn-prev');
    const bookingNextBtn = document.getElementById('booking-btn-next');
    const bookingWizardFooter = document.getElementById('booking-wizard-footer');
    const bookingStepsNav = document.getElementById('booking-steps-nav');
    
    let currentBookingStep = 1;
    const totalBookingSteps = 4;

    // Contact fields
    const inputName = document.getElementById('book-input-name');
    const inputPhone = document.getElementById('book-input-phone');
    const inputEmail = document.getElementById('book-input-email');
    const inputPrivacy = document.getElementById('book-input-privacy');

    // Selections cache for final step review
    let selectedTreatment = "Implantes Dentales";
    let selectedWorry = "Evitar el dolor";
    let selectedTime = "Esta semana";

    function showBookingStep(step) {
        // Toggle step panels
        document.querySelectorAll('#appointment-booking-wizard .booking-step-panel').forEach(panel => {
            panel.classList.remove('active');
        });
        
        if (step === 'success') {
            document.getElementById('booking-step-success').classList.add('active');
            document.getElementById('booking-step-indicator').textContent = 'Confirmación';
            bookingWizardFooter.style.display = 'none';
            bookingStepsNav.style.display = 'none';
            return;
        }

        document.getElementById(`booking-step-${step}`).classList.add('active');
        document.getElementById('booking-step-indicator').textContent = `Paso ${step} de ${totalBookingSteps}`;
        
        // Update navigation dots indicator
        const dots = document.querySelectorAll('#booking-steps-nav .step-nav-dot');
        dots.forEach((dot, index) => {
            dot.classList.remove('active', 'completed');
            if (index + 1 === step) {
                dot.classList.add('active');
            } else if (index + 1 < step) {
                dot.classList.add('completed');
            }
        });

        // Prev button disable state
        bookingPrevBtn.disabled = step === 1;

        // Next button text
        if (step === totalBookingSteps) {
            bookingNextBtn.textContent = 'Confirmar Reserva';
            updateSummaryData();
        } else {
            bookingNextBtn.textContent = 'Siguiente';
        }
    }

    function updateSummaryData() {
        // Read selections
        const treatEl = document.querySelector('input[name="book-treatment"]:checked');
        const worryEl = document.querySelector('input[name="book-worry"]:checked');
        const timeEl = document.querySelector('input[name="book-time"]:checked');

        if (treatEl) selectedTreatment = treatEl.value;
        if (worryEl) selectedWorry = worryEl.value;
        if (timeEl) selectedTime = timeEl.value;

        // Render summary screen
        document.getElementById('summary-value-treatment').textContent = selectedTreatment;
        document.getElementById('summary-value-worry').textContent = selectedWorry;
        document.getElementById('summary-value-time').textContent = selectedTime;
    }

    function validateStep4() {
        let isValid = true;

        // Clean errors
        document.querySelectorAll('.error-msg').forEach(el => el.style.display = 'none');

        // Name validate
        if (!inputName.value.trim()) {
            document.getElementById('error-name').style.display = 'block';
            isValid = false;
        }

        // Phone validate (Spanish format: 9 digits starting with 6, 7, 8 or 9)
        const phoneRegex = /^[6789]\d{8}$/;
        if (!phoneRegex.test(inputPhone.value.replace(/\s+/g, ''))) {
            document.getElementById('error-phone').style.display = 'block';
            isValid = false;
        }

        // Email validate
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(inputEmail.value.trim())) {
            document.getElementById('error-email').style.display = 'block';
            isValid = false;
        }

        // Privacy validate
        if (!inputPrivacy.checked) {
            document.getElementById('error-privacy').style.display = 'block';
            isValid = false;
        }

        return isValid;
    }

    if (bookingNextBtn && bookingPrevBtn) {
        bookingNextBtn.addEventListener('click', () => {
            if (currentBookingStep < totalBookingSteps) {
                currentBookingStep++;
                showBookingStep(currentBookingStep);
            } else if (currentBookingStep === totalBookingSteps) {
                // Submit step validation
                if (validateStep4()) {
                    // Simulating API sending state
                    bookingNextBtn.disabled = true;
                    bookingNextBtn.textContent = 'Enviando...';
                    
                    setTimeout(() => {
                        // Populate success data
                        document.getElementById('success-user-name').textContent = inputName.value;
                        document.getElementById('success-user-treatment').textContent = selectedTreatment;
                        document.getElementById('success-user-phone').textContent = inputPhone.value;
                        
                        // Move to success view
                        showBookingStep('success');
                    }, 1500);
                }
            }
        });

        bookingPrevBtn.addEventListener('click', () => {
            if (currentBookingStep > 1) {
                currentBookingStep--;
                showBookingStep(currentBookingStep);
            }
        });
    }

    // Direct redirection from Solution cards / Hero CTA into Booking Form
    const linksToBook = document.querySelectorAll('a[href="#solicitud-cita"]');
    linksToBook.forEach(link => {
        link.addEventListener('click', (e) => {
            const triggerId = link.getAttribute('id');
            
            // Re-enable wizard in case success screen was visible
            if (bookingWizardFooter) bookingWizardFooter.style.display = 'flex';
            if (bookingStepsNav) bookingStepsNav.style.display = 'flex';
            if (bookingNextBtn) bookingNextBtn.disabled = false;

            // Treatment cards: preselect treatment AND skip step 1 (jump to step 2)
            if (triggerId === 'link-implantes') {
                document.getElementById('book-treat-implants').checked = true;
                selectedTreatment = 'Implantes Dentales';
                currentBookingStep = 2;
                showBookingStep(2);

            } else if (triggerId === 'link-ortodoncia') {
                document.getElementById('book-treat-ortho').checked = true;
                selectedTreatment = 'Ortodoncia Invisible';
                currentBookingStep = 2;
                showBookingStep(2);
            } else if (triggerId === 'link-carillas') {
                document.getElementById('book-treat-carillas').checked = true;
                selectedTreatment = 'Carillas Estéticas';
                currentBookingStep = 2;
                showBookingStep(2);

            } else if (triggerId === 'link-estetica') {
                document.getElementById('book-treat-clean').checked = true;
                selectedTreatment = 'Limpieza & Revisión';
                currentBookingStep = 2;
                showBookingStep(2);

            } else if (triggerId === 'diag-rec-cta-reserve') {
                // Diagnostic wizard complete — skip to contact form (step 4)
                const chosenConcern = document.querySelector('input[name="diag-concern"]:checked')?.value;
                if (chosenConcern === 'implantes') {
                    document.getElementById('book-treat-implants').checked = true;
                } else if (chosenConcern === 'ortodoncia') {
                    document.getElementById('book-treat-ortho').checked = true;
                } else if (chosenConcern === 'estetica') {
                    document.getElementById('book-treat-carillas').checked = true;
                } else if (chosenConcern === 'dolor') {
                    document.getElementById('book-treat-general').checked = true;
                } else if (chosenConcern === 'revision') {
                    document.getElementById('book-treat-clean').checked = true;
                }

                // Pre-fill worry from diagnostic step 2
                const chosenGoal = document.querySelector('input[name="diag-goal"]:checked')?.value;
                if (chosenGoal === 'salud') {
                    document.getElementById('book-worry-pain').checked = true;
                } else if (chosenGoal === 'sonreir' || chosenGoal === 'corregir') {
                    document.getElementById('book-worry-aesthetics').checked = true;
                } else if (chosenGoal === 'comer') {
                    document.getElementById('book-worry-function').checked = true;
                } else if (chosenGoal === 'valoracion') {
                    document.getElementById('book-worry-info').checked = true;
                }

                // Pre-fill timing from diagnostic step 3
                const chosenTime = document.querySelector('input[name="diag-time"]:checked')?.value;
                if (chosenTime === 'inmediato') {
                    document.getElementById('book-time-week').checked = true;
                } else if (chosenTime === 'mes') {
                    document.getElementById('book-time-month').checked = true;
                } else if (chosenTime === 'trimestre') {
                    document.getElementById('book-time-next').checked = true;
                } else if (chosenTime === 'informacion') {
                    document.getElementById('book-time-info').checked = true;
                }

                // Jump directly to contact step (skip duplicate questions)
                currentBookingStep = 4;
                showBookingStep(4);
                updateSummaryData();

            } else {
                // Hero CTA or other generic links — start from step 1
                currentBookingStep = 1;
                showBookingStep(1);
            }
        });
    });

    /* ==========================================================================
       7. SCROLL REVEAL SYSTEM (IntersectionObserver)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal-up');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                } else {
                    entry.target.classList.remove('is-visible');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback: reveal all immediately if IntersectionObserver not supported
        revealElements.forEach(el => el.classList.add('is-visible'));
    }

    /* ==========================================================================
       8. ANIMATED COUNTERS (scroll-triggered)
       ========================================================================== */
    const counterElements = document.querySelectorAll('.counter');

    function animateCounter(el) {
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 2800; // ms — slow and elegant
        const stepTime = 16; // ~60fps
        const steps = duration / stepTime;
        const increment = target / steps;
        let current = 0;

        // Clear existing interval to prevent overlapping triggers
        if (el.dataset.intervalId) {
            clearInterval(parseInt(el.dataset.intervalId, 10));
        }

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
                el.dataset.intervalId = "";
            }
            // Format number with dots for thousands (Spanish style)
            const formatted = target >= 1000
                ? Math.floor(current).toLocaleString('es-ES')
                : Math.floor(current);
            el.textContent = formatted + suffix;
        }, stepTime);

        // Store interval ID on dataset
        el.dataset.intervalId = timer;
    }

    if ('IntersectionObserver' in window && counterElements.length > 0) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                } else {
                    // Reset to 0 when out of view so it counts up again next time
                    if (entry.target.dataset.intervalId) {
                        clearInterval(parseInt(entry.target.dataset.intervalId, 10));
                        entry.target.dataset.intervalId = "";
                    }
                    entry.target.textContent = "0" + (entry.target.dataset.suffix || "");
                }
            });
        }, { threshold: 0.2 });

        counterElements.forEach(el => counterObserver.observe(el));
    }

});
