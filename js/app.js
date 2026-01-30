import AudioManager from './audioManager.js';
import Scratch from './scratch.js';

const App = (function () {
    const DOM = {
        container: '#container',
        progress: '#progress',
        cards: '.card',
        timerBox: '#timer'
    };

    const SELECTORS = {
        startDateISO: '2017-06-12T00:00:00'
    };

    let audioManager;

    function init() {
        document.documentElement.lang = 'pt-br';
        audioManager = new AudioManager();
        Scratch.init();
        bindUI();
        updateTimer();
        setInterval(updateTimer, 1000);
    }

    function bindUI() {
        const container = document.querySelector(DOM.container);
        const progress = document.querySelector(DOM.progress);
        const cards = document.querySelectorAll(DOM.cards);

        if (container) {
            container.addEventListener('scroll', () => {
                const scrollLeft = container.scrollLeft;
                const width = container.offsetWidth || window.innerWidth;
                const currentCard = Math.round(scrollLeft / width) + 1;
                const progressValue = (currentCard / cards.length) * 100;
                progress.style.width = progressValue + '%';
            }, { passive: true });
        }

        cards.forEach((card, idx) => {
            if (card.classList.contains('scratch-section')) return;
            card.addEventListener('click', () => card.classList.toggle('hide-ui'));
        });
    }

    function updateTimer() {
        const timerBox = document.querySelector(DOM.timerBox);
        if (!timerBox) return;
        const startDate = new Date(SELECTORS.startDateISO);
        const now = new Date();
        const diff = Math.max(0, now - startDate);

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        timerBox.innerHTML = `<span>${days}</span> Dias <br><span>${hours}</span> Horas <br><span>${minutes}</span> Minutos <br><span>${seconds}</span> Segundos`;
    }

    return { init };
})();

window.addEventListener('DOMContentLoaded', () => App.init());
