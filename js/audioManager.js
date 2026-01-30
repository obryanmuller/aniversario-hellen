export default class AudioManager {
    constructor(musicEl = document.getElementById('bg-music'), btnEl = document.getElementById('music-btn')) {
        if (AudioManager.instance) return AudioManager.instance;
        this.music = musicEl;
        this.btn = btnEl;
        this.isPlaying = false;
        this._bind();
        AudioManager.instance = this;
    }

    _bind() {
        if (!this.btn || !this.music) return;
        this.btn.addEventListener('click', () => this.toggle());
        this.music.addEventListener('play', () => this._updateUI(true));
        this.music.addEventListener('pause', () => this._updateUI(false));
    }

    toggle() {
        if (!this.music) return;
        if (this.isPlaying) this.music.pause();
        else this.music.play().catch(() => alert('Toque na tela para liberar o áudio!'));
    }

    _updateUI(playing) {
        if (!this.btn) return;
        this.isPlaying = !!playing;
        this.btn.classList.toggle('playing', this.isPlaying);
        this.btn.innerHTML = this.isPlaying ? '🎵' : '🔇';
        this.btn.setAttribute('aria-pressed', String(this.isPlaying));
    }
}
