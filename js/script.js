// ===============================================
// 1. HERO KARUSEL (BANNER SLIDESHOW) LOGIKASI
// ===============================================

const heroTrack = document.querySelector('.carousel-track');
const slides = Array.from(heroTrack.children);
const nextButton = document.querySelector('.carousel-next');
const prevButton = document.querySelector('.carousel-prev');
const dotsNav = document.querySelector('.carousel-indicators');
const dots = Array.from(dotsNav.children);

// Slayd kengligini aniqlash funksiyasi
const getSlideWidth = () => slides[0].getBoundingClientRect().width;
let slideWidth = getSlideWidth();

// Slaydlarni gorizontal joylashtirish
const setSlidePosition = (slide, index) => {
    slide.style.left = slideWidth * index + 'px';
};
slides.forEach(setSlidePosition);

// Nuqtalarni yangilash funksiyasi
const updateDots = (currentDot, targetDot) => {
    currentDot.classList.remove('active');
    targetDot.classList.add('active');
};

// Slaydni siljitish funksiyasi
const moveToSlide = (track, currentSlide, targetSlide) => {
    const amountToMove = targetSlide.style.left;
    track.style.transform = 'translateX(-' + amountToMove + ')';
    
    currentSlide.classList.remove('active');
    targetSlide.classList.add('active');
};

// ===============================================
// 1.1. Avtomatik Karusel Funksiyasi (Har 2 sekundda)
// ===============================================

const autoMoveHero = () => {
    const currentSlide = heroTrack.querySelector('.carousel-slide.active');
    const currentDot = dotsNav.querySelector('.dot.active');
    
    // Keyingi slayd/nuqtani aniqlash (Loop)
    let nextSlide = currentSlide.nextElementSibling || slides[0]; 
    let nextDot = currentDot.nextElementSibling || dots[0]; 
    
    moveToSlide(heroTrack, currentSlide, nextSlide);
    updateDots(currentDot, nextDot);
};

// Intervalni 2500 ms (2.5 sekund) qilib belgilaymiz
let heroInterval = setInterval(autoMoveHero, 2500);

// Foydalanuvchi navigatsiya qilganda intervalni to'xtatib, qayta boshlash funksiyasi
const pauseAndRestartHeroInterval = () => {
    clearInterval(heroInterval);
    heroInterval = setInterval(autoMoveHero, 2500);
};

// ===============================================
// 1.2. Hodisalar (Tugmalar va Nuqtalar)
// ===============================================

// Oldinga (Next) tugmasi
nextButton.addEventListener('click', e => {
    // To'g'ridan-to'g'ri autoMoveHero funksiyasidan foydalanamiz
    autoMoveHero();
    pauseAndRestartHeroInterval();
});

// Orqaga (Previous) tugmasi
prevButton.addEventListener('click', e => {
    const currentSlide = heroTrack.querySelector('.carousel-slide.active');
    let prevSlide = currentSlide.previousElementSibling || slides[slides.length - 1]; // Loop
    
    const currentDot = dotsNav.querySelector('.dot.active');
    let prevDot = currentDot.previousElementSibling || dots[dots.length - 1]; // Loop

    moveToSlide(heroTrack, currentSlide, prevSlide);
    updateDots(currentDot, prevDot);
    pauseAndRestartHeroInterval();
});

// Nuqtalar (Dots)
dotsNav.addEventListener('click', e => {
    const targetDot = e.target.closest('span');
    if (!targetDot) return;

    const currentSlide = heroTrack.querySelector('.carousel-slide.active');
    const currentDot = dotsNav.querySelector('.dot.active');
    const targetIndex = dots.findIndex(dot => dot === targetDot);
    const targetSlide = slides[targetIndex];

    moveToSlide(heroTrack, currentSlide, targetSlide);
    updateDots(currentDot, targetDot);
    pauseAndRestartHeroInterval();
});

// ===============================================
// 1.3. O'lcham o'zgarganda qayta hisoblash (Responsive)
// ===============================================

window.addEventListener('resize', () => {
    slideWidth = getSlideWidth(); 
    slides.forEach(setSlidePosition); 
    
    const currentSlide = heroTrack.querySelector('.carousel-slide.active');
    if (currentSlide) {
        const amountToMove = currentSlide.style.left;
        heroTrack.style.transform = 'translateX(-' + amountToMove + ')';
    }
    // Avtomatik almashishni qayta boshlash
    pauseAndRestartHeroInterval();
});


// ===============================================
// 2. NEWS KARUSEL (YANGILIKLAR SLIDESHOW) LOGIKASI
// ===============================================

const newsTrack = document.querySelector('.news-track');
const newsNextBtn = document.querySelector('.news-next');
const newsPrevBtn = document.querySelector('.news-prev');
const newsCards = Array.from(newsTrack.children);
const cardsPerView = 4; // Ekranda ko'rinadigan kartalar soni
let currentNewsScroll = 0;

