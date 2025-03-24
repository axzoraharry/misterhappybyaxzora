document.addEventListener('DOMContentLoaded', function() {
    // Initialize particles.js
    initializeParticles();
    
    // Add entrance animations
    animateProfileElements();

    // Handle profile photo upload
    const photoInput = document.getElementById('photoInput');
    const profileImage = document.getElementById('profileImage');

    photoInput.addEventListener('change', async function(e) {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            showNotification('Please select an image file', 'error');
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            showNotification('Image size should be less than 5MB', 'error');
            return;
        }

        // Show loading state
        profileImage.style.opacity = '0.5';
        const loadingOverlay = document.createElement('div');
        loadingOverlay.className = 'photo-overlay';
        loadingOverlay.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        profileImage.parentElement.appendChild(loadingOverlay);

        try {
            const formData = new FormData();
            formData.append('photo', file);

            const response = await fetch('/api/profile/photo', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) {
                throw new Error('Failed to upload photo');
            }

            const data = await response.json();
            profileImage.src = data.photo_url + '?t=' + new Date().getTime();
            
            // Show success message
            showNotification('Photo updated successfully', 'success');
        } catch (error) {
            console.error('Error uploading photo:', error);
            showNotification('Failed to upload photo', 'error');
        } finally {
            // Remove loading state
            profileImage.style.opacity = '1';
            loadingOverlay.remove();
        }
    });

    // Handle profile form submission
    const profileForm = document.getElementById('profileForm');
    profileForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Show loading state on button
        const submitButton = this.querySelector('.save-profile-btn');
        const originalButtonText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
        submitButton.disabled = true;
        
        const formData = new FormData(profileForm);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch('/api/profile/save', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                throw new Error('Failed to update profile');
            }
            
            const responseData = await response.json();
            
            // Update displayed user name if it was changed
            if (data.name) {
                const userNameElement = document.querySelector('.user-name');
                if (userNameElement) {
                    userNameElement.textContent = data.name;
                }
            }

            // Update sidebar stats for phone, profession and address
            updateSidebarStats(data);

            showNotification('Profile updated successfully', 'success');
        } catch (error) {
            console.error('Error updating profile:', error);
            showNotification('Failed to update profile', 'error');
        } finally {
            // Restore button state
            setTimeout(() => {
                submitButton.innerHTML = originalButtonText;
                submitButton.disabled = false;
            }, 500);
        }
    });
});

// Function to update the sidebar stats when profile is updated
function updateSidebarStats(data) {
    const statsContainer = document.querySelector('.profile-stats');
    if (!statsContainer) return;
    
    // Update or add phone stat
    if (data.mobile) {
        updateOrCreateStatItem('phone', data.mobile, 'Phone', 'fa-phone');
    }
    
    // Update or add profession stat
    if (data.profession) {
        updateOrCreateStatItem('briefcase', data.profession, 'Profession', 'fa-briefcase');
    }
    
    // Update or add address stat
    if (data.address) {
        updateOrCreateStatItem('map-marker-alt', data.address, 'Address', 'fa-map-marker-alt');
    }
}

// Helper function to update or create stat items
function updateOrCreateStatItem(type, value, label, iconClass) {
    const statsContainer = document.querySelector('.profile-stats');
    const existingItem = document.querySelector(`.profile-stats .fas.${iconClass}`);
    
    if (existingItem) {
        // Update existing stat
        const statItem = existingItem.closest('.stat-item');
        const statValue = statItem.querySelector('.stat-value');
        statValue.textContent = value;
    } else {
        // Create new stat item and insert at the beginning of stats container
        const newStatItem = document.createElement('div');
        newStatItem.className = 'stat-item';
        newStatItem.innerHTML = `
            <i class="fas ${iconClass}"></i>
            <div class="stat-content">
                <div class="stat-value">${value}</div>
                <div class="stat-label">${label}</div>
            </div>
        `;
        
        // Insert the new stat item at the beginning of the container
        const firstChild = statsContainer.firstChild;
        statsContainer.insertBefore(newStatItem, firstChild);
        
        // Add entrance animation for the new stat
        gsap.from(newStatItem, {
            opacity: 0,
            y: 10,
            duration: 0.5,
            ease: 'power2.out'
        });
    }
}

// Add animations to profile elements
function animateProfileElements() {
    // Use GSAP if available, otherwise use simple CSS animations
    if (typeof gsap !== 'undefined') {
        // Animate sidebar elements
        gsap.from('.profile-photo', {
            opacity: 0,
            y: 20,
            duration: 0.8,
            delay: 0.3,
            ease: 'power2.out'
        });
        
        gsap.from('.change-photo-btn', {
            opacity: 0,
            y: 15,
            duration: 0.5,
            delay: 0.6,
            ease: 'power2.out'
        });
        
        gsap.from('.user-name, .user-email', {
            opacity: 0,
            y: 10,
            duration: 0.5,
            delay: 0.7,
            stagger: 0.1,
            ease: 'power2.out'
        });
        
        gsap.from('.stat-item', {
            opacity: 0,
            x: -20,
            duration: 0.5,
            delay: 0.8,
            stagger: 0.15,
            ease: 'power2.out'
        });
        
        // Animate main content
        gsap.from('.profile-details h2', {
            opacity: 0,
            y: 10,
            duration: 0.5,
            delay: 0.9,
            ease: 'power2.out'
        });
        
        gsap.from('.form-group', {
            opacity: 0,
            y: 15,
            duration: 0.5,
            delay: 1.0,
            stagger: 0.05,
            ease: 'power2.out'
        });
        
        gsap.from('.save-profile-btn', {
            opacity: 0,
            y: 10,
            duration: 0.5,
            delay: 1.4,
            ease: 'power2.out'
        });
    }
}

// Initialize particles background
function initializeParticles() {
    if (typeof particlesJS === 'function') {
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
                    value: 0.5,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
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
                    speed: 1,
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
}

// Notification system
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(notification);

    // Trigger reflow
    notification.offsetHeight;

    // Add show class
    notification.classList.add('show');

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add notification styles
const style = document.createElement('style');
style.textContent = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 10px;
        background: rgba(25, 25, 35, 0.9);
        color: #fff;
        font-size: 14px;
        display: flex;
        align-items: center;
        gap: 10px;
        transform: translateX(120%);
        transition: transform 0.3s ease, opacity 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        backdrop-filter: blur(10px);
        max-width: 300px;
    }

    .notification.show {
        transform: translateX(0);
    }

    .notification.success {
        border-left: 4px solid #3ed160;
    }

    .notification.error {
        border-left: 4px solid #ff6b6b;
    }

    .notification i {
        font-size: 18px;
    }

    .notification.success i {
        color: #3ed160;
    }

    .notification.error i {
        color: #ff6b6b;
    }

    @media (max-width: 480px) {
        .notification {
            left: 20px;
            right: 20px;
            transform: translateY(-120%);
            max-width: none;
        }

        .notification.show {
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style); 