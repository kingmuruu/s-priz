// =========================================
// OYUN MOTORU VE YARDIMCILAR
// =========================================

const gameState = {
    currentScene: null, // Şu an aktif olan sahne objesi
    keys: {},
    skipCallback: null,
};

// Tuş dinleyicileri
document.addEventListener('keydown', (e) => {
    gameState.keys[e.code] = true;
    // Space bar sayfa kaydırmasını engelle
    if (e.code === 'Space') {
        e.preventDefault();
        if (gameState.skipCallback) {
            gameState.skipCallback();
        }
    }
});
document.addEventListener('keyup', (e) => gameState.keys[e.code] = false);

// Global delay / skip helper
const delay = (ms) => {
    return new Promise((resolve) => {
        let timeoutId;
        const skip = () => {
            clearTimeout(timeoutId);
            gameState.skipCallback = null;
            resolve();
        };
        gameState.skipCallback = skip;
        timeoutId = setTimeout(skip, ms);
    });
};

// UI Yardımcısı
const UIManager = {
    setDate: function (dateText) {
        document.getElementById('date-display').innerText = dateText;
    }
};

const AudioManager = {
    audio: null,
    hasUserInteraction: false,
    pendingPlay: false,

    init: function (audioSrc) {
        if (!this.audio) {
            this.audio = new Audio(audioSrc);
            this.audio.loop = true;
            this.audio.volume = 0.5;
        }

        const unlockAudio = () => {
            this.hasUserInteraction = true;
            if (this.pendingPlay) {
                this.play();
            }
            document.removeEventListener('click', unlockAudio);
            document.removeEventListener('keydown', unlockAudio);
        };

        document.addEventListener('click', unlockAudio);
        document.addEventListener('keydown', unlockAudio);
    },

    play: function () {
        if (!this.audio) return;

        if (!this.hasUserInteraction) {
            this.pendingPlay = true;
            return;
        }

        this.pendingPlay = false;
        this.audio.play().catch(error => {
            console.log("Müzik çalma başlatılamadı (Tarayıcı engeli):", error);
        });
    }
};

// Geçiş (Transition) Yöneticisi
const TransitionManager = {
    screen: document.getElementById('transition-screen'),
    textElement: document.getElementById('transition-text'),

    fadeIn: function (text, onComplete) {
        this.textElement.innerText = text;
        this.textElement.style.opacity = 1;
        this.screen.classList.add('active');
        setTimeout(() => { if (onComplete) onComplete(); }, 1500);
    },
    fadeOut: function (onComplete) {
        this.screen.classList.remove('active');
        setTimeout(() => {
            this.textElement.innerText = "";
            if (onComplete) onComplete();
        }, 1500);
    },
    changeText: async function (newText, duration) {
        this.textElement.style.opacity = 0;
        await new Promise(resolve => setTimeout(resolve, 500));
        this.textElement.innerText = newText;
        this.textElement.style.opacity = 1;
        await new Promise(resolve => setTimeout(resolve, duration || 2000));
    }
};

// Sahne Yöneticisi (Yeni!)
const SceneManager = {
    activeScene: null,

    load: function (sceneObject) {
        // Eski sahne varsa temizle (gerekirse)
        this.activeScene = sceneObject;
        sceneObject.init(); // Yeni sahneyi başlat
    },

    // Ana oyun döngüsü tarafından sürekli çağrılır
    update: function () {
        if (this.activeScene && this.activeScene.update) {
            this.activeScene.update();
        }
    }
};

// =========================================
// SAHNELER
// =========================================

