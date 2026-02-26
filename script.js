/**
 * РОМЕО И ДЖУЛЬЕТТА - Интерактивность презентации
 */

document.addEventListener('DOMContentLoaded', function() {
    // ========================================
    // NAVIGATION
    // ========================================
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Scroll effect for navbar
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
    
    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
    
    // ========================================
    // SCROLL TO TOP BUTTON
    // ========================================
    const scrollTopBtn = document.getElementById('scrollTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ========================================
    // QUOTES SLIDER
    // ========================================
    const quoteCards = document.querySelectorAll('.quote-card');
    const quoteDots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.quote-btn.prev');
    const nextBtn = document.querySelector('.quote-btn.next');
    let currentQuote = 0;
    let quoteInterval;
    
    function showQuote(index) {
        quoteCards.forEach((card, i) => {
            card.classList.remove('active');
            quoteDots[i].classList.remove('active');
        });
        
        quoteCards[index].classList.add('active');
        quoteDots[index].classList.add('active');
        currentQuote = index;
    }
    
    function nextQuote() {
        let next = currentQuote + 1;
        if (next >= quoteCards.length) {
            next = 0;
        }
        showQuote(next);
    }
    
    function prevQuote() {
        let prev = currentQuote - 1;
        if (prev < 0) {
            prev = quoteCards.length - 1;
        }
        showQuote(prev);
    }
    
    // Button events
    nextBtn.addEventListener('click', function() {
        nextQuote();
        resetQuoteInterval();
    });
    
    prevBtn.addEventListener('click', function() {
        prevQuote();
        resetQuoteInterval();
    });
    
    // Dot events
    quoteDots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            showQuote(index);
            resetQuoteInterval();
        });
    });
    
    // Auto-play
    function startQuoteInterval() {
        quoteInterval = setInterval(nextQuote, 6000);
    }
    
    function resetQuoteInterval() {
        clearInterval(quoteInterval);
        startQuoteInterval();
    }
    
    startQuoteInterval();
    
    // ========================================
    // SCROLL ANIMATIONS
    // ========================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const fadeObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements for fade-in
    document.querySelectorAll('.act-card, .theme-item, .legacy-card, .character-card, .timeline-item').forEach(el => {
        el.classList.add('fade-in');
        fadeObserver.observe(el);
    });
    
    // ========================================
    // PARALLAX EFFECTS
    // ========================================
    const heroBg = document.querySelector('.hero-bg img');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.scrollY;
        
        if (heroBg && scrolled < window.innerHeight) {
            heroBg.style.transform = `translateY(${scrolled * 0.5}px) scale(${1 + scrolled * 0.0005})`;
        }
    });
    
    // ========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ========================================
    // CHARACTER CARDS INTERACTION
    // ========================================
    const characterCards = document.querySelectorAll('.character-card');
    
    characterCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // ========================================
    // ACT CARDS INTERACTION
    // ========================================
    const actCards = document.querySelectorAll('.act-card');
    
    actCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const img = this.querySelector('.act-image img');
            if (img) {
                img.style.transform = 'scale(1.1)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const img = this.querySelector('.act-image img');
            if (img) {
                img.style.transform = 'scale(1)';
            }
        });
    });
    
    // ========================================
    // TIMELINE ANIMATION
    // ========================================
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const timelineObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 200);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transition = 'all 0.8s ease-out';
        
        if (index % 2 === 0) {
            item.style.transform = 'translateX(-50px)';
        } else {
            item.style.transform = 'translateX(50px)';
        }
        
        timelineObserver.observe(item);
    });
    
    // ========================================
    // THEME ITEMS STAGGER ANIMATION
    // ========================================
    const themeItems = document.querySelectorAll('.theme-item');
    
    const themeObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 150);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    themeItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(30px)';
        item.style.transition = 'all 0.6s ease-out';
        themeObserver.observe(item);
    });
    
    // ========================================
    // LEGACY CARDS ANIMATION
    // ========================================
    const legacyCards = document.querySelectorAll('.legacy-card');
    
    const legacyObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    legacyCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        legacyObserver.observe(card);
    });
    
    // ========================================
    // SECTION HEADER ANIMATION
    // ========================================
    const sectionHeaders = document.querySelectorAll('.section-header');
    
    const headerObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    sectionHeaders.forEach(header => {
        header.style.opacity = '0';
        header.style.transform = 'translateY(30px)';
        header.style.transition = 'all 0.8s ease-out';
        headerObserver.observe(header);
    });
    
    // ========================================
    // NUMBER COUNTER ANIMATION
    // ========================================
    const statNumbers = document.querySelectorAll('.stat-number, .legacy-number');
    
    const counterObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const text = target.textContent;
                const num = parseInt(text);
                
                if (!isNaN(num)) {
                    let current = 0;
                    const increment = Math.ceil(num / 50);
                    const duration = 2000;
                    const stepTime = duration / (num / increment);
                    
                    const counter = setInterval(() => {
                        current += increment;
                        if (current >= num) {
                            target.textContent = text;
                            clearInterval(counter);
                        } else {
                            target.textContent = current + (text.includes('+') ? '+' : '');
                        }
                    }, stepTime);
                }
                
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(num => {
        counterObserver.observe(num);
    });
    
    // ========================================
    // KEYBOARD NAVIGATION FOR QUOTES
    // ========================================
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            prevQuote();
            resetQuoteInterval();
        } else if (e.key === 'ArrowRight') {
            nextQuote();
            resetQuoteInterval();
        }
    });
    
    // ========================================
    // TOUCH SWIPE FOR QUOTES (MOBILE)
    // ========================================
    let touchStartX = 0;
    let touchEndX = 0;
    const quotesSlider = document.querySelector('.quotes-slider');
    
    quotesSlider.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    quotesSlider.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextQuote();
            } else {
                prevQuote();
            }
            resetQuoteInterval();
        }
    }
    
    // ========================================
    // MAGNETIC BUTTON EFFECT
    // ========================================
    const heroBtn = document.querySelector('.hero-btn');
    
    if (heroBtn && window.matchMedia('(pointer: fine)').matches) {
        heroBtn.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            this.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
        });
        
        heroBtn.addEventListener('mouseleave', function() {
            this.style.transform = 'translate(0, 0)';
        });
    }
    
    // ========================================
    // GLITTER EFFECT FOR GOLD ELEMENTS
    // ========================================
    function createGlitter() {
        const goldElements = document.querySelectorAll('.section-number, .divider-icon');
        
        goldElements.forEach(el => {
            if (Math.random() > 0.7) {
                el.style.textShadow = `0 0 ${10 + Math.random() * 20}px rgba(212, 175, 55, ${0.5 + Math.random() * 0.5})`;
            }
        });
    }
    
    setInterval(createGlitter, 1000);
    
    // ========================================
    // PRELOADER
    // ========================================
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Trigger hero animation
        setTimeout(() => {
            document.querySelector('.hero-content').style.opacity = '1';
            document.querySelector('.hero-content').style.transform = 'translateY(0)';
        }, 100);
    });
    
    // ========================================
    // ACTIVITY CARDS ANIMATION
    // ========================================
    const activityCards = document.querySelectorAll('.activity-card');
    
    const activityObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 150);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    activityCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px)';
        card.style.transition = 'all 0.8s ease-out';
        activityObserver.observe(card);
    });
    
    // ========================================
    // WORD CLOUD ANIMATION
    // ========================================
    const wordCloudWords = document.querySelectorAll('.word');
    
    const wordObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'scale(1)';
                }, index * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    wordCloudWords.forEach(word => {
        word.style.opacity = '0';
        word.style.transform = 'scale(0.5)';
        word.style.transition = 'all 0.5s ease-out';
        wordObserver.observe(word);
    });
    
    // ========================================
    // DEBATE TEAMS ANIMATION
    // ========================================
    const debateTeams = document.querySelectorAll('.debate-team');
    
    const debateObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 200);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    debateTeams.forEach((team, index) => {
        team.style.opacity = '0';
        team.style.transition = 'all 0.6s ease-out';
        
        if (index === 0) {
            team.style.transform = 'translateX(-30px)';
        } else if (index === 2) {
            team.style.transform = 'translateX(30px)';
        } else {
            team.style.transform = 'translateY(30px)';
        }
        
        debateObserver.observe(team);
    });
    
    // ========================================
    // SCENARIO CARDS ANIMATION
    // ========================================
    const scenarioCards = document.querySelectorAll('.scenario-card');
    
    const scenarioObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) rotate(0deg)';
                }, index * 150);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    scenarioCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) rotate(' + (index % 2 === 0 ? '-3deg' : '3deg') + ')';
        card.style.transition = 'all 0.6s ease-out';
        scenarioObserver.observe(card);
    });
    
    // ========================================
    // LETTER TYPES ANIMATION
    // ========================================
    const letterTypes = document.querySelectorAll('.letter-type');
    
    const letterObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'scale(1)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    letterTypes.forEach(type => {
        type.style.opacity = '0';
        type.style.transform = 'scale(0.8)';
        type.style.transition = 'all 0.5s ease-out';
        letterObserver.observe(type);
    });
    
    // ========================================
    // HINTS GRID ANIMATION
    // ========================================
    const hintItems = document.querySelectorAll('.hint-item');
    
    const hintObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    hintItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.5s ease-out';
        hintObserver.observe(item);
    });
    
    // ========================================
    // TEACHER FINAL WORD ANIMATION
    // ========================================
    const teacherFinalWord = document.querySelector('.teacher-final-word');
    
    if (teacherFinalWord) {
        const finalWordObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'scale(1)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        teacherFinalWord.style.opacity = '0';
        teacherFinalWord.style.transform = 'scale(0.95)';
        teacherFinalWord.style.transition = 'all 1s ease-out';
        finalWordObserver.observe(teacherFinalWord);
    }
    
    // ========================================
    // FINAL TASK CARD ANIMATION
    // ========================================
    const finalTaskCard = document.querySelector('.final-task-card');
    
    if (finalTaskCard) {
        const taskCardObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        finalTaskCard.style.opacity = '0';
        finalTaskCard.style.transform = 'translateY(50px)';
        finalTaskCard.style.transition = 'all 0.8s ease-out';
        taskCardObserver.observe(finalTaskCard);
    }
    
    // ========================================
    // VIDEO SECTION ANIMATION
    // ========================================
    const videoContainer = document.querySelector('.video-container');
    
    if (videoContainer) {
        const videoObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        videoContainer.style.opacity = '0';
        videoContainer.style.transform = 'translateY(40px) scale(0.98)';
        videoContainer.style.transition = 'all 0.8s ease-out';
        videoObserver.observe(videoContainer);
    }
    
    // ========================================
    // CONSOLE EASTER EGG
    // ========================================
    console.log('%c🌹 Ромео и Джульетта 🌹', 'font-size: 24px; font-weight: bold; color: #D4AF37;');
    console.log('%c«Вся жизнь — игра, а люди в ней актёры»', 'font-size: 14px; font-style: italic; color: #8B1538;');
    console.log('%c— Уильям Шекспир', 'font-size: 12px; color: #666;');
    console.log('%c📚 Открытый урок готов!', 'font-size: 16px; font-weight: bold; color: #8B1538;');
});
