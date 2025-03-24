// Initialize particles.js
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - initializing');
    
    // Loading sequence
    const loadingScreen = document.querySelector('.loading-screen');
    const container = document.querySelector('.container');
    const loadingStatus = document.querySelector('.loading-status .status');
    const loadingTexts = [
        'Initializing systems...',
        'Calibrating AI modules...',
        'Loading voice recognition...',
        'Preparing interface...',
        'Almost ready...'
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

    // Complete loading sequence
    setTimeout(() => {
        clearInterval(textInterval);
        loadingScreen.classList.add('fade-out');
        container.classList.add('show');
        
        // Remove loading screen after fade out
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 4000);

    // Check if particles.js is loaded
    if (typeof particlesJS !== 'function') {
        console.error('particles.js not loaded!');
        return;
    }
    
    // Initialize page with entrance animations
    const entranceTl = gsap.timeline();
    
    entranceTl
        .from('.video-container', {
            scale: 0.8,
            opacity: 0,
            duration: 1.2,
            ease: "elastic.out(1, 0.5)"
        })
        .from('#call-ai-btn', {
            y: 20,
            opacity: 0,
            duration: 0.7,
            ease: "back.out(1.7)"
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
    
    // Initialize pulse ring animation but don't start it
    const pulseRing = document.querySelector('.pulse-ring');
    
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
    document.querySelector('.video-container').style.opacity = '1';
    document.querySelector('.video-container').style.transform = 'scale(1)';
    document.getElementById('call-ai-btn').style.opacity = '1';
    
    // Get all modal elements
    const settingsModal = document.getElementById('settings-modal');
    const soundSettingsModal = document.getElementById('sound-settings-modal');
    const closeButtons = document.querySelectorAll('.modal-close');
    
    // Function to open modal
    function openModal(modal) {
        if (!modal) {
            console.error('Modal element not found');
            return;
        }
        modal.style.display = 'flex';
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
    }
    
    // Function to close modal
    function closeModal(modal) {
        if (!modal) {
            console.error('Modal element not found');
            return;
        }
        modal.classList.remove('active');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
    
    // Settings button click handler
    const settingsBtn = document.getElementById('settings-btn');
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
    const profileBtn = document.getElementById('profile-btn');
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
    
    // Sound Settings button click handler - COMPLETELY REWRITTEN
    const soundSettingsBtn = document.getElementById('sound-settings-btn');
    
    if (soundSettingsBtn) {
        console.log('Sound settings button found:', soundSettingsBtn);
        
        // Remove any existing event listeners by cloning the node
        const newSoundSettingsBtn = soundSettingsBtn.cloneNode(true);
        soundSettingsBtn.parentNode.replaceChild(newSoundSettingsBtn, soundSettingsBtn);
        
        // Add event listener to the fresh element
        newSoundSettingsBtn.addEventListener('click', function(event) {
            console.log('CLICK DETECTED: Sound settings button clicked');
            event.preventDefault();
            event.stopPropagation();
            
            // Toggle active class
            this.classList.toggle('active');
            
            const soundSettingsModal = document.getElementById('sound-settings-modal');
            console.log('Sound settings modal element:', soundSettingsModal);
            
            if (soundSettingsModal) {
                console.log('Opening sound settings modal');
                soundSettingsModal.style.display = 'flex';
                setTimeout(() => {
                    soundSettingsModal.classList.add('active');
                    console.log('Modal active class added');
                }, 10);
            } else {
                console.error('Sound settings modal not found');
                alert('Sound settings are not available at this time');
            }
        });
        
        console.log('Event listener attached to sound settings button');
    } else {
        console.error('Sound settings button not found in DOM');
    }
    
    // Close button click handlers
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            closeModal(modal);
            
            // Reset active states for buttons
            settingsBtn.classList.remove('active');
            
            // Use newSoundSettingsBtn instead of soundSettingsBtn
            const soundSettingsButton = document.getElementById('sound-settings-btn');
            if (soundSettingsButton) {
                soundSettingsButton.classList.remove('active');
            }
            
            // Reset icons to initial state for settings button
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
            
            // Use newSoundSettingsBtn instead of soundSettingsBtn
            const soundSettingsButton = document.getElementById('sound-settings-btn');
            if (soundSettingsButton) {
                soundSettingsButton.classList.remove('active');
            }
            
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

    // Language selection functionality
    const languageSelect = document.getElementById('language-select');
    let currentLanguage = 'hi-IN'; // Default to Hindi

    // Set the active language
    function setActiveLanguage(langCode) {
        // Update language code for recognition
        currentLanguage = langCode;
        
        // Update the dropdown value
        if (languageSelect) {
            languageSelect.value = langCode;
        }
        
        // If recognition is already initialized, update its language
        if (typeof recognition !== 'undefined' && recognition) {
            recognition.lang = langCode;
            console.log(`Recognition language set to: ${langCode}`);
        }
        
        // Don't automatically save preference to server
    }
    
    // Save language preference to server
    function saveLanguagePreference(langCode) {
        console.log('Saving language preference to server:', langCode);
        
        // Check if this language is already saved to avoid unnecessary saves
        const currentSavedLanguage = localStorage.getItem('selectedLanguage');
        if (currentSavedLanguage === langCode) {
            console.log('Language already set to', langCode, '- skipping save');
            return Promise.resolve({ language: langCode });
        }
        
        // Store in localStorage as a backup/fallback
        localStorage.setItem('selectedLanguage', langCode);
        
        // Send to server in the format expected by the API
        return fetch('/api/settings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                language: langCode
            }),
        })
        .then(response => {
            if (!response.ok) {
                console.error('Server returned error status:', response.status);
                throw new Error('Failed to save language setting');
            }
            return response.json();
        })
        .then(data => {
            console.log('Language preference saved:', data);
            return data;
        })
        .catch(error => {
            console.error('Error saving language preference:', error);
            throw error;
        });
    }
    
    // Initialize language selection with change handler
    if (languageSelect) {
        languageSelect.addEventListener('change', function() {
            const langCode = this.value;
            console.log(`Language selected: ${langCode} (not saved yet)`);
            // Just update the UI and recognition, don't save to server yet
            currentLanguage = langCode;
            
            // If recognition is already initialized, update its language
            if (typeof recognition !== 'undefined' && recognition) {
                recognition.lang = langCode;
                console.log(`Recognition language set to: ${langCode}`);
            }
        });
    }
    
    // Volume slider functionality
    const voiceVolumeSlider = document.getElementById('voice-volume');
    if (voiceVolumeSlider) {
        const voiceVolumeValue = voiceVolumeSlider.parentElement.querySelector('.volume-value');
        
        voiceVolumeSlider.addEventListener('input', function() {
            const value = this.value;
            console.log(`Voice volume set to: ${value}%`);
            
            // Update the displayed value
            if (voiceVolumeValue) {
                voiceVolumeValue.textContent = `${value}%`;
            }
            
            // Implement volume control logic here
            // For example: adjustVoiceVolume(value);
        });
    }
    
    if (soundEffectsSlider) {
        const soundEffectsValue = soundEffectsSlider.parentElement.querySelector('.volume-value');
        
        soundEffectsSlider.addEventListener('input', function() {
            const value = this.value;
            console.log(`Sound effects volume set to: ${value}%`);
            
            // Update the displayed value
            if (soundEffectsValue) {
                soundEffectsValue.textContent = `${value}%`;
            }
            
            // Implement sound effects volume control logic here
            // For example: adjustSoundEffectsVolume(value);
        });
    }
    
    // Save sound settings when Apply button is clicked
    const saveSoundSettingsBtn = document.querySelector('#sound-settings-modal .save-settings-btn');
    if (saveSoundSettingsBtn) {
        saveSoundSettingsBtn.addEventListener('click', function() {
            console.log('Save sound settings button clicked');
            
            // Get current values
            const voiceVolume = voiceVolumeSlider ? voiceVolumeSlider.value : 100;
            const soundEffectsVolume = soundEffectsSlider ? soundEffectsSlider.value : 100;
            
            console.log(`Saving: Voice volume: ${voiceVolume}%, Sound effects: ${soundEffectsVolume}%`);
            
            // Save to server or local storage
            saveSoundSettings(voiceVolume, soundEffectsVolume);
            
            // Get the selected language
            const selectedLanguage = languageSelect ? languageSelect.value : currentLanguage;
            
            // Save language preference to server then refresh page
            if (selectedLanguage) {
                console.log('Saving language and refreshing:', selectedLanguage);
                
                // Show settings saved message
                const successMessage = document.querySelector('.settings-saved-message');
                if (successMessage) {
                    successMessage.classList.add('show');
                }
                
                // Save language to server then refresh page immediately
                saveLanguagePreference(selectedLanguage)
                    .then(() => {
                        // Force immediate page refresh
                        window.location.reload();
                    })
                    .catch(error => {
                        console.error('Error saving language:', error);
                        // Refresh anyway
                        window.location.reload();
                    });
            } else {
                // No language change, just close the modal
                // Close the modal
                const modal = document.getElementById('sound-settings-modal');
                closeModal(modal);
                
                // Remove active class from the button
                const soundSettingsButton = document.getElementById('sound-settings-btn');
                if (soundSettingsButton) {
                    soundSettingsButton.classList.remove('active');
                }
            }
        });
    } else {
        console.error('Save sound settings button not found');
    }
    
    // Function to save sound settings
    function saveSoundSettings(voiceVolume, soundEffectsVolume) {
        // You can use localStorage for simple client-side storage
        localStorage.setItem('voiceVolume', voiceVolume);
        localStorage.setItem('soundEffectsVolume', soundEffectsVolume);
        
        // Or send to server
        fetch('/api/sound-settings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                voiceVolume: voiceVolume,
                soundEffectsVolume: soundEffectsVolume
            }),
        })
        .then(response => {
            if (!response.ok) {
                console.log('Server not ready for sound settings, using localStorage only');
                return;
            }
            return response.json();
        })
        .then(data => {
            if (data) {
                console.log('Sound settings saved:', data);
            }
        })
        .catch(error => {
            console.error('Error saving sound settings, using localStorage only:', error);
        });
    }
    
    // Load saved sound settings
    function loadSoundSettings() {
        // Try to load from localStorage
        const savedVoiceVolume = localStorage.getItem('voiceVolume');
        const savedSoundEffectsVolume = localStorage.getItem('soundEffectsVolume');
        
        if (savedVoiceVolume && voiceVolumeSlider) {
            voiceVolumeSlider.value = savedVoiceVolume;
            const voiceVolumeValue = voiceVolumeSlider.parentElement.querySelector('.volume-value');
            if (voiceVolumeValue) {
                voiceVolumeValue.textContent = `${savedVoiceVolume}%`;
            }
        }
        
        if (savedSoundEffectsVolume && soundEffectsSlider) {
            soundEffectsSlider.value = savedSoundEffectsVolume;
            const soundEffectsValue = soundEffectsSlider.parentElement.querySelector('.volume-value');
            if (soundEffectsValue) {
                soundEffectsValue.textContent = `${savedSoundEffectsVolume}%`;
            }
        }
        
        // You could also fetch from server here
    }
    
    // Load sound settings when page loads
    loadSoundSettings();
    
    // Close menu when clicking the close button
    if (menuClose) {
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
    }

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
                    
                    // Update global variable
                    languageCode = data.language;
                    
                    // Update the UI
                    const languageSelect = document.getElementById('language-select');
                    if (languageSelect) {
                        console.log('Setting language dropdown to', data.language);
                        languageSelect.value = data.language;
                        
                        // Store in localStorage as a backup
                        localStorage.setItem('selectedLanguage', data.language);
                    }
                    
                    // Update recognition language if it exists
                    if (recognition) {
                        recognition.lang = data.language;
                        console.log('Updated recognition language to', data.language);
                    }
                } else {
                    console.log('Final language check: No language returned from server');
                }
            })
            .catch(error => {
                console.error('Error in final language check:', error);
            });
    }, 1500); // Give all other scripts time to initialize first
});