// --- SAHNE 1: TANIŞMA ---
const Scene1 = {
    init: function () {
        console.log("Sahne 1 Başladı");
        UIManager.setDate("28 Nisan 2026");

        // Elementleri al
        this.umut = document.getElementById('umut-can');
        this.deniz = document.getElementById('deniz');
        this.bg = document.getElementById('scene-area');

        // Başlangıç durumları
        this.umutLeft = 50;
        this.bgPos = 0;
        this.walkedDistance = 0;
        this.isMeeting = false;

        // Görselleri sıfırla
        this.bg.style.backgroundImage = "url('assets/images/bg_bilgisayar.jpeg')";
        this.updateVisuals();
    },

    update: function () {
        if (this.isMeeting) return; // Buluşma başladıysa update'i durdur

        // Space tuşu kontrolü
        if (gameState.keys['Space']) {
            gameState.keys['Space'] = false;
            this.startConversation();
        }
    },

    updateVisuals: function () {
        this.bg.style.backgroundPositionX = this.bgPos + "px";
    },

    startConversation: async function () {
        this.isMeeting = true;

        // 1. diyalog (solda)
        showMessage("Çay demlenmiştir koy da içelim 🫖 Kaçırdığım chatin üstüne iyi gider...", "left");
        await delay(4000);

        // 2. diyalog (sağda)
        showMessage("Hahahahaha bildirim mi gelmedi", "right");
        await delay(4000);

        // 3. diyalog (solda)
        showMessage("kahvaltı hazırlıyordum dizi açtım bilgisayardan", "left");
        await delay(4000);

        // 4. diyalog (solda)
        showMessage("arkadan chatin sesi gelir cevaplarım diye düşündüm\nduymamışım dlgmşdgkfşagl", "left");
        await delay(5000);

        // 5. diyalog (solda)
        showMessage("ama 5 dk sonra sana geçmesi gerekmiyor muydu", "left");
        await delay(4000);

        // 6. diyalog (solda)
        showMessage("3dk mıymış o", "left");
        await delay(4000);

        // 7. diyalog (sağda)
        showMessage("O duruma düşmemek için ara vermiştim bende işte hahahaha özkfzdmkzdkdfö", "right");
        await delay(5000);

        // 8. diyalog (sağda)
        showMessage("Keşke gidip rahat hazırlayıp gelseydin hoş kaçtı bişey olacağından değilde 😄", "right");
        await delay(5000);

        // 9. diyalog (sağda)
        showMessage("3 dk cevap vermeyince sohbet boşa düşüyor ya üyeyle eğer hiç cevap vermezsen direkt diğer temsilciye atıyor", "right");
        await delay(6000);

        // 10. diyalog (solda)
        showMessage("ne bileyim duyarım sandım 👀 Neyse qmste tüm chatlerim süreden eksi puan alıyor zaten bir kere de kaçırmış olalım yapacak bir şey yok aşsfmlaskdsnf", "left");
        await delay(6000);

        // 11. diyalog (solda)
        showMessage("sorgulamadın mı bu kadın nerde diyee", "left");
        await delay(4000);

        // 12. diyalog (sağda)
        showMessage("Görünce dedim aha bi uykuya dalma vakası var galibaaaa", "right");
        await delay(4000);

        hideMessage();
        this.startMeeting();
    },

    startMeeting: async function () {
        // Arka planı değiştir
        this.bg.style.backgroundImage = "url('assets/images/bg_ilkbulusma.jpeg')";
        this.bg.style.backgroundPositionX = "0px";

        await delay(50);
        hideMessage();
        TransitionManager.fadeIn("Bu süreç devam eder", async () => {
            await delay(1000);
            await TransitionManager.changeText("Ve bir ay sonrası...", 2000);

            // --> SAHNE 2'YE GEÇİŞ BURADA YAPILIYOR <--
            SceneManager.load(Scene2);

            TransitionManager.fadeOut();
        });
    },

    startTransitionbetween1to2: function () {
        TransitionManager.fadeIn("Bu süreç devam eder!", async () => {
            await TransitionManager.changeText("Ve bir ay sonrası...", 2000);

            // Sahne 3'ü yükle
            SceneManager.load(Scene2);

            TransitionManager.fadeOut();
        });
    }
};

