        // Wait for the page to load
        document.addEventListener('DOMContentLoaded', function() {
            // Add loaded class to body for page load animation
            setTimeout(() => {
                document.body.classList.add('loaded');
                
                // Add loaded class to elements for staggered animations
                const animatedElements = document.querySelectorAll('.logo, .nav-link, .signin-btn, .hero-left, .hero-right');
                animatedElements.forEach((element, index) => {
                    setTimeout(() => {
                        element.classList.add('loaded');
                    }, index * 100);
                });
            }, 100);
            
            // Navbar scroll effect - becomes solid when scrolled
            const navbar = document.getElementById('navbar');
            window.addEventListener('scroll', function() {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });
            
            // Navbar links are for visual purposes only
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    // Visual feedback without navigation
                    this.style.backgroundColor = 'rgba(198, 124, 78, 0.15)';
                    setTimeout(() => {
                        this.style.backgroundColor = '';
                    }, 300);
                });
            });
            
            // Sign In button - visual only
            const signInBtn = document.querySelector('.signin-btn');
            signInBtn.addEventListener('click', function(e) {
                e.preventDefault();
                // Visual feedback only
                this.style.backgroundColor = '#5C4033';
                this.style.color = 'white';
                this.style.borderColor = '#5C4033';
                
                setTimeout(() => {
                    this.style.backgroundColor = '';
                    this.style.color = '';
                    this.style.borderColor = '';
                }, 300);
            });
            
            // Get modal elements
            const visitModalOverlay = document.getElementById('visitModalOverlay');
            const menuModalOverlay = document.getElementById('menuModalOverlay');
            const visitButton = document.getElementById('visitButton');
            
            // Visit Button click effect
            visitButton.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Change button text and disable temporarily
                const originalText = this.querySelector('span').textContent;
                const originalIcon = this.querySelector('.button-icon');
                
                this.querySelector('span').textContent = 'Redirecting...';
                originalIcon.style.opacity = '0';
                this.style.pointerEvents = 'none';
                this.style.backgroundColor = '#5C4033';
                
                // Show the visit modal after 1.5 seconds
                setTimeout(() => {
                    // Reset button
                    this.querySelector('span').textContent = originalText;
                    originalIcon.style.opacity = '1';
                    this.style.pointerEvents = 'auto';
                    this.style.backgroundColor = '';
                    
                    // Show the visit modal
                    visitModalOverlay.classList.add('active');
                    document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
                }, 1500);
            });
            
            // Close modal functions
            function setupModalClose(overlay, closeButton, actionButton) {
                // Close modal with X button
                closeButton.addEventListener('click', function() {
                    overlay.classList.remove('active');
                    document.body.style.overflow = 'auto';
                });
                
                // Close modal with action button
                actionButton.addEventListener('click', function() {
                    overlay.classList.remove('active');
                    document.body.style.overflow = 'auto';
                });
                
                // Close modal by clicking on overlay
                overlay.addEventListener('click', function(e) {
                    if (e.target === overlay) {
                        overlay.classList.remove('active');
                        document.body.style.overflow = 'auto';
                    }
                });
            }
            
            // Set up both modals
            setupModalClose(
                visitModalOverlay,
                document.getElementById('visitModalClose'),
                document.getElementById('visitModalButton')
            );
            
            setupModalClose(
                menuModalOverlay,
                document.getElementById('menuModalClose'),
                document.getElementById('menuModalButton')
            );
            
            // Menu link opens menu modal
            const menuLink = document.querySelector('.nav-link:nth-child(2)'); // Second link is "Menu"
            menuLink.addEventListener('click', function(e) {
                e.preventDefault();
                menuModalOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
            
            // Coffee cup hover effect
            const coffeeCup = document.querySelector('.coffee-cup');
            coffeeCup.addEventListener('mouseenter', function() {
                this.style.filter = 'drop-shadow(0 25px 35px rgba(60, 42, 33, 0.35))';
            });
            
            coffeeCup.addEventListener('mouseleave', function() {
                this.style.filter = 'drop-shadow(0 20px 30px rgba(60, 42, 33, 0.25))';
            });
            
            // Add keyboard support for modals
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    if (visitModalOverlay.classList.contains('active')) {
                        visitModalOverlay.classList.remove('active');
                        document.body.style.overflow = 'auto';
                    }
                    if (menuModalOverlay.classList.contains('active')) {
                        menuModalOverlay.classList.remove('active');
                        document.body.style.overflow = 'auto';
                    }
                }
            });
        });