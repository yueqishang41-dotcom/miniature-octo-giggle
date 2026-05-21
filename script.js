// Room data with items
const roomData = {
    kitchen: {
        name: "Kitchen",
        emoji: "🍳",
        items: [
            { name: "Refrigerator", emoji: "🧊", pronunciation: "/rɪˈfrɪdʒəreɪtər/" },
            { name: "Microwave", emoji: "📦", pronunciation: "/ˈmaɪkrəweɪv/" },
            { name: "Stove", emoji: "🍳", pronunciation: "/stoʊv/" },
            { name: "Oven", emoji: "🔥", pronunciation: "/ˈʌvən/" },
            { name: "Sink", emoji: "🚰", pronunciation: "/sɪŋk/" },
            { name: "Dishwasher", emoji: "🍽️", pronunciation: "/ˈdɪʃwɒʃər/" },
            { name: "Toaster", emoji: "🍞", pronunciation: "/ˈtoʊstər/" },
            { name: "Blender", emoji: "🥤", pronunciation: "/ˈblendər/" },
            { name: "Kettle", emoji: "☕", pronunciation: "/ˈketl/" },
            { name: "Cabinet", emoji: "🗄️", pronunciation: "/ˈkæbɪnɪt/" },
            { name: "Cutting Board", emoji: "🔪", pronunciation: "/ˈkʌtɪŋ bɔːrd/" },
            { name: "Pot", emoji: "🥘", pronunciation: "/pɒt/" }
        ]
    },
    "drawing-room": {
        name: "Drawing Room",
        emoji: "🛋️",
        items: [
            { name: "Sofa", emoji: "🛋️", pronunciation: "/ˈsoʊfə/" },
            { name: "Coffee Table", emoji: "☕", pronunciation: "/ˈkɒfi teɪbl/" },
            { name: "Television", emoji: "📺", pronunciation: "/ˈtelɪvɪʒn/" },
            { name: "Armchair", emoji: "🪑", pronunciation: "/ˈɑːrmtʃeər/" },
            { name: "Lamp", emoji: "💡", pronunciation: "/læmp/" },
            { name: "Carpet", emoji: "🟫", pronunciation: "/ˈkɑːrpɪt/" },
            { name: "Curtains", emoji: "🪟", pronunciation: "/ˈkɜːrtnz/" },
            { name: "Bookshelf", emoji: "📚", pronunciation: "/ˈbʊkʃelf/" },
            { name: "Plant", emoji: "🪴", pronunciation: "/plænt/" },
            { name: "Clock", emoji: "🕐", pronunciation: "/klɒk/" },
            { name: "Fan", emoji: "🌀", pronunciation: "/fæn/" },
            { name: "Remote Control", emoji: "📱", pronunciation: "/rɪˈmoʊt kənˈtroʊl/" }
        ]
    },
    bedroom: {
        name: "Bedroom",
        emoji: "🛏️",
        items: [
            { name: "Bed", emoji: "🛏️", pronunciation: "/bed/" },
            { name: "Wardrobe", emoji: "🚪", pronunciation: "/ˈwɔːrdroʊb/" },
            { name: "Pillow", emoji: "🛌", pronunciation: "/ˈpɪloʊ/" },
            { name: "Blanket", emoji: "🧣", pronunciation: "/ˈblæŋkɪt/" },
            { name: "Nightstand", emoji: "🪔", pronunciation: "/ˈnaɪtstænd/" },
            { name: "Dresser", emoji: "🗄️", pronunciation: "/ˈdresər/" },
            { name: "Mirror", emoji: "🪞", pronunciation: "/ˈmɪrər/" },
            { name: "Lamp", emoji: "💡", pronunciation: "/læmp/" },
            { name: "Alarm Clock", emoji: "⏰", pronunciation: "/əˈlɑːrm klɒk/" },
            { name: "Closet", emoji: "🚪", pronunciation: "/ˈklɒzɪt/" },
            { name: "Rug", emoji: "🟫", pronunciation: "/rʌg/" },
            { name: "Window", emoji: "🪟", pronunciation: "/ˈwɪndoʊ/" }
        ]
    }
};

// DOM Elements
const homePage = document.getElementById('home-page');
const roomPage = document.getElementById('room-page');
const roomsContainer = document.querySelector('.rooms-container');
const roomCards = document.querySelectorAll('.room-card');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const indicators = document.querySelectorAll('.indicator');
const roomTabs = document.querySelectorAll('.room-tab');
const itemsGrid = document.getElementById('items-grid');
const roomTitle = document.getElementById('room-title');
const backBtn = document.getElementById('back-btn');