// --- SAHNE 2: KOVALAMACA ---
const Scene2 = {
    init: async function () {
        console.log("Sahne 2 Başladı");
        UIManager.setDate("28 Mayıs 2026");

        this.bg = document.getElementById('scene-area');

        // --- AŞAMA 1: BEKLEME (Buluşma yerinde) ---
        this.phase = 'waiting'; // waiting -> chasing -> caught
        this.timer = 0;

        // Başlangıç görselleri
        this.bg.style.backgroundImage = "url('assets/images/bg_ilkbulusma.jpeg')";
        this.bg.style.backgroundPositionX = "0px";
        this.bgPos = 0;

        showMessage("Dağ gibi adamı yolun ortasında görmeden nasıl dönüp gittin ??", "right");
        await delay(5000);

        showMessage("Ne bileyim fark etmedim çok kötü bi yerde oturuyorsun sus", "left");
        await delay(5000);

        hideMessage();

        await delay(2000);

        // Diyalog bittikten sonra ilk sarılma görselini göster
        this.bg.style.backgroundImage = "url('assets/images/bg_ilksarilma.jpeg')";
        await delay(4000);

        this.bg.style.backgroundImage = "url('assets/images/bg_ilkmarket.jpeg')";
        showMessage("Heyecan dan bi kola düşürme işi oldu çaktırmadan devam 😅 ", "left")
        await delay(5000);
        showMessage("🫠 🫠", "right");
        await delay(4000)
        this.bg.style.backgroundImage = "url('assets/images/bg_ilkpark.jpeg')";
        showMessage("Hediyeni vereyim buyur bakalım umarım beğenirsin 🙂 ", "right")
        await delay(5000);
        showMessage("Yaa çok teşekkür ederimmmm bu çok güzel bişeyyy 🫠🫠", "left");
        await delay(4000)
        this.bg.style.backgroundImage = "url('assets/images/bg_ilkarabada.jpeg')";
        showMessage("Seni seviyorum...", "right")
        await delay(5000);
        showMessage("Bunu bana ilk defa söyledin ", "left");
        await delay(4000)
        showMessage("Doğru bir an olmasını bekliyordum ve şuandan daha iyi bir an olamazdı", "right")
        await delay(5000);
        SceneManager.load(Scene3);
        hideMessage();
        TransitionManager.fadeOut();

    },
};
const Scene3 = {
    init: async function () {
        console.log("Sahne 3 Başladı");
        UIManager.setDate("5 Haziran 2026");

        this.bg = document.getElementById('scene-area');

        // Arka plan sabit
        this.bg.style.backgroundImage = "url('assets/images/bg_ikinciotobus.jpeg')";
        this.bg.style.backgroundPositionX = "0px";

        await delay(4000);
        this.bg.style.backgroundImage = "url('assets/images/bg_ikinciotelgiris.jpeg')";
        await delay(3000);
        this.bg.style.backgroundImage = "url('assets/images/bg_ikinciotelde.jpeg')";

        showMessage("Aşkım sen sanki televizyon kullanma işini beceremiyorsun gibi 😂  ", "right")
        await delay(5000);
        showMessage("Susucan mı sen al sen yap o zaman 😒", "left");
        await delay(4000);
        TransitionManager.fadeIn("Araya özlem dolu günler girer!", async () => {
            SceneManager.load(Scene4);
            TransitionManager.fadeOut();
        });
    },


    update: function () { }
};

