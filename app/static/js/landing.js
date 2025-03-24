document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - initializing');
    
    // Initialize loading sequence
    initializeLoading();
    
    // Initialize particles
    initializeParticles();
    
    // Initialize animations
    initializeAnimations();
    
    // Initialize stats counter
    initializeStats();
    
    // Initialize tech progress bars
    initializeTechBars();
    
    // Profile button click handler
    const profileBtn = document.querySelector('.profile-btn');
    if (profileBtn) {
        profileBtn.addEventListener('click', function(e) {
            window.location.href = '/profile';
        });
    }
});

function initializeLoading() {
    const loadingScreen = document.querySelector('.loading-screen');
    const mainContent = document.querySelector('.main-content');
    const loadingStatus = document.querySelector('.loading-status .status');
    const errorAlert = document.querySelector('.alert-danger');
    
    // Skip animation if there's an error message (check both for the element and its content)
    if (errorAlert && errorAlert.textContent.trim() !== '') {
        console.log("Error detected, skipping animation");
        loadingScreen.style.display = 'none';
        mainContent.classList.add('show');
        return;
    }
    
    // Also check if there's URL parameter indicating an error
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('error')) {
        console.log("Error parameter detected, skipping animation");
        loadingScreen.style.display = 'none';
        mainContent.classList.add('show');
        return;
    }
    
    // Keep the initial text without changing it
    
    // Start typewriter animation early
    setTimeout(() => {
        initializeTypewriterStatus();
    }, 500); // Start earlier with shorter loading time
    
    setTimeout(() => {
        loadingScreen.classList.add('fade-out');
        mainContent.classList.add('show');
        
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 1200);
}

function initializeParticles() {
    particlesJS('particles-js', {
        particles: {
            number: {
                value: 100,
                density: {
                    enable: true,
                    value_area: 1000
                }
            },
            color: {
                value: '#4a86e8'
            },
            shape: {
                type: 'circle'
            },
            opacity: {
                value: 0.6,
                random: false,
                anim: {
                    enable: false
                }
            },
            size: {
                value: 3,
                random: true,
                anim: {
                    enable: false
                }
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: '#4a86e8',
                opacity: 0.4,
                width: 1
            },
            move: {
                enable: true,
                speed: 2,
                direction: 'none',
                random: false,
                straight: false,
                out_mode: 'out',
                bounce: false,
                attract: {
                    enable: false,
                    rotateX: 600,
                    rotateY: 1200
                }
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: {
                    enable: true,
                    mode: 'grab'
                },
                onclick: {
                    enable: true,
                    mode: 'push'
                },
                resize: true
            },
            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 1
                    }
                },
                push: {
                    particles_nb: 4
                }
            }
        },
        retina_detect: true
    });
}

