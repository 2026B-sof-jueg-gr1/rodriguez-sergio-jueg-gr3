// ============================================================================
// DRUM JOURNEY - El Viaje de un Baterista
// ============================================================================
// Estetica: Cuaderno universitario / esferografo azul / Paper Mario
// Teclas: ESPACIO (Bombo), R (Hi-Hat), U (Caja)
// Motor: Phaser 3.60.0 | Audio: Web Audio API | Multiplayer: PeerJS WebRTC
// ============================================================================

const LANE_COUNT = 3;
const LANE_KEYS = ['SPACE', 'R', 'U'];
const LANE_NAMES = ['Bombo (ESPACIO)', 'Hi-Hat (R)', 'Caja (U)'];
const LANE_COLORS = [0x1a237e, 0x283593, 0x3949ab];
const LANE_HEX = ['#1a237e', '#283593', '#3949ab'];

const PAPER = 0xf5f0e1;
const PAPER_HEX = '#f5f0e1';
const INK = 0x1a3a7a;
const INK_HEX = '#1a3a7a';
const INK_LIGHT = 0x4a7fd4;
const INK_LIGHT_HEX = '#4a7fd4';
const GRID_LINE = 0xc8d8e8;
const RED_MARGIN = 0xcc3333;
const GREEN = 0x2d8a4e;
const GREEN_HEX = '#2d8a4e';
const PENCIL = 0x78909c;

const STORAGE_KEY = 'drum_journey_save_v1';
function loadSaveData() {
    const def = {
        coins: 100,
        totalScore: 0,
        currentLevel: 1,
        maxLevelReached: 1,
        storyAct: 1,
        drumColor: 0x1a237e,
        stickColor: 0x283593,
        outfitColor: 0x3949ab,
        skinColor: 0xffcc99,
        unlockedDrums: [0x1a237e, 0x283593],
        unlockedSticks: [0x283593, 0x3949ab],
        unlockedOutfits: [0x3949ab, 0x1a237e]
    };
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) return Object.assign(def, JSON.parse(saved));
    } catch (e) {}
    return def;
}
function saveUserData() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(playerData)); } catch (e) {}
}
let playerData = loadSaveData();
let customAudioData = { buffer: null, name: null };

// ----------------------------------------------------------------------------
// DATOS NARRATIVOS - MODO HISTORIA
// ----------------------------------------------------------------------------
const STORY_DATA = {
    acts: [
        {
            id: 1, title: 'El Aprendiz',
            intro: [
                { speaker: 'Narrador', text: 'Universidad Central de Musica. Primer dia de clases.' },
                { speaker: 'Junior', text: 'Llegue... con mis baquetas viejas y muchas ganas.' },
                { speaker: 'Profesor', text: 'Bienvenido. Aqui no basta con sentir el ritmo. Hay que dominarlo.' },
                { speaker: 'Narrador', text: 'Tu primera leccion: Bombo, Hi-Hat y Caja. Las tres piezas fundamentales.' },
                { speaker: 'Profesor', text: 'Presiona ESPACIO para el Bombo, R para el Hi-Hat, U para la Caja. Comencemos.' }
            ],
            outro: [
                { speaker: 'Profesor', text: 'Nada mal para ser tu primer dia. Pero esto apenas empieza.' },
                { speaker: 'Junior', text: 'Senti algo... como si las baquetas fueran parte de mis manos.' }
            ]
        },
        {
            id: 2, title: 'La Educacion',
            intro: [
                { speaker: 'Narrador', text: 'Semanas de teoria, lectura musical y ejercicios de coordinacion.' },
                { speaker: 'Profesor', text: 'Hoy vamos a trabajar con notas sostenidas. Manten la tecla presionada.' },
                { speaker: 'Junior', text: 'Las notas largas son como respirar... hay que saber cuando soltar.' }
            ],
            outro: [
                { speaker: 'Junior', text: 'Ya no solo golpeo teclas. Estoy empezando a escuchar la musica.' },
                { speaker: 'Narrador', text: 'El ritmo deja de ser mecanico. Se convierte en expresion.' }
            ]
        },
        {
            id: 3, title: 'La Primera Banda',
            intro: [
                { speaker: 'Narrador', text: 'Un cartel en la cafeteria: "Se busca baterista para banda de rock."' },
                { speaker: 'Lucia', text: 'Oye, tu eres el que practica hasta las 11 de la noche, verdad?' },
                { speaker: 'Junior', text: 'Culpable. Me llamo Junior.' },
                { speaker: 'Lucia', text: 'Perfecto. Necesitamos alguien asi de loco. Primer ensayo manana.' },
                { speaker: 'Narrador', text: 'Tu primera banda. El primer ensayo. La velocidad aumenta.' }
            ],
            outro: [
                { speaker: 'Lucia', text: 'Nada mal, baterista. Creo que esto puede funcionar.' },
                { speaker: 'Junior', text: 'Tocar solo esta bien. Pero tocar con otros... eso es otra cosa.' }
            ]
        },
        {
            id: 4, title: 'La Competencia',
            intro: [
                { speaker: 'Narrador', text: 'Festival de Bandas de la Universidad. El escenario esta listo.' },
                { speaker: 'Rival', text: 'Asi que tu eres el novato del que todos hablan. Veamos que tienes.' },
                { speaker: 'Junior', text: 'No soy novato. Soy el que va a ganarte.' },
                { speaker: 'Narrador', text: 'El publico espera. Las luces se encienden. Es hora de demostrar.' }
            ],
            outro: [
                { speaker: 'Rival', text: '...No esta mal. Nos veremos en el proximo festival.' },
                { speaker: 'Junior', text: 'Senti la presion. Pero tambien senti que pertenezco aqui.' }
            ]
        },
        {
            id: 5, title: 'El Profesional',
            intro: [
                { speaker: 'Narrador', text: 'El gran concierto. Miles de personas frente al escenario.' },
                { speaker: 'Lucia', text: 'Junior... mira toda esa gente. Vinieron por nosotros.' },
                { speaker: 'Junior', text: 'Vinieron por la musica. Y nosotros somos la musica.' },
                { speaker: 'Narrador', text: 'Todo tu viaje te trajo hasta aqui. Cada golpe cuenta.' }
            ],
            outro: [
                { speaker: 'Narrador', text: 'El publico explota en aplausos. Junior cierra los ojos y sonrie.' },
                { speaker: 'Junior', text: 'Esto no es el final. Es solo el comienzo de algo mas grande.' },
                { speaker: 'Narrador', text: 'Fin del Capitulo 1. Gracias por jugar Drum Journey.' }
            ]
        }
    ]
};

// ----------------------------------------------------------------------------
// MULTIPLAYER P2P (PeerJS / WebRTC) - Sin cambios funcionales
// ----------------------------------------------------------------------------
class MultiplayerManager {
    static init() {
        this.peer = null;
        this.conn = null;
        this.isHost = false;
        this.roomCode = null;
        this.isConnected = false;
        this.currentScene = null;
        this.rivalStats = {
            score: 0, combo: 0, multiplier: 1, rockMeter: 0.65,
            hits: 0, misses: 0, lastHit: '', finalScore: 0, accuracy: 0
        };
    }
    static openLobby(scene) {
        this.currentScene = scene;
        const modal = document.getElementById('lobby-modal');
        if (modal) { modal.style.display = 'flex'; this.startHostMode(); }
    }
    static closeLobby() {
        const modal = document.getElementById('lobby-modal');
        if (modal) modal.style.display = 'none';
    }
    static startHostMode() {
        this.isHost = true; this.cleanup();
        const randNum = Math.floor(1000 + Math.random() * 9000);
        this.roomCode = `DRUM-${randNum}`;
        const codeDisplay = document.getElementById('my-room-code');
        const statusDisplay = document.getElementById('host-status');
        if (codeDisplay) codeDisplay.innerText = this.roomCode;
        if (statusDisplay) statusDisplay.innerText = 'Creando sala...';
        try {
            const peerId = `drumjourney-${this.roomCode.toLowerCase()}`;
            this.peer = new Peer(peerId);
            this.peer.on('open', () => { if (statusDisplay) statusDisplay.innerText = 'Esperando al rival...'; });
            this.peer.on('connection', (connection) => {
                this.conn = connection; this.setupConnectionHandlers();
                if (statusDisplay) statusDisplay.innerText = 'Rival detectado! Conectando...';
            });
            this.peer.on('error', () => { if (statusDisplay) statusDisplay.innerText = 'Error. Intenta de nuevo.'; });
        } catch (e) {
            if (statusDisplay) statusDisplay.innerText = 'Error cargando PeerJS.';
        }
    }
    static joinRoom(code) {
        this.isHost = false; this.cleanup();
        const cleanCode = code.trim().toUpperCase(); this.roomCode = cleanCode;
        const statusDisplay = document.getElementById('join-status');
        if (statusDisplay) statusDisplay.innerText = `Conectando a ${cleanCode}...`;
        try {
            this.peer = new Peer();
            this.peer.on('open', () => {
                const hostPeerId = `drumjourney-${cleanCode.toLowerCase()}`;
                this.conn = this.peer.connect(hostPeerId, { reliable: true });
                this.setupConnectionHandlers();
            });
            this.peer.on('error', () => { if (statusDisplay) statusDisplay.innerText = 'Sala no encontrada.'; });
        } catch (e) {
            if (statusDisplay) statusDisplay.innerText = 'Error de conexion.';
        }
    }
    static setupConnectionHandlers() {
        if (!this.conn) return;
        this.conn.on('open', () => {
            this.isConnected = true;
            const sd = this.isHost ? document.getElementById('host-status') : document.getElementById('join-status');
            if (sd) sd.innerText = 'CONECTADO! Iniciando duelo...';
            SoundSynth.playCheer();
            if (this.isHost) {
                setTimeout(() => {
                    const lvl = playerData.currentLevel;
                    this.send({ type: 'start_match', level: lvl }); this.launchGame(lvl);
                }, 1200);
            }
        });
        this.conn.on('data', (data) => {
            if (data.type === 'start_match') this.launchGame(data.level);
            else if (data.type === 'stats') Object.assign(this.rivalStats, data.stats);
            else if (data.type === 'game_over') { this.rivalStats.finalScore = data.finalScore; this.rivalStats.accuracy = data.accuracy; }
            else if (data.type === 'rematch_req') { if (this.currentScene) this.currentScene.scene.start('GameScene', { mode: '1v1', isHost: this.isHost, level: playerData.currentLevel }); }
        });
        this.conn.on('close', () => { this.isConnected = false; });
    }
    static send(data) { if (this.conn && this.conn.open) try { this.conn.send(data); } catch (e) {} }
    static sendStats(stats) { this.send({ type: 'stats', stats }); }
    static launchGame(level) {
        this.closeLobby();
        if (this.currentScene) this.currentScene.scene.start('GameScene', { mode: '1v1', isHost: this.isHost, level: level });
    }
    static cleanup() {
        if (this.conn) try { this.conn.close(); } catch (e) {} this.conn = null;
        if (this.peer) try { this.peer.destroy(); } catch (e) {} this.peer = null;
        this.isConnected = false;
    }
}
MultiplayerManager.init();

