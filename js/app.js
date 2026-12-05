class AmbientBackground {
    constructor() {
        this.container = document.getElementById("floatingMotifs");
        this.symbols = ["✦", "✧", "♡", "⋆", "˚", "✿", "·"];
        this.populate(26);
    }

    populate(count) {
        if (!this.container) return;
        const fragment = document.createDocumentFragment();

        for (let i = 0; i < count; i++) {
            const el = document.createElement("span");
            el.className = "motif";
            el.textContent = this.symbols[i % this.symbols.length];
            el.style.left = `${(i * 3.9 + Math.random() * 4) % 98}%`;
            el.style.top = `${Math.random() * 96}%`;
            el.style.fontSize = `${11 + Math.random() * 14}px`;
            el.style.setProperty("--dur", `${9 + Math.random() * 11}s`);
            el.style.setProperty("--delay", `${-Math.random() * 10}s`);
            el.style.setProperty("--tx", `${(Math.random() - 0.5) * 36}px`);
            el.style.setProperty("--ty", `${-16 - Math.random() * 28}px`);
            fragment.appendChild(el);
        }

        this.container.appendChild(fragment);
    }
}

class PageNavigator {
    constructor() {
        this.pages = [...document.querySelectorAll(".page")];
        this.progress = document.getElementById("progress");
        this.currentPage = 0;
        this.isTransitioning = false;
        this.updateProgress(0);
    }

    updateProgress(index) {
        this.progress.style.width =
            `${((index + 1) / this.pages.length) * 100}%`;
    }

    show(index) {
        const targetIndex = Math.max(0, Math.min(this.pages.length - 1, Number(index)));
        if (targetIndex === this.currentPage || this.isTransitioning) return;

        const currentEl = this.pages[this.currentPage];
        const nextEl = this.pages[targetIndex];
        this.isTransitioning = true;

        currentEl.classList.add("leaving");
        this.updateProgress(targetIndex);

        window.setTimeout(() => {
            currentEl.classList.remove("active", "leaving");
            nextEl.classList.add("active");
            this.currentPage = targetIndex;
            this.isTransitioning = false;

            window.scrollTo({ top: 0, behavior: "smooth" });
            this.onPageChange?.(this.currentPage);
        }, 290);
    }
}

class MusicPlayer {
    constructor() {
        this.audio = document.getElementById("song");
        this.pill = document.getElementById("musicToggle");
        this.label = document.getElementById("musicText");
        this.userPaused = true;

        this.audio.volume = 1.0;
        this.audio.muted = false;

        this.audio.addEventListener("play", () => this.updateState(true));
        this.audio.addEventListener("playing", () => this.updateState(true));
        this.audio.addEventListener("pause", () => this.updateState(false));
    }

    updateState(isPlaying) {
        const active = isPlaying && !this.audio.muted;
        this.label.textContent = active ? "musik menyala" : "putar lagu";
        this.pill.classList.toggle("playing", active);
    }

    async play(isAuto = false) {
        if (!isAuto) this.userPaused = false;
        this.audio.muted = false;
        try {
            await this.audio.play();
            this.updateState(true);
        } catch {
            this.updateState(false);
        }
    }

    pause(isTemporary = false) {
        if (!isTemporary) this.userPaused = true;
        this.audio.pause();
        this.updateState(false);
    }

    toggle() {
        return this.audio.paused ? this.play(false) : this.pause(false);
    }
}

class CandleController {
    constructor(celebration) {
        this.celebration = celebration;
        this.isBlown = false;
        this.fan = document.getElementById("fan");
        this.windLines = document.getElementById("windLines");
        this.flame = document.getElementById("flame");
        this.smoke = document.getElementById("smoke");
        this.fanButton = document.getElementById("fanButton");
        this.fanLabel = document.getElementById("fanLabel");
        this.wish = document.getElementById("wish");
        this.wishSub = document.getElementById("wishSub");
        this.nextButton = document.getElementById("cakeNext");
    }

    blow() {
        if (this.isBlown) return;
        this.isBlown = true;

        this.fan.classList.add("on");
        this.windLines.classList.add("active");
        this.fanButton.textContent = "kipas berputar ♡";
        this.fanLabel.textContent = "angin lembut bertiup...";
        this.flame.classList.add("wavering");

        window.setTimeout(() => {
            this.flame.classList.remove("wavering");
            this.flame.classList.add("dying");
            this.fanLabel.textContent = "fuuuh... lilinnya padam";
        }, 1150);

        window.setTimeout(() => this.finishBlowing(), 1800);
    }

