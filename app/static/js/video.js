document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - initializing particles');
    
    // Ensure border radius is properly applied on mobile devices
    const fixMobileBorderRadius = () => {
        const webcamContainer = document.querySelector('.webcam-container');
        const webcamVideo = document.getElementById('webcam');
        const webcamOverlay = document.querySelector('.webcam-overlay');
        const cornerBorders = document.querySelector('.corner-borders');
        const corners = document.querySelectorAll('.corner');
        
        if (webcamContainer) {
            webcamContainer.style.borderRadius = '20px';
            webcamContainer.style.overflow = 'hidden';
            webcamContainer.style.border = '1px solid rgba(74, 134, 232, 0.2)';
            webcamContainer.style.background = 'rgba(0, 0, 0, 0.3)';
            
            // Remove any margin or padding that might cause black lines
            webcamContainer.style.margin = '0';
            webcamContainer.style.padding = '0';
            webcamContainer.style.boxSizing = 'content-box'; // Ensure borders don't add to dimensions
        }
        
        if (webcamVideo) {
            webcamVideo.style.borderRadius = '20px';
            webcamVideo.style.width = '100%';
            webcamVideo.style.height = '100%';
            webcamVideo.style.objectFit = 'cover';
            webcamVideo.style.margin = '0';
            webcamVideo.style.padding = '0';
        }
        
        if (webcamOverlay) {
            webcamOverlay.style.borderRadius = '20px';
            webcamOverlay.style.border = 'none';
            webcamOverlay.style.overflow = 'hidden';
            webcamOverlay.style.margin = '0';
            webcamOverlay.style.padding = '0';
        }
        
        if (cornerBorders) {
            cornerBorders.style.borderRadius = '20px';
            cornerBorders.style.border = 'none';
            cornerBorders.style.background = 'transparent';
            cornerBorders.style.overflow = 'hidden';
            cornerBorders.style.margin = '0';
            cornerBorders.style.padding = '0';
        }
        
        // Ensure corners are visible on mobile but not causing black lines
        corners.forEach(corner => {
            corner.style.borderColor = 'rgba(74, 134, 232, 0.5)';
            corner.style.opacity = '0.8';
            corner.style.margin = '0';
            corner.style.padding = '0';
        });
        
        // A bit of a hack - forcefully set a transparent background on the html and body
        // This can help with iOS rendering issues
        document.documentElement.style.background = 'transparent';
        document.body.style.background = '#000';
        
        console.log('Mobile border radius fix applied');
    };
    
    // Call the fix function after a short delay to ensure DOM is fully rendered
    setTimeout(fixMobileBorderRadius, 500);
    
    // Also apply the fix after the loading screen is removed
    setTimeout(() => {
        fixMobileBorderRadius();
    }, 4500);
    
    // Loading sequence
    const loadingScreen = document.querySelector('.loading-screen');
    const container = document.querySelector('.container');
    const loadingStatus = document.querySelector('.loading-status .status');
    const loadingTexts = [
        'Initializing systems...',
        'Requesting camera permission...',
        'Accessing webcam...',
        'Calibrating AI modules...',
        'Preparing interface...'
    ];
    let textIndex = 0;

    // Update loading text
    const updateLoadingText = () => {
        if (textIndex < loadingTexts.length) {
            loadingStatus.style.opacity = '0';
            setTimeout(() => {
                loadingStatus.textContent = loadingTexts[textIndex];
                loadingStatus.style.opacity = '1';
                textIndex++;
            }, 300);
        }
    };

    // Start text updates
    const textInterval = setInterval(updateLoadingText, 1000);

    // Initialize webcam in the background
    const initializeWebcam = async () => {
        try {
            const webcamElement = document.getElementById('webcam');
            const webcamContainer = document.querySelector('.webcam-container');
            
            const stream = await navigator.mediaDevices.getUserMedia({ 
                video: { 
                    width: { ideal: 1280 },
                    height: { ideal: 720 }
                }
            });
            
            webcamElement.srcObject = stream;
            
            // Wait for video to be ready
            await new Promise((resolve) => {
                webcamElement.onloadedmetadata = () => {
                    resolve();
                };
            });

        } catch (error) {
            console.error('Error accessing webcam:', error);
            loadingStatus.textContent = 'Error: Could not access webcam';
            statusText.textContent = 'Camera error';
            statusDot.classList.add('error');
        }
    };

    // Initialize webcam in background without waiting for completion
    initializeWebcam();

    // Complete loading sequence with fixed timing matching voice.js
    setTimeout(() => {
        clearInterval(textInterval);
        loadingScreen.classList.add('fade-out');
        container.classList.add('show');
        
        // Remove loading screen after fade out
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            
            // Set initial status
            statusText.textContent = 'Ready';
            statusDot.classList.remove('listening', 'processing', 'error');
        }, 500);
    }, 4000);

    // Check if particles.js is loaded
    if (typeof particlesJS !== 'function') {
        console.error('particles.js not loaded!');
        return;
    }
    
    // Initialize page with entrance animations to match voice.js
    const entranceTl = gsap.timeline();
    
    entranceTl
        .from('.ai-interaction-container', {
            scale: 0.8,
            opacity: 0,
            duration: 1.2,
            ease: "elastic.out(1, 0.5)"
        })
        .from('#call-ai-btn', {
            y: 20,
            opacity: 0,
            duration: 0.7,
            ease: "back.out(1.7)",
            onComplete: function() {
                console.log("Button animation completed");
                const btn = document.getElementById('call-ai-btn');
                btn.style.opacity = '1';
                btn.style.visibility = 'visible';
            }
        }, "-=0.5")
        .from('.status-indicator', {
            y: 20,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out"
        }, "-=0.3")
        .from('.centered-controls', {
            y: -20,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out"
        }, "-=0.3");

    // Update button text
    document.getElementById('call-ai-btn').innerHTML = '<i class="fas fa-microphone"></i> Start Streaming';
    
    // Ensure button is visible after animations
    setTimeout(() => {
        const callAiBtn = document.getElementById('call-ai-btn');
        callAiBtn.style.opacity = '1';
        callAiBtn.style.visibility = 'visible';
        callAiBtn.style.zIndex = '50';
    }, 1500);

    // Initialize pulse ring animation but don't start it
    const pulseRing = document.querySelector('.pulse-ring');
    
    // Create pulse ring if it doesn't exist
    if (!pulseRing) {
        console.log("Creating missing pulse-ring element");
        const webcamContainer = document.querySelector('.webcam-container');
        if (webcamContainer) {
            const newPulseRing = document.createElement('div');
            newPulseRing.className = 'pulse-ring';
            webcamContainer.appendChild(newPulseRing);
        }
    }

    try {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 1500
                    }
                },
                color: {
                    value: ['#4a86e8', '#ffffff', '#3a76d8', '#6ca2f7']
                },
                shape: {
                    type: 'circle',
                    stroke: {
                        width: 0,
                        color: '#000000'
                    },
                    polygon: {
                        nb_sides: 5
                    }
                },
                opacity: {
                    value: 0.5,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 0.5,
                        opacity_min: 0.2,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        size_min: 0.5,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 180,
                    color: '#4a86e8',
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1.2,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false,
                    attract: {
                        enable: true,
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
                        distance: 200,
                        line_linked: {
                            opacity: 0.8
                        }
                    },
                    push: {
                        particles_nb: 3
                    }
                }
            },
            retina_detect: true
        });
        console.log('Particles initialized successfully');
    } catch (error) {
        console.error('Error initializing particles:', error);
    }

    // Make sure elements are visible first
    document.querySelector('.ai-interaction-container').style.opacity = '1';
    document.querySelector('.ai-interaction-container').style.transform = 'scale(1)';
    document.getElementById('call-ai-btn').style.opacity = '1';
    
    // Get all modal elements
    const settingsModal = document.getElementById('settings-modal');
    const settingsBtn = document.getElementById('settings-btn');
    const profileBtn = document.getElementById('profile-btn');
    const closeButtons = document.querySelectorAll('.modal-close');
    
    // Function to open modal
    function openModal(modal) {
        modal.style.display = 'flex';
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
    }
    
    // Function to close modal
    function closeModal(modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
    
    // Settings button click handler
    settingsBtn.addEventListener('click', () => {
        // Open the modal
        openModal(settingsModal);
        settingsBtn.classList.add('active');
        
        // Ensure the icons toggle properly
        const cogIcon = settingsBtn.querySelector('.fa-cog');
        const timesIcon = settingsBtn.querySelector('.fa-times');
        
        if (cogIcon) {
            cogIcon.style.opacity = '0';
            cogIcon.style.transform = 'rotate(90deg)';
        }
        if (timesIcon) {
            timesIcon.style.opacity = '1';
            timesIcon.style.transform = 'rotate(0deg)';
        }
        
        // Load current user settings
        fetch('/api/settings')
        .then(response => response.json())
        .then(data => {
            console.log('Got user settings:', data);
            
            // Fill in form fields if data exists
            if (data.name) document.getElementById('name').value = data.name;
            if (data.mobile) document.getElementById('mobile').value = data.mobile;
            if (data.address) document.getElementById('address').value = data.address;
            if (data.profession) document.getElementById('profession').value = data.profession;
            if (data.age) document.getElementById('age').value = data.age;
        })
        .catch(error => {
            console.error('Error loading settings:', error);
        });
    });

    // Profile button click handler
    if (profileBtn) {
        profileBtn.addEventListener('click', () => {
            window.location.href = '/profile';
        });
    }
    
    // Add event listener for the profile settings save button
    const profileSaveBtn = document.querySelector('#settings-modal .save-settings-btn');
    if (profileSaveBtn) {
        console.log('Found profile save button, adding event listener');
        
        profileSaveBtn.addEventListener('click', function(event) {
            event.preventDefault(); // Prevent form submission if within a form
            console.log('Profile settings save button clicked');
            
            // Get form values
            const name = document.getElementById('name').value;
            const mobile = document.getElementById('mobile').value;
            const address = document.getElementById('address').value;
            const profession = document.getElementById('profession').value;
            const age = document.getElementById('age').value;
            
            // Visual feedback that button was clicked
            profileSaveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
            profileSaveBtn.disabled = true;
            
            // Construct settings object
            const profileData = {
                name: name,
                mobile: mobile,
                address: address,
                profession: profession,
                age: age
            };
            
            console.log('Sending profile data to server:', profileData);
            
            // Send to server
            fetch('/api/profile/save', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(profileData),
            })
            .then(response => {
                console.log('Server response received:', response.status);
                if (!response.ok) {
                    throw new Error(`Failed to save profile settings: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                console.log('Profile settings saved successfully:', data);
                
                // Reset button
                profileSaveBtn.innerHTML = '<i class="fas fa-check"></i> Save Changes';
                profileSaveBtn.disabled = false;
                
                // Show success message
                const successMessage = document.querySelector('.settings-saved-message');
                if (successMessage) {
                    successMessage.classList.add('show');
                    setTimeout(() => {
                        successMessage.classList.remove('show');
                    }, 3000);
                }
                
                // Close the modal after saving
                setTimeout(() => {
                    closeModal(settingsModal);
                    settingsBtn.classList.remove('active');
                    
                    // Reset button icons
                    const cogIcon = settingsBtn.querySelector('.fa-cog');
                    const timesIcon = settingsBtn.querySelector('.fa-times');
                    
                    if (cogIcon) cogIcon.style.opacity = '1';
                    if (cogIcon) cogIcon.style.transform = 'rotate(0deg)';
                    if (timesIcon) timesIcon.style.opacity = '0';
                    if (timesIcon) timesIcon.style.transform = 'rotate(90deg)';
                }, 1500);
            })
            .catch(error => {
                console.error('Error saving profile settings:', error);
                
                // Reset button
                profileSaveBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Try Again';
                profileSaveBtn.disabled = false;
                
                // Show error message
                alert('Failed to save settings: ' + error.message);
            });
        });
    } else {
        console.error('Profile save button not found in the DOM');
    }
    
    // Profile button has no click action
    
    // Close button click handlers
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            closeModal(modal);
            settingsBtn.classList.remove('active');
            
            // Reset icons to initial state
            const cogIcon = settingsBtn.querySelector('.fa-cog');
            const timesIcon = settingsBtn.querySelector('.fa-times');
            
            if (cogIcon) {
                cogIcon.style.opacity = '1';
                cogIcon.style.transform = 'rotate(0deg)';
            }
            if (timesIcon) {
                timesIcon.style.opacity = '0';
                timesIcon.style.transform = 'rotate(-90deg)';
            }
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target);
            settingsBtn.classList.remove('active');
            
            // Reset icons to initial state
            const cogIcon = settingsBtn.querySelector('.fa-cog');
            const timesIcon = settingsBtn.querySelector('.fa-times');
            
            if (cogIcon) {
                cogIcon.style.opacity = '1';
                cogIcon.style.transform = 'rotate(0deg)';
            }
            if (timesIcon) {
                timesIcon.style.opacity = '0';
                timesIcon.style.transform = 'rotate(-90deg)';
            }
        }
    });

    // Enhanced menu functionality with animations for modern menu
    const menuBtn = document.getElementById('menu-btn');
    const menuOverlay = document.getElementById('menu-overlay');
    const menuClose = document.querySelector('.menu-close');
    const homeBtn = document.getElementById('home-btn');
    const talkBtn = document.getElementById('talk-btn');
    const streamBtn = document.getElementById('stream-btn');
    const menuItems = document.querySelectorAll('.menu-item');
    const voiceWaves = document.querySelector('.voice-waves');
    const statusText = document.getElementById('status-text');
    const statusDot = document.querySelector('.status-dot');
    
    // Initialize menu items with correct starting styles
    // This ensures first-time animation is consistent
    const isMobile = window.innerWidth <= 768;
    menuItems.forEach(item => {
        gsap.set(item, { 
            x: isMobile ? 0 : -30,
            y: isMobile ? 20 : 0,
            opacity: 0,
            scale: isMobile ? 0.8 : 1
        });
    });
    
    // Hide voice waves initially
    voiceWaves.style.display = 'none';
    
    // Function to show the menu with animations
    function showMenu() {
        menuOverlay.classList.add('active');
        menuBtn.classList.add('active');
        
        // Check if we're on mobile
        const isMobile = window.innerWidth <= 768;
        
        // Simple fade in for menu items with different animations for mobile/desktop
        gsap.to(menuItems, {
            x: 0,
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.3,
            stagger: 0.05,
            ease: "power2.out"
        });
    }
    
    // Function to hide the menu with animations
    function hideMenu() {
        const isMobile = window.innerWidth <= 768;
        
        // Simple fade out for menu items
        gsap.to(menuItems, {
            x: isMobile ? 0 : -30,
            y: isMobile ? 20 : 0,
            opacity: 0,
            scale: isMobile ? 0.8 : 1,
            duration: 0.15,
            stagger: 0.03,
            ease: "power2.in",
            onComplete: () => {
                menuOverlay.classList.remove('active');
                menuBtn.classList.remove('active');
            }
        });
    }
    
    // Toggle menu when menu button is clicked
    menuBtn.addEventListener('click', () => {
        if (menuOverlay.classList.contains('active')) {
            hideMenu();
        } else {
            showMenu();
        }
    });
    
    // Close menu when clicking outside
    menuOverlay.addEventListener('click', (e) => {
        if (e.target === menuOverlay) {
            hideMenu();
        }
    });
    
    // Menu item functionality
    homeBtn.addEventListener('click', function() {
        console.log('Home button clicked');
        // The link is now handled by the <a> tag
    });
    
    talkBtn.addEventListener('click', function() {
        console.log('Talk to Mr. Happy button clicked');
        // The link is now handled by the <a> tag
    });
    
    streamBtn.addEventListener('click', function() {
        console.log('Realtime Stream button clicked');
        // The link is now handled by the <a> tag
    });
    
    // Menu button hover animation
    menuBtn.addEventListener('mouseenter', () => {
        if (!menuBtn.classList.contains('active')) {
            gsap.to(menuBtn, {
                scale: 1.1,
                duration: 0.3,
                ease: "power2.out"
            });
        }
    });
    
    menuBtn.addEventListener('mouseleave', () => {
        if (!menuBtn.classList.contains('active')) {
            gsap.to(menuBtn, {
                scale: 1,
                duration: 0.3,
                ease: "power2.out"
            });
        }
    });

    // Create timer element
    timerElement = createRecordingTimer();
    
    // Function to fix any black line issues
    const fixBlackLineIssue = () => {
        const webcamContainer = document.querySelector('.webcam-container');
        const webcamVideo = document.getElementById('webcam');
        
        // Add a small resize to force repaint and fix rendering issues
        if (webcamContainer) {
            const originalWidth = webcamContainer.offsetWidth;
            const originalHeight = webcamContainer.offsetHeight;
            
            // Temporarily resize to force repaint
            webcamContainer.style.width = (originalWidth - 1) + 'px';
            webcamContainer.style.height = (originalHeight - 1) + 'px';
            
            // Force reflow
            webcamContainer.offsetHeight;
            
            // Restore original dimensions
            setTimeout(() => {
                webcamContainer.style.width = originalWidth + 'px';
                webcamContainer.style.height = originalHeight + 'px';
            }, 50);
        }
        
        // Ensure video fits properly
        if (webcamVideo) {
            webcamVideo.style.width = '100%';
            webcamVideo.style.height = '100%';
            webcamVideo.style.objectFit = 'cover';
        }
        
        console.log('Black line fix applied');
    };
    
    // Apply the fix after page load and periodically
    setTimeout(fixBlackLineIssue, 1000);
    setTimeout(fixBlackLineIssue, 3000);
    
    // Initialize streaming button
    const callAiBtn = document.getElementById('call-ai-btn');
    let isCallActive = false;
    
    callAiBtn.addEventListener('click', function() {
        // Add small animation effect on click
        this.classList.add('clicked');
        setTimeout(() => this.classList.remove('clicked'), 200);
        
        isCallActive = !isCallActive;
        
        if (isCallActive) {
            // Start streaming
            console.log('Stream started');
            callAiBtn.innerHTML = '<i class="fas fa-stop"></i> Stop Streaming';
            callAiBtn.classList.add('active');
            voiceWaves.classList.add('active');
            voiceWaves.style.display = 'flex';
            statusText.textContent = 'Streaming...';
            statusDot.classList.add('listening');
            const webcamContainer = document.querySelector('.webcam-container');
            webcamContainer.classList.add('active');
            
            // Start the timer
            startTimer();
            
            // Start pulse ring animation
            if (pulseRing) {
                pulseRing.style.opacity = '0.5';
                pulseRing.style.animation = 'pulse 2s infinite';
            }
        } else {
            // Stop streaming
            console.log('Stream ended');
            callAiBtn.innerHTML = '<i class="fas fa-microphone"></i> Start Streaming';
            callAiBtn.classList.remove('active');
            voiceWaves.classList.remove('active');
            voiceWaves.style.display = 'none';
            statusText.textContent = 'Ready';
            statusDot.classList.remove('listening', 'processing');
            const webcamContainer = document.querySelector('.webcam-container');
            webcamContainer.classList.remove('active');
            
            // Stop the timer
            stopTimer();
            
            // Stop pulse ring animation
            if (pulseRing) {
                pulseRing.style.opacity = '0';
                pulseRing.style.animation = 'none';
            }
        }
    });

    // Volume button toggle
    const soundSettingsBtn = document.getElementById('sound-settings-btn');
    const soundSettingsModal = document.getElementById('sound-settings-modal');
    let isMuted = false;

    soundSettingsBtn.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        console.log("Sound settings button clicked");
        
        // Toggle active class on the button
        soundSettingsBtn.classList.toggle('active');
        
        // Open sound settings modal
        if (soundSettingsModal) {
            openModal(soundSettingsModal);
            console.log("Sound settings modal opened");
        } else {
            console.error("Sound settings modal not found");
        }
    });
    
    // Add hover effect to webcam container
    const webcamContainer = document.querySelector('.webcam-container');
    
    webcamContainer.addEventListener('mouseenter', () => {
        if (pulseRing) {
            gsap.to(pulseRing, {
                opacity: 0.5,
                duration: 0.3
            });
        }
    });
    
    webcamContainer.addEventListener('mouseleave', () => {
        if (!isCallActive && pulseRing) {
            gsap.to(pulseRing, {
                opacity: 0,
                duration: 0.3
            });
        }
    });
    
    // Close menu when clicking the close button
    menuClose.addEventListener('click', hideMenu);

    // Add hover animation to close button
    menuClose.addEventListener('mouseenter', () => {
        gsap.to(menuClose, {
            scale: 1.1,
            duration: 0.2,
            ease: "power2.out"
        });
    });
    
    menuClose.addEventListener('mouseleave', () => {
        gsap.to(menuClose, {
            scale: 1,
            duration: 0.2,
            ease: "power2.out"
        });
    });

    // Add window resize listener to update animations
    window.addEventListener('resize', () => {
        const isMobile = window.innerWidth <= 768;
        if (menuOverlay.classList.contains('active')) {
            gsap.set(menuItems, {
                x: 0,
                y: 0,
                scale: 1,
                opacity: 1
            });
        }
        
        // Reapply fixes to prevent black lines when resizing or changing orientation
        fixMobileBorderRadius();
        fixBlackLineIssue();
    });
    
    // Add orientation change listener to fix any black line issues
    window.addEventListener('orientationchange', () => {
        // Wait for orientation change to complete
        setTimeout(() => {
            fixMobileBorderRadius();
            fixBlackLineIssue();
            console.log('Orientation change - fixes reapplied');
        }, 300);
    });
    
    // Ensure settings button icons are properly set up
    if (settingsBtn) {
        const cogIcon = settingsBtn.querySelector('.fa-cog');
        const timesIcon = settingsBtn.querySelector('.fa-times');
        
        if (cogIcon) {
            cogIcon.style.display = 'block';
            cogIcon.style.opacity = '1';
            cogIcon.style.transform = 'rotate(0deg)';
        }
        if (timesIcon) {
            timesIcon.style.display = 'block';
            timesIcon.style.opacity = '0';
            timesIcon.style.transform = 'rotate(-90deg)';
        }
    }

    // Final check: Make sure language is correctly loaded from server when page loads
    setTimeout(() => {
        console.log('Final language check on page load');
        
        // Force-fetch the language setting from the server
        fetch('/api/settings')
            .then(response => response.json())
            .then(data => {
                if (data.language) {
                    console.log('Final language check: Server returned', data.language);
                    
                    // Update global variable if it exists
                    if (typeof selectedLanguage !== 'undefined') {
                        selectedLanguage = data.language;
                    }
                    
                    // Update the UI
                    const languageSelect = document.getElementById('language-select');
                    if (languageSelect) {
                        console.log('Setting language dropdown to', data.language);
                        languageSelect.value = data.language;
                        
                        // Store in localStorage as a backup
                        localStorage.setItem('selectedLanguage', data.language);
                    }
                } else {
                    console.log('Final language check: No language returned from server');
                }
            })
            .catch(error => {
                console.error('Error in final language check:', error);
            });
    }, 1500); // Give all other scripts time to initialize first

    // Apply square corners immediately and periodically
    setTimeout(forceSquareCorners, 100);
    setTimeout(forceSquareCorners, 500);
    setTimeout(forceSquareCorners, 1000);
    setTimeout(forceSquareCorners, 2000);
    
    // Also apply when webcam becomes active
    if (callAiBtn) {
        callAiBtn.addEventListener('click', function() {
            setTimeout(forceSquareCorners, 50);
        });
    }
    
    // Apply square corners on orientation change and resize
    window.addEventListener('orientationchange', function() {
        setTimeout(forceSquareCorners, 100);
    });
    
    window.addEventListener('resize', function() {
        setTimeout(forceSquareCorners, 100);
    });

    // Handle sound settings functionality
    const voiceVolumeSlider = document.getElementById('voice-volume');
    const voiceVolumeValue = voiceVolumeSlider ? voiceVolumeSlider.nextElementSibling : null;
    const soundEffectsVolumeSlider = document.getElementById('sound-effects-volume');
    const soundEffectsVolumeValue = soundEffectsVolumeSlider ? soundEffectsVolumeSlider.nextElementSibling : null;
    const languageSelect = document.getElementById('language-select');
    const saveSoundSettingsBtn = soundSettingsModal ? soundSettingsModal.querySelector('.save-settings-btn') : null;
    
    // Initialize volume values
    let voiceVolume = 100;
    let soundEffectsVolume = 100;
    let selectedLanguage = 'hi-IN';
    
    // Update volume display and save values
    if (voiceVolumeSlider) {
        voiceVolumeSlider.addEventListener('input', () => {
            voiceVolume = voiceVolumeSlider.value;
            if (voiceVolumeValue) {
                voiceVolumeValue.textContent = `${voiceVolume}%`;
            }
        });
    }
    
    if (soundEffectsVolumeSlider) {
        soundEffectsVolumeSlider.addEventListener('input', () => {
            soundEffectsVolume = soundEffectsVolumeSlider.value;
            if (soundEffectsVolumeValue) {
                soundEffectsVolumeValue.textContent = `${soundEffectsVolume}%`;
            }
        });
    }
    
    // Language selection using dropdown
    if (languageSelect) {
        languageSelect.addEventListener('change', () => {
            // Get selected language
            selectedLanguage = languageSelect.value;
            console.log(`Language selected: ${selectedLanguage} (not saved yet)`);
            
            // Don't save to server or localStorage automatically
        });
    }
    
    // Save sound settings
    if (saveSoundSettingsBtn) {
        saveSoundSettingsBtn.addEventListener('click', () => {
            console.log(`Saving sound settings: Voice Volume: ${voiceVolume}%, Effects Volume: ${soundEffectsVolume}%, Language: ${selectedLanguage}`);
            
            // Save settings to localStorage
            localStorage.setItem('voiceVolume', voiceVolume);
            localStorage.setItem('soundEffectsVolume', soundEffectsVolume);
            localStorage.setItem('selectedLanguage', selectedLanguage);
            
            // Show success message
            const successMessage = document.querySelector('.settings-saved-message');
            if (successMessage) {
                successMessage.classList.add('show');
            }
            
            // Close the modal first
            if (soundSettingsModal) {
                closeModal(soundSettingsModal);
                // Remove active class from the button
                soundSettingsBtn.classList.remove('active');
            }
            
            // Save language to server and immediately refresh the page
            fetch('/api/settings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    language: selectedLanguage
                }),
            })
            .then(response => {
                if (!response.ok) {
                    console.error('Server returned error status:', response.status);
                    throw new Error('Failed to save language setting to server');
                }
                return response.json();
            })
            .then(data => {
                console.log('Language saved to server, refreshing page:', data);
                // Force immediate page refresh
                window.location.reload();
            })
            .catch(error => {
                console.error('Error saving language to server:', error);
                // Refresh anyway
                window.location.reload();
            });
        });
    }
    
    // Handle modal close button for sound settings
    const soundSettingsModalClose = soundSettingsModal ? soundSettingsModal.querySelector('.modal-close') : null;
    if (soundSettingsModalClose) {
        soundSettingsModalClose.addEventListener('click', () => {
            closeModal(soundSettingsModal);
            // Remove active class from the button
            soundSettingsBtn.classList.remove('active');
        });
    }
    
    // Load saved settings on page load
    function loadSoundSettings() {
        const savedVoiceVolume = localStorage.getItem('voiceVolume');
        const savedSoundEffectsVolume = localStorage.getItem('soundEffectsVolume');
        const savedLanguage = localStorage.getItem('selectedLanguage');
        
        if (savedVoiceVolume && voiceVolumeSlider && voiceVolumeValue) {
            voiceVolume = savedVoiceVolume;
            voiceVolumeSlider.value = voiceVolume;
            voiceVolumeValue.textContent = `${voiceVolume}%`;
        }
        
        if (savedSoundEffectsVolume && soundEffectsVolumeSlider && soundEffectsVolumeValue) {
            soundEffectsVolume = savedSoundEffectsVolume;
            soundEffectsVolumeSlider.value = soundEffectsVolume;
            soundEffectsVolumeValue.textContent = `${soundEffectsVolume}%`;
        }
        
        if (savedLanguage && languageSelect) {
            selectedLanguage = savedLanguage;
            languageSelect.value = selectedLanguage;
        }
    }
    
    // Initialize sound settings
    loadSoundSettings();
});

// Create timer element
function createRecordingTimer() {
    const webcamContainer = document.querySelector('.webcam-container');
    const timerElement = document.createElement('div');
    timerElement.className = 'recording-timer';
    timerElement.textContent = '00:00';
    webcamContainer.appendChild(timerElement);
    return timerElement;
}

// Initialize timer variables
let timerInterval;
let startTime;
let timerElement;

// Timer functions
function startTimer() {
    // Reset timer display
    timerElement.textContent = '00:00';
    timerElement.classList.add('active');
    
    // Set start time
    startTime = new Date().getTime();
    
    // Start interval to update timer
    timerInterval = setInterval(updateTimer, 1000);
}

function updateTimer() {
    const currentTime = new Date().getTime();
    const elapsedTime = currentTime - startTime;
    
    // Convert to minutes and seconds
    const minutes = Math.floor(elapsedTime / (1000 * 60));
    const seconds = Math.floor((elapsedTime % (1000 * 60)) / 1000);
    
    // Format time as MM:SS
    const formattedMinutes = minutes.toString().padStart(2, '0');
    const formattedSeconds = seconds.toString().padStart(2, '0');
    
    // Update timer display
    timerElement.textContent = `${formattedMinutes}:${formattedSeconds}`;
}

function stopTimer() {
    // Clear the interval
    clearInterval(timerInterval);
    
    // Hide the timer
    timerElement.classList.remove('active');
}

function fixBlackLinesComplete() {
    const webcamContainer = document.querySelector('.webcam-container');
    const webcam = document.querySelector('#webcam');
    const overlay = document.querySelector('.webcam-overlay');
    const cornerBorders = document.querySelector('.corner-borders');
    const corners = document.querySelectorAll('.corner');
    
    if (!webcamContainer || !webcam) {
        console.log("Webcam elements not found");
        return;
    }

    // Reset any transforms that might be causing issues
    webcamContainer.style.transform = 'none';
    
    // Fix container styles
    webcamContainer.style.margin = '0';
    webcamContainer.style.padding = '0';
    webcamContainer.style.boxSizing = 'content-box';
    webcamContainer.style.borderRadius = '20px';
    webcamContainer.style.overflow = 'hidden';
    webcamContainer.style.border = '1px solid rgba(74, 134, 232, 0.2)';
    webcamContainer.style.background = 'rgba(0, 0, 0, 0.3)';
    
    // Fix video element
    webcam.style.margin = '0';
    webcam.style.padding = '0';
    webcam.style.width = '100%';
    webcam.style.height = '100%';
    webcam.style.objectFit = 'cover';
    webcam.style.borderRadius = '20px';
    webcam.style.overflow = 'hidden';
    
    // Fix overlay
    if (overlay) {
        overlay.style.margin = '0';
        overlay.style.padding = '0';
        overlay.style.border = 'none';
        overlay.style.background = 'transparent';
        overlay.style.borderRadius = '20px';
    }
    
    // Fix corner borders
    if (cornerBorders) {
        cornerBorders.style.margin = '0';
        cornerBorders.style.padding = '0';
        cornerBorders.style.border = 'none';
        cornerBorders.style.background = 'transparent';
        cornerBorders.style.zIndex = '3';
    }
    
    // Fix individual corners
    corners.forEach(corner => {
        corner.style.borderColor = 'rgba(74, 134, 232, 0.5)';
        corner.style.opacity = '0.8';
    });
    
    // Force a repaint by temporarily changing the size
    const originalWidth = webcamContainer.style.width;
    const originalHeight = webcamContainer.style.height;
    
    webcamContainer.style.width = (parseInt(originalWidth) - 1) + 'px';
    webcamContainer.style.height = (parseInt(originalHeight) - 1) + 'px';
    
    // Restore original size after a short delay
    setTimeout(() => {
        webcamContainer.style.width = originalWidth || '100%';
        webcamContainer.style.height = originalHeight || '100%';
        console.log("Black line fix completed");
    }, 50);

    // Force square corners as part of the fix
    forceSquareCorners();
}

function ensureConsistentCorners() {
    // Force square corners instead
    forceSquareCorners();
}

// Add a dedicated function to ensure square corners by direct style manipulation
function forceSquareCorners() {
    // Get all elements that might have border-radius
    const elements = [
        document.querySelector('.webcam-container'),
        document.getElementById('webcam'),
        document.querySelector('.webcam-overlay'),
        document.querySelector('.corner-borders'),
        document.querySelector('.pulse-ring'),
        ...document.querySelectorAll('.corner')
    ].filter(el => el); // Filter out null elements
    
    // Force square corners on all elements
    elements.forEach(el => {
        // Apply with style attribute for maximum priority
        el.style.cssText += `
            border-radius: 0 !important;
            -webkit-border-radius: 0 !important;
            -moz-border-radius: 0 !important;
            overflow: hidden !important;
        `;
        
        // Also try to remove any classes that might apply border-radius
        el.classList.remove('rounded', 'round', 'circle');
    });
    
    // Apply to the actual video element inside the container
    const videoElement = document.querySelector('#webcam');
    if (videoElement) {
        videoElement.style.cssText += `
            border-radius: 0 !important;
            -webkit-border-radius: 0 !important;
            -moz-border-radius: 0 !important;
            overflow: hidden !important;
        `;
    }
    
    console.log("Square corners forced on all webcam elements");
}

// Re-apply fixes whenever orientation changes or screen is resized
window.addEventListener('resize', function() {
    if (window.innerWidth <= 768) {
        // If menu is active, reset positions
        if (document.querySelector('.overlay-menu').style.opacity > 0) {
            gsap.set('.menu-item', { y: 0, opacity: 0 });
        }
        
        // Apply fixes for mobile
        fixMobileBorderRadius();
        fixBlackLineIssue();
        fixBlackLinesComplete();
        ensureConsistentCorners();
    }
});

window.addEventListener('orientationchange', function() {
    // Wait for orientation change to complete
    setTimeout(() => {
        fixMobileBorderRadius();
        fixBlackLineIssue();
        fixBlackLinesComplete();
        ensureConsistentCorners();
        console.log("Fixes reapplied after orientation change");
    }, 300);
});

function applyForceRedraw() {
    const webcamContainer = document.querySelector('.webcam-container');
    if (webcamContainer) {
        webcamContainer.classList.add('force-redraw');
        setTimeout(() => {
            webcamContainer.classList.remove('force-redraw');
        }, 100);
    }
}

// Apply force redraw on page load and orientation change
window.addEventListener('load', applyForceRedraw);
window.addEventListener('orientationchange', () => {
    setTimeout(applyForceRedraw, 300);
}); 