window.switchLobbyTab = function(tab) {
    const tabHost = document.getElementById('tab-host'), tabJoin = document.getElementById('tab-join');
    const btnHost = document.getElementById('tab-host-btn'), btnJoin = document.getElementById('tab-join-btn');
    if (tab === 'host') { tabHost.classList.add('active'); tabJoin.classList.remove('active'); btnHost.classList.add('active'); btnJoin.classList.remove('active'); MultiplayerManager.startHostMode(); }
    else { tabJoin.classList.add('active'); tabHost.classList.remove('active'); btnJoin.classList.add('active'); btnHost.classList.remove('active'); }
};
window.copyRoomCode = function() { if (MultiplayerManager.roomCode) { navigator.clipboard.writeText(MultiplayerManager.roomCode); const s = document.getElementById('host-status'); if (s) s.innerText = 'Codigo copiado!'; } };
window.joinRoomFromInput = function() { const input = document.getElementById('join-room-input'); if (input && input.value.trim().length > 0) MultiplayerManager.joinRoom(input.value.trim()); };
window.closeLobbyModal = function() { MultiplayerManager.closeLobby(); MultiplayerManager.cleanup(); };

// ----------------------------------------------------------------------------
// SINTETIZADOR DE AUDIO (Web Audio API)
// ----------------------------------------------------------------------------
class SoundSynth {
    static init() {
        if (!SoundSynth.ctx) { SoundSynth.ctx = new (window.AudioContext || window.webkitAudioContext)(); }
        if (SoundSynth.ctx.state === 'suspended') SoundSynth.ctx.resume();
    }
    static playHiHat() {
        SoundSynth.init(); const ctx = SoundSynth.ctx, now = ctx.currentTime;
        const bufSize = ctx.sampleRate * 0.05;
        const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.015));
        const src = ctx.createBufferSource(); src.buffer = buf;
        const filt = ctx.createBiquadFilter(); filt.type = 'highpass'; filt.frequency.setValueAtTime(7000, now);
        const g = ctx.createGain(); g.gain.setValueAtTime(0.4, now); g.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
        src.connect(filt); filt.connect(g); g.connect(ctx.destination); src.start(now);
    }
    static playSnare() {
        SoundSynth.init(); const ctx = SoundSynth.ctx, now = ctx.currentTime;
        const bufSize = ctx.sampleRate * 0.12;
        const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.04));
        const src = ctx.createBufferSource(); src.buffer = buf;
        const filt = ctx.createBiquadFilter(); filt.type = 'highpass'; filt.frequency.setValueAtTime(1000, now);
        const ng = ctx.createGain(); ng.gain.setValueAtTime(0.6, now); ng.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
        src.connect(filt); filt.connect(ng); ng.connect(ctx.destination); src.start(now);
        const osc = ctx.createOscillator(), og = ctx.createGain();
        osc.frequency.setValueAtTime(190, now); osc.frequency.exponentialRampToValueAtTime(60, now + 0.1);
        og.gain.setValueAtTime(0.7, now); og.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        osc.connect(og); og.connect(ctx.destination); osc.start(now); osc.stop(now + 0.1);
    }
    static playKick() {
        SoundSynth.init(); const ctx = SoundSynth.ctx, now = ctx.currentTime;
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(140, now); osc.frequency.exponentialRampToValueAtTime(35, now + 0.15);
        g.gain.setValueAtTime(1.0, now); g.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
        osc.connect(g); g.connect(ctx.destination); osc.start(now); osc.stop(now + 0.22);
    }
    static playLane(lane) {
        if (lane === 0) SoundSynth.playKick();
        else if (lane === 1) SoundSynth.playHiHat();
        else if (lane === 2) SoundSynth.playSnare();
    }
    static playSustainTone(lane) {
        SoundSynth.init(); const ctx = SoundSynth.ctx, now = ctx.currentTime;
        const osc = ctx.createOscillator(), g = ctx.createGain();
        const freqs = [110, 330, 220]; osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freqs[lane], now);
        g.gain.setValueAtTime(0.08, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.connect(g); g.connect(ctx.destination); osc.start(now); osc.stop(now + 0.08);
    }
    static playMiss() {
        SoundSynth.init(); const ctx = SoundSynth.ctx, now = ctx.currentTime;
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(80, now); osc.frequency.linearRampToValueAtTime(40, now + 0.12);
        g.gain.setValueAtTime(0.3, now); g.gain.linearRampToValueAtTime(0.01, now + 0.12);
        osc.connect(g); g.connect(ctx.destination); osc.start(now); osc.stop(now + 0.12);
    }
    static playCheer() {
        SoundSynth.init(); const ctx = SoundSynth.ctx, now = ctx.currentTime;
        for (let j = 0; j < 3; j++) {
            const bs = ctx.sampleRate * 0.4, b = ctx.createBuffer(1, bs, ctx.sampleRate), d = b.getChannelData(0);
            for (let i = 0; i < bs; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / bs) * Math.PI);
            const s = ctx.createBufferSource(); s.buffer = b;
            const f = ctx.createBiquadFilter(); f.frequency.setValueAtTime(800 + j * 400, now);
            const g = ctx.createGain(); g.gain.setValueAtTime(0.15, now); g.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
            s.connect(f); f.connect(g); g.connect(ctx.destination); s.start(now + j * 0.08);
        }
    }
}

// ----------------------------------------------------------------------------
// NOTEBOOK THEME - Funciones de dibujo estilo cuaderno
// ----------------------------------------------------------------------------
class NotebookTheme {
    static drawPaperBg(graphics, w, h) {
        graphics.fillStyle(PAPER);
        graphics.fillRect(0, 0, w, h);
        graphics.lineStyle(0.5, GRID_LINE, 0.4);
        for (let y = 0; y < h; y += 24) graphics.lineBetween(0, y, w, y);
        for (let x = 0; x < w; x += 24) graphics.lineBetween(x, 0, x, h);
        graphics.lineStyle(2.5, RED_MARGIN, 0.5);
        graphics.lineBetween(60, 0, 60, h);
    }

    static drawDoodleRect(graphics, x, y, w, h, color, lineWidth) {
        const lw = lineWidth || 2;
        const jitter = () => (Math.random() - 0.5) * 2;
        graphics.lineStyle(lw, color, 1);
        graphics.beginPath();
        graphics.moveTo(x + jitter(), y + jitter());
        graphics.lineTo(x + w + jitter(), y + jitter());
        graphics.lineTo(x + w + jitter(), y + h + jitter());
        graphics.lineTo(x + jitter(), y + h + jitter());
        graphics.closePath();
        graphics.strokePath();
    }

    static textStyle(size, color, isCaveat) {
        return {
            fontSize: `${size}px`,
            fontFamily: isCaveat ? "'Caveat', cursive" : "'Patrick Hand', 'Caveat', cursive",
            color: color || INK_HEX,
            stroke: '#00000000',
            strokeThickness: 0
        };
    }

    static boldTextStyle(size, color) {
        return {
            fontSize: `${size}px`,
            fontFamily: "'Caveat', cursive",
            fontStyle: 'bold',
            color: color || INK_HEX
        };
    }
}