    finishBlowing() {
        this.flame.classList.add("off");
        this.windLines.classList.remove("active");
        this.smoke.classList.add("rise");
        this.fanButton.textContent = "berhasil! ♡";
        this.fanLabel.textContent = "lihat asap kecilnya ☁";
        this.wish.classList.add("show");
        this.wishSub.classList.add("show");

        this.nextButton.disabled = false;
        this.celebration.confetti(34);
    }
}

class MemoryGallery {
    constructor() {
        this.modal = document.getElementById("memoryModal");
        this.img = document.getElementById("memoryImg");
        this.title = document.getElementById("memoryTitle");
        this.story = document.getElementById("memoryStory");

        this.memories = [
            {
                src: "assets/memory-1.jpeg",
                title: "Silly little us 🎃",
                story: "Photobooth dengan topi cowboy, rasanya foto ini punya energi paling menggemaskan. Aku suka momen ketika kita bisa jadi diri sendiri, ketawa, dan nggak perlu jaim. Semoga kita selalu punya ruang untuk momen sesederhana ini."
            },
            {
                src: "assets/memory-2.jpeg",
                title: "A lovely day 🤍",
                story: "Hari yang punya suasana sendiri. Di tengah ramainya orang saat itu di acara sekolah, ada satu hal sederhana yang kusyukuri, yaitu kita bisa mengabadikan momen bersama. Semoga kebaikan dan ketenangan hari itu ikut tinggal lama di ingatanmu."
            },
            {
                src: "assets/memory-3.jpeg",
                title: "Close to you 🌿",
                story: "Nggak harus selalu pergi jauh atau melakukan hal besar untuk punya kenangan yang menyenangkan. Kadang cukup duduk berdekatan, saling menemani, lalu menyimpan satu foto untuk dikenang lagi nanti, rasanya sudah cukup untuk mengobati rindu."
            }
        ];
    }

    open(index) {
        const memory = this.memories[Number(index)];
        if (!memory) return;

        this.img.src = memory.src;
        this.title.textContent = memory.title;
        this.story.textContent = memory.story;
        this.modal.classList.add("open");
        this.modal.setAttribute("aria-hidden", "false");
    }

    close() {
        this.modal.classList.remove("open");
        this.modal.setAttribute("aria-hidden", "true");
    }

    handleBackdropClick(event) {
        if (event.target === this.modal) this.close();
    }
}

class ReplyManager {
    constructor() {
        this.input = document.getElementById("reply");
        this.note = document.getElementById("savedNote");
        this.storageKey = "birthdayReply";
        this.whatsappNumber = "6285321485743";
        this.restore();
    }

    restore() {
        try {
            this.input.value = localStorage.getItem(this.storageKey) || "";
        } catch {
            this.input.value = "";
        }
    }

    save() {
        try {
            localStorage.setItem(this.storageKey, this.input.value);
            this.note.textContent = "Tersimpan di browser ini ♡ Kamu bisa kembali dan membacanya.";
        } catch {
            this.note.textContent = "Pesanmu tertulis di kolom ini. Jangan tutup halaman sebelum menyalinnya, ya.";
        }
    }

    clear() {
        this.input.value = "";
        try {
            localStorage.removeItem(this.storageKey);
        } catch {
            // Penyimpanan lokal mungkin dinonaktifkan oleh browser.
        }
        this.note.textContent = "Kolom sudah dikosongkan.";
    }

    sendToWhatsApp() {
        const message = this.input.value.trim();

        if (!message) {
            this.note.textContent = "Tulis pesanmu dulu sebelum mengirim, ya ♡";
            this.input.focus();
            return;
        }

        const text = `Hai! Ini pesan dariku setelah membuka kejutan ulang tahunmu ♡\n\n${message}`;
        const url = `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(text)}`;

        window.open(url, "_blank", "noopener,noreferrer");
        this.note.textContent =
            "WhatsApp terbuka dengan pesanmu. Tekan tombol Kirim di WhatsApp untuk mengirimnya ♡";
    }
}