function initializeAnimations() {
    gsap.registerPlugin(ScrollTrigger);
    
    // Hero section animations
    // Commenting out the logo animation to keep it still
    /*
    gsap.from('.ai-logo-container', {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power3.out'
    });
    */
    
    // Only animate the text, not the logo
    gsap.from('.glowing-text', {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out'
    });

    // Initialize typewriter status updates
    initializeTypewriterStatus();
    
    // Feature cards animation
    gsap.from('.feature-card', {
        scrollTrigger: {
            trigger: '.features-section',
            start: 'top center+=100',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    });

    // Benefits cards animation
    gsap.from('.benefit-card', {
        scrollTrigger: {
            trigger: '.benefits-section',
            start: 'top center+=100',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    });

    // Use cases animation
    gsap.from('.use-case-card', {
        scrollTrigger: {
            trigger: '.use-cases-section',
            start: 'top center+=100',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 30,
        scale: 0.95,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    });

    gsap.from('.use-case-list li', {
        scrollTrigger: {
            trigger: '.use-cases-section',
            start: 'top center+=50'
        },
        opacity: 0,
        x: -20,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out'
    });

    // Capability cards animation
    gsap.from('.capability-card', {
        scrollTrigger: {
            trigger: '.capabilities-section',
            start: 'top center+=100',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 30,
        rotation: 5,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    });

    // Experience section animations
    gsap.from('.experience-text h2', {
        scrollTrigger: {
            trigger: '.experience-section',
            start: 'top center+=100'
        },
        opacity: 0,
        y: 30,
        duration: 0.8
    });

    gsap.from('.experience-list li', {
        scrollTrigger: {
            trigger: '.experience-section',
            start: 'top center+=100'
        },
        opacity: 0,
        x: -30,
        duration: 0.8,
        stagger: 0.2
    });

    // Neural network animation
    initializeNeuralNetwork();

    // Tech stack animations
    gsap.from('.tech-item', {
        scrollTrigger: {
            trigger: '.tech-section',
            start: 'top center+=100'
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.2
    });

    // Initialize tech progress bars
    initializeTechBars();
}

function initializeNeuralNetwork() {
    const network = document.querySelector('.neural-network');
    const nodes = network.querySelectorAll('.node');
    const connections = network.querySelectorAll('.connection');
    
    // Position nodes
    nodes.forEach((node, index) => {
        const angle = (index / nodes.length) * Math.PI * 2;
        const radius = 100;
        const x = Math.cos(angle) * radius + radius;
        const y = Math.sin(angle) * radius + radius;
        
        gsap.set(node, {
            x: x,
            y: y
        });
    });
    
    // Position connections
    connections.forEach((connection, index) => {
        const startNode = nodes[index];
        const endNode = nodes[(index + 1) % nodes.length];
        const startRect = startNode.getBoundingClientRect();
        const endRect = endNode.getBoundingClientRect();
        
        const dx = endRect.left - startRect.left;
        const dy = endRect.top - startRect.top;
        const angle = Math.atan2(dy, dx) * 180 / Math.PI;
        const length = Math.sqrt(dx * dx + dy * dy);
        
        gsap.set(connection, {
            x: startRect.left,
            y: startRect.top,
            width: length,
            rotation: angle
        });
    });
    
    // Animate nodes
    nodes.forEach(node => {
        gsap.to(node, {
            scale: 1.2,
            duration: 1,
            repeat: -1,
            yoyo: true,
            ease: 'power1.inOut',
            delay: Math.random()
        });
    });
}

// Initialize tech progress bars
function initializeTechBars() {
    const techBars = document.querySelectorAll('.tech-progress');
    
    techBars.forEach((bar, index) => {
        const progress = [85, 90, 80][index];
        
        gsap.to(bar, {
            scrollTrigger: {
                trigger: bar,
                start: 'top center+=100'
            },
            width: `${progress}%`,
            duration: 1.5,
            ease: 'power3.out'
        });
    });
}

function initializeStats() {
    const stats = document.querySelectorAll('.stat-number');
    
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        let current = 0;
        const increment = target / 50; // Divide animation into 50 steps
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                stat.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                stat.textContent = target;
            }
        };
        
        // Start counter animation when element is in view
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                updateCounter();
                observer.disconnect();
            }
        });
        
        observer.observe(stat);
    });
}

function startPostLoadAnimations() {
    // Add button hover effects
    const buttons = document.querySelectorAll('.action-btn');
    
    buttons.forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            button.style.setProperty('--x', `${x}px`);
            button.style.setProperty('--y', `${y}px`);
        });
    });
    
    // Add particle effects to buttons
    buttons.forEach(button => {
        const particles = button.querySelector('.btn-particles');
        
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            
            particles.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 1000);
        });
    });
}

function initializeTypewriterStatus() {
    const typewriterText = document.querySelector('.typewriter-text');
    const phrases = [
        'is your AI Companion.',
        'is your Personal Assistant.',
        'is your Smart Home Controller.',
        'is your Intelligent Friend.'
    ];
    let phraseIndex = 0;
    let isDeleting = false;
    let text = '';
    let delta = 100;

    // Set initial content
    typewriterText.textContent = 'Mr. Happy';
    
    function tick() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            text = currentPhrase.substring(0, text.length - 1);
        } else {
            text = currentPhrase.substring(0, text.length + 1);
        }

        typewriterText.textContent = 'Mr. Happy ' + text;

        if (!isDeleting && text === currentPhrase) {
            isDeleting = true;
            delta = 2000; // Wait before starting to delete
        } else if (isDeleting && text === '') {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            delta = 500; // Wait before typing next phrase
        } else {
            delta = isDeleting ? 50 : 100; // Typing speed
        }

        setTimeout(tick, delta);
    }

    // Start the animation immediately
    tick();
} 