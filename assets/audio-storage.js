// =============================================================================
// World Travel Globe — Mood Music Synthesizer & IndexedDB Photo/Memory Storage
// =============================================================================
(function (global) {
  'use strict';

  // ---------------------------------------------------------------------------
  // 1. BUILT-IN MOOD SOUNDTRACKS (8 Distinct, Soothing Web Audio Compositions)
  // ---------------------------------------------------------------------------
  const MOOD_PRESETS = [
    {
      id: 'coastal-morning',
      name: '晨光海风',
      nameEn: 'Coastal Morning',
      emoji: '🌅',
      color: '#38bdf8',
      bpm: 84,
      chords: [
        [261.63, 329.63, 392.0, 493.88], // Cmaj7
        [220.0, 261.63, 329.63, 392.0],  // Am7
        [174.61, 220.0, 261.63, 329.63], // Fmaj7
        [196.0, 246.94, 293.66, 392.0],  // G6
      ],
      melody: [523.25, 659.25, 783.99, 659.25, 587.33, 523.25, 440.0, 523.25],
      wave: 'triangle',
      padWave: 'sine',
      ambient: 'ocean',
    },
    {
      id: 'rainy-cafe',
      name: '雨夜咖啡馆',
      nameEn: 'Rainy Café',
      emoji: '🌧️',
      color: '#818cf8',
      bpm: 68,
      chords: [
        [174.61, 220.0, 261.63, 329.63], // Fmaj7
        [164.81, 196.0, 246.94, 293.66], // Em7
        [146.83, 174.61, 220.0, 261.63], // Dm7
        [130.81, 164.81, 196.0, 246.94], // Cmaj7
      ],
      melody: [440.0, 392.0, 329.63, 392.0, 349.23, 329.63, 293.66, 329.63],
      wave: 'sine',
      padWave: 'triangle',
      ambient: 'rain',
    },
    {
      id: 'neon-walk',
      name: '霓虹漫步',
      nameEn: 'Neon Walk',
      emoji: '🌃',
      color: '#f472b6',
      bpm: 96,
      chords: [
        [220.0, 261.63, 329.63, 392.0],  // Am7
        [174.61, 220.0, 261.63, 329.63], // Fmaj7
        [196.0, 246.94, 293.66, 349.23], // G7
        [164.81, 196.0, 246.94, 329.63], // Em7
      ],
      melody: [659.25, 587.33, 523.25, 659.25, 783.99, 659.25, 587.33, 493.88],
      wave: 'triangle',
      padWave: 'sine',
      ambient: 'none',
    },
    {
      id: 'mountain-breeze',
      name: '山野清风',
      nameEn: 'Mountain Breeze',
      emoji: '🏔️',
      color: '#34d399',
      bpm: 64,
      chords: [
        [196.0, 246.94, 293.66, 392.0],  // G
        [164.81, 196.0, 246.94, 329.63], // Em
        [130.81, 164.81, 196.0, 293.66], // Cadd9
        [146.83, 196.0, 220.0, 293.66],  // Dsus4
      ],
      melody: [587.33, 659.25, 783.99, 659.25, 587.33, 493.88, 440.0, 392.0],
      wave: 'sine',
      padWave: 'sine',
      ambient: 'wind',
    },
    {
      id: 'sunset-train',
      name: '落日列车',
      nameEn: 'Sunset Train',
      emoji: '🚂',
      color: '#fb923c',
      bpm: 74,
      chords: [
        [233.08, 293.66, 349.23, 440.0], // Bbmaj7
        [196.0, 233.08, 293.66, 349.23], // Gm7
        [155.56, 196.0, 233.08, 293.66], // Ebmaj7
        [174.61, 220.0, 261.63, 349.23], // F
      ],
      melody: [587.33, 523.25, 466.16, 440.0, 392.0, 440.0, 466.16, 523.25],
      wave: 'sine',
      padWave: 'sine',
      ambient: 'none',
    },
    {
      id: 'summer-market',
      name: '盛夏市集',
      nameEn: 'Summer Market',
      emoji: '🎉',
      color: '#facc15',
      bpm: 108,
      chords: [
        [261.63, 329.63, 392.0, 440.0],  // C6
        [196.0, 246.94, 293.66, 392.0],  // G
        [220.0, 261.63, 329.63, 440.0],  // Am
        [174.61, 220.0, 261.63, 349.23], // F
      ],
      melody: [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 440.0],
      wave: 'triangle',
      padWave: 'sine',
      ambient: 'none',
    },
    {
      id: 'starry-whisper',
      name: '星空私语',
      nameEn: 'Starry Whisper',
      emoji: '✨',
      color: '#a78bfa',
      bpm: 60,
      chords: [
        [146.83, 174.61, 220.0, 261.63], // Dm7
        [116.54, 146.83, 174.61, 220.0], // Bbmaj7
        [130.81, 164.81, 196.0, 246.94], // Cmaj7
        [110.0, 130.81, 164.81, 196.0],  // Am7
      ],
      melody: [523.25, 440.0, 392.0, 349.23, 329.63, 392.0, 440.0, 523.25],
      wave: 'sine',
      padWave: 'sine',
      ambient: 'none',
    },
    {
      id: 'old-town-jazz',
      name: '旧城慢时光',
      nameEn: 'Old Town Jazz',
      emoji: '🍂',
      color: '#f59e0b',
      bpm: 76,
      chords: [
        [146.83, 174.61, 220.0, 261.63, 329.63], // Dm9
        [196.0, 246.94, 293.66, 349.23, 440.0],  // G13
        [130.81, 164.81, 196.0, 246.94, 293.66], // Cmaj9
        [220.0, 261.63, 329.63, 392.0, 493.88],  // Am9
      ],
      melody: [440.0, 493.88, 523.25, 587.33, 523.25, 493.88, 440.0, 392.0],
      wave: 'sine',
      padWave: 'triangle',
      ambient: 'rain',
    },
  ];

  // ---------------------------------------------------------------------------
  // 2. WEB AUDIO + LOCAL MP3 PLAYER
  // ---------------------------------------------------------------------------
  class MoodPlayer {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.analyser = null;
      this.freqData = null;
      this.mediaDest = null;
      this.audioElSource = null;
      this.timer = null;
      this.ambientNodes = null;
      this.audioEl = null;
      this.objectUrl = null;
      this.isPlaying = false;
      this.volume = 0.55;
      this.currentTrack = null;
      this.step = 0;
      this.listeners = new Set();
    }

    onChange(fn) {
      this.listeners.add(fn);
      return () => this.listeners.delete(fn);
    }

    emit() {
      const snap = {
        isPlaying: this.isPlaying,
        volume: this.volume,
        track: this.currentTrack,
      };
      this.listeners.forEach((fn) => fn(snap));
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.volume * 0.42;

        this.analyser = this.ctx.createAnalyser();
        this.analyser.fftSize = 64;
        this.analyser.smoothingTimeConstant = 0.8;
        this.freqData = new Uint8Array(this.analyser.frequencyBinCount);

        this.masterGain.connect(this.analyser);
        this.analyser.connect(this.ctx.destination);

        if (typeof this.ctx.createMediaStreamDestination === 'function') {
          this.mediaDest = this.ctx.createMediaStreamDestination();
          this.masterGain.connect(this.mediaDest);
        }
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    getAudioStream() {
      this.ensureContext();
      return this.mediaDest ? this.mediaDest.stream : null;
    }

    getSpectrumBars(count = 8) {
      if (!this.isPlaying) return Array(count).fill(0.12);
      if (this.analyser && this.freqData) {
        this.analyser.getByteFrequencyData(this.freqData);
        const bars = [];
        const step = Math.max(1, Math.floor(this.freqData.length / count));
        let sum = 0;
        for (let i = 0; i < count; i++) {
          const v = (this.freqData[i * step] || 0) / 255;
          sum += v;
          bars.push(Math.max(0.14, Math.min(1, v * 1.45)));
        }
        if (sum > 0.05) return bars;
      }
      // Graceful animated fallback when playing an HTMLAudioElement
      const now = performance.now() * 0.006;
      return Array.from({ length: count }, (_, i) =>
        0.25 + 0.55 * Math.abs(Math.sin(now + i * 0.72) * Math.cos(now * 0.43 + i * 0.35))
      );
    }

    setVolume(val) {
      this.volume = Math.max(0, Math.min(1, Number(val)));
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(this.volume * 0.42, this.ctx.currentTime, 0.05);
      }
      if (this.audioEl) {
        this.audioEl.volume = this.volume;
      }
      this.emit();
    }

    stopAmbient() {
      if (this.ambientNodes) {
        try {
          this.ambientNodes.source.stop();
          this.ambientNodes.gain.disconnect();
        } catch (_) {}
        this.ambientNodes = null;
      }
    }

    startAmbient(kind) {
      this.stopAmbient();
      if (!kind || kind === 'none') return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      const sampleRate = ctx.sampleRate;
      const length = sampleRate * 3;
      const buffer = ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        // Pinkish / soft brown noise
        lastOut = (lastOut + 0.035 * white) / 1.035;
        data[i] = lastOut * 2.8;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = kind === 'rain' ? 'bandpass' : 'lowpass';
      filter.frequency.value = kind === 'rain' ? 1100 : kind === 'ocean' ? 420 : 650;
      filter.Q.value = kind === 'rain' ? 0.7 : 0.9;

      const gain = ctx.createGain();
      gain.gain.value = kind === 'rain' ? 0.08 : 0.1;

      source.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      source.start();

      this.ambientNodes = { source, filter, gain };
    }

    playNote(freq, startTime, duration, wave, peakGain) {
      const ctx = this.ctx;
      if (!ctx || !this.masterGain) return;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = wave || 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(wave === 'triangle' ? 1800 : 2400, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.045);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.05);
    }

    stopAllInternal() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
      this.stopAmbient();
      if (this.audioEl) {
        try {
          this.audioEl.pause();
          this.audioEl.src = '';
        } catch (_) {}
        this.audioEl = null;
      }
      if (this.objectUrl) {
        try { URL.revokeObjectURL(this.objectUrl); } catch (_) {}
        this.objectUrl = null;
      }
    }

    async play(track) {
      this.stopAllInternal();
      this.currentTrack = track;
      this.isPlaying = true;
      this.step = 0;

      if (track.type === 'upload' && track.audioBlob) {
        const audio = new Audio();
        audio.loop = true;
        audio.volume = this.volume;
        if (typeof track.audioBlob === 'string') {
          audio.src = track.audioBlob;
        } else {
          this.objectUrl = URL.createObjectURL(track.audioBlob);
          audio.src = this.objectUrl;
        }
        this.audioEl = audio;
        try {
          const ctx = this.ensureContext();
          if (ctx && typeof ctx.createMediaElementSource === 'function') {
            const srcNode = ctx.createMediaElementSource(audio);
            srcNode.connect(this.analyser);
            if (this.mediaDest) srcNode.connect(this.mediaDest);
            this.audioElSource = srcNode;
          }
        } catch (_) {}
        try {
          await audio.play();
        } catch (err) {
          this.isPlaying = false;
        }
        this.emit();
        return;
      }

      const preset = MOOD_PRESETS.find((p) => p.id === track.presetId) || MOOD_PRESETS[0];
      const ctx = this.ensureContext();
      if (!ctx) {
        this.isPlaying = false;
        this.emit();
        return;
      }

      this.startAmbient(preset.ambient);

      const beatSec = 60 / preset.bpm;
      const tick = () => {
        if (!this.isPlaying || !this.ctx) return;
        const now = this.ctx.currentTime + 0.02;
        const chordIdx = Math.floor(this.step / 4) % preset.chords.length;
        const beatInBar = this.step % 4;
        const chord = preset.chords[chordIdx];

        // Soft warm pad chord on beat 0
        if (beatInBar === 0) {
          chord.forEach((f, idx) => {
            this.playNote(f, now + idx * 0.06, beatSec * 3.9, preset.padWave, 0.11);
          });
          // Gentle bass root
          this.playNote(chord[0] / 2, now, beatSec * 3.8, 'sine', 0.16);
        }

        // Gentle arpeggio pluck on every beat
        const arpFreq = chord[beatInBar % chord.length] * 2;
        this.playNote(arpFreq, now + 0.02, beatSec * 1.6, preset.wave, 0.085);

        // Delicate melody note every 2 beats
        if (beatInBar === 0 || beatInBar === 2) {
          const mIdx = Math.floor(this.step / 2) % preset.melody.length;
          const mFreq = preset.melody[mIdx];
          this.playNote(mFreq, now + beatSec * 0.5, beatSec * 1.9, 'sine', 0.09);
        }

        this.step++;
      };

      tick();
      this.timer = setInterval(tick, beatSec * 1000);
      this.emit();
    }

    toggle() {
      if (!this.currentTrack) return;
      if (this.isPlaying) {
        this.pause();
      } else {
        this.play(this.currentTrack);
      }
    }

    pause() {
      this.isPlaying = false;
      this.stopAllInternal();
      this.emit();
    }

    stop() {
      this.isPlaying = false;
      this.currentTrack = null;
      this.stopAllInternal();
      this.emit();
    }
  }

  // ---------------------------------------------------------------------------
  // 3. IMAGE COMPRESSION UTILITY (Keeps Photos Crisp Yet Compact for IndexedDB)
  // ---------------------------------------------------------------------------
  function compressImage(file, maxEdge = 1500, quality = 0.84) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('读取图片失败'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('图片格式不支持'));
        img.onload = () => {
          const makeVariant = (limit, q) => {
            let w = img.naturalWidth || img.width;
            let h = img.naturalHeight || img.height;
            if (w > limit || h > limit) {
              if (w >= h) { h = Math.round((h * limit) / w); w = limit; }
              else { w = Math.round((w * limit) / h); h = limit; }
            }
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const c2d = canvas.getContext('2d');
            c2d.drawImage(img, 0, 0, w, h);
            return canvas.toDataURL('image/jpeg', q);
          };
          try {
            const dataUrl = makeVariant(maxEdge, quality);
            const thumbUrl = makeVariant(360, 0.72);
            resolve({ dataUrl, thumbUrl });
          } catch (e) {
            resolve({ dataUrl: reader.result, thumbUrl: reader.result });
          }
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('读取音频文件失败'));
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
  }

  // ---------------------------------------------------------------------------
  // 4. INDEXEDDB TRAVEL STORAGE (with seamless localStorage fallback)
  // ---------------------------------------------------------------------------
  const DB_NAME = 'WorldTravelGlobeDB';
  const DB_VERSION = 1;
  const LS_FALLBACK_KEY = 'world_travel_globe_fallback_v1';

  class TravelStore {
    constructor() {
      this.db = null;
      this.useFallback = false;
      this.memCache = { memories: {}, customCities: {}, blobs: {} };
    }

    async init() {
      if (!global.indexedDB) {
        this.useFallback = true;
        this._loadFallback();
        return;
      }
      try {
        this.db = await new Promise((resolve, reject) => {
          const req = global.indexedDB.open(DB_NAME, DB_VERSION);
          req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains('memories')) {
              db.createObjectStore('memories', { keyPath: 'cityKey' });
            }
            if (!db.objectStoreNames.contains('customCities')) {
              db.createObjectStore('customCities', { keyPath: 'cityKey' });
            }
            if (!db.objectStoreNames.contains('blobs')) {
              db.createObjectStore('blobs', { keyPath: 'id' });
            }
          };
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error);
        });
      } catch (_) {
        this.useFallback = true;
        this._loadFallback();
      }
    }

    _loadFallback() {
      try {
        const raw = localStorage.getItem(LS_FALLBACK_KEY);
        if (raw) this.memCache = JSON.parse(raw);
      } catch (_) {}
    }

    _saveFallback() {
      try {
        localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(this.memCache));
      } catch (_) {}
    }

    _tx(storeName, mode, fn) {
      return new Promise((resolve, reject) => {
        const tx = this.db.transaction(storeName, mode);
        const store = tx.objectStore(storeName);
        const req = fn(store);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }

    async getAllMemories() {
      if (this.useFallback) return Object.values(this.memCache.memories || {});
      return this._tx('memories', 'readonly', (s) => s.getAll());
    }

    async saveMemory(memory) {
      if (this.useFallback) {
        this.memCache.memories[memory.cityKey] = memory;
        this._saveFallback();
        return;
      }
      await this._tx('memories', 'readwrite', (s) => s.put(memory));
    }

    async deleteMemory(cityKey) {
      if (this.useFallback) {
        const mem = this.memCache.memories[cityKey];
        if (mem) {
          (mem.photos || []).forEach((p) => { delete this.memCache.blobs[p.id]; });
          if (mem.song && mem.song.audioId) delete this.memCache.blobs[mem.song.audioId];
          delete this.memCache.memories[cityKey];
          this._saveFallback();
        }
        return;
      }
      const mem = await this._tx('memories', 'readonly', (s) => s.get(cityKey));
      if (mem) {
        for (const p of (mem.photos || [])) {
          await this.deleteBlob(p.id);
        }
        if (mem.song && mem.song.audioId) {
          await this.deleteBlob(mem.song.audioId);
        }
      }
      await this._tx('memories', 'readwrite', (s) => s.delete(cityKey));
    }

    async getAllCustomCities() {
      if (this.useFallback) return Object.values(this.memCache.customCities || {});
      return this._tx('customCities', 'readonly', (s) => s.getAll());
    }

    async saveCustomCity(city) {
      if (this.useFallback) {
        this.memCache.customCities[city.cityKey] = city;
        this._saveFallback();
        return;
      }
      await this._tx('customCities', 'readwrite', (s) => s.put(city));
    }

    async deleteCustomCity(cityKey) {
      if (this.useFallback) {
        delete this.memCache.customCities[cityKey];
        this._saveFallback();
        return;
      }
      await this._tx('customCities', 'readwrite', (s) => s.delete(cityKey));
    }

    async saveBlob(id, payload) {
      const record = { id, ...payload };
      if (this.useFallback) {
        this.memCache.blobs[id] = record;
        this._saveFallback();
        return;
      }
      await this._tx('blobs', 'readwrite', (s) => s.put(record));
    }

    async getBlob(id) {
      if (!id) return null;
      if (this.useFallback) return this.memCache.blobs[id] || null;
      return this._tx('blobs', 'readonly', (s) => s.get(id));
    }

    async deleteBlob(id) {
      if (!id) return;
      if (this.useFallback) {
        delete this.memCache.blobs[id];
        this._saveFallback();
        return;
      }
      await this._tx('blobs', 'readwrite', (s) => s.delete(id));
    }

    async exportAll() {
      const memories = await this.getAllMemories();
      const customCities = await this.getAllCustomCities();
      let blobs = [];
      if (this.useFallback) {
        blobs = Object.values(this.memCache.blobs || {});
      } else {
        blobs = await this._tx('blobs', 'readonly', (s) => s.getAll());
      }
      return {
        schema: 'world-travel-globe-v1',
        exportedAt: new Date().toISOString(),
        memories,
        customCities,
        blobs,
      };
    }

    async importAll(bundle) {
      if (!bundle || bundle.schema !== 'world-travel-globe-v1') {
        throw new Error('备份文件格式不正确，请选择本应用导出的 .json 记忆备份包');
      }
      for (const c of (bundle.customCities || [])) await this.saveCustomCity(c);
      for (const b of (bundle.blobs || [])) await this.saveBlob(b.id, b);
      for (const m of (bundle.memories || [])) await this.saveMemory(m);
    }
  }

  global.MOOD_PRESETS = MOOD_PRESETS;
  global.MoodPlayer = MoodPlayer;
  global.TravelStore = TravelStore;
  global.compressImage = compressImage;
  global.readFileAsDataUrl = readFileAsDataUrl;
})(window);