// ----------------------------------------------------------------------------
// GENERADOR DE TEXTURAS - Estilo cuaderno / esferografo
// ----------------------------------------------------------------------------
class PixelFactory {
    static createNoteTexture(scene, key, laneIdx) {
        const g = scene.make.graphics({ add: false });
        const w = 44, h = 44;
        const color = LANE_COLORS[laneIdx];
        // Circulo principal con borde de tinta
        g.fillStyle(PAPER);
        g.fillCircle(w / 2, h / 2, 18);
        g.lineStyle(3, color, 1);
        g.strokeCircle(w / 2, h / 2, 16);
        // Patron interior segun lane
        if (laneIdx === 0) { // Bombo - circulo solido
            g.fillStyle(color, 0.4);
            g.fillCircle(w / 2, h / 2, 12);
            g.fillStyle(color, 0.8);
            g.fillCircle(w / 2, h / 2, 6);
        } else if (laneIdx === 1) { // Hi-Hat - lineas cruzadas
            g.lineStyle(1.5, color, 0.7);
            g.lineBetween(w/2 - 10, h/2 - 10, w/2 + 10, h/2 + 10);
            g.lineBetween(w/2 + 10, h/2 - 10, w/2 - 10, h/2 + 10);
            g.lineBetween(w/2, h/2 - 12, w/2, h/2 + 12);
            g.lineBetween(w/2 - 12, h/2, w/2 + 12, h/2);
        } else { // Caja - puntos
            g.fillStyle(color, 0.6);
            for (let dx = -8; dx <= 8; dx += 4) {
                for (let dy = -8; dy <= 8; dy += 4) {
                    if (dx * dx + dy * dy < 100) g.fillCircle(w/2 + dx, h/2 + dy, 1.2);
                }
            }
        }
        // Brillo
        g.fillStyle(0xffffff, 0.3);
        g.fillCircle(w/2 - 4, h/2 - 5, 5);
        g.generateTexture(key, w, h);
        g.destroy();
    }

    static createReceptorTexture(scene, key, laneIdx) {
        const g = scene.make.graphics({ add: false });
        const w = 52, h = 52;
        const color = LANE_COLORS[laneIdx];
        g.fillStyle(PAPER, 0.5);
        g.fillCircle(w/2, h/2, 24);
        g.lineStyle(2.5, color, 0.6);
        g.strokeCircle(w/2, h/2, 22);
        g.lineStyle(1.5, color, 0.3);
        g.strokeCircle(w/2, h/2, 16);
        g.fillStyle(color, 0.15);
        g.fillCircle(w/2, h/2, 10);
        g.generateTexture(key, w, h);
        g.destroy();
    }

    static createSparksTexture(scene, key) {
        const g = scene.make.graphics({ add: false });
        const s = 20;
        g.fillStyle(INK, 0.8);
        // Salpicadura de tinta
        g.fillCircle(s/2, s/2, 3);
        g.fillCircle(s/2 + 4, s/2 - 3, 1.5);
        g.fillCircle(s/2 - 5, s/2 + 2, 2);
        g.fillCircle(s/2 + 2, s/2 + 5, 1);
        g.fillCircle(s/2 - 3, s/2 - 4, 1.8);
        g.generateTexture(key, s, s);
        g.destroy();
    }

    static createDrummerTexture(scene, key, outfitCol, skinCol, drumCol, stickCol) {
        const g = scene.make.graphics({ add: false });
        const w = 120, h = 100;
        // Platillos
        g.lineStyle(2, drumCol, 0.8);
        g.strokeEllipse(18, 28, 28, 8);
        g.strokeEllipse(102, 28, 28, 8);
        g.lineStyle(1.5, PENCIL, 0.5);
        g.lineBetween(18, 32, 18, 55);
        g.lineBetween(102, 32, 102, 55);
        // Bombo
        g.lineStyle(2.5, drumCol, 0.9);
        g.strokeCircle(60, 70, 24);
        g.lineStyle(1.5, drumCol, 0.4);
        g.strokeCircle(60, 70, 18);
        g.lineStyle(2, RED_MARGIN, 0.6);
        g.lineBetween(52, 66, 68, 66);
        g.lineBetween(52, 74, 68, 74);
        // Toms
        g.lineStyle(2, drumCol, 0.7);
        g.strokeEllipse(38, 52, 18, 10);
        g.strokeEllipse(82, 52, 18, 10);
        // Cuerpo
        g.fillStyle(outfitCol, 0.5);
        g.fillRect(52, 28, 16, 20);
        g.lineStyle(2, outfitCol, 0.8);
        g.strokeRect(52, 28, 16, 20);
        // Cabeza
        g.fillStyle(skinCol, 0.4);
        g.fillCircle(60, 18, 8);
        g.lineStyle(2, INK, 0.7);
        g.strokeCircle(60, 18, 8);
        // Pelo punk
        g.lineStyle(1.5, INK, 0.6);
        g.lineBetween(54, 12, 50, 4);
        g.lineBetween(58, 10, 56, 2);
        g.lineBetween(62, 10, 64, 2);
        g.lineBetween(66, 12, 70, 4);
        // Brazos y baquetas
        g.lineStyle(1.5, skinCol, 0.5);
        g.lineBetween(52, 32, 42, 38);
        g.lineBetween(68, 32, 78, 38);
        g.lineStyle(2, stickCol, 0.8);
        g.lineBetween(36, 24, 48, 40);
        g.lineBetween(84, 24, 72, 40);
        g.generateTexture(key, w, h);
        g.destroy();
    }
}

// ----------------------------------------------------------------------------
// ANALIZADOR DE AUDIO
// ----------------------------------------------------------------------------
class AudioAnalyzer {
    static analyze(audioBuffer) {
        const channelData = audioBuffer.getChannelData(0);
        const sampleRate = audioBuffer.sampleRate;
        const windowSize = Math.floor(sampleRate * 0.04);
        const hopSize = Math.floor(windowSize / 2);
        const energies = [];
        for (let i = 0; i < channelData.length - windowSize; i += hopSize) {
            let sum = 0;
            for (let j = 0; j < windowSize; j++) sum += channelData[i + j] * channelData[i + j];
            energies.push({ energy: Math.sqrt(sum / windowSize), time: i / sampleRate });
        }
        const notes = [];
        const avgW = 18, thresh = 1.35, minGap = 0.16;
        let lastTime = -1;
        for (let i = avgW; i < energies.length - avgW; i++) {
            let localAvg = 0;
            for (let j = i - avgW; j < i + avgW; j++) localAvg += energies[j].energy;
            localAvg /= (avgW * 2);
            const curr = energies[i].energy, time = energies[i].time;
            if (curr > localAvg * thresh && (time - lastTime) > minGap) {
                const lane = Math.floor(Math.random() * LANE_COUNT);
                let sustainDur = 0;
                let lookAhead = i + 1;
                while (lookAhead < energies.length && lookAhead < i + 25 && energies[lookAhead].energy > localAvg * 1.1) lookAhead++;
                const sustainedLength = (lookAhead - i) * (hopSize / sampleRate);
                if (sustainedLength >= 0.5) sustainDur = Math.min(sustainedLength, 2.0);
                notes.push({ time, lane, duration: sustainDur });
                lastTime = time + sustainDur;
            }
        }
        return { notes, duration: audioBuffer.duration };
    }

    static generateLevelSong(level) {
        const duration = 35 + (level - 1) * 8;
        const bpm = 100 + (level - 1) * 18;
        const beatStep = 60 / bpm;
        const notes = [];
        let t = 2.0, stepCount = 0;
        while (t < duration - 2.0) {
            stepCount++;
            const beatInBar = stepCount % 16;
            let spawnLanes = [];
            let isSustain = false, sustainDur = 0;
            if (level === 1) {
                // Solo Bombo y Hi-Hat, ritmo basico
                if (beatInBar % 4 === 0) spawnLanes = [0]; // Bombo
                if (beatInBar % 2 === 0) spawnLanes.push(1); // Hi-Hat
                if (beatInBar % 8 === 4) spawnLanes.push(2); // Caja
            } else if (level === 2) {
                if (beatInBar === 0 || beatInBar === 8) { spawnLanes = [0]; isSustain = true; sustainDur = beatStep * 2; }
                else if (beatInBar === 4 || beatInBar === 12) spawnLanes = [2];
                else if (beatInBar % 2 === 1) spawnLanes = [1];
            } else if (level === 3) {
                if (beatInBar % 4 === 0) spawnLanes = [0];
                if (beatInBar % 4 === 2) spawnLanes.push(2);
                if (beatInBar % 2 === 1) spawnLanes.push(1);
                if (beatInBar === 14) { isSustain = true; sustainDur = beatStep * 2; }
            } else if (level === 4) {
                spawnLanes = [stepCount % LANE_COUNT];
                if (stepCount % 2 === 0) spawnLanes.push(0);
                if (beatInBar === 0 || beatInBar === 8) { isSustain = true; sustainDur = beatStep * 1.8; }
            } else {
                spawnLanes = [stepCount % LANE_COUNT];
                if (stepCount % 3 === 0) spawnLanes.push((stepCount + 1) % LANE_COUNT);
                if (beatInBar === 0 || beatInBar === 6 || beatInBar === 12) { isSustain = true; sustainDur = beatStep * 2.5; }
            }
            for (const lane of spawnLanes) {
                notes.push({ time: t, lane, duration: isSustain ? sustainDur : 0 });
            }
            t += beatStep;
        }
        return { notes, duration };
    }
}

