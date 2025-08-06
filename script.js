// DOM Elements and Global Variables
let isTransitioning = false;

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners
    addEventListeners();
    
    // Add animations to elements
    addAnimations();
    
    // Add keyboard navigation
    addKeyboardNavigation();
    
    // Add touch support for mobile
    addTouchSupport();
    
    // Initialize page-specific features
    initializePageFeatures();
});

// Add all event listeners
function addEventListeners() {
    // Answer buttons for questions
    const answerBtns = document.querySelectorAll('.answer-btn');
    answerBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const answer = this.getAttribute('onclick').match(/'([^']+)'/)[1];
            showAnswer(this, answer);
        });
    });
    
    // Navigation dots
    const dots = document.querySelectorAll('.dot');
    dots.forEach(dot => {
        dot.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2)';
        });
        
        dot.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'scale(1)';
            }
        });
    });
    
    // Navigation buttons hover effects
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add hover effects to interactive elements
    addHoverEffects();
}

// Show answer with animation
function showAnswer(btn, answerText) {
    const questionCard = btn.closest('.question-card');
    const answer = questionCard.querySelector('.answer');
    
    // Update answer text
    answer.textContent = answerText;
    
    // Show answer with animation
    answer.classList.remove('hidden');
    setTimeout(() => {
        answer.classList.add('show');
    }, 50);
    
    // Disable button and change text
    btn.disabled = true;
    btn.textContent = 'Jawaban Ditampilkan';
    btn.style.opacity = '0.6';
    
    // Add celebration effect
    addCelebrationEffect(questionCard);
}

// Add celebration effect
function addCelebrationEffect(element) {
    element.style.transform = 'scale(1.02)';
    element.style.boxShadow = '0 15px 40px rgba(5, 143, 255, 0.3)';
    
    setTimeout(() => {
        element.style.transform = 'scale(1)';
        element.style.boxShadow = '0 8px 25px rgba(5, 143, 255, 0.15)';
    }, 300);
}

// Add animations to elements
function addAnimations() {
    // Animate content blocks on page load
    const contentBlocks = document.querySelectorAll('.content-section, .formula-card, .step, .question-card, .function-item');
    
    contentBlocks.forEach((block, index) => {
        block.style.opacity = '0';
        block.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            block.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            block.style.opacity = '1';
            block.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // Animate table rows
    const tableRows = document.querySelectorAll('.subnet-table-full tbody tr');
    tableRows.forEach((row, index) => {
        row.style.opacity = '0';
        row.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            row.style.transition = 'all 0.4s ease-out';
            row.style.opacity = '1';
            row.style.transform = 'translateX(0)';
        }, index * 50);
    });
}

// Add hover effects to interactive elements
function addHoverEffects() {
    // Table rows hover effect
    const tableRows = document.querySelectorAll('.subnet-table-full tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.01)';
            this.style.zIndex = '10';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.zIndex = '1';
        });
    });
    
    // Formula cards hover effect
    const formulaCards = document.querySelectorAll('.formula-card');
    formulaCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Function items hover effect
    const functionItems = document.querySelectorAll('.function-item');
    functionItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // IP parts hover effect
    const ipParts = document.querySelectorAll('.ip-part');
    ipParts.forEach(part => {
        part.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        part.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Steps hover effect
    const steps = document.querySelectorAll('.step');
    steps.forEach(step => {
        step.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
        });
        
        step.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
    
    // Place items hover effect
    const placeItems = document.querySelectorAll('.place-item');
    placeItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Add keyboard navigation
function addKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        if (isTransitioning) return;
        
        const currentPage = getCurrentPage();
        
        switch(e.key) {
            case 'ArrowRight':
            case 'ArrowDown':
            case ' ': // Spacebar
                e.preventDefault();
                navigateToNext(currentPage);
                break;
                
            case 'ArrowLeft':
            case 'ArrowUp':
                e.preventDefault();
                navigateToPrevious(currentPage);
                break;
                
            case 'Home':
                e.preventDefault();
                window.location.href = 'index.html';
                break;
                
            case 'End':
                e.preventDefault();
                window.location.href = 'slide5.html';
                break;
                
            case 'Escape':
                e.preventDefault();
                window.location.href = 'index.html';
                break;
        }
    });
}