let currentSliderIndex = 0;
let currentRoomKey = null;
const totalRooms = roomCards.length;

// ============================================
// HOME PAGE - SLIDER FUNCTIONS
// ============================================

function initSlider() {
    updateSlider();
    setupTouchSwipe();
}

function updateSlider() {
    roomCards.forEach((card, index) => {
        card.classList.toggle('active', index === currentSliderIndex);
    });

    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentSliderIndex);
    });

    const cardWidth = roomCards[0].offsetWidth + 20;
    roomsContainer.scrollTo({
        left: currentSliderIndex * cardWidth,
        behavior: 'smooth'
    });
}

function nextRoom() {
    currentSliderIndex = (currentSliderIndex + 1) % totalRooms;
    updateSlider();
}

function prevRoom() {
    currentSliderIndex = (currentSliderIndex - 1 + totalRooms) % totalRooms;
    updateSlider();
}

function goToRoom(index) {
    currentSliderIndex = index;
    updateSlider();
}

function setupTouchSwipe() {
    let touchStartX = 0;
    let touchEndX = 0;

    roomsContainer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    roomsContainer.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextRoom();
            } else {
                prevRoom();
            }
        }
    }
}

// ============================================
// ROOM PAGE - ITEMS DISPLAY
// ============================================

function showRoomPage(roomKey) {
    const room = roomData[roomKey];
    if (!room) return;

    currentRoomKey = roomKey;

    // Update room page attributes
    roomPage.setAttribute('data-current-room', roomKey);

    // Update title
    roomTitle.textContent = `${room.emoji} ${room.name} Items`;

    // Update active tab
    roomTabs.forEach(tab => {
        tab.classList.toggle('active', tab.dataset.room === roomKey);
    });

    // Render items
    renderItems(roomKey);

    // Switch pages
    homePage.classList.add('hidden');
    roomPage.classList.add('active');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderItems(roomKey) {
    const room = roomData[roomKey];
    if (!room) return;

    itemsGrid.innerHTML = '';

    room.items.forEach(item => {
        const itemCard = document.createElement('div');
        itemCard.className = 'item-card';
        itemCard.innerHTML = `
            <div class="item-image">${item.emoji}</div>
            <h3>${item.name}</h3>
            <p class="pronunciation">${item.pronunciation}</p>
        `;

        itemCard.addEventListener('click', () => {
            speakWord(item.name);
            itemCard.style.transform = 'scale(0.95)';
            setTimeout(() => {
                itemCard.style.transform = '';
            }, 150);
        });

        itemsGrid.appendChild(itemCard);
    });
}

function speakWord(word) {
    if ('speechSynthesis' in window) {
        speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(word);
        utterance.lang = 'en-US';
        utterance.rate = 0.8;
        speechSynthesis.speak(utterance);
    }
}

function showHomePage() {
    homePage.classList.remove('hidden');
    roomPage.classList.remove('active');
    currentRoomKey = null;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// EVENT LISTENERS
// ============================================

// Slider buttons
prevBtn.addEventListener('click', prevRoom);
nextBtn.addEventListener('click', nextRoom);

// Slider indicators
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => goToRoom(index));
});

// Room cards (home page)
roomCards.forEach((card) => {
    card.addEventListener('click', () => {
        const roomKey = card.dataset.room;
        showRoomPage(roomKey);
    });
});

// Room tabs (room page)
roomTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        const roomKey = tab.dataset.room;
        showRoomPage(roomKey);
    });
});

// Back button
backBtn.addEventListener('click', showHomePage);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (roomPage.classList.contains('active')) {
        // In room page
        if (e.key === 'Escape' || e.key === 'Backspace') {
            showHomePage();
        }
    } else {
        // In home page
        if (e.key === 'ArrowLeft') {
            prevRoom();
        } else if (e.key === 'ArrowRight') {
            nextRoom();
        } else if (e.key === 'Enter') {
            const currentRoom = roomCards[currentSliderIndex];
            const roomKey = currentRoom.dataset.room;
            showRoomPage(roomKey);
        }
    }
});

// Handle scroll for updating slider index on mobile
roomsContainer.addEventListener('scroll', () => {
    const cardWidth = roomCards[0].offsetWidth + 20;
    const scrollPosition = roomsContainer.scrollLeft;
    const newIndex = Math.round(scrollPosition / cardWidth);

    if (newIndex !== currentSliderIndex && newIndex >= 0 && newIndex < totalRooms) {
        currentSliderIndex = newIndex;
        updateSlider();
    }
});

// Initialize on load
document.addEventListener('DOMContentLoaded', initSlider);