// AI Assistant Interaction
document.addEventListener('DOMContentLoaded', function() {
    const callAiBtn = document.getElementById('call-ai-btn');
    const statusText = document.getElementById('status-text');
    const statusDot = document.querySelector('.status-dot');
    const voiceWaves = document.querySelector('.voice-waves');
    const pulseRing = document.querySelector('.pulse-ring');
    const recognitionOutput = document.getElementById('recognition-output');
    let isCallActive = false;
    
    // Initialize status text
    statusText.textContent = 'Ready';
    
    // Debug test - show and hide the recognition container
    setTimeout(() => {
        console.log('Debug test: Showing recognition output');
        recognitionOutput.textContent = "Debug Test: Speech Recognition Ready";
        recognitionOutput.classList.add('active');
        
        setTimeout(() => {
            console.log('Debug test: Hiding recognition output');
            recognitionOutput.classList.remove('active');
        }, 3000);
    }, 1000);
    
    // Ensure settings button is properly configured
    const settingsBtn = document.getElementById('settings-btn');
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
    
    // Initialize speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = null;

    // This variable will be properly initialized from server before recognition starts
    let languageCode = null;

    const maxInactiveTime = 20000;
    let lastInactiveTime = 0;
    let fetchingLanguageSetting = false;
    
    // Fetch the language setting from server
    function getLanguageSetting() {
        if (fetchingLanguageSetting) return Promise.resolve(languageCode);
        fetchingLanguageSetting = true;
        
        console.log('Fetching language setting from server...');
        
        return fetch('/api/settings')
            .then(response => {
                if (!response.ok) {
                    console.error('Server returned error status:', response.status);
                    throw new Error('Failed to fetch language settings');
                }
                return response.json();
            })
            .then(data => {
                console.log('Server settings response:', data);
                
                if (data && data.language) {
                    console.log(`Language loaded from server: ${data.language}`);
                    languageCode = data.language;
                    
                    // Store in localStorage as fallback for future sessions
                    // But don't save back to server - this would cause a circular save
                    localStorage.setItem('selectedLanguage', languageCode);
                    
                    // Update active language in the UI without saving back to server
                    updateLanguageUI(languageCode, false);
                    
                    // Update recognition language if already created
                    if (recognition) {
                        console.log(`Updating existing recognition language to: ${languageCode}`);
                        recognition.lang = languageCode;
                    }
                    
                    return languageCode;
                } else {
                    console.warn('No language data returned from server');
                    // If no language from server, try localStorage
                    const savedLanguage = localStorage.getItem('selectedLanguage');
                    if (savedLanguage) {
                        console.log(`No language from server, using localStorage: ${savedLanguage}`);
                        languageCode = savedLanguage;
                        // Update the UI without triggering a save
                        updateLanguageUI(languageCode, false);
                        return languageCode;
                    } else {
                        // Default to Hindi if nothing is found
                        console.log('No language setting found, defaulting to Hindi');
                        languageCode = 'hi-IN';
                        updateLanguageUI(languageCode, false);
                        return languageCode;
                    }
                }
            })
            .catch(error => {
                console.error('Error fetching language setting:', error);
                // Try localStorage as fallback
                const savedLanguage = localStorage.getItem('selectedLanguage');
                if (savedLanguage) {
                    console.log(`Error getting server language, using localStorage: ${savedLanguage}`);
                    languageCode = savedLanguage;
                    // Update the UI without triggering a save
                    updateLanguageUI(languageCode, false);
                    return languageCode;
                } else {
                    // Default to Hindi if nothing else works
                    console.log('No language setting found, defaulting to Hindi');
                    languageCode = 'hi-IN';
                    updateLanguageUI(languageCode, false);
                    return languageCode;
                }
            })
            .finally(() => {
                fetchingLanguageSetting = false;
            });
    }
    
    // Update language UI based on current setting
    function updateLanguageUI(langCode, triggerSave = true) {
        const languageSelect = document.getElementById('language-select');
        if (languageSelect) {
            console.log(`Setting language dropdown to: ${langCode}`);
            languageSelect.value = langCode;
            
            if (triggerSave) {
                // Dispatch change event to ensure it's properly applied 
                // and to trigger save functions
                const event = new Event('change', { bubbles: true });
                languageSelect.dispatchEvent(event);
            }
        }
    }

    // Make sure we get language setting BEFORE initializing speech recognition
    getLanguageSetting().then(langCode => {
        console.log(`Initializing speech recognition with language: ${langCode}`);
        
        // Now setup speech recognition with the correct language
    if (SpeechRecognition) {
        console.log('Speech Recognition is supported');
        try {
            recognition = new SpeechRecognition();
                recognition.continuous = true;
                recognition.interimResults = true;
                recognition.maxAlternatives = 3;
                
                // Set the language explicitly from what we loaded
                recognition.lang = langCode;
                
                console.log(`Speech recognition initialized with language: ${recognition.lang}`);
                
                // Log when recognition starts and double-check language
            recognition.addEventListener('start', () => {
                    console.log(`Speech recognition started with language: ${recognition.lang}`);
                    // CRITICAL: Double-check language is set correctly when starting
                    if (recognition.lang !== languageCode) {
                        console.warn(`Correcting recognition language from ${recognition.lang} to ${languageCode}`);
                        recognition.stop();
                        setTimeout(() => {
                            recognition.lang = languageCode;
                            recognition.start();
                            console.log(`Recognition restarted with correct language: ${languageCode}`);
                        }, 100);
                    }
            });
            
            // Log interim results
            recognition.addEventListener('speechstart', () => {
                console.log('Speech detected, listening...');
            });
            
            recognition.addEventListener('speechend', () => {
                console.log('Speech ended, processing...');
            });
            
            // Add handler for interim results
            recognition.addEventListener('result', (event) => {
                const results = event.results;
                console.log('Raw recognition results:', JSON.stringify(results));
                
                // Check if we have results
                if (results.length > 0) {
                    // Get the most recent result
                    const mostRecentResult = results[results.length - 1];
                    
                    // Check if this is a final result
                    const isFinal = mostRecentResult.isFinal;
                    
                    // Get the transcript text
                    const transcript = mostRecentResult[0].transcript;
                    const confidence = mostRecentResult[0].confidence;
                    
                    console.log(`Speech recognized ${isFinal ? '(final)' : '(interim)'}: "${transcript}" (Confidence: ${Math.round(confidence * 100)}%)`);
                    
                    // For interim results, just update the display without processing
                    if (!isFinal) {
                        recognitionOutput.innerHTML = `<em style="color: #aaa;">Hearing:</em> ${transcript}`;
                        recognitionOutput.classList.add('active');
                        return;
                    }
                    
                    // For final results, process the input
                    console.log(`Final recognized text: "${transcript}"`);
                    
                    // Display the recognized text with clear formatting
                    recognitionOutput.innerHTML = `<strong style="color: #4a86e8;">Recognized:</strong> ${transcript}`;
                    recognitionOutput.classList.add('active');
                    
                    // Process the recognized text
                    processUserInput(transcript);
                    lastInactiveTime = Date.now();
                    
                    // Make sure the text stays visible
                    clearTimeout(window.recognitionHideTimeout);
                    window.recognitionHideTimeout = setTimeout(() => {
                        if (isCallActive) {
                            recognitionOutput.classList.remove('active');
                        }
                    }, 5000);
                }
            });
            
            // Handle recognition errors
            recognition.addEventListener('error', (event) => {
                console.error('Speech recognition error:', event.error);
                
                // Log specific error types with clearer messages
                if (event.error === 'no-speech') {
                    console.log('No speech detected - make sure your microphone is working');
                    recognitionOutput.innerHTML = '<em style="color: #ff6b6b;">No speech detected. Please try speaking again.</em>';
                    recognitionOutput.classList.add('active');
                } else if (event.error === 'audio-capture') {
                    console.error('Microphone not available or not working');
                    recognitionOutput.innerHTML = '<em style="color: #ff6b6b;">Microphone not available. Please check your microphone permissions.</em>';
                    recognitionOutput.classList.add('active');
                } else if (event.error === 'network') {
                    console.error('Network error occurred');
                    recognitionOutput.innerHTML = '<em style="color: #ff6b6b;">Network error. Please check your connection.</em>';
                    recognitionOutput.classList.add('active');
                } else if (event.error === 'aborted') {
                    console.log('Recognition aborted');
                } else if (event.error === 'not-allowed') {
                    console.error('Microphone access denied');
                    recognitionOutput.innerHTML = '<em style="color: #ff6b6b;">Microphone access denied. Please allow microphone access in your browser.</em>';
                    recognitionOutput.classList.add('active');
                }
                
                triggerUserIfInactive();
            });
            
            // Handle recognition end
            recognition.addEventListener('end', () => {
                console.log('Recognition ended, isCallActive =', isCallActive);
                
                if (isCallActive) {
                    // Only update status if we're still supposed to be listening
                    statusText.textContent = 'Listening...';
                    statusDot.classList.remove('processing');
                    statusDot.classList.add('listening');
                    
                    // Restart recognition
                    try {
                        console.log('Attempting to restart recognition...');
                        setTimeout(() => {
                            recognition.lang = languageCode;
                            recognition.start(); 
                            console.log('Recognition restarted successfully');
                        }, 300); // Small delay before restarting
                    } catch (e) {
                        console.error('Failed to restart recognition:', e);
                        
                        // Try again after a longer delay
                        setTimeout(() => {
                            try {
                                recognition.start();
                                console.log('Recognition restarted after delay');
                            } catch (e) {
                                console.error('Failed to restart recognition after delay:', e);
                                recognitionOutput.innerHTML = '<em style="color: #ff6b6b;">Failed to restart speech recognition. Please try again.</em>';
                                recognitionOutput.classList.add('active');
                                endCall();
                            }
                        }, 1000);
                    }
                    
                    triggerUserIfInactive();
                } else {
                    console.log('Call not active, not restarting recognition');
                }
            });
        } catch (e) {
            console.error('Error initializing speech recognition:', e);
            statusText.textContent = 'Speech recognition error';
        }
    } else {
        console.error('Speech Recognition is not supported in this browser.');
        statusText.textContent = 'Speech recognition not supported';
    }
    });
    
    // Function to process user input
    function processUserInput(text) {
        // Show processing status
        statusText.textContent = 'Processing...';
        statusDot.classList.remove('listening');
        statusDot.classList.add('processing');
        voiceWaves.classList.remove('active');
        
        // Send the recognized text to the backend
        fetch('/api/voice', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: text,
                language: languageCode
            }),
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Server response was not OK');
            }
            return response.json();
        })
        .then(data => {
            // Handle AI response
            console.log('AI response:', data);
            
            // Show responding status
            statusText.textContent = 'Responding...';
            voiceWaves.classList.add('active');
            
            // In a real implementation, you would process the AI response here
            // For now, we'll just simulate a delay and return to listening
            setTimeout(() => {
                statusText.textContent = 'Listening...';
                statusDot.classList.remove('processing');
                statusDot.classList.add('listening');
                
                // Hide the recognized text after a delay
                setTimeout(() => {
                    recognitionOutput.classList.remove('active');
                }, 3000);
            }, 2000);
        })
        .catch(error => {
            console.error('Error sending voice data:', error);
            statusText.textContent = 'Error occurred';
            
            // Return to listening state after error
            setTimeout(() => {
                statusText.textContent = 'Listening...';
                statusDot.classList.remove('processing');
                statusDot.classList.add('listening');
            }, 2000);
        });
    }
    
    // Function to check for user inactivity
    function triggerUserIfInactive() {
        if (Date.now() - lastInactiveTime > maxInactiveTime && isCallActive && lastInactiveTime != 0) {
            console.log('User is inactive');
            processUserInput('[User is inactive]');
            lastInactiveTime = 0;
        }
    }

    // Function to end call safely
    function endCall() {
        console.log('Ending call and stopping recognition');
        
        // Immediately set the state to inactive
        isCallActive = false;

        // Update button and status
        callAiBtn.textContent = 'Talk to Mr. Happy';
        callAiBtn.classList.remove('active');
        statusText.textContent = 'Ready';
        statusDot.classList.remove('listening', 'processing');
        
        // Hide visual indicators
        voiceWaves.classList.remove('active');
        voiceWaves.style.display = 'none';
        recognitionOutput.classList.remove('active');
        
        // Stop pulse ring animation
        pulseRing.style.opacity = '0';
        pulseRing.style.animation = 'none';
        
        // Stop speech recognition - handle in try/catch
        try {
            recognition.abort(); // Use abort instead of stop for more immediate effect
            console.log('Speech recognition aborted successfully');
        } catch (e) {
            console.error('Error stopping recognition:', e);
        }
        
        // Clear any timeout to hide recognition output
        clearTimeout(window.recognitionHideTimeout);
    }
    
    // Toggle call state when clicking the button
    callAiBtn.addEventListener('click', function() {
        if (!SpeechRecognition) {
            alert('Speech recognition is not supported in this browser.');
            return;
        }
        
        isCallActive = !isCallActive;
        
        if (isCallActive) {
            startRecognition();
        } else {
            endCall();
        }
    });
    
    // Function to start recognition
    function startRecognition() {
        // Activate call UI
        callAiBtn.textContent = 'Listening...';
        callAiBtn.classList.add('active');
        statusText.textContent = 'Initializing...';
        statusDot.classList.add('listening');
        voiceWaves.classList.add('active');
        voiceWaves.style.display = 'flex';
        
        // Start pulse ring animation
        pulseRing.style.opacity = '0.5';
        pulseRing.style.animation = 'pulse 2s infinite';
        
        // Show a getting ready message to the user
        recognitionOutput.innerHTML = `
            <div style="margin-bottom: 8px; color: #4a86e8;">
                <i class="fas fa-cog fa-spin" style="margin-right: 8px;"></i>
                Getting ready...
            </div>
        `;
        recognitionOutput.classList.add('active');
        
        // Use the current language code if it's already set
        if (languageCode) {
            console.log('Using already loaded language:', languageCode);
            continueWithRecognition(languageCode);
        } else {
            // Only fetch from server if we don't have a language code
            getLanguageSetting().then(langCode => {
                continueWithRecognition(langCode);
            }).catch(error => {
                console.error('Error getting language setting:', error);
                // Default to what we have in localStorage or Hindi
                const savedLanguage = localStorage.getItem('selectedLanguage') || 'hi-IN';
                continueWithRecognition(savedLanguage);
            });
        }
    }
    
    // Continue with recognition using the specified language
    function continueWithRecognition(langCode) {
        statusText.textContent = 'Listening...';
        
        // Show a start message to the user with the correct language
        recognitionOutput.innerHTML = `
            <div style="margin-bottom: 8px; color: #4a86e8;">
                <i class="fas fa-microphone" style="margin-right: 8px;"></i>
                    Listening for speech in ${getLanguageName(langCode)}...
            </div>
            <div style="font-size: 0.9rem; color: #aaa;">
                Please allow microphone access if prompted
            </div>
        `;
        
        // Start speech recognition with a small delay to allow UI updates
        setTimeout(() => {
            try {
                // CRITICAL: Ensure language is set correctly right before starting
                if (!recognition) {
                    console.error("Recognition not initialized");
                    recognitionOutput.innerHTML = `
                        <div style="margin-bottom: 8px; color: #ff6b6b;">
                            <i class="fas fa-exclamation-circle" style="margin-right: 8px;"></i>
                            Speech recognition not initialized
                        </div>
                        <div style="font-size: 0.9rem; color: #ddd;">
                            Please refresh and try again
                        </div>
                    `;
                    return;
                }
                
                // Force the correct language right before starting
                recognition.lang = langCode;
                console.log('Starting speech recognition with language:', recognition.lang);
                
                recognition.start();
                lastInactiveTime = Date.now();
            } catch (e) {
                console.error('Failed to start speech recognition:', e);
                
                // Check if it might be a permission issue
                if (e.name === 'NotAllowedError' || e.message.includes('permission')) {
                    recognitionOutput.innerHTML = `
                        <div style="margin-bottom: 8px; color: #ff6b6b;">
                            <i class="fas fa-exclamation-triangle" style="margin-right: 8px;"></i>
                            Microphone access denied
                        </div>
                        <div style="font-size: 0.9rem; color: #ddd;">
                            Please allow microphone access in your browser settings and reload
                        </div>
                    `;
                } else {
                    recognitionOutput.innerHTML = `
                        <div style="margin-bottom: 8px; color: #ff6b6b;">
                            <i class="fas fa-exclamation-circle" style="margin-right: 8px;"></i>
                            Error starting speech recognition
                        </div>
                        <div style="font-size: 0.9rem; color: #ddd;">
                            Please refresh and try again
                        </div>
                    `;
                }
                
                // Try again after a short delay with explicit language
                setTimeout(() => {
                    try {
                        // Force the language again before retrying
                        recognition.lang = langCode;
                        recognition.start();
                        console.log('Speech recognition started after delay with language:', recognition.lang);
                        statusText.textContent = 'Listening...';
                    } catch (e) {
                        console.error('Failed to start recognition after delay, giving up:', e);
                        endCall();
                    }
                }, 1000);
            }
        }, 500);
    }

    // Test function to display text
    function testDisplayText() {
        recognitionOutput.textContent = "Testing... आप कैसे हैं? (How are you?)";
        recognitionOutput.classList.add('active');
        console.log('Test text displayed');
        
        // Hide test text after 3 seconds
        setTimeout(() => {
            if (isCallActive) {
                recognitionOutput.classList.remove('active');
            }
        }, 3000);
    }

    // Add hover effect to video container
    const videoContainer = document.querySelector('.video-container');
    
    videoContainer.addEventListener('mouseenter', () => {
        gsap.to(pulseRing, {
            opacity: 0.5,
            duration: 0.3
        });
    });
    
    videoContainer.addEventListener('mouseleave', () => {
        if (!isCallActive) {
            gsap.to(pulseRing, {
                opacity: 0,
                duration: 0.3
            });
        }
    });
}); 

// Function to get full language name from language code
function getLanguageName(code) {
    const languageMap = {
        'hi-IN': 'Hindi',
        'en-IN': 'English (India)',
        'te-IN': 'Telugu',
        'ta-IN': 'Tamil',
        'kn-IN': 'Kannada',
        'ml-IN': 'Malayalam',
        'bn-IN': 'Bengali',
        'mr-IN': 'Marathi',
        'gu-IN': 'Gujarati',
        'pa-IN': 'Punjabi'
    };
    
    return languageMap[code] || code;
} 