// Get current page
function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('slide2.html')) return 'slide2';
    if (path.includes('slide3.html')) return 'slide3';
    if (path.includes('slide4.html')) return 'slide4';
    if (path.includes('slide5.html')) return 'slide5';
    return 'index';
}

// Navigate to next page
function navigateToNext(currentPage) {
    const nextPages = {
        'index': 'slide2.html',
        'slide2': 'slide3.html',
        'slide3': 'slide4.html',
        'slide4': 'slide5.html',
        'slide5': 'index.html'
    };
    
    if (nextPages[currentPage]) {
        window.location.href = nextPages[currentPage];
    }
}

// Navigate to previous page
function navigateToPrevious(currentPage) {
    const prevPages = {
        'index': 'slide5.html',
        'slide2': 'index.html',
        'slide3': 'slide2.html',
        'slide4': 'slide3.html',
        'slide5': 'slide4.html'
    };
    
    if (prevPages[currentPage]) {
        window.location.href = prevPages[currentPage];
    }
}

// Add touch support for mobile devices
function addTouchSupport() {
    let touchStartX = 0;
    let touchStartY = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', function(e) {
        if (isTransitioning) return;
        
        const touchEndX = e.changedTouches[0].clientX;
        const touchEndY = e.changedTouches[0].clientY;
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;
        
        // Minimum swipe distance
        const minSwipeDistance = 50;
        
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
            const currentPage = getCurrentPage();
            
            if (deltaX > 0) {
                // Swipe right - go to previous page
                navigateToPrevious(currentPage);
            } else {
                // Swipe left - go to next page
                navigateToNext(currentPage);
            }
        }
    });
}

// Initialize page-specific features
function initializePageFeatures() {
    const currentPage = getCurrentPage();
    
    // Add page-specific animations or features
    switch(currentPage) {
        case 'index':
            initializeCoverPage();
            break;
        case 'slide2':
            initializeSlide2();
            break;
        case 'slide3':
            initializeSlide3();
            break;
        case 'slide4':
            initializeSlide4();
            break;
        case 'slide5':
            initializeSlide5();
            break;
    }
}

// Initialize cover page
function initializeCoverPage() {
    const mainTitle = document.querySelector('.main-title');
    const subtitle = document.querySelector('.subtitle');
    const startBtn = document.querySelector('.start-btn');
    const mainDiagram = document.querySelector('.main-diagram');
    
    // Add floating animation to main diagram
    if (mainDiagram) {
        setInterval(() => {
            mainDiagram.style.transform = 'translateY(-10px)';
            setTimeout(() => {
                mainDiagram.style.transform = 'translateY(0)';
            }, 2000);
        }, 4000);
    }
    
    // Add pulse animation to start button
    if (startBtn) {
        setInterval(() => {
            startBtn.style.transform = 'scale(1.05)';
            setTimeout(() => {
                startBtn.style.transform = 'scale(1)';
            }, 200);
        }, 3000);
    }
}

// Initialize slide 2
function initializeSlide2() {
    // Add staggered animation to function items
    const functionItems = document.querySelectorAll('.function-item');
    functionItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.2}s`;
    });
}

// Initialize slide 3
function initializeSlide3() {
    // Add staggered animation to formula cards
    const formulaCards = document.querySelectorAll('.formula-card');
    formulaCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.3}s`;
    });
    
    // Add staggered animation to steps
    const steps = document.querySelectorAll('.step');
    steps.forEach((step, index) => {
        step.style.animationDelay = `${index * 0.2}s`;
    });
}

// Initialize slide 4
function initializeSlide4() {
    // Add table animation
    const table = document.querySelector('.subnet-table-full');
    if (table) {
        table.style.opacity = '0';
        table.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            table.style.transition = 'all 0.6s ease-out';
            table.style.opacity = '1';
            table.style.transform = 'scale(1)';
        }, 300);
    }
}

// Initialize slide 5
function initializeSlide5() {
    // Add animation to pros and cons sections
    const prosSection = document.querySelector('.pros-section');
    const consSection = document.querySelector('.cons-section');
    
    if (prosSection) {
        prosSection.style.opacity = '0';
        prosSection.style.transform = 'translateX(-30px)';
        
        setTimeout(() => {
            prosSection.style.transition = 'all 0.6s ease-out';
            prosSection.style.opacity = '1';
            prosSection.style.transform = 'translateX(0)';
        }, 200);
    }
    
    if (consSection) {
        consSection.style.opacity = '0';
        consSection.style.transform = 'translateX(30px)';
        
        setTimeout(() => {
            consSection.style.transition = 'all 0.6s ease-out';
            consSection.style.opacity = '1';
            consSection.style.transform = 'translateX(0)';
        }, 400);
    }
}

// Add loading animation
function showLoadingAnimation() {
    const loader = document.createElement('div');
    loader.className = 'loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="spinner"></div>
            <p>Memuat konten...</p>
        </div>
    `;
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(5, 143, 255, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        color: white;
        font-size: 1.2rem;
    `;
    
    const spinnerStyle = document.createElement('style');
    spinnerStyle.textContent = `
        .spinner {
            width: 40px;
            height: 40px;
            border: 4px solid rgba(255, 255, 255, 0.3);
            border-top: 4px solid white;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin-bottom: 1rem;
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    
    document.head.appendChild(spinnerStyle);
    document.body.appendChild(loader);
    
    // Remove loader after content is ready
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            if (document.body.contains(loader)) {
                document.body.removeChild(loader);
            }
            if (document.head.contains(spinnerStyle)) {
                document.head.removeChild(spinnerStyle);
            }
        }, 500);
    }, 800);
}

// Show loading animation on page load
window.addEventListener('load', showLoadingAnimation);

// Add smooth page transitions
function addPageTransition() {
    const links = document.querySelectorAll('a, button[onclick*="window.location"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href') || this.getAttribute('onclick')) {
                isTransitioning = true;
                
                // Add fade out effect
                document.body.style.transition = 'opacity 0.3s ease-out';
                document.body.style.opacity = '0.7';
                
                setTimeout(() => {
                    isTransitioning = false;
                }, 300);
            }
        });
    });
}

// Initialize page transitions
addPageTransition();

// Add performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimize resize events
window.addEventListener('resize', debounce(() => {
    // Recalculate animations if needed
    addAnimations();
}, 250));

// Add error handling
window.addEventListener('error', function(e) {
    console.error('An error occurred:', e.error);
    // Graceful fallback
    if (isTransitioning) {
        isTransitioning = false;
    }
});

// Preload next page for better performance
function preloadNextPage() {
    const currentPage = getCurrentPage();
    const nextPages = {
        'index': 'slide2.html',
        'slide2': 'slide3.html',
        'slide3': 'slide4.html',
        'slide4': 'slide5.html'
    };
    
    if (nextPages[currentPage]) {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = nextPages[currentPage];
        document.head.appendChild(link);
    }
}

// Initialize preloading
preloadNextPage();

// Add accessibility features
function addAccessibilityFeatures() {
    // Add focus indicators
    const focusableElements = document.querySelectorAll('button, a, [tabindex]');
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #058fff';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
    
    // Add ARIA labels where needed
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        if (!btn.getAttribute('aria-label')) {
            btn.setAttribute('aria-label', btn.textContent);
        }
    });
}

// Initialize accessibility features
addAccessibilityFeatures();

console.log('🚀 Website PPT Subnetting telah dimuat dengan sukses!');
console.log('📱 Gunakan keyboard (panah/spasi), swipe, atau klik untuk navigasi');
console.log('🎯 Klik tombol "Tampilkan Jawaban" untuk melihat solusi pertanyaan');