// ----------------------------------------------------------------------------
// ESCENA: BOOT
// ----------------------------------------------------------------------------
class BootScene extends Phaser.Scene {
    constructor() { super('BootScene'); }
    preload() {
        this.load.image('art-character', '../Assets/character-design.jpeg');
        this.load.image('art-splash', '../Assets/splash-art.jpeg');
        this.load.image('art-room', '../Assets/sketch-art-room.jpeg');
        this.load.image('art-wallpaper', '../Assets/wallpaper-home.jpeg');
    }
    create() {
        for (let i = 0; i < LANE_COUNT; i++) {
            PixelFactory.createNoteTexture(this, `note-gem-${i}`, i);
            PixelFactory.createReceptorTexture(this, `receptor-${i}`, i);
        }
        PixelFactory.createSparksTexture(this, 'sparks');
        PixelFactory.createDrummerTexture(this, 'drummer-base',
            playerData.outfitColor, playerData.skinColor,
            playerData.drumColor, playerData.stickColor
        );
        this.scene.start('MenuScene');
    }
}

// ----------------------------------------------------------------------------
// ESCENA: MENU PRINCIPAL - Estilo cuaderno
// ----------------------------------------------------------------------------
class MenuScene extends Phaser.Scene {
    constructor() { super('MenuScene'); }
    create() {
        const w = this.scale.width, h = this.scale.height;
        SoundSynth.init();
        this.bgGraphics = this.add.graphics();
        NotebookTheme.drawPaperBg(this.bgGraphics, w, h);

        // Imagen de arte como decoracion
        const artImg = this.add.image(w * 0.82, h * 0.28, 'art-wallpaper');
        const artScale = Math.min((w * 0.28) / artImg.width, (h * 0.35) / artImg.height);
        artImg.setScale(artScale).setAlpha(0.3).setAngle(3);

        // Titulo
        const titleY = Math.max(50, h * 0.10);
        this.add.text(w / 2, titleY, 'Drum Journey', NotebookTheme.boldTextStyle(Math.min(w * 0.1, 64), INK_HEX)).setOrigin(0.5);
        this.add.text(w / 2, titleY + 40, 'El ritmo esta en tus manos', NotebookTheme.textStyle(Math.min(w * 0.03, 18), INK_LIGHT_HEX)).setOrigin(0.5);

        // Drummer
        this.drummer = this.add.image(w / 2, h * 0.33, 'drummer-base').setScale(Math.min(w, h) / 420);
        this.tweens.add({ targets: this.drummer, y: this.drummer.y - 6, duration: 400, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

        // Info
        this.add.text(w / 2, h * 0.46, `Monedas: ${playerData.coins}  |  Nivel: ${playerData.currentLevel}`,
            NotebookTheme.textStyle(Math.min(w * 0.025, 15), '#78909c')).setOrigin(0.5);

        // Botones
        const btnY = h * 0.53, btnSp = Math.min(h * 0.08, 46);
        this._btn(w / 2, btnY, `Modo Historia - Acto ${playerData.storyAct}`, INK, () => {
            this.scene.start('StoryScene', { act: playerData.storyAct, phase: 'intro', level: playerData.currentLevel });
        });
        this._btn(w / 2, btnY + btnSp, 'Juego Rapido', 0x283593, () => {
            this.scene.start('GameScene', { mode: 'default', level: playerData.currentLevel });
        });
        this._btn(w / 2, btnY + btnSp * 2, 'Duelo 1 vs 1 Online', 0x3949ab, () => {
            MultiplayerManager.openLobby(this);
        });
        this._btn(w / 2, btnY + btnSp * 3, 'Subir tu Musica (MP3/WAV)', INK_LIGHT, () => {
            this._handleAudioUpload();
        });
        this._btn(w / 2, btnY + btnSp * 4, 'Personalizacion', PENCIL, () => {
            this.scene.start('ShopScene');
        });

        // Selector de nivel
        this._levelSelector(w / 2, btnY + btnSp * 5 + 10);

        // Controles
        this.add.text(w / 2, h - 20,
            'ESPACIO = Bombo  |  R = Hi-Hat  |  U = Caja  |  Manten en notas largas',
            NotebookTheme.textStyle(Math.min(w * 0.017, 12), '#78909c')).setOrigin(0.5);

        this.scale.on('resize', () => { this.cameras.main.setViewport(0, 0, this.scale.width, this.scale.height); this.scene.restart(); });
    }

    _btn(x, y, text, color, cb) {
        const bw = Math.min(this.scale.width * 0.65, 320), bh = 36;
        const container = this.add.container(x, y);
        const shadow = this.add.rectangle(3, 3, bw, bh, INK, 0.1);
        const bg = this.add.rectangle(0, 0, bw, bh, PAPER);
        bg.setStrokeStyle(2, color);
        const label = this.add.text(0, 0, text, NotebookTheme.textStyle(Math.min(this.scale.width * 0.025, 16), '#' + color.toString(16).padStart(6, '0'))).setOrigin(0.5);
        container.add([shadow, bg, label]);
        bg.setInteractive({ useHandCursor: true });
        bg.on('pointerover', () => { bg.setFillStyle(color); label.setColor(PAPER_HEX); SoundSynth.playHiHat(); });
        bg.on('pointerout', () => { bg.setFillStyle(PAPER); label.setColor('#' + color.toString(16).padStart(6, '0')); });
        bg.on('pointerdown', () => { SoundSynth.playKick(); cb(); });
    }

    _levelSelector(x, y) {
        this.add.text(x, y - 16, 'Nivel:', NotebookTheme.textStyle(12, INK_LIGHT_HEX)).setOrigin(0.5);
        for (let i = 1; i <= 5; i++) {
            const lx = x + (i - 3) * 56;
            const unlocked = i <= playerData.maxLevelReached;
            const selected = i === playerData.currentLevel;
            const box = this.add.rectangle(lx, y + 6, 42, 24, selected ? INK : PAPER);
            box.setStrokeStyle(2, unlocked ? INK : GRID_LINE);
            const txt = this.add.text(lx, y + 6, `${i}`, NotebookTheme.textStyle(14, selected ? PAPER_HEX : (unlocked ? INK_HEX : '#c8c0b0'))).setOrigin(0.5);
            if (unlocked) {
                box.setInteractive({ useHandCursor: true });
                box.on('pointerdown', () => { playerData.currentLevel = i; saveUserData(); this.scene.restart(); });
            }
        }
    }

    _handleAudioUpload() {
        const fi = document.getElementById('audio-upload');
        fi.click();
        fi.onchange = (e) => {
            const file = e.target.files[0]; if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                SoundSynth.init();
                SoundSynth.ctx.decodeAudioData(ev.target.result, (decoded) => {
                    customAudioData.buffer = decoded; customAudioData.name = file.name;
                    this.scene.start('GameScene', { mode: 'custom-audio', level: playerData.currentLevel });
                }, () => { alert('Error al procesar el audio. Prueba con MP3 o WAV.'); });
            };
            reader.readAsArrayBuffer(file); fi.value = '';
        };
    }
}

// ----------------------------------------------------------------------------
// ESCENA: MODO HISTORIA - Dialogos narrativos
// ----------------------------------------------------------------------------
class StoryScene extends Phaser.Scene {
    constructor() { super('StoryScene'); }
    init(data) {
        this.act = data.act || 1;
        this.phase = data.phase || 'intro'; // 'intro' or 'outro'
        this.level = data.level || 1;
        this.dialogueIndex = 0;
    }
    create() {
        const w = this.scale.width, h = this.scale.height;
        this.bgGraphics = this.add.graphics();
        NotebookTheme.drawPaperBg(this.bgGraphics, w, h);

        const actData = STORY_DATA.acts[Math.min(this.act - 1, STORY_DATA.acts.length - 1)];
        const dialogues = this.phase === 'intro' ? actData.intro : actData.outro;
        this.dialogues = dialogues;

        // Fondo decorativo
        const bgImg = this.add.image(w / 2, h * 0.35, 'art-room');
        const bgScale = Math.min((w * 0.7) / bgImg.width, (h * 0.45) / bgImg.height);
        bgImg.setScale(bgScale).setAlpha(0.2);

        // Personaje
        const charImg = this.add.image(w * 0.2, h * 0.4, 'art-character');
        const charScale = Math.min((w * 0.25) / charImg.width, (h * 0.4) / charImg.height);
        charImg.setScale(charScale).setAlpha(0.7);

        // Titulo del acto
        this.add.text(w / 2, h * 0.08, `Acto ${actData.id}: ${actData.title}`,
            NotebookTheme.boldTextStyle(Math.min(w * 0.06, 36), INK_HEX)).setOrigin(0.5);

        // Linea decorativa
        const lineG = this.add.graphics();
        lineG.lineStyle(2, INK, 0.3);
        lineG.lineBetween(w * 0.15, h * 0.14, w * 0.85, h * 0.14);

        // Caja de dialogo
        this.dialogBox = this.add.graphics();
        this.dialogBox.fillStyle(PAPER, 0.95);
        this.dialogBox.fillRect(w * 0.08, h * 0.62, w * 0.84, h * 0.28);
        NotebookTheme.drawDoodleRect(this.dialogBox, w * 0.08, h * 0.62, w * 0.84, h * 0.28, INK);

        this.speakerText = this.add.text(w * 0.12, h * 0.64,
            '', NotebookTheme.boldTextStyle(Math.min(w * 0.04, 22), '#cc3333'));
        this.dialogueText = this.add.text(w * 0.12, h * 0.70, '',
            { ...NotebookTheme.textStyle(Math.min(w * 0.035, 20), INK_HEX), wordWrap: { width: w * 0.76 } });

        this.continueText = this.add.text(w * 0.85, h * 0.87, 'ESPACIO >>',
            NotebookTheme.textStyle(Math.min(w * 0.025, 14), INK_LIGHT_HEX)).setOrigin(1, 0.5);
        this.tweens.add({ targets: this.continueText, alpha: 0.3, duration: 600, yoyo: true, repeat: -1 });

        this._showDialogue(0);

        this.input.keyboard.on('keydown-SPACE', () => this._advance());
        this.input.on('pointerdown', () => this._advance());
    }

    _showDialogue(idx) {
        if (idx >= this.dialogues.length) {
            this._finishDialogue();
            return;
        }
        const d = this.dialogues[idx];
        this.speakerText.setText(d.speaker + ':');
        this.dialogueText.setText(d.text);
        this.dialogueIndex = idx;
        SoundSynth.playHiHat();
    }

    _advance() {
        this.dialogueIndex++;
        this._showDialogue(this.dialogueIndex);
    }

    _finishDialogue() {
        if (this.phase === 'intro') {
            this.scene.start('GameScene', { mode: 'story', level: this.level });
        } else {
            // Avanzar acto si es outro
            if (this.act < 5) {
                playerData.storyAct = this.act + 1;
                if (playerData.currentLevel < 5) {
                    playerData.currentLevel++;
                    playerData.maxLevelReached = Math.max(playerData.maxLevelReached, playerData.currentLevel);
                }
                saveUserData();
            }
            this.scene.start('MenuScene');
        }
    }
}

// ----------------------------------------------------------------------------
// ESCENA: GAMEPLAY - Highway 3D estilo cuaderno
// ----------------------------------------------------------------------------
class GameScene extends Phaser.Scene {
    constructor() { super('GameScene'); }
    init(data) {
        this.mode = data.mode || 'default';
        this.level = data.level || 1;
        this.is1v1 = (this.mode === '1v1');
        this.isStory = (this.mode === 'story');
        this.score = 0; this.combo = 0; this.maxCombo = 0;
        this.multiplier = 1; this.hits = 0; this.misses = 0;
        this.rockMeter = 0.65;
        this.enableMovingHitLine = this.level >= 3;
        this.enableBoardRotation = this.level >= 4;
        this.boardAngle = 0; this.targetBoardAngle = 0;
        this.baseHitZ = 0.85; this.currentHitZ = 0.85;
        this.notes = [];
        this.holdingLanes = [false, false, false];
        this.activeHoldNotes = [null, null, null];
        this.isPlaying = false; this.gameStartTime = 0;
        this.songTime = 0; this.duration = 40;
        this.customAudioSource = null; this.lastStatsSync = 0;
        this.drummerAlpha = 1.0;
    }