// Kartochka kengligini aniqlash funksiyasi (CSS dagi gapni hisobga oladi)
const getCardWidth = () => {
    const card = newsCards[0];
    const cardRect = card.getBoundingClientRect();
    const trackStyle = window.getComputedStyle(newsTrack);
    const gap = parseFloat(trackStyle.gap);
    
    return cardRect.width + gap;
};

// ===============================================
// 2.1. Avtomatik Karusel Funksiyasi (Har 3 sekundda)
// ===============================================

const autoMoveNews = () => {
    const newsCardWidth = getCardWidth();
    const scrollAmount = newsCardWidth * cardsPerView;
    
    // Maksimal siljitish miqdorini hisoblash
    const maxScroll = (newsCards.length - cardsPerView) * newsCardWidth;
    
    if (currentNewsScroll < maxScroll) {
        currentNewsScroll += scrollAmount;
        if (currentNewsScroll > maxScroll) {
            currentNewsScroll = maxScroll;
        }
    } else {
        // Agar oxiriga yetgan bo'lsa, boshiga qaytaramiz (Loop)
        currentNewsScroll = 0; 
    }

    newsTrack.style.transform = `translateX(-${currentNewsScroll}px)`;
};

// Intervalni 3000 ms (3 sekund) qilib belgilaymiz
let newsInterval = setInterval(autoMoveNews, 3000); 

const pauseAndRestartNewsInterval = () => {
    clearInterval(newsInterval);
    newsInterval = setInterval(autoMoveNews, 3000);
};

// ===============================================
// 2.2. Hodisalar (Tugmalar)
// ===============================================

// Oldinga siljitish
newsNextBtn.addEventListener('click', () => {
    // To'g'ridan-to'g'ri autoMoveNews funksiyasidan foydalanamiz
    autoMoveNews(); 
    pauseAndRestartNewsInterval();
});

// Orqaga siljitish
newsPrevBtn.addEventListener('click', () => {
    const newsCardWidth = getCardWidth();
    const scrollAmount = newsCardWidth * cardsPerView;
    
    if (currentNewsScroll > 0) {
        currentNewsScroll -= scrollAmount;
        if (currentNewsScroll < 0) {
            currentNewsScroll = 0;
        }
    }
    // Agar boshida bo'lsa, oxiriga o'tish (Loop qoidalari bu yerda o'chirilgan)
    // Agar loop qo'shmoqchi bo'lsangiz, yuqoridagi newsNextBtn mantiqiga o'xshatish kerak
    
    newsTrack.style.transform = `translateX(-${currentNewsScroll}px)`;
    pauseAndRestartNewsInterval();
});


// News Karusel o'lcham o'zgarganda qayta hisoblash
window.addEventListener('resize', () => {
    currentNewsScroll = 0;
    newsTrack.style.transform = `translateX(0px)`;
    pauseAndRestartNewsInterval(); // Avtomatik almashishni qayta boshlash
});

// ===================================
// 3. MURODBANK Jamg'arma Kalkulyatori Mantiqi
// ===================================

const ANNUAL_RATE = 0.23; // Yillik foiz stavkasi (23%)

const summaInput = document.getElementById('summa-input');
const muddatSelect = document.getElementById('muddat-select');
const totalSavingsEl = document.getElementById('total-savings');     
const monthlyInterestEl = document.getElementById('monthly-interest'); 

const formatMoney = (amount) => {
    if (amount < 0) {
        amount = 0;
    }
    return new Intl.NumberFormat('uz-UZ', { 
        style: 'currency', 
        currency: 'UZS', 
        maximumFractionDigits: 0 
    }).format(amount);
};

const calculateSavings = () => {
    const principal = parseFloat(summaInput.value); 
    const months = parseInt(muddatSelect.value); 
    
    if (isNaN(principal) || principal < 500000 || isNaN(months) || months <= 0) {
        totalSavingsEl.textContent = formatMoney(0);
        monthlyInterestEl.textContent = formatMoney(0);
        return;
    }

    // Foiz daromadini hisoblash: Asosiy summa * Yillik stavka * (Oy / 12)
    const totalInterest = principal * ANNUAL_RATE * (months / 12);
    
    // O'rtacha oylik foiz miqdori
    const averageMonthlyInterest = totalInterest / months;

    // Natijalarni HTMLga yozish
    totalSavingsEl.textContent = formatMoney(totalInterest); 
    monthlyInterestEl.textContent = formatMoney(averageMonthlyInterest);
};

// Hodisalarni ulash
summaInput.addEventListener('input', calculateSavings);
muddatSelect.addEventListener('change', calculateSavings);

// Sahifa yuklanganda birinchi marta hisoblash
document.addEventListener('DOMContentLoaded', calculateSavings);