class ClosingVideoController {
    constructor(musicPlayer) {
        this.video = document.getElementById("closingVideo");
        this.musicPlayer = musicPlayer;
        if (!this.video) return;

        // Pause background music automatically while the closing video plays
        this.video.addEventListener("play", () => {
            if (!this.musicPlayer.audio.paused) {
                this.wasMusicPlaying = true;
                this.musicPlayer.pause(true);
            }
        });

        // Resume background music when video ends if it was playing before
        this.video.addEventListener("ended", () => {
            if (this.wasMusicPlaying && !this.musicPlayer.userPaused) {
                this.musicPlayer.play(true);
            }
        });
    }

    enterFinale() {
        if (!this.video) return;
        this.video.currentTime = 0;
        this.video.play().catch(() => {
            // Controls are visible if browser requires manual tap to play video
        });
    }

    leaveFinale() {
        if (!this.video) return;
        this.video.pause();
    }
}

class Celebration {
    constructor() {
        this.colors = ["#6da6de", "#9f94d9", "#d68fb3", "#dfc077", "#ffffff"];
    }

    confetti(count = 35) {
        for (let i = 0; i < count; i++) {
            const piece = document.createElement("i");
            piece.className = "confetti";
            piece.style.left = `${Math.random() * 100}vw`;
            piece.style.background = this.colors[i % this.colors.length];
            piece.style.animationDelay = `${Math.random() * 0.7}s`;
            piece.style.setProperty("--fall-dur", `${3.1 + Math.random() * 1.4}s`);
            piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 90}px`);
            document.body.appendChild(piece);
            window.setTimeout(() => piece.remove(), 4800);
        }
    }

    celebrateAgain() {
        this.confetti(85);
        const button = document.querySelector(".final-panel [data-action='celebrate']");
        if (!button) return;

        button.textContent = "♡ semoga harimu selalu indah ♡";
        window.setTimeout(() => {
            button.textContent = "rayakan sekali lagi! 🎉";
        }, 2600);
    }
}

class WelcomeGate {
    constructor(musicPlayer) {
        this.gate = document.getElementById("welcomeGate");
        this.music = musicPlayer;
    }

    open() {
        this.music.play(false);
        if (this.gate) {
            this.gate.classList.add("hidden");
            this.gate.setAttribute("aria-hidden", "true");
        }
    }
}

class BirthdayApp {
    constructor() {
        this.ambient = new AmbientBackground();
        this.celebration = new Celebration();
        this.navigation = new PageNavigator();
        this.music = new MusicPlayer();
        this.welcomeGate = new WelcomeGate(this.music);
        this.candle = new CandleController(this.celebration);
        this.gallery = new MemoryGallery();
        this.reply = new ReplyManager();
        this.closingVideo = new ClosingVideoController(this.music);

        this.navigation.onPageChange = (pageIndex) => {
            if (pageIndex === this.navigation.pages.length - 1) {
                this.celebration.confetti(50);
                this.closingVideo.enterFinale();
            } else {
                this.closingVideo.leaveFinale();
            }
        };

        this.bindEvents();
    }

    bindEvents() {
        document.addEventListener("click", (event) => {
            const actionElement = event.target.closest("[data-action]");

            if (actionElement) {
                this.handleAction(actionElement);
            }

            if (event.target === this.gallery.modal) {
                this.gallery.handleBackdropClick(event);
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                this.gallery.close();
            }
            if ((event.key === "Enter" || event.key === " ") && event.target.matches(".memory-card")) {
                event.preventDefault();
                this.gallery.open(event.target.dataset.memory);
            }
        });
    }

    handleAction(element) {
        const action = element.dataset.action;

        switch (action) {
            case "unlock-surprise":
                this.welcomeGate.open();
                break;
            case "start-surprise":
                this.music.play(false);
                this.navigation.show(1);
                break;
            case "go":
                this.navigation.show(element.dataset.target);
                break;
            case "toggle-music":
                this.music.toggle();
                break;
            case "blow-candle":
                this.candle.blow();
                break;
            case "show-memory":
                this.gallery.open(element.dataset.memory);
                break;
            case "close-memory":
                this.gallery.close();
                break;
            case "save-reply":
                this.reply.save();
                break;
            case "clear-reply":
                this.reply.clear();
                break;
            case "send-whatsapp":
                this.reply.sendToWhatsApp();
                break;
            case "celebrate":
                this.celebration.celebrateAgain();
                break;
        }
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
        window.birthdayApp = new BirthdayApp();
    });
} else {
    window.birthdayApp = new BirthdayApp();
}