    create() {
        const w = this.scale.width, h = this.scale.height;
        this.keySpace = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        this.keyR = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.R);
        this.keyU = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.U);
        this.laneKeys = [this.keySpace, this.keyR, this.keyU];
        this.keyEsc = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);

        this.stageGraphics = this.add.graphics();
        this.highwayGraphics = this.add.graphics();
        this.sustainGraphics = this.add.graphics();
        this.effectsGraphics = this.add.graphics();
        this.rivalGraphics = this.add.graphics();

        this.receptors = [];
        for (let i = 0; i < LANE_COUNT; i++) {
            this.receptors.push(this.add.image(0, 0, `receptor-${i}`).setOrigin(0.5));
        }

        this.drummer = this.add.image(w / 2, h * 0.22, 'drummer-base').setScale(0.85);
        this._createHUD();
        this._loadSong();
        this._startCountdown();
        this.scale.on('resize', () => { this.cameras.main.setViewport(0, 0, this.scale.width, this.scale.height); });
    }

    _createHUD() {
        const w = this.scale.width, h = this.scale.height;
        this.scoreText = this.add.text(70, 20, 'Score: 0', NotebookTheme.boldTextStyle(22, INK_HEX));
        this.multiplierText = this.add.text(70, 50, 'x1', NotebookTheme.boldTextStyle(28, INK_LIGHT_HEX));
        this.comboText = this.add.text(w / 2, 70, '', NotebookTheme.boldTextStyle(24, GREEN_HEX)).setOrigin(0.5);
        this.ratingText = this.add.text(w / 2, h * 0.60, '', NotebookTheme.boldTextStyle(32, INK_HEX)).setOrigin(0.5).setAlpha(0);
        this.alertBanner = this.add.text(w / 2, h * 0.35, '', {
            ...NotebookTheme.boldTextStyle(22, '#cc3333'),
            backgroundColor: '#f5f0e1ee', padding: { x: 16, y: 6 }
        }).setOrigin(0.5).setAlpha(0);
        this.rockMeterGraphics = this.add.graphics();
        if (this.is1v1) {
            this.rivalScoreText = this.add.text(w - 30, 20, 'Rival: 0', NotebookTheme.boldTextStyle(20, '#cc3333')).setOrigin(1, 0);
            this.rivalComboText = this.add.text(w - 30, 48, 'Combo: 0', NotebookTheme.textStyle(16, '#cc3333')).setOrigin(1, 0);
            this.duelBalanceText = this.add.text(w / 2, 18, 'Duelo en Vivo', NotebookTheme.boldTextStyle(14, INK_HEX)).setOrigin(0.5);
        }
    }

    _loadSong() {
        if (this.mode === 'custom-audio' && customAudioData.buffer) {
            const res = AudioAnalyzer.analyze(customAudioData.buffer);
            this.notesData = res.notes; this.duration = res.duration;
        } else {
            const res = AudioAnalyzer.generateLevelSong(this.level);
            this.notesData = res.notes; this.duration = res.duration;
        }
        this.notes = this.notesData.map(nd => ({
            time: nd.time, lane: nd.lane, duration: nd.duration || 0,
            sprite: this.add.image(-100, -100, `note-gem-${nd.lane}`).setVisible(false),
            state: 'pending', holdProgress: 0, scored: false
        }));
    }

    _startCountdown() {
        const w = this.scale.width, h = this.scale.height;
        let count = 3;
        const countText = this.add.text(w / 2, h / 2, '3', NotebookTheme.boldTextStyle(80, INK_HEX)).setOrigin(0.5);
        this.time.addEvent({
            delay: 700, repeat: 3,
            callback: () => {
                count--;
                if (count > 0) { countText.setText(count.toString()); SoundSynth.playHiHat(); }
                else if (count === 0) { countText.setText(this.is1v1 ? 'Duelo!' : 'Toca!'); countText.setColor(GREEN_HEX); SoundSynth.playSnare(); }
                else { countText.destroy(); this._beginPlay(); }
            }
        });
    }

    _beginPlay() {
        this.isPlaying = true;
        this.gameStartTime = this.time.now;
        if (this.mode === 'custom-audio' && customAudioData.buffer) {
            SoundSynth.init();
            this.customAudioSource = SoundSynth.ctx.createBufferSource();
            this.customAudioSource.buffer = customAudioData.buffer;
            this.customAudioSource.connect(SoundSynth.ctx.destination);
            this.customAudioSource.start(0);
        }
        if (this.enableBoardRotation) {
            this.time.addEvent({ delay: 11000, loop: true, callback: () => this._triggerBoardRotation() });
        }
    }

    _triggerBoardRotation() {
        if (!this.isPlaying) return;
        const next = this.targetBoardAngle === 0 ? Math.PI / 2 : 0;
        this._showAlert(next === 0 ? 'Tablero Vertical' : 'Rotacion Horizontal!');
        this.tweens.add({ targets: this, boardAngle: next, duration: 1800, ease: 'Cubic.easeInOut',
            onStart: () => SoundSynth.playKick(), onComplete: () => { this.targetBoardAngle = next; }
        });
    }

    _showAlert(text) {
        this.alertBanner.setText(text).setAlpha(1);
        this.tweens.add({ targets: this.alertBanner, alpha: 0, duration: 1600, delay: 1200 });
    }

    _getPerspectivePoint(lane, z) {
        const w = this.scale.width, h = this.scale.height;
        const cx = w / 2, cy = h / 2;
        const hwLen = Math.min(w, h) * 0.82;
        const topW = Math.min(w, h) * 0.14;
        const botW = Math.min(w, h) * 0.52;
        const t = Math.pow(Math.max(0, Math.min(1, z)), 1.6);
        const theta = this.boardAngle;
        const uX = Math.sin(theta), uY = Math.cos(theta);
        const vX = Math.cos(theta), vY = -Math.sin(theta);
        const hDist = hwLen * 0.45, nDist = hwLen * 0.45;
        const hx = cx - uX * hDist, hy = cy - uY * hDist;
        const nx = cx + uX * nDist, ny = cy + uY * nDist;
        const curX = hx + (nx - hx) * t, curY = hy + (ny - hy) * t;
        const curW = topW + (botW - topW) * t;
        const laneOff = (lane - 1.0) / 1.5; // 3 lanes centered
        const px = curX + vX * (laneOff * curW);
        const py = curY + vY * (laneOff * curW);
        const scale = 0.3 + 0.85 * t;
        return { x: px, y: py, width: curW, scale, centerX: curX, centerY: curY, vX, vY };
    }

    update(time, delta) {
        if (!this.isPlaying) return;
        const w = this.scale.width, h = this.scale.height;
        this.songTime = (time - this.gameStartTime) / 1000;
        if (Phaser.Input.Keyboard.JustDown(this.keyEsc)) { this._endGame(); return; }
        this.currentHitZ = this.enableMovingHitLine ? this.baseHitZ + Math.sin(this.songTime * 2.5) * 0.10 : this.baseHitZ;

        this._renderStage(w, h, time);
        this._render3DHighway();
        this._updateReceptors();
        this._handleKeyInputs(delta);
        this._updateNotes();
        this._updateDrummerFade();
        this._updateHUD();

        if (this.is1v1 && time - this.lastStatsSync > 80) {
            this.lastStatsSync = time;
            MultiplayerManager.sendStats({ score: this.score, combo: this.combo, multiplier: this.multiplier, rockMeter: this.rockMeter, hits: this.hits, misses: this.misses });
            this._render1v1Balance(w);
        }
        if (this.songTime > this.duration + 2.5) this._endGame();
    }

    _renderStage(w, h, time) {
        this.stageGraphics.clear();
        // Fondo de cuaderno
        this.stageGraphics.fillStyle(PAPER);
        this.stageGraphics.fillRect(0, 0, w, h);
        // Cuadricula
        this.stageGraphics.lineStyle(0.5, GRID_LINE, 0.3);
        for (let y = 0; y < h; y += 24) this.stageGraphics.lineBetween(0, y, w, y);
        for (let x = 0; x < w; x += 24) this.stageGraphics.lineBetween(x, 0, x, h);
        // Margen rojo
        this.stageGraphics.lineStyle(2, RED_MARGIN, 0.4);
        this.stageGraphics.lineBetween(50, 0, 50, h);
        // Notas musicales decorativas sutiles
        const horiz = this._getPerspectivePoint(1, 0.05);
        this.drummer.setPosition(horiz.centerX, horiz.centerY - 25);
    }

    _render3DHighway() {
        this.highwayGraphics.clear();
        const pTL = this._getPerspectivePoint(0, 0), pTR = this._getPerspectivePoint(2, 0);
        const pBL = this._getPerspectivePoint(0, 1), pBR = this._getPerspectivePoint(2, 1);
        // Highway como area de cuaderno con borde de tinta
        this.highwayGraphics.fillStyle(PAPER, 0.6);
        this.highwayGraphics.beginPath();
        this.highwayGraphics.moveTo(pTL.x - pTL.vX * 25, pTL.y - pTL.vY * 25);
        this.highwayGraphics.lineTo(pTR.x + pTR.vX * 25, pTR.y + pTR.vY * 25);
        this.highwayGraphics.lineTo(pBR.x + pBR.vX * 50, pBR.y + pBR.vY * 50);
        this.highwayGraphics.lineTo(pBL.x - pBL.vX * 50, pBL.y - pBL.vY * 50);
        this.highwayGraphics.closePath();
        this.highwayGraphics.fillPath();
        // Bordes del highway - trazo de esferografo
        this.highwayGraphics.lineStyle(3, INK, 0.7);
        this.highwayGraphics.lineBetween(pTL.x - pTL.vX * 25, pTL.y - pTL.vY * 25, pBL.x - pBL.vX * 50, pBL.y - pBL.vY * 50);
        this.highwayGraphics.lineBetween(pTR.x + pTR.vX * 25, pTR.y + pTR.vY * 25, pBR.x + pBR.vX * 50, pBR.y + pBR.vY * 50);
        // Divisores de lane
        this.highwayGraphics.lineStyle(1.5, INK, 0.25);
        for (let i = 0.5; i <= 1.5; i += 1.0) {
            const pS = this._getPerspectivePoint(i, 0), pE = this._getPerspectivePoint(i, 1);
            this.highwayGraphics.lineBetween(pS.x, pS.y, pE.x, pE.y);
        }
        // Beat markers
        const beatOff = (this.songTime * 2.0) % 1.0;
        for (let b = 0; b < 6; b++) {
            const zBar = (b + beatOff) / 6.0;
            if (zBar > 0.05 && zBar < 0.98) {
                const bL = this._getPerspectivePoint(0, zBar), bR = this._getPerspectivePoint(2, zBar);
                this.highwayGraphics.lineStyle(1, INK, 0.15);
                this.highwayGraphics.lineBetween(bL.x, bL.y, bR.x, bR.y);
            }
        }
        // Hit line - trazo grueso azul
        const hitL = this._getPerspectivePoint(0, this.currentHitZ);
        const hitR = this._getPerspectivePoint(2, this.currentHitZ);
        this.highwayGraphics.lineStyle(4, INK, 0.8);
        this.highwayGraphics.lineBetween(hitL.x - hitL.vX * 30, hitL.y - hitL.vY * 30, hitR.x + hitR.vX * 30, hitR.y + hitR.vY * 30);
    }

    _updateReceptors() {
        for (let i = 0; i < LANE_COUNT; i++) {
            const pt = this._getPerspectivePoint(i, this.currentHitZ);
            const rec = this.receptors[i];
            rec.setPosition(pt.x, pt.y).setScale(pt.scale * 1.1).setRotation(this.boardAngle);
            if (this.laneKeys[i].isDown) { rec.setTint(INK); rec.setScale(pt.scale * 1.25); }
            else rec.clearTint();
        }
    }

    _handleKeyInputs(delta) {
        for (let i = 0; i < LANE_COUNT; i++) {
            const key = this.laneKeys[i];
            if (Phaser.Input.Keyboard.JustDown(key)) this._onLaneHit(i);
            if (key.isDown && this.activeHoldNotes[i]) {
                const hn = this.activeHoldNotes[i];
                hn.holdProgress += delta / 1000;
                this.score += Math.floor(25 * this.multiplier);
                this.rockMeter = Math.min(1.0, this.rockMeter + 0.003);
                this._spawnHoldSparks(i);
                if (Math.random() < 0.25) SoundSynth.playSustainTone(i);
                if (hn.holdProgress >= hn.duration) this._onHoldComplete(i, hn);
            } else if (!key.isDown && this.activeHoldNotes[i]) {
                this._onHoldBreak(i);
            }
        }
    }

    _onLaneHit(lane) {
        SoundSynth.playLane(lane);
        let bestNote = null, minDiff = Infinity;
        for (const n of this.notes) {
            if (n.lane === lane && n.state === 'pending') {
                const diff = Math.abs(this.songTime - n.time);
                if (diff < minDiff && diff < 0.28) { minDiff = diff; bestNote = n; }
            }
        }
        if (bestNote) {
            let rating = 'Bien', pts = 50, ratingCol = INK_LIGHT_HEX;
            if (minDiff < 0.06) { rating = 'Perfecto!'; pts = 100; ratingCol = GREEN_HEX; }
            else if (minDiff < 0.14) { rating = 'Genial!'; pts = 75; ratingCol = INK_HEX; }
            this.score += pts * this.multiplier;
            this.combo++; this.hits++;
            if (this.combo > this.maxCombo) this.maxCombo = this.combo;
            this.multiplier = Math.min(4, 1 + Math.floor(this.combo / 10));
            this.rockMeter = Math.min(1.0, this.rockMeter + 0.05);
            this._showRating(rating, ratingCol);
            this._spawnHitParticles(lane);
            if (bestNote.duration > 0) { bestNote.state = 'holding'; this.activeHoldNotes[lane] = bestNote; }
            else { bestNote.state = 'hit'; bestNote.sprite.setVisible(false); }
        } else {
            this.rockMeter = Math.max(0, this.rockMeter - 0.04);
            if (this.combo > 5) { this.combo = 0; this.multiplier = 1; }
        }
    }

    _onHoldComplete(lane, note) {
        note.state = 'hit'; note.sprite.setVisible(false); this.activeHoldNotes[lane] = null;
        this.score += 200 * this.multiplier; playerData.coins += 2;
        this._showRating('Sostenido!', GREEN_HEX); this._spawnHitParticles(lane);
    }

    _onHoldBreak(lane) {
        const note = this.activeHoldNotes[lane];
        if (note) {
            note.state = 'missed'; note.sprite.setVisible(false); this.activeHoldNotes[lane] = null;
            this.combo = 0; this.multiplier = 1; this.rockMeter = Math.max(0, this.rockMeter - 0.08);
            this._showRating('Soltaste!', '#cc3333'); SoundSynth.playMiss();
        }
    }

    _updateNotes() {
        this.sustainGraphics.clear();
        const approachTime = 1.6;
        for (const n of this.notes) {
            if (n.state === 'hit' || n.state === 'missed') { n.sprite.setVisible(false); continue; }
            const timeDiff = n.time - this.songTime;
            const z = this.currentHitZ - (timeDiff / approachTime) * this.currentHitZ;
            if (timeDiff < -0.22 && n.state === 'pending') {
                n.state = 'missed'; n.sprite.setVisible(false);
                this.misses++; this.combo = 0; this.multiplier = 1;
                this.rockMeter = Math.max(0, this.rockMeter - 0.12);
                this._showRating('Fallo', '#cc3333'); SoundSynth.playMiss();
                continue;
            }
            if (z >= 0.0 && z <= 1.05) {
                const pt = this._getPerspectivePoint(n.lane, z);
                n.sprite.setPosition(pt.x, pt.y).setScale(pt.scale).setRotation(this.boardAngle).setVisible(true);
                if (n.duration > 0 && n.state !== 'missed') {
                    const tailDur = n.state === 'holding' ? (n.duration - n.holdProgress) : n.duration;
                    const zTail = z - (tailDur / approachTime) * this.currentHitZ;
                    const pTail = this._getPerspectivePoint(n.lane, Math.max(0, zTail));
                    const col = LANE_COLORS[n.lane];
                    this.sustainGraphics.lineStyle(Math.max(3, pt.scale * 10), col, 0.6);
                    this.sustainGraphics.lineBetween(pt.x, pt.y, pTail.x, pTail.y);
                    this.sustainGraphics.lineStyle(Math.max(1.5, pt.scale * 3), PAPER, 0.8);
                    this.sustainGraphics.lineBetween(pt.x, pt.y, pTail.x, pTail.y);
                }
            } else { n.sprite.setVisible(false); }
        }
    }

    _updateDrummerFade() {
        // GDD: la banda sigue tocando, pero el baterista se desvanece con errores
        const targetAlpha = this.rockMeter < 0.15 ? 0.1 : (this.rockMeter < 0.33 ? 0.3 : (this.rockMeter < 0.5 ? 0.6 : 1.0));
        this.drummerAlpha += (targetAlpha - this.drummerAlpha) * 0.05;
        this.drummer.setAlpha(this.drummerAlpha);
    }

    _spawnHitParticles(lane) {
        const pt = this._getPerspectivePoint(lane, this.currentHitZ);
        for (let i = 0; i < 5; i++) {
            const spark = this.add.image(pt.x, pt.y, 'sparks').setTint(LANE_COLORS[lane]);
            spark.setScale(0.7);
            const angle = Math.random() * Math.PI * 2, dist = 25 + Math.random() * 35;
            this.tweens.add({ targets: spark, x: pt.x + Math.cos(angle) * dist, y: pt.y + Math.sin(angle) * dist,
                alpha: 0, scale: 0.1, duration: 250, onComplete: () => spark.destroy() });
        }
    }

    _spawnHoldSparks(lane) {
        const pt = this._getPerspectivePoint(lane, this.currentHitZ);
        const spark = this.add.image(pt.x + (Math.random() * 16 - 8), pt.y + (Math.random() * 16 - 8), 'sparks')
            .setTint(LANE_COLORS[lane]).setScale(0.4);
        this.tweens.add({ targets: spark, y: spark.y - 20, alpha: 0, duration: 180, onComplete: () => spark.destroy() });
    }

    _showRating(text, color) {
        this.ratingText.setText(text).setColor(color).setAlpha(1).setScale(1.3);
        this.tweens.add({ targets: this.ratingText, scaleX: 1, scaleY: 1, alpha: 0, duration: 500, ease: 'Cubic.easeOut' });
    }

    _updateHUD() {
        this.scoreText.setText(`Score: ${this.score}`);
        this.multiplierText.setText(`x${this.multiplier}`);
        this.multiplierText.setColor(this.multiplier === 4 ? '#cc3333' : INK_LIGHT_HEX);
        this.comboText.setText(this.combo > 1 ? `Combo ${this.combo}` : '');
        if (this.is1v1) {
            const r = MultiplayerManager.rivalStats;
            this.rivalScoreText.setText(`Rival: ${r.score}`);
            this.rivalComboText.setText(`Combo: ${r.combo} (x${r.multiplier})`);
        }
        this._renderRockMeter();
    }

    _renderRockMeter() {
        const w = this.scale.width, g = this.rockMeterGraphics;
        g.clear();
        const mx = w - 40, my = 100, mH = 130, mW = 16;
        // Fondo del medidor
        g.fillStyle(PAPER, 0.9);
        g.fillRect(mx - 1, my - 1, mW + 2, mH + 2);
        NotebookTheme.drawDoodleRect(g, mx - 1, my - 1, mW + 2, mH + 2, INK);
        // Zonas
        g.fillStyle(0xffcccc, 0.3); g.fillRect(mx, my + mH * 0.66, mW, mH * 0.34);
        g.fillStyle(0xffffcc, 0.3); g.fillRect(mx, my + mH * 0.33, mW, mH * 0.33);
        g.fillStyle(0xccffcc, 0.3); g.fillRect(mx, my, mW, mH * 0.33);
        // Llenado
        const fillH = mH * this.rockMeter;
        let fillCol = GREEN;
        if (this.rockMeter < 0.33) fillCol = RED_MARGIN;
        else if (this.rockMeter < 0.66) fillCol = 0xc8a000;
        g.fillStyle(fillCol, 0.7);
        g.fillRect(mx + 1, my + mH - fillH, mW - 2, fillH);
    }

    _render1v1Balance(w) {
        const g = this.rivalGraphics; g.clear();
        const barW = Math.min(w * 0.4, 260), barH = 8;
        const bx = (w - barW) / 2, by = 38;
        g.fillStyle(PAPER, 0.9); g.fillRect(bx - 1, by - 1, barW + 2, barH + 2);
        NotebookTheme.drawDoodleRect(g, bx - 1, by - 1, barW + 2, barH + 2, INK);
        const total = Math.max(1, this.score + MultiplayerManager.rivalStats.score);
        const myRatio = this.score / total;
        g.fillStyle(GREEN, 0.7); g.fillRect(bx, by, barW * myRatio, barH);
        g.fillStyle(RED_MARGIN, 0.7); g.fillRect(bx + barW * myRatio, by, barW * (1 - myRatio), barH);
        g.fillStyle(INK, 1); g.fillRect(bx + barW * myRatio - 1, by - 3, 3, barH + 6);
    }

    _endGame() {
        if (!this.isPlaying) return;
        this.isPlaying = false;
        if (this.customAudioSource) try { this.customAudioSource.stop(); } catch (e) {}
        const totalNotes = this.notesData.length;
        const accuracy = totalNotes > 0 ? Math.round((this.hits / totalNotes) * 100) : 0;
        const passed = accuracy >= 50 && this.rockMeter > 0.15;
        if (this.is1v1) MultiplayerManager.send({ type: 'game_over', finalScore: this.score, accuracy });
        const coinsEarned = Math.floor(this.score / 60) + (passed ? 30 : 5);
        playerData.coins += coinsEarned;
        playerData.totalScore += this.score;
        if (passed && this.level >= playerData.maxLevelReached && this.level < 5) {
            playerData.maxLevelReached = this.level + 1;
            playerData.currentLevel = this.level + 1;
        }
        saveUserData();
        if (passed) SoundSynth.playCheer();

        if (this.isStory && passed) {
            this.scene.start('StoryScene', { act: playerData.storyAct, phase: 'outro', level: this.level });
        } else {
            this.scene.start('ResultScene', {
                is1v1: this.is1v1, score: this.score, combo: this.maxCombo,
                hits: this.hits, misses: this.misses, totalNotes, accuracy, passed,
                coinsEarned, level: this.level
            });
        }
    }
}

// ----------------------------------------------------------------------------
// ESCENA: RESULTADOS
// ----------------------------------------------------------------------------
class ResultScene extends Phaser.Scene {
    constructor() { super('ResultScene'); }
    init(data) { this.res = data; }
    create() {
        const w = this.scale.width, h = this.scale.height;
        const g = this.add.graphics();
        NotebookTheme.drawPaperBg(g, w, h);
        if (this.res.is1v1) this._render1v1(w, h);
        else this._renderSingle(w, h);
    }

    _render1v1(w, h) {
        const rivalScore = MultiplayerManager.rivalStats.score || MultiplayerManager.rivalStats.finalScore || 0;
        const myScore = this.res.score;
        const iWon = myScore > rivalScore, isTie = myScore === rivalScore;
        const title = isTie ? 'Empate!' : (iWon ? 'Victoria!' : 'Derrota...');
        const titleCol = isTie ? INK_LIGHT_HEX : (iWon ? GREEN_HEX : '#cc3333');

        this.add.text(w / 2, h * 0.10, title, NotebookTheme.boldTextStyle(Math.min(w * 0.07, 42), titleCol)).setOrigin(0.5);

        const colW = w * 0.35, myX = w * 0.30, rivalX = w * 0.70;
        // Tu tarjeta
        const cg = this.add.graphics();
        cg.fillStyle(PAPER, 0.9); cg.fillRect(myX - colW/2, h*0.22, colW, 180);
        NotebookTheme.drawDoodleRect(cg, myX - colW/2, h*0.22, colW, 180, GREEN);
        this.add.text(myX, h*0.25, 'Tu', NotebookTheme.boldTextStyle(22, GREEN_HEX)).setOrigin(0.5);
        this.add.text(myX, h*0.32, `Score: ${myScore}`, NotebookTheme.boldTextStyle(18, INK_HEX)).setOrigin(0.5);
        this.add.text(myX, h*0.38, `Precision: ${this.res.accuracy}%`, NotebookTheme.textStyle(14, '#78909c')).setOrigin(0.5);
        this.add.text(myX, h*0.43, `Max Combo: ${this.res.combo}`, NotebookTheme.textStyle(14, '#78909c')).setOrigin(0.5);
        // Rival
        cg.fillStyle(PAPER, 0.9); cg.fillRect(rivalX - colW/2, h*0.22, colW, 180);
        NotebookTheme.drawDoodleRect(cg, rivalX - colW/2, h*0.22, colW, 180, RED_MARGIN);
        this.add.text(rivalX, h*0.25, 'Rival', NotebookTheme.boldTextStyle(22, '#cc3333')).setOrigin(0.5);
        this.add.text(rivalX, h*0.32, `Score: ${rivalScore}`, NotebookTheme.boldTextStyle(18, INK_HEX)).setOrigin(0.5);
        this.add.text(rivalX, h*0.38, `Aciertos: ${MultiplayerManager.rivalStats.hits || 0}`, NotebookTheme.textStyle(14, '#78909c')).setOrigin(0.5);
        this.add.text(rivalX, h*0.43, `Fallos: ${MultiplayerManager.rivalStats.misses || 0}`, NotebookTheme.textStyle(14, '#78909c')).setOrigin(0.5);

        this._btn(w * 0.32, h * 0.75, 'Menu Principal', PENCIL, () => { MultiplayerManager.cleanup(); this.scene.start('MenuScene'); });
        this._btn(w * 0.68, h * 0.75, 'Revancha', INK, () => {
            MultiplayerManager.send({ type: 'rematch_req' });
            this.scene.start('GameScene', { mode: '1v1', isHost: MultiplayerManager.isHost, level: this.res.level });
        });
    }

    _renderSingle(w, h) {
        const title = this.res.passed ? 'Acto Completado!' : 'Necesitas Practicar...';
        const titleCol = this.res.passed ? GREEN_HEX : '#cc3333';
        this.add.text(w / 2, h * 0.10, title, NotebookTheme.boldTextStyle(Math.min(w * 0.06, 40), titleCol)).setOrigin(0.5);

        // Estrellas dibujadas
        const stars = this.res.accuracy >= 95 ? 5 : this.res.accuracy >= 80 ? 4 : this.res.accuracy >= 65 ? 3 : 2;
        let starStr = '';
        for (let i = 0; i < 5; i++) starStr += i < stars ? '★ ' : '☆ ';
        this.add.text(w / 2, h * 0.19, starStr, NotebookTheme.boldTextStyle(40, INK_LIGHT_HEX)).setOrigin(0.5);

        const stats = [
            `Puntuacion: ${this.res.score}`,
            `Max Combo: ${this.res.combo}`,
            `Aciertos: ${this.res.hits} / ${this.res.totalNotes}`,
            `Fallos: ${this.res.misses}`,
            `Precision: ${this.res.accuracy}%`,
            `Monedas ganadas: +${this.res.coinsEarned}`,
            `Total monedas: ${playerData.coins}`
        ];
        stats.forEach((s, idx) => {
            this.add.text(w / 2, h * 0.28 + idx * 28, s,
                NotebookTheme.textStyle(Math.min(w * 0.028, 17), INK_HEX)).setOrigin(0.5);
        });

        this._btn(w * 0.32, h * 0.75, 'Menu Principal', PENCIL, () => this.scene.start('MenuScene'));
        if (this.res.passed) {
            this._btn(w * 0.68, h * 0.75, 'Personalizacion', INK, () => this.scene.start('ShopScene'));
        } else {
            this._btn(w * 0.68, h * 0.75, 'Reintentar', RED_MARGIN, () => this.scene.start('GameScene', { mode: 'default', level: this.res.level }));
        }
    }

    _btn(x, y, text, color, cb) {
        const bg = this.add.rectangle(x, y, 200, 40, PAPER).setStrokeStyle(2, color);
        const txt = this.add.text(x, y, text, NotebookTheme.textStyle(15, '#' + color.toString(16).padStart(6, '0'))).setOrigin(0.5);
        bg.setInteractive({ useHandCursor: true });
        bg.on('pointerover', () => { bg.setFillStyle(color); txt.setColor(PAPER_HEX); SoundSynth.playHiHat(); });
        bg.on('pointerout', () => { bg.setFillStyle(PAPER); txt.setColor('#' + color.toString(16).padStart(6, '0')); });
        bg.on('pointerdown', () => { SoundSynth.playKick(); cb(); });
    }
}

// ----------------------------------------------------------------------------
// ESCENA: TIENDA / PERSONALIZACION - Cuaderno de stickers
// ----------------------------------------------------------------------------
class ShopScene extends Phaser.Scene {
    constructor() { super('ShopScene'); }
    create() {
        const w = this.scale.width, h = this.scale.height;
        const bg = this.add.graphics();
        NotebookTheme.drawPaperBg(bg, w, h);

        this.add.text(w / 2, 30, 'Cuaderno de Personalizacion', NotebookTheme.boldTextStyle(Math.min(w * 0.05, 30), INK_HEX)).setOrigin(0.5);
        this.coinsText = this.add.text(w / 2, 60, `Monedas: ${playerData.coins}`, NotebookTheme.textStyle(16, GREEN_HEX)).setOrigin(0.5);

        this._updatePreview();
        this._section('Tinta de Bateria', h * 0.20, [
            { col: 0x1a237e, name: 'Azul Clasico', price: 0, prop: 'drumColor', list: 'unlockedDrums' },
            { col: 0x283593, name: 'Azul Medio', price: 30, prop: 'drumColor', list: 'unlockedDrums' },
            { col: 0x000000, name: 'Negro Tinta', price: 40, prop: 'drumColor', list: 'unlockedDrums' },
            { col: 0xcc3333, name: 'Rojo Correccion', price: 50, prop: 'drumColor', list: 'unlockedDrums' },
            { col: 0x2d8a4e, name: 'Verde Aprobado', price: 80, prop: 'drumColor', list: 'unlockedDrums' }
        ]);
        this._section('Tinta de Baquetas', h * 0.42, [
            { col: 0x283593, name: 'Azul', price: 0, prop: 'stickColor', list: 'unlockedSticks' },
            { col: 0x3949ab, name: 'Indigo', price: 25, prop: 'stickColor', list: 'unlockedSticks' },
            { col: 0xcc3333, name: 'Rojo', price: 35, prop: 'stickColor', list: 'unlockedSticks' },
            { col: 0x000000, name: 'Negro', price: 50, prop: 'stickColor', list: 'unlockedSticks' }
        ]);
        this._section('Tinta de Ropa', h * 0.62, [
            { col: 0x3949ab, name: 'Indigo', price: 0, prop: 'outfitColor', list: 'unlockedOutfits' },
            { col: 0x1a237e, name: 'Azul Oscuro', price: 30, prop: 'outfitColor', list: 'unlockedOutfits' },
            { col: 0xcc3333, name: 'Rojo', price: 45, prop: 'outfitColor', list: 'unlockedOutfits' },
            { col: 0x2d8a4e, name: 'Verde', price: 70, prop: 'outfitColor', list: 'unlockedOutfits' }
        ]);

        const backBtn = this.add.rectangle(w / 2, h - 40, 180, 36, PAPER).setStrokeStyle(2, INK);
        this.add.text(w / 2, h - 40, 'Volver al Menu', NotebookTheme.textStyle(15, INK_HEX)).setOrigin(0.5);
        backBtn.setInteractive({ useHandCursor: true });
        backBtn.on('pointerdown', () => this.scene.start('MenuScene'));
    }

    _section(title, startY, items) {
        const w = this.scale.width;
        this.add.text(w * 0.12, startY, title, NotebookTheme.boldTextStyle(15, INK_HEX));
        items.forEach((item, idx) => {
            const x = w * 0.12 + idx * 80 + 30, y = startY + 40;
            const isUnlocked = playerData[item.list].includes(item.col);
            const isEquipped = playerData[item.prop] === item.col;
            const box = this.add.rectangle(x, y, 36, 36, item.col)
                .setStrokeStyle(2, isEquipped ? GREEN : (isUnlocked ? INK : GRID_LINE))
                .setInteractive({ useHandCursor: true });
            const statusText = isEquipped ? 'Equipado' : isUnlocked ? 'Usar' : `${item.price}`;
            this.add.text(x, y + 28, statusText, NotebookTheme.textStyle(10, isEquipped ? GREEN_HEX : (isUnlocked ? INK_HEX : INK_LIGHT_HEX))).setOrigin(0.5);
            box.on('pointerdown', () => {
                if (isEquipped) return;
                if (isUnlocked) { playerData[item.prop] = item.col; saveUserData(); this._refreshTex(); this.scene.restart(); }
                else if (playerData.coins >= item.price) {
                    playerData.coins -= item.price; playerData[item.list].push(item.col);
                    playerData[item.prop] = item.col; saveUserData(); this._refreshTex(); SoundSynth.playCheer(); this.scene.restart();
                } else { SoundSynth.playMiss(); }
            });
        });
    }

    _refreshTex() {
        PixelFactory.createDrummerTexture(this, 'drummer-base', playerData.outfitColor, playerData.skinColor, playerData.drumColor, playerData.stickColor);
    }

    _updatePreview() {
        const w = this.scale.width, h = this.scale.height;
        this.add.image(w * 0.82, h * 0.45, 'drummer-base').setScale(1.6);
        this.add.text(w * 0.82, h * 0.30, 'Vista Previa', NotebookTheme.textStyle(14, '#78909c')).setOrigin(0.5);
    }
}

// ----------------------------------------------------------------------------
// CONFIGURACION PHASER
// ----------------------------------------------------------------------------
const config = {
    type: Phaser.AUTO,
    scale: {
        mode: Phaser.Scale.RESIZE,
        parent: 'game-container',
        width: '100%',
        height: '100%',
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    physics: { default: 'arcade', arcade: { gravity: { y: 0 }, debug: false } },
    pixelArt: false,
    roundPixels: true,
    scene: [BootScene, MenuScene, StoryScene, GameScene, ResultScene, ShopScene]
};

const game = new Phaser.Game(config);