const Scene4 = {
    init: async function () {
        hideMessage();
        console.log("Sahne 4 Başladı");
        UIManager.setDate("27 Haziran");

        this.bg = document.getElementById('scene-area');
        // Hazırlık
        this.bg.style.backgroundImage = "url('assets/images/bg_ucuncuvapur.jpeg')";
        this.bg.style.backgroundPositionX = "0px";

        await delay(4000);
        showMessage("Denizin ortasındayım geliyorum", "left")
        await delay(4000);
        // 2. Sahne Hazırlığı (Bau Önü)
        this.bg.style.backgroundImage = "url('assets/images/bg_ucuncuarababekleme.jpeg')";
        this.bg.style.backgroundPositionX = "0px";
        showMessage("Tamam bekliyorum  ", "right")

        await delay(3000)
        this.bg.style.backgroundImage = "url('assets/images/bg_ucuncusarilma.jpeg')";
        showMessage("Çok özlediiiiiiiiiiiim", "right")
        await delay(2000);
        showMessage("Bende sevgilimmmmm", "left")
        await delay(3000);
        this.bg.style.backgroundImage = "url('assets/images/bg_ucuncukafe.jpeg')";
        showMessage("Limonata iç ama kötüdür muhtemelen 🤷🏻‍♂️", "right")
        await delay(2000);
        showMessage("Biz niye böyle bi yere geldik ki zaten.. Neyse söylim bakıcaz 😑", "left")
        await delay(3000);
        showMessage("Çok kötü buuuuuu. Ben bunu içmem 🤢", "left")
        await delay(2000);
        showMessage("Göz göre göre söyledin aşkım belliydi böyle olacağı ki 😂", "right")
        await delay(3000);
        showMessage("Sus", "left")
        await delay(2000);
        hideMessage();
        TransitionManager.fadeOut();
        SceneManager.load(Scene6);

        // 4. Veda Diyaloğu
    },

    update: function () { }
};
// SAHNE 6: BÜYÜK FİNAL (YIL DÖNÜMÜ)
// =========================================
const Scene6 = {
    init: function () {
        console.log("Final Sahnesi Başladı");
        AudioManager.play();

        // BURAYA ÖZEL TARİHİ YAZ:
        UIManager.setDate("30 Haziran 2026");

        this.bg = document.getElementById('scene-area');
        this.finalText = document.getElementById('final-celebration');

        // 1. Sahne Hazırlığı
        this.bg.style.backgroundImage = "url('assets/images/bg_ucuncukafe.jpeg')";
        this.bg.style.backgroundPositionX = "0px";

        const self = this;

        // 2. Mesajları sırayla göster
        setTimeout(function () {
            const messages = [
                "Bu güzel hikayenin henüz bunlar başları..  Biliyorum ki daha çok fazla şey yaşayıp ekleyeceğiz. Şuan için beraber olduğumuz anları biriktirip sakladığımız şeyler yapmadık. Bende madem öyle böyle bir yol izlemek istedim. Bu şekilde saklamak istedim. Mini bir animasyonlu oyuna da benzedi 🙂 Ne zaman istersen artık dönüp bakabilirsin. Seni çok seviyorum canımın içi umarım daha güzel yarınlarımız birlikteliğimiz geleceğimiz olacak."
            ];
            const messageDurations = [20000];

            let currentMessage = 0;
            function showNextMessage() {
                if (currentMessage < messages.length) {
                    showMessage(messages[currentMessage]);
                    currentMessage++;
                    setTimeout(showNextMessage, messageDurations[currentMessage - 1]);
                } else {
                    setTimeout(function () {
                        hideMessage();
                        self.finalText.classList.add('show');
                    }, 4000);
                }
            }

            showNextMessage();
        }, 1500);
    },

    update: function () {
        // Final sahnesi durağan.
    }
};

// =========================================
// OYUN DÖNGÜSÜ (GAME LOOP)
// =========================================
function gameLoop() {
    SceneManager.update();
    requestAnimationFrame(gameLoop);
}
function showMessage(text, position = 'center') {
    const msgBox = document.getElementById('message-box');
    const msgText = document.getElementById('message-text');
    msgBox.style.display = 'block';
    msgText.innerText = text;
    if (position === 'left') {
        msgBox.style.left = '50px';
        msgBox.style.right = 'auto';
        msgBox.style.transform = 'none';
        msgText.style.textAlign = 'left';
    } else if (position === 'right') {
        msgBox.style.left = 'auto';
        msgBox.style.right = '50px';
        msgBox.style.transform = 'none';
        msgText.style.textAlign = 'right';
    } else {
        msgBox.style.left = '50%';
        msgBox.style.right = 'auto';
        msgBox.style.transform = 'translateX(-50%)';
        msgText.style.textAlign = 'center';
    }
}
function hideMessage() {
    const msgBox = document.getElementById('message-box');
    const msgText = document.getElementById('message-text');
    msgBox.style.display = 'none';
    // Reset styles
    msgBox.style.left = '50%';
    msgBox.style.right = 'auto';
    msgBox.style.transform = 'translateX(-50%)';
    msgText.style.textAlign = 'center';
}

// Oyunu Başlat
window.onload = function () {
    AudioManager.init('assets/music.m4a');
    SceneManager.load(Scene1); // İlk sahneyle başla
    gameLoop();
};
