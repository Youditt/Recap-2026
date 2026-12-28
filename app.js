(() => {
  'use strict';

  const STORAGE_KEY = 'recap_3d_book_2026_v8';

  /* =========================================================
     PANDUAN EDIT FOTO & HALAMAN (KHUSUS PEMILIK — TIDAK TAMPIL DI WEB)
     1. Ganti isi `photos` per momen ke path foto/video asli, misal:
        photos: ['assets/photos/momen/1.jpg', ...]
     2. Ganti `style` untuk membedakan tata letak tiap halaman foto:
        - 'zine'      : Majalah + panah catatan tangan (mendukung 4 atau 6 foto)
        - 'scrapbook' : Scrapbook + photo strip + kantong denim
        - 'polaroid'  : Kolase 4 foto polaroid berselotip + prangko momen
        - 'gallery'   : Tata letak bingkai berpasangan + kartu surat berdua
     3. Tekan Shift + E saat buku terbuka untuk unggah foto / edit cepat langsung dari browser.
     ========================================================= */
  const CHAPTER_MOMENTS = [
    {
      name: 'Kembali ke Awal Tahun',
      style: 'zine',
      quote: 'Empat tahun berjalan bersama, dan di awal 2026 senyummu tetap alasan yang sama.',
      sub: 'Potret pembuka tahun 2026 di luar ruangan bersama.',
      photos: [
        'assets/photos/momen/IMG_20260201_173355_206.webp',
        'assets/photos/momen/IMG_20260201_173405_456.webp',
        'assets/photos/momen/IMG_20260201_173417_312.webp',
        'assets/photos/momen/IMG_20260201_173511_340.webp',
        'assets/photos/momen/IMG_20260201_173525_434.webp',
        'assets/photos/momen/IMG_20260201_173548_522.webp'
      ]
    },
    {
      name: 'Buket & Potret Lucu',
      style: 'polaroid',
      quote: 'Dari buket konyol sampai selfie random yang diam-diam paling kusimpan di galeri.',
      sub: 'Hal-hal menggemaskan yang bikin senyum di 2026.',
      photos: [
        'assets/photos/momen/d4667e9f5768b04732cc1b3f0042e483_0.jpeg',
        'assets/photos/momen/IMG-20260415-WA0008.jpg',
        'assets/photos/momen/IMG-20260429-WA0001.jpg',
        'assets/photos/momen/IMG-20260429-WA0002.jpg'
      ]
    },
    {
      name: 'Saling Kabar dari Jauh',
      style: 'gallery',
      quote: 'Sesibuk apa pun harinya di tahun ini, selalu ada satu foto kecil untuk saling menyapa.',
      sub: 'Kabar-kabar kecil di sela kesibukan 2026.',
      photos: [
        'assets/photos/momen/IMG-20260506-WA0004.jpeg',
        'assets/photos/momen/IMG-20260526-WA0003.jpg',
        'assets/photos/momen/IMG-20260526-WA0011.jpg',
        'assets/photos/momen/IMG-20260622-WA0004.jpg'
      ]
    },
    {
      name: 'Kebaya & Hari Spesial',
      style: 'scrapbook',
      quote: 'Ada hari-hari di mana kamu terlihat begitu anggun, sampai waktu seakan ikut berhenti.',
      sub: 'Momen istimewa dan potret paling rapi di 2026.',
      photos: [
        'assets/photos/momen/IMG-20260617-WA0004.jpg',
        'assets/photos/momen/IMG-20260617-WA0005.jpg',
        'assets/photos/momen/Gemini_Generated_Image_7f77c46fea3b2b32.jpeg',
        'assets/photos/momen/IMG-20260615-WA0004.jpeg'
      ]
    },
    {
      name: 'Ekspresi Random & Tawa',
      style: 'polaroid',
      quote: 'Sudah empat tahun bersama, tidak perlu jaim — setiap ekspresi anehmu justru paling kuingat.',
      sub: 'Potret jujur penuh tingkah lucu sepanjang 2026.',
      photos: [
        'assets/photos/momen/IMG-20260701-WA0000.jpg',
        'assets/photos/momen/IMG-20260716-WA0003.jpg',
        'assets/photos/momen/IMG-20260719-WA0007.jpg',
        'assets/photos/momen/IMG-20260805-WA0005.jpg'
      ]
    },
    {
      name: 'Cerita & Senyuman',
      style: 'gallery',
      quote: 'Kadang cukup satu senyum manis lewat kamera untuk membuat hari biasa terasa penuh.',
      sub: 'Kepingan senyum hangat di pertengahan 2026.',
      photos: [
        'assets/photos/momen/IMG-20260809-WA0000.jpeg',
        'assets/photos/momen/IMG-20261003-WA0007.jpg',
        'assets/photos/momen/IMG-20261013-WA0013.jpg',
        'assets/photos/momen/IMG-20261013-WA0027.jpg'
      ]
    },
    {
      name: 'Bangga & Bando Lucu',
      style: 'scrapbook',
      quote: 'Dari momen membanggakan pegang piagam sampai pakai bando kembar wajah sendiri.',
      sub: 'Pencapaian dan kebahagiaan kecil di 2026.',
      photos: [
        'assets/photos/momen/IMG-20261108-WA0015.jpg',
        'assets/photos/momen/IMG-20261113-WA0025.jpg',
        'assets/photos/momen/IMG-20261113-WA0031.jpg',
        'assets/photos/momen/IMG-20261003-WA0005.jpg'
      ]
    },
    {
      name: 'Malam Penutup 2026',
      style: 'zine',
      quote: 'Menutup penghujung 2026 bersama — masih dengan orang yang sama seperti empat tahun lalu.',
      sub: 'Malam hangat menjelang akhir tahun 2026.',
      photos: [
        'assets/photos/momen/IMG-20261217-WA0026.jpg',
        'assets/photos/momen/IMG-20261217-WA0028.jpg',
        'assets/photos/momen/IMG-20261217-WA0007.jpg',
        'assets/photos/momen/IMG-20261217-WA0018.jpg'
      ]
    },
    {
      name: 'Klip Kita Berdua',
      style: 'polaroid',
      quote: 'Bukan cuma foto diam — tawa dan gerak kita berdua di 2026 juga tersimpan hidup di sini.',
      sub: 'Klip singkat kita berdua sepanjang 2026.',
      photos: [
        'assets/photos/momen/2026-02-16-212750204.mp4',
        'assets/photos/momen/2026-02-16-213915221.mp4',
        'assets/photos/momen/5e97db8745396d6ffda6eb75a7267803.mp4',
        'assets/photos/momen/2026-12-05-220400380.mp4'
      ]
    }
  ];

  const NOTES = [
    ['Mengawali lembaran 2026 dengan tawa paling lepas', 'Senyum kecil yang bikin hari langsung adem', 'Dua jari, tiga jari, yang penting tetap berdua', 'Selalu nyaman bersandar di bahumu'],
    ['Buket bunga paling unik sedunia versi kita', 'Senyum manisnya pas lagi kirim foto gemas', 'Gaya andalan lengkap pakai rol poni', 'Semua versi lucu kamu yang wajib disimpan'],
    ['Salam dua jari di sela kesibukan hari itu', 'Tetap sempat berkabar meski jauh sebentar', 'Jempol tanda semuanya aman terkendali', 'Ekspresi manja sebelum istirahat malam'],
    ['Anggun banget pakai kebaya putih & bunga', 'Hari spesial yang bikin makin bangga punya kamu', 'Potret cerah di beranda kayu siang itu', 'Selalu suka lihat versi rapi dan santainya'],
    ['Muka serius mikirin mau jajan apa nanti', 'Senyum jahil yang langsung bikin ikut ketawa', 'Close-up gemas di sela hari yang sibuk', 'Jaket biru dengan gaya paling kocak'],
    ['Senyum tenang di ruang penuh cerita', 'Tatapan manis pas lagi di perjalanan', 'Ketawa sampai mata ikut menyipit', 'Dua jari penuh semangat di bulan Oktober'],
    ['Bangga banget melihatmu pegang piagam ini', 'Bando lucu dengan dua wajah mini kamu', 'Kolase empat kotak penuh hati', 'Bersyukur selalu ada tawa dan kehangatan'],
    ['Malam tenang di taman penghujung Desember', 'Senyum manis dengan jaket biru andalan', 'Gaya imut pakai gelang merah-putih kesayangan', 'Empat tahun sudah, 2026 tetap terasa indah'],
    ['Klip joget kompak kita di bulan Februari', 'Baju putih & loreng selalu kompak gerak', 'Semua gerak konyol terekam rapi di 2026', 'Sampai Desember tetap duduk bareng kayak gini']
  ];

  function createDefaultBook() {
    const spreads = [];
    CHAPTER_MOMENTS.forEach((m, i) => {
      // Spread A: 1 halaman penuh bertuliskan BAB X + Judul Momen
      spreads.push({
        id: `bab-${i + 1}-title`,
        type: 'chapter-title',
        monthIdx: i,
        chapterNum: i + 1,
        momentName: m.name,
        monthName: m.name,
        style: m.style,
        heading: `BAB ${i + 1}`,
        subtitle: m.name.toUpperCase(),
        quote: m.quote,
        notes: [...NOTES[i]],
        photos: [...m.photos]
      });
      // Spread B: Ganti halaman -> Foto/klip kenangan momen tersebut
      spreads.push({
        id: `bab-${i + 1}-photos`,
        type: 'month-photos',
        monthIdx: i,
        chapterNum: i + 1,
        momentName: m.name,
        monthName: m.name,
        style: m.style,
        heading: `BAB ${i + 1}: ${m.name.toUpperCase()}`,
        subtitle: m.sub,
        notes: [...NOTES[i]],
        photos: [...m.photos]
      });
    });

    spreads.push({
      id: 'end-of-year',
      type: 'end',
      style: 'end',
      heading: 'END OF THE YEAR',
      subtitle: 'Empat tahun bersama — dan 2026 jadi salah satu bab paling indah.',
      notes: [
        'Sudah empat tahun kita berjalan beriringan, dan buku kecil ini dibuat khusus untuk merangkum tawa, foto sederhana, klip lucu, dan momen berharga kita sepanjang 2026. Terima kasih sudah tetap jadi rumah paling nyaman di setiap langkahku.',
        'Tertulis penuh cinta di penghujung 2026.',
        '4 Tahun Bersama • Momen 2026',
        'Sampai jumpa di 2027'
      ],
      photos: [
        'assets/photos/momen/IMG_20260201_173417_312.webp',
        'assets/photos/momen/IMG-20260617-WA0004.jpg',
        'assets/photos/momen/IMG-20261217-WA0026.jpg',
        'assets/photos/momen/IMG_20260201_173355_206.webp'
      ]
    });

    return {
      partnerA: 'ME',
      partnerB: 'YOU',
      since: '4 Tahun Bersama • Momen 2026',
      chapters: spreads
    };
  }

  let bookData = loadBook();
  let currentStage = 'desk';
  let currentSpread = 0;
  let isOpeningBook = false;
  let lastWheelNavMs = 0;

  const imgCache = new Map();
  let activeSpreadMedia = [];
  let activeVideoHooks = null;
  let activeEndFilm = null;
  let lastVideoDrawMs = 0;

  const END_FILM_LOOP_MS = 67500;
  const END_FILM_BOOK_RECT = { xMin: 130, xMax: 946, yMin: 692, yMax: 1198 };
  let endFilmElapsedMs = 0;
  let endFilmZoomOpen = false;
  let endFilmDataRef = null;
  let endFilmAudioEl = null;
  let endFilmSavedGramophone = false;

  function loadImage(src) {
    if (!src || String(src).startsWith('analog:')) {
      return Promise.resolve({ isAnalog: true, code: String(src || 'analog:01').split(':')[1] || '01' });
    }
    if (imgCache.has(src)) return imgCache.get(src);
    const isVid = /\.(mp4|webm|mov)$/i.test(String(src));
    if (isVid) {
      const p = new Promise((resolve) => {
        const video = document.createElement('video');
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.setAttribute('muted', '');
        video.setAttribute('playsinline', '');
        video.preload = 'auto';
        let settled = false;
        const finish = (ok) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          if (!ok) {
            resolve(null);
            return;
          }
          resolve({
            isVideo: true,
            video,
            width: video.videoWidth || 720,
            height: video.videoHeight || 1280
          });
        };
        const timer = setTimeout(() => finish(video.readyState >= 2), 4500);
        video.addEventListener('seeked', () => finish(true), { once: true });
        video.addEventListener('loadeddata', () => {
          try {
            if (video.currentTime < 0.2 && video.duration > 0.6) {
              video.currentTime = 0.4;
            } else {
              finish(true);
            }
          } catch {
            finish(true);
          }
        }, { once: true });
        video.addEventListener('error', () => finish(false), { once: true });
        video.src = src;
      });
      imgCache.set(src, p);
      return p;
    }
    const p = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
    imgCache.set(src, p);
    return p;
  }

  function loadBook() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultBook();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.chapters) || parsed.chapters.length < CHAPTER_MOMENTS.length * 2 + 1) {
        return createDefaultBook();
      }
      let migrated = false;
      parsed.chapters.forEach((ch) => {
        if (!Array.isArray(ch.notes)) return;
        const oldIdx = ch.notes.indexOf('Menunggu macet sambil kirim foto dulu');
        if (oldIdx !== -1) {
          ch.notes[oldIdx] = 'Tatapan manis pas lagi di perjalanan';
          migrated = true;
        }
        const oldBab1Idx = ch.notes.indexOf('Empat tahun bareng, pose isengnya gak berubah');
        if (oldBab1Idx !== -1) {
          ch.notes[oldBab1Idx] = NOTES[0][3];
          migrated = true;
        }
        if (Number.isInteger(ch.monthIdx) && NOTES[ch.monthIdx] && (!ch.notes[3] || !String(ch.notes[3]).trim())) {
          ch.notes[3] = NOTES[ch.monthIdx][3];
          migrated = true;
        }
      });
      if (migrated) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
        } catch {
          // Ignore quota limit
        }
      }
      return parsed;
    } catch {
      return createDefaultBook();
    }
  }

  function saveBook() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookData));
    } catch {
      // Ignore quota limit
    }
  }

  /* =========================================================
     STAGE 1: OPENING PARTICLES (GAMBAR 2)
     ========================================================= */
  function initOpeningParticles() {
    const canvas = document.getElementById('opening-particles');
    const ctx = canvas.getContext('2d');
    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const pts = Array.from({ length: 34 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.5 + Math.random() * 2.5,
      vy: -0.22 - Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.25,
      a: 0.25 + Math.random() * 0.65
    }));

    function loop() {
      if (currentStage === 'opening') {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pts.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) {
            p.y = canvas.height + 10;
            p.x = Math.random() * canvas.width;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(247, 212, 140, ${p.a})`;
          ctx.fill();
        });
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* =========================================================
     MUSIC SYNTH
     ========================================================= */
  let audioCtx = null;
  let isMusicOn = false;
  let initialMusicPending = true;
  let musicTimer = null;
  let chordIdx = 0;
  let activeVinylIdx = 0;
  let hoveredVinylIdx = -1;
  let isHoveringGramophone = false;
  let isHoveringVinylBack = false;
  let vinylSwap = null;
  let platterSpinY = 0;
  let lyricGroup = null;
  let lyricPool = [];
  let notePool = [];
  const lyricTextureCache = new Map();
  let lyricNextSpawnMs = 0;
  let noteNextSpawnMs = 0;
  let lyricLineCursor = 0;
  let lyricLaneCursor = 0;
  let noteLaneCursor = 0;
  let lyricStageAlpha = 1;
  let trackAudioEl = null;
  let currentAudioSrc = '';
  let activeOscNodes = [];
  let prevAudioTimeSec = 0;
  let timedCueCursor = 0;

  // Taruh file .mp3/.m4a & foto sampul di folder assets/music/ lalu isi audioSrc & coverSrc di bawah ini
  const VINYL_TRACKS = [
    {
      artist: 'BARASUARA',
      label: 'TERBUANG DALAM WAKTU',
      subtitle: 'Jalaran Sadrah',
      title: 'Terbuang Dalam Waktu',
      artTheme: 'barasuara',
      coverSrc: 'assets/music/barasuara-cover.jpg',
      audioSrc: 'assets/music/barasuara-terbuang.m4a',
      playLine: 'Barasuara — Terbuang Dalam Waktu mulai mengalun...',
      color: '#203E48',
      ring: '#E55B4D',
      tempoMs: 1520,
      wave: 'triangle',
      timedLyrics: [
        { time: 1.2, endTime: 42.2, text: 'Barasuara — Terbuang Dalam Waktu' },
        { time: 42.8, endTime: 49.4, text: 'Teringat seru suaramu, menepis keraguan' },
        { time: 49.6, endTime: 56.8, text: 'Namun dewasa mengubah cara pandang dan keikhlasan' },
        { time: 57.0, endTime: 64.5, text: 'Bersaut dan bergulat, terperai-perai menghilang' },
        { time: 65.2, endTime: 72.2, text: 'Perih yang terasa, sakit yang tak sirna' },
        { time: 73.2, endTime: 82.0, text: 'Harapan akankah ada? Berputar arah...' },
        { time: 82.8, endTime: 90.8, text: 'Angan tenggelam dalam kabut dan amarah' },
        { time: 91.5, endTime: 97.4, text: 'Luka terkuak dan menggebu tanpa arah' },
        { time: 97.6, endTime: 103.5, text: 'Tangis yang terbendung...' },
        { time: 103.8, endTime: 114.5, text: 'Terbuang dalam waktu yang meluruh' },
        { time: 129.5, endTime: 136.8, text: 'Perih yang terasa, sakit yang tak sirna' },
        { time: 137.4, endTime: 146.2, text: 'Harapan akankah ada? Berubah...' },
        { time: 179.4, endTime: 185.0, text: 'Melihatmu bersemi dan bermekaran' },
        { time: 185.2, endTime: 191.2, text: 'Tawa candamu berikan kekuatan' },
        { time: 192.0, endTime: 196.8, text: 'Sisa hariku...' },
        { time: 197.0, endTime: 208.8, text: 'Pagi berganti waktu memelukmu' },
        { time: 209.6, endTime: 216.2, text: 'Kita kan tua dan kehilangan pegangan' },
        { time: 216.5, endTime: 222.8, text: 'Lihat senyummu memberikan kekuatan' },
        { time: 223.4, endTime: 230.0, text: 'Sisa nafasku...' },
        { time: 230.2, endTime: 242.0, text: 'Cinta tak kenal waktu menjagamu' },
        { time: 288.2, endTime: 294.0, text: 'Kita kan tua dan kehilangan pegangan' },
        { time: 294.2, endTime: 300.6, text: 'Lihat senyummu memberikan kekuatan' },
        { time: 301.2, endTime: 305.8, text: 'Sisa nafasku...' },
        { time: 306.0, endTime: 326.0, text: 'Cinta tak kenal waktu menjagamu' }
      ],
      lyrics: [
        'Teringat seru suaramu, menepis keraguan...',
        'Namun dewasa mengubah cara pandang dan keikhlasan',
        'Melihatmu bersemi dan bermekaran',
        'Tawa candamu berikan kekuatan',
        'Kita kan tua dan kehilangan pegangan',
        'Cinta tak kenal waktu menjagamu'
      ],
      chords: [
        [220.0, 261.63, 329.63, 392.0, 440.0],
        [174.61, 220.0, 261.63, 329.63, 392.0],
        [196.0, 246.94, 293.66, 392.0, 440.0],
        [261.63, 329.63, 392.0, 493.88, 523.25]
      ]
    },
    {
      artist: 'TULUS',
      label: 'DIRI',
      subtitle: 'MANUSIA • 2022',
      title: 'Diri — Tulus',
      artTheme: 'tulus',
      coverSrc: 'assets/music/tulus-cover.jpg',
      audioSrc: 'assets/music/tulus-diri.m4a',
      playLine: 'Tulus — Diri mengalir lembut menenangkan hati...',
      color: '#1A437A',
      ring: '#D6E8FF',
      tempoMs: 1580,
      wave: 'sine',
      timedLyrics: [
        { time: 1.7, endTime: 11.6, text: 'Hari ini kau berdamai dengan dirimu sendiri' },
        { time: 11.6, endTime: 21.8, text: 'Kau maafkan semua salahmu, ampuni dirimu' },
        { time: 22.3, endTime: 32.0, text: 'Hari ini ajak lagi dirimu bicara mesra' },
        { time: 34.2, endTime: 42.0, text: 'Berjujurlah pada dirimu, kau bisa percaya' },
        { time: 42.2, endTime: 47.2, text: 'Maafkan semua yang lalu...' },
        { time: 47.8, endTime: 54.8, text: 'Ampuni hati kecilmu' },
        { time: 54.8, endTime: 60.0, text: 'Luka-luka, hilanglah luka...' },
        { time: 60.2, endTime: 64.5, text: 'Biar tenteram yang berkuasa' },
        { time: 64.8, endTime: 69.8, text: 'Kau terlalu berharga untuk luka' },
        { time: 70.2, endTime: 81.8, text: 'Katakan pada dirimu, semua baik-baik saja' },
        { time: 82.0, endTime: 91.5, text: 'Bisikkanlah, terima kasih pada diri sendiri' },
        { time: 92.2, endTime: 101.5, text: 'Hebat dia terus menjagamu dan menyayangimu' },
        { time: 101.8, endTime: 111.5, text: 'Suarakan, bilang padanya jangan paksakan apa pun' },
        { time: 111.8, endTime: 122.0, text: 'Suarakan, ingatkan terus aku makna cukup' },
        { time: 122.4, endTime: 127.5, text: 'Luka-luka, hilanglah luka...' },
        { time: 127.8, endTime: 132.0, text: 'Biar senyum jadi senjata' },
        { time: 132.3, endTime: 137.8, text: 'Kau terlalu berharga untuk luka' },
        { time: 138.0, endTime: 150.5, text: 'Katakan pada dirimu, semua baik-baik saja' },
        { time: 152.3, endTime: 160.2, text: 'Bila lelah, menepilah...' },
        { time: 161.1, endTime: 171.8, text: 'Hayatilah alur napasmu' },
        { time: 172.8, endTime: 177.5, text: 'Luka-luka, hilanglah luka...' },
        { time: 177.8, endTime: 182.0, text: 'Biar tenteram yang berkuasa' },
        { time: 182.2, endTime: 187.8, text: 'Kau terlalu berharga untuk luka' },
        { time: 188.0, endTime: 199.8, text: 'Katakan pada dirimu, semua baik-baik saja' },
        { time: 200.3, endTime: 204.4, text: 'Biar senyum jadi senjata' },
        { time: 204.7, endTime: 210.2, text: 'Kau terlalu berharga untuk luka' },
        { time: 210.6, endTime: 219.2, text: 'Katakan pada dirimu, semua baik-baik saja' },
        { time: 219.4, endTime: 230.0, text: 'Semua baik-baik saja...' }
      ],
      lyrics: [
        'Hari ini kau berdamai dengan dirimu sendiri...',
        'Kau maafkan semua salahmu, ampuni dirimu',
        'Luka-luka, hilanglah luka...',
        'Biar tenteram yang berkuasa',
        'Kau terlalu berharga untuk luka',
        'Katakan pada dirimu, semua baik-baik saja'
      ],
      chords: [
        [196.0, 246.94, 293.66, 369.99, 440.0],
        [164.81, 196.0, 246.94, 293.66, 392.0],
        [261.63, 293.66, 329.63, 392.0, 493.88],
        [293.66, 369.99, 440.0, 523.25, 587.33]
      ]
    },
    {
      artist: 'OVERNIGHT',
      label: 'KITA LEWATI BERDUA',
      subtitle: 'Single • 2024',
      title: 'Kita Lewati Berdua',
      artTheme: 'overnight',
      coverSrc: 'assets/music/overnight-cover.jpg',
      audioSrc: 'assets/music/overnight.m4a',
      playLine: 'Overnight — Kita Lewati Berdua mulai mengisi ruangan...',
      color: '#162038',
      ring: '#E8BE6B',
      tempoMs: 1460,
      wave: 'triangle',
      timedLyrics: [
        { time: 1.2, endTime: 24.8, text: 'Overnight — Kita Lewati Berdua' },
        { time: 25.5, endTime: 35.2, text: 'Sepi menerpa, selimuti kabut jiwa' },
        { time: 36.5, endTime: 48.2, text: 'Menjelma dirimu dalam untaian kata rindu' },
        { time: 49.2, endTime: 61.2, text: 'Semoga jarak yang terbentang segera mereda' },
        { time: 61.4, endTime: 73.6, text: 'Merubah rindu jadi kabar bahagia' },
        { time: 74.1, endTime: 80.5, text: 'Di kala hujan turun deras...' },
        { time: 80.5, endTime: 87.0, text: 'Kala rindunya merasuk jiwa' },
        { time: 87.2, endTime: 92.6, text: 'Tenangkan dirimu, aku bersamamu' },
        { time: 92.6, endTime: 97.4, text: 'Walau tak ku peluk tubuhmu' },
        { time: 97.6, endTime: 103.5, text: 'Ataupun saat gelap tiba...' },
        { time: 103.5, endTime: 110.5, text: 'Mungkin hanya lentera intuisimu' },
        { time: 110.7, endTime: 115.2, text: 'Yang kan membawaku...' },
        { time: 115.2, endTime: 122.0, text: 'Membasuh perih di hatimu' },
        { time: 123.9, endTime: 129.0, text: 'Jangan pergi dulu, oh sayang...' },
        { time: 129.0, endTime: 134.2, text: 'Tetap bersamaku' },
        { time: 134.4, endTime: 140.4, text: 'Ku tau semua tak kan mudah' },
        { time: 140.4, endTime: 146.0, text: 'Jalannya pun akan panjang' },
        { time: 146.2, endTime: 149.2, text: 'Namun percayalah...' },
        { time: 149.2, endTime: 154.1, text: 'Kita kan lewati berdua' },
        { time: 154.3, endTime: 160.2, text: 'Di kala hujan turun deras...' },
        { time: 160.2, endTime: 166.5, text: 'Pekatnya badai mungkin terasa' },
        { time: 166.7, endTime: 172.0, text: 'Tenangkan dirimu, aku bersamamu' },
        { time: 172.0, endTime: 177.5, text: 'Walau tak ku peluk tubuhmu' },
        { time: 177.8, endTime: 183.8, text: 'Ataupun saat gelap tiba...' },
        { time: 183.8, endTime: 190.5, text: 'Mungkin hanya lentera intuisimu' },
        { time: 190.7, endTime: 200.5, text: 'Yang kan membawaku membasuh perih di hatimu' }
      ],
      lyrics: [
        'Sepi menerpa, selimuti kabut jiwa...',
        'Di kala hujan turun deras...',
        'Tenangkan dirimu, aku bersamamu',
        'Mungkin hanya lentera intuisimu...',
        'Jangan pergi dulu, oh sayang...',
        'Namun percayalah, kita kan lewati berdua'
      ],
      chords: [
        [261.63, 329.63, 392.0, 493.88, 523.25],
        [220.0, 261.63, 329.63, 392.0, 440.0],
        [174.61, 220.0, 261.63, 329.63, 392.0],
        [196.0, 246.94, 293.66, 392.0, 440.0]
      ]
    }
  ];

  function fadeOutActiveLyrics() {
    const now = performance.now();
    lyricPool.forEach((slot) => {
      if (slot.active && !slot.fadeOutStart) slot.fadeOutStart = now;
    });
    notePool.forEach((slot) => {
      if (slot.active && !slot.fadeOutStart) slot.fadeOutStart = now;
    });
  }

  function stopActiveOscillators() {
    clearTimeout(musicTimer);
    activeOscNodes.forEach(({ osc, gain }) => {
      try {
        if (audioCtx) {
          gain.gain.cancelScheduledValues(audioCtx.currentTime);
          gain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.04);
        }
        osc.stop((audioCtx ? audioCtx.currentTime : 0) + 0.12);
      } catch {
        // Ignore already-stopped oscillator
      }
    });
    activeOscNodes = [];
  }

  function ensureTrackAudioEl(activeTrack) {
    if (!trackAudioEl) {
      trackAudioEl = new Audio();
      trackAudioEl.loop = false;
      trackAudioEl.volume = 0.72;
      trackAudioEl.preload = 'metadata';
      trackAudioEl.addEventListener('ended', () => {
        if (!isMusicOn || vinylSwap) return;
        const nextIdx = (activeVinylIdx + 1) % VINYL_TRACKS.length;
        selectVinylTrack(nextIdx, true);
      });
    }
    if (activeTrack && activeTrack.audioSrc && currentAudioSrc !== activeTrack.audioSrc) {
      currentAudioSrc = activeTrack.audioSrc;
      trackAudioEl.src = activeTrack.audioSrc;
      trackAudioEl.currentTime = 0;
      prevAudioTimeSec = 0;
      timedCueCursor = 0;
    }
    return trackAudioEl;
  }

  function preloadInitialMusic() {
    const activeTrack = VINYL_TRACKS[activeVinylIdx] || VINYL_TRACKS[0];
    if (activeTrack && activeTrack.audioSrc) {
      ensureTrackAudioEl(activeTrack);
    }
  }

  function stopMusic() {
    isMusicOn = false;
    initialMusicPending = false;
    stopActiveOscillators();
    if (trackAudioEl) {
      trackAudioEl.pause();
    }
    fadeOutActiveLyrics();
    const btn = document.getElementById('music-btn');
    if (btn) {
      btn.setAttribute('aria-pressed', 'false');
      btn.textContent = 'Putar Lagu';
    }
  }

  function detachAudioUnlockListeners() {
    window.removeEventListener('click', unlockAudioOnGesture);
    window.removeEventListener('touchend', unlockAudioOnGesture);
    window.removeEventListener('keydown', unlockAudioOnGesture);
  }

  function startMusicLoop() {
    isMusicOn = true;
    initialMusicPending = false;
    lyricNextSpawnMs = performance.now() + 140;
    noteNextSpawnMs = performance.now() + 260;

    const btn = document.getElementById('music-btn');
    if (btn) {
      btn.setAttribute('aria-pressed', 'true');
      btn.textContent = 'Jeda Lagu';
    }

    const activeTrack = VINYL_TRACKS[activeVinylIdx] || VINYL_TRACKS[0];
    if (activeTrack.audioSrc) {
      stopActiveOscillators();
      const el = ensureTrackAudioEl(activeTrack);
      el.preload = 'auto';
      const playPromise = el.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(() => {
          detachAudioUnlockListeners();
        }).catch(() => {});
      }
      return;
    }

    if (trackAudioEl) {
      trackAudioEl.pause();
    }

    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});

    stopActiveOscillators();

    function step() {
      if (!isMusicOn || !audioCtx) return;
      const track = VINYL_TRACKS[activeVinylIdx] || VINYL_TRACKS[0];
      if (track.audioSrc) return;
      if (audioCtx.state === 'running') {
        const now = audioCtx.currentTime;
        const chord = track.chords[chordIdx % track.chords.length];
        activeOscNodes = activeOscNodes.slice(-16);
        chord.forEach((freq, i) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = i === 0 ? 'sine' : track.wave;
          const startT = now + i * 0.21;
          osc.frequency.setValueAtTime(freq, startT);
          gain.gain.setValueAtTime(0.0001, startT);
          gain.gain.exponentialRampToValueAtTime(i === 0 ? 0.042 : 0.028, startT + 0.09);
          gain.gain.exponentialRampToValueAtTime(0.0001, startT + 1.85);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(startT);
          osc.stop(startT + 1.9);
          activeOscNodes.push({ osc, gain });
        });
      }
      chordIdx += 1;
      musicTimer = setTimeout(step, track.tempoMs);
    }
    step();
  }

  function startEndFilmChorus(resetToStart = false) {
    if (isMusicOn) {
      endFilmSavedGramophone = true;
      stopMusic();
    }
    if (!endFilmAudioEl) {
      endFilmAudioEl = new Audio('assets/music/barasuara-end-reff.m4a');
      endFilmAudioEl.loop = true;
      endFilmAudioEl.volume = 0.85;
      endFilmAudioEl.preload = 'auto';
    }
    if (resetToStart) {
      try {
        endFilmAudioEl.currentTime = 0;
      } catch {
        // Ignore if metadata not loaded yet (default starts at 0 anyway)
      }
      endFilmElapsedMs = 0;
    }
    endFilmAudioEl.play().catch(() => {});
  }

  function stopEndFilmChorus() {
    if (endFilmAudioEl && !endFilmAudioEl.paused) {
      endFilmAudioEl.pause();
    }
    if (endFilmSavedGramophone) {
      endFilmSavedGramophone = false;
      startMusicLoop();
    }
  }

  function unlockAudioOnGesture() {
    if (activeEndFilm && endFilmAudioEl && endFilmAudioEl.paused) {
      startEndFilmChorus(false);
    }
    if (initialMusicPending && !activeEndFilm) {
      startMusicLoop();
      return;
    }
    if (!isMusicOn) {
      return;
    }
    const activeTrack = VINYL_TRACKS[activeVinylIdx] || VINYL_TRACKS[0];
    if (activeTrack.audioSrc && trackAudioEl && trackAudioEl.paused) {
      const p = trackAudioEl.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          detachAudioUnlockListeners();
        }).catch(() => {});
      }
    } else if (!activeTrack.audioSrc && audioCtx) {
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().then(() => {
          detachAudioUnlockListeners();
        }).catch(() => {});
      } else if (audioCtx.state === 'running') {
        detachAudioUnlockListeners();
      }
    } else if (trackAudioEl && !trackAudioEl.paused) {
      detachAudioUnlockListeners();
    }
  }
  window.addEventListener('click', unlockAudioOnGesture, { passive: true });
  window.addEventListener('touchend', unlockAudioOnGesture, { passive: true });
  window.addEventListener('keydown', unlockAudioOnGesture, { passive: true });

  function toggleMusic() {
    if (isMusicOn) {
      stopMusic();
      if (currentStage === 'vinyl') {
        setSubtitleText('Ruangan kembali hening sejenak...');
      }
      return;
    }
    startMusicLoop();
    if (currentStage === 'vinyl') {
      const t = VINYL_TRACKS[activeVinylIdx] || VINYL_TRACKS[0];
      setSubtitleText(t.playLine);
    }
  }

  function selectVinylTrack(idx, autoPlay = true) {
    const safeIdx = ((idx % VINYL_TRACKS.length) + VINYL_TRACKS.length) % VINYL_TRACKS.length;
    if (vinylSwap) return;
    const prevIdx = activeVinylIdx;
    if (safeIdx !== prevIdx) {
      fadeOutActiveLyrics();
      stopActiveOscillators();
      if (trackAudioEl) trackAudioEl.pause();
      lyricLineCursor = 0;
      const outGrp = vinylPickGroups[prevIdx];
      const inGrp = vinylPickGroups[safeIdx];
      const pPos = outGrp.userData.platterPos;
      const outRack = outGrp.userData.rackPos;
      const inRack = inGrp.userData.rackPos;

      const outMidX = THREE.MathUtils.lerp(pPos.x, outRack.x, 0.45) - 0.15;
      const outCurve = new THREE.CatmullRomCurve3([
        pPos.clone(),
        new THREE.Vector3(outMidX, 0.65, 0.20),
        new THREE.Vector3(outRack.x, 0.56, 0.72),
        outRack.clone()
      ], false, 'centripetal', 0.5);

      const inMidX = THREE.MathUtils.lerp(inRack.x, pPos.x, 0.55) + 0.11;
      const inCurve = new THREE.CatmullRomCurve3([
        inRack.clone(),
        new THREE.Vector3(inRack.x, 0.63, inRack.z + 0.02),
        new THREE.Vector3(inMidX, 0.71, 0.34),
        pPos.clone()
      ], false, 'centripetal', 0.5);

      vinylSwap = {
        fromIdx: prevIdx,
        toIdx: safeIdx,
        startMs: performance.now(),
        dur: 1550,
        fromStartSpinY: platterSpinY % (Math.PI * 2),
        outCurve,
        inCurve
      };
      activeVinylIdx = safeIdx;
      platterSpinY = 0;
    }
    chordIdx = 0;
    if (autoPlay) {
      if (!vinylSwap) startMusicLoop();
      else isMusicOn = true;
      if (currentStage === 'vinyl') {
        const t = VINYL_TRACKS[safeIdx];
        setSubtitleText(t.playLine);
      }
    }
  }

  /* =========================================================
     REALISTIC TEXTURE GENERATORS
     ========================================================= */
  const TEX_W = 1024;
  const TEX_H = 1360;

  function createSoftBokehSprite() {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    g.addColorStop(0, 'rgba(255, 242, 200, 1)');
    g.addColorStop(0.35, 'rgba(247, 198, 118, 0.65)');
    g.addColorStop(1, 'rgba(247, 198, 118, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }

  function drawLeatherBumpMap() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 512, 512);
    // Subtle natural leather creases & fine skin grain (not coarse dots)
    for (let i = 0; i < 420; i += 1) {
      const shade = 108 + Math.floor(Math.random() * 36);
      ctx.strokeStyle = `rgb(${shade},${shade},${shade})`;
      ctx.lineWidth = 1 + Math.random() * 1.4;
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + (Math.random() - 0.5) * 28, y + (Math.random() - 0.5) * 28, x + (Math.random() - 0.5) * 44, y + (Math.random() - 0.5) * 44);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 4);
    return tex;
  }

  function drawTanStrapTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 256, 256);
    g.addColorStop(0, '#946235');
    g.addColorStop(0.5, '#704520');
    g.addColorStop(1, '#4C2B10');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);

    // Worn suede scuffs, oil stain patches & flex cracks along strap fold
    for (let i = 0; i < 48; i += 1) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(32, 16, 5, 0.16)' : 'rgba(182, 134, 82, 0.12)';
      ctx.beginPath();
      ctx.ellipse(Math.random() * 256, Math.random() * 256, 10 + Math.random() * 26, 4 + Math.random() * 14, Math.random() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 24; i += 1) {
      ctx.strokeStyle = 'rgba(34, 17, 5, 0.55)';
      ctx.lineWidth = 1.5;
      const cx = 20 + Math.random() * 216;
      const cy = 20 + Math.random() * 216;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + (Math.random() - 0.5) * 34, cy + (Math.random() - 0.5) * 24);
      ctx.stroke();
    }

    // Hand-inked worn edge & dashed saddle stitching (with a few frayed breaks)
    ctx.strokeStyle = '#291507';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, 248, 248);

    ctx.save();
    ctx.setLineDash([12, 9]);
    ctx.strokeStyle = 'rgba(38, 20, 7, 0.78)';
    ctx.lineWidth = 3;
    ctx.strokeRect(18, 18, 220, 220);
    ctx.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function drawSpineWearTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 512;
    const ctx = c.getContext('2d');

    const g = ctx.createLinearGradient(0, 0, 256, 0);
    g.addColorStop(0, '#360C0E');
    g.addColorStop(0.5, '#4E1518');
    g.addColorStop(1, '#360C0E');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 512);

    // Scuffed, rubbed head & tail spine ends (suede leather showing at top & bottom caps)
    [0, 466].forEach((yStart) => {
      const capG = ctx.createLinearGradient(0, yStart, 0, yStart + 46);
      capG.addColorStop(yStart === 0 ? 0 : 1, 'rgba(138, 92, 56, 0.55)');
      capG.addColorStop(yStart === 0 ? 1 : 0, 'rgba(74, 27, 18, 0)');
      ctx.fillStyle = capG;
      ctx.fillRect(0, yStart, 256, 46);
    });

    // Horizontal flex creases & diagonal wear scratches across spine
    for (let y = 28; y < 484; y += 22) {
      ctx.strokeStyle = y % 44 === 0 ? 'rgba(20, 6, 3, 0.55)' : 'rgba(150, 96, 58, 0.16)';
      ctx.lineWidth = y % 66 === 0 ? 2.4 : 1.3;
      ctx.beginPath();
      ctx.moveTo(10, y + (Math.random() - 0.5) * 4);
      ctx.quadraticCurveTo(128, y + (Math.random() - 0.5) * 8, 246, y + (Math.random() - 0.5) * 4);
      ctx.stroke();
    }
    for (let i = 0; i < 40; i += 1) {
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(22, 6, 3, 0.45)' : 'rgba(165, 110, 66, 0.2)';
      ctx.lineWidth = 1.4;
      const sx = Math.random() * 220 + 18;
      const sy = Math.random() * 470 + 20;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + (Math.random() - 0.5) * 42, sy + (Math.random() - 0.5) * 32);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function drawCoverTextureSet() {
    const c = document.createElement('canvas');
    c.width = TEX_W;
    c.height = TEX_H;
    const ctx = c.getContext('2d');

    const rc = document.createElement('canvas');
    rc.width = TEX_W;
    rc.height = TEX_H;
    const rctx = rc.getContext('2d');

    const bc = document.createElement('canvas');
    bc.width = TEX_W;
    bc.height = TEX_H;
    const bctx = bc.getContext('2d');

    // Deep antique romantic crimson-oxblood leather cover (rich, warm, and heirloom-weathered)
    const grad = ctx.createRadialGradient(TEX_W * 0.45, TEX_H * 0.42, 60, TEX_W * 0.5, TEX_H * 0.5, 900);
    grad.addColorStop(0, '#661B1F');
    grad.addColorStop(0.58, '#4A1014');
    grad.addColorStop(1, '#280709');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, TEX_W, TEX_H);

    // High roughness (~0.86) on matte weathered leather, neutral grey on bump
    rctx.fillStyle = '#DCDCDC';
    rctx.fillRect(0, 0, TEX_W, TEX_H);
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, TEX_W, TEX_H);

    // Worn suede-tan rub patches at corners & high-wear edges (exposed underlying leather/board patina)
    const wearSpots = [
      [62, 54, 95, 70],
      [TEX_W - 58, 60, 110, 82],
      [64, TEX_H - 58, 105, 84],
      [TEX_W - 52, TEX_H - 56, 120, 92],
      [TEX_W - 22, TEX_H * 0.32, 48, 160],
      [TEX_W - 20, TEX_H * 0.72, 44, 150],
      [TEX_W * 0.62, TEX_H - 22, 115, 58],
      [TEX_W * 0.78, 18, 92, 42]
    ];
    wearSpots.forEach(([wx, wy, wrx, wry]) => {
      const wg = ctx.createRadialGradient(wx, wy, 4, wx, wy, Math.max(wrx, wry));
      wg.addColorStop(0, 'rgba(156, 106, 66, 0.58)');
      wg.addColorStop(0.55, 'rgba(116, 70, 42, 0.32)');
      wg.addColorStop(1, 'rgba(70, 25, 17, 0)');
      ctx.fillStyle = wg;
      ctx.beginPath();
      ctx.ellipse(wx, wy, wrx, wry, 0, 0, Math.PI * 2);
      ctx.fill();
      rctx.fillStyle = '#E6E6E6';
      rctx.beginPath();
      rctx.ellipse(wx, wy, wrx * 0.6, wry * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    // Dark aged grime / water stains & blotches
    for (let i = 0; i < 18; i += 1) {
      const sx = 80 + Math.random() * (TEX_W - 160);
      const sy = 80 + Math.random() * (TEX_H - 160);
      const sr = 28 + Math.random() * 82;
      const sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, sr);
      sg.addColorStop(0, 'rgba(20, 6, 3, 0.24)');
      sg.addColorStop(1, 'rgba(20, 6, 3, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle distressed leather grain & curved organic micro-scratches (synced onto bumpMap)
    for (let i = 0; i < 720; i += 1) {
      const isHighlight = i % 3 === 0;
      ctx.strokeStyle = isHighlight ? 'rgba(176, 120, 78, 0.065)' : 'rgba(18, 5, 2, 0.16)';
      ctx.lineWidth = 0.7 + Math.random() * 1.1;
      const x = Math.random() * TEX_W;
      const y = Math.random() * TEX_H;
      const cx = x + (Math.random() - 0.5) * 26;
      const cy = y + (Math.random() - 0.5) * 22;
      const x2 = cx + (Math.random() - 0.5) * 24;
      const y2 = cy + (Math.random() - 0.5) * 20;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(cx, cy, x2, y2);
      ctx.stroke();

      if (i % 2 === 0) {
        bctx.strokeStyle = isHighlight ? 'rgb(140,140,140)' : 'rgb(104,104,104)';
        bctx.lineWidth = 1.2;
        bctx.beginPath();
        bctx.moveTo(x, y);
        bctx.quadraticCurveTo(cx, cy, x2, y2);
        bctx.stroke();
      }
    }

    // Deep graphic leather wrinkle/crack clusters at corners & around the V-split (like illustrated reference)
    // Subtle parallel curved leather creases at worn corners & flexing near the V-split
    const wrinkleClusters = [
      [TEX_W * 0.69, TEX_H - 86, 1, -0.35],
      [TEX_W * 0.56, TEX_H - 68, -1, 0.3],
      [TEX_W - 128, TEX_H - 118, 1, -0.6],
      [136, 134, -1, 0.6],
      [TEX_W - 144, 132, 1, 0.55],
      [148, TEX_H - 134, 1, 0.55]
    ];
    wrinkleClusters.forEach(([ox, oy, dir, tilt]) => {
      for (let k = 0; k < 4; k += 1) {
        const px = ox + k * dir * 9;
        const py = oy + (k - 1.5) * 14;
        const len = 34 + (k % 2) * 14;
        const cpX = px + dir * len * 0.52;
        const cpY = py + tilt * len * 0.42;
        const ex = px + dir * len;
        const ey = py + tilt * len * 0.25;
        ctx.strokeStyle = 'rgba(20, 6, 3, 0.44)';
        ctx.lineWidth = 1.4 + (k === 1 ? 0.6 : 0);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.quadraticCurveTo(cpX, cpY, ex, ey);
        ctx.stroke();

        bctx.strokeStyle = 'rgb(64, 64, 64)';
        bctx.lineWidth = 1.8;
        bctx.beginPath();
        bctx.moveTo(px, py);
        bctx.quadraticCurveTo(cpX, cpY, ex, ey);
        bctx.stroke();
      }
    });

    // Natural tapered leather tears & dark rim beveling right around the physical V-notch & edge chips
    const tears = [
      [[TEX_W * 0.624, TEX_H - 106], [TEX_W * 0.638, TEX_H - 166], [TEX_W * 0.628, TEX_H - 220]],
      [[TEX_W * 0.582, TEX_H - 4], [TEX_W * 0.624, TEX_H - 112], [TEX_W * 0.665, TEX_H - 4]],
      [[TEX_W * 0.78, 0], [TEX_W * 0.772, 48], [TEX_W * 0.784, 88], [TEX_W * 0.76, 122]],
      [[TEX_W, TEX_H * 0.27], [TEX_W - 44, TEX_H * 0.262], [TEX_W - 84, TEX_H * 0.285]],
      [[TEX_W, TEX_H * 0.67], [TEX_W - 38, TEX_H * 0.684], [TEX_W - 70, TEX_H * 0.668]],
      [[0, TEX_H * 0.19], [42, TEX_H * 0.184], [86, TEX_H * 0.202], [122, TEX_H * 0.195]],
      [[154, TEX_H - 18], [174, TEX_H - 60], [162, TEX_H - 108], [184, TEX_H - 144]],
      [[TEX_W - 196, 148], [TEX_W - 154, 174], [TEX_W - 122, 166], [TEX_W - 84, 192]]
    ];
    tears.forEach((pts) => {
      for (let s = 0; s < pts.length - 1; s += 1) {
        const taper = 1 - s / pts.length;
        ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgba(126, 78, 46, 0.42)';
        ctx.lineWidth = 6.2 * taper + 1.8;
        ctx.beginPath();
        ctx.moveTo(pts[s][0], pts[s][1]);
        ctx.lineTo(pts[s + 1][0], pts[s + 1][1]);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(14, 3, 2, 0.92)';
        ctx.lineWidth = 3.8 * taper + 1.1;
        ctx.stroke();

        bctx.lineCap = 'round';
        bctx.strokeStyle = 'rgb(28, 28, 28)';
        bctx.lineWidth = 4.5 * taper + 1.2;
        bctx.beginPath();
        bctx.moveTo(pts[s][0], pts[s][1]);
        bctx.lineTo(pts[s + 1][0], pts[s + 1][1]);
        bctx.stroke();
      }
    });

    // Subtle weathered twine stitches mending the lower-left split (with dark needle holes)
    ctx.save();
    [
      [150, TEX_H - 42, 182, TEX_H - 52],
      [156, TEX_H - 66, 186, TEX_H - 76],
      [154, TEX_H - 90, 184, TEX_H - 100],
      [164, TEX_H - 114, 192, TEX_H - 124]
    ].forEach(([x1, y1, x2, y2]) => {
      ctx.fillStyle = 'rgba(14, 4, 2, 0.85)';
      ctx.beginPath();
      ctx.arc(x1, y1, 2.4, 0, Math.PI * 2);
      ctx.arc(x2, y2, 2.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#8F6B46';
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    });
    ctx.restore();

    // Subtle natural fold shadow along spine hinge (no artificial bright highlight stripe)
    const crease = ctx.createLinearGradient(0, 0, 56, 0);
    crease.addColorStop(0, 'rgba(22, 6, 3, 0.28)');
    crease.addColorStop(0.55, 'rgba(18, 5, 3, 0.14)');
    crease.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = crease;
    ctx.fillRect(0, 0, 56, TEX_H);

    // Hand-tooled double leather border frame + romantic gold corner hearts & rose-vine filigree
    ctx.strokeStyle = 'rgba(28, 6, 8, 0.88)';
    ctx.lineWidth = 5;
    ctx.strokeRect(86, 68, TEX_W - 144, TEX_H - 136);
    ctx.lineWidth = 2.5;
    ctx.strokeRect(102, 84, TEX_W - 176, TEX_H - 168);

    const drawGoldHeart = (targetCtx, hx, hy, size, fillStyle, strokeStyle = null, lw = 2.5) => {
      targetCtx.save();
      targetCtx.translate(hx, hy);
      targetCtx.beginPath();
      targetCtx.moveTo(0, size * 0.34);
      targetCtx.bezierCurveTo(-size * 0.05, -size * 0.14, -size * 0.62, -size * 0.14, -size * 0.62, size * 0.28);
      targetCtx.bezierCurveTo(-size * 0.62, size * 0.62, -size * 0.16, size * 0.86, 0, size * 1.05);
      targetCtx.bezierCurveTo(size * 0.16, size * 0.86, size * 0.62, size * 0.62, size * 0.62, size * 0.28);
      targetCtx.bezierCurveTo(size * 0.62, -size * 0.14, size * 0.05, -size * 0.14, 0, size * 0.34);
      targetCtx.closePath();
      if (fillStyle) {
        targetCtx.fillStyle = fillStyle;
        targetCtx.fill();
      }
      if (strokeStyle) {
        targetCtx.strokeStyle = strokeStyle;
        targetCtx.lineWidth = lw;
        targetCtx.stroke();
      }
      targetCtx.restore();
    };

    const drawRomanticBorders = (targetCtx, isRoughness, isBump = false) => {
      targetCtx.save();
      targetCtx.strokeStyle = isBump ? '#A6A6A6' : (isRoughness ? '#525252' : 'rgba(222, 174, 86, 0.72)');
      targetCtx.lineWidth = 2.2;
      targetCtx.strokeRect(110, 92, TEX_W - 192, TEX_H - 184);

      const corners = [
        [118, 102, 1, 1],
        [TEX_W - 92, 102, -1, 1],
        [118, TEX_H - 102, 1, -1],
        [TEX_W - 92, TEX_H - 102, -1, -1]
      ];
      corners.forEach(([cx, cy, sx, sy]) => {
        targetCtx.save();
        targetCtx.translate(cx, cy);
        targetCtx.scale(sx, sy);
        if (!isRoughness && !isBump) {
          targetCtx.strokeStyle = 'rgba(26, 6, 7, 0.82)';
          targetCtx.lineWidth = 4.6;
          targetCtx.beginPath();
          targetCtx.moveTo(0, 96);
          targetCtx.bezierCurveTo(22, 42, 48, 22, 104, 0);
          targetCtx.moveTo(18, 56);
          targetCtx.quadraticCurveTo(42, 42, 58, 18);
          targetCtx.stroke();
        }
        targetCtx.strokeStyle = isBump ? '#B6B6B6' : (isRoughness ? '#4C4C4C' : '#D9A84C');
        targetCtx.lineWidth = 2.6;
        targetCtx.beginPath();
        targetCtx.moveTo(0, 96);
        targetCtx.bezierCurveTo(22, 42, 48, 22, 104, 0);
        targetCtx.moveTo(18, 56);
        targetCtx.quadraticCurveTo(42, 42, 58, 18);
        targetCtx.moveTo(8, 30);
        targetCtx.quadraticCurveTo(26, 20, 32, 8);
        targetCtx.stroke();

        // Dainty embossed corner heart ornament
        targetCtx.save();
        targetCtx.translate(28, 28);
        targetCtx.rotate(-Math.PI / 4);
        drawGoldHeart(
          targetCtx,
          0,
          -12,
          22,
          isBump ? '#B8B8B8' : (isRoughness ? '#4A4A4A' : '#E7BC63'),
          isBump ? '#404040' : (isRoughness ? null : '#260809'),
          2
        );
        targetCtx.restore();
        targetCtx.restore();
      });
      targetCtx.restore();
    };

    drawRomanticBorders(ctx, false, false);
    drawRomanticBorders(rctx, true, false);
    drawRomanticBorders(bctx, false, true);

    // Center Romantic Golden Love-Book Emblem (botanical laurel wreath + dual-tone filigree hearts + ribbon bow)
    const drawLoveBookEmblem = (targetCtx, isRoughness, isBump = false) => {
      const ecx = TEX_W / 2 + 10;
      const ecy = 548;
      const rx = 166;
      const ry = 186;

      targetCtx.save();
      targetCtx.translate(ecx, ecy);

      const goldFill = isBump ? '#B8B8B8' : (isRoughness ? '#464646' : '#E9BD62');
      const goldMid = isBump ? '#A6A6A6' : (isRoughness ? '#4C4C4C' : '#CFA042');
      const goldDeep = isBump ? '#929292' : (isRoughness ? '#525252' : '#9E6E24');
      const inkLine = isBump ? '#3C3C3C' : (isRoughness ? null : '#220607');

      // 1. Delicate oval golden vine ring cradling the love crest
      if (inkLine) {
        targetCtx.strokeStyle = inkLine;
        targetCtx.lineWidth = 10;
        targetCtx.beginPath();
        targetCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        targetCtx.stroke();
      }
      targetCtx.strokeStyle = goldMid;
      targetCtx.lineWidth = 4.8;
      targetCtx.beginPath();
      targetCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      targetCtx.stroke();

      targetCtx.strokeStyle = isBump ? '#9E9E9E' : (isRoughness ? '#525252' : 'rgba(235, 194, 108, 0.55)');
      targetCtx.lineWidth = 2;
      targetCtx.beginPath();
      targetCtx.ellipse(0, 0, rx - 14, ry - 14, 0, 0, Math.PI * 2);
      targetCtx.stroke();

      // 2. Botanical laurel/rose leaves curving symmetrically up both sides of the oval wreath
      for (const side of [-1, 1]) {
        for (let i = 0; i < 11; i += 1) {
          const t = 0.16 + (i / 10) * 0.68; // bottom-to-top arc
          const ang = Math.PI * 0.5 - t * Math.PI; // +PI/2 (bottom) -> -PI/2 (top)
          const lx = side * Math.cos(ang) * rx;
          const ly = Math.sin(ang) * ry;
          const tangent = Math.atan2(Math.cos(ang) * ry, -side * Math.sin(ang) * rx);

          [-0.48, 0.48].forEach((spread) => {
            targetCtx.save();
            targetCtx.translate(lx, ly);
            targetCtx.rotate(tangent + side * spread);
            targetCtx.beginPath();
            targetCtx.moveTo(0, 0);
            targetCtx.quadraticCurveTo(18, -11, 34, 0);
            targetCtx.quadraticCurveTo(18, 11, 0, 0);
            targetCtx.closePath();
            targetCtx.fillStyle = spread > 0 ? goldFill : goldMid;
            targetCtx.fill();
            if (inkLine) {
              targetCtx.strokeStyle = inkLine;
              targetCtx.lineWidth = 2;
              targetCtx.stroke();
            }
            targetCtx.restore();
          });
        }
      }

      // 3. Crown sparkle diamond at top + delicate tied golden bow at bottom of wreath
      targetCtx.save();
      targetCtx.translate(0, -ry - 18);
      targetCtx.beginPath();
      targetCtx.moveTo(0, -24);
      targetCtx.lineTo(14, 0);
      targetCtx.lineTo(0, 24);
      targetCtx.lineTo(-14, 0);
      targetCtx.closePath();
      targetCtx.fillStyle = goldFill;
      targetCtx.fill();
      if (inkLine) {
        targetCtx.strokeStyle = inkLine;
        targetCtx.lineWidth = 2.4;
        targetCtx.stroke();
      }
      targetCtx.restore();

      targetCtx.save();
      targetCtx.translate(0, ry + 4);
      for (const s of [-1, 1]) {
        targetCtx.beginPath();
        targetCtx.moveTo(0, 0);
        targetCtx.bezierCurveTo(s * 24, -22, s * 54, -18, s * 46, 4);
        targetCtx.bezierCurveTo(s * 34, 18, s * 12, 8, 0, 0);
        targetCtx.closePath();
        targetCtx.fillStyle = goldMid;
        targetCtx.fill();
        if (inkLine) {
          targetCtx.strokeStyle = inkLine;
          targetCtx.lineWidth = 2.4;
          targetCtx.stroke();
        }
        targetCtx.beginPath();
        targetCtx.moveTo(s * 4, 4);
        targetCtx.quadraticCurveTo(s * 22, 26, s * 44, 44);
        targetCtx.strokeStyle = inkLine || goldFill;
        targetCtx.lineWidth = inkLine ? 7 : 5;
        targetCtx.lineCap = 'round';
        targetCtx.stroke();
        targetCtx.strokeStyle = goldFill;
        targetCtx.lineWidth = 4;
        targetCtx.stroke();
      }
      targetCtx.restore();

      // 4. Center Hero Double-Layered Sacred Love Heart Crest (sculpted gold halves + inner glowing heart + flanking sparkles)
      // Outer sculpted heart halo
      drawGoldHeart(targetCtx, 0, -96, 176, goldDeep, inkLine, 5.5);

      // Left / right split faceted gold shine inside the hero heart
      targetCtx.save();
      drawGoldHeart(targetCtx, 0, -82, 148, goldFill, inkLine, 3);
      targetCtx.clip();
      targetCtx.fillStyle = goldMid;
      targetCtx.fillRect(-160, -120, 160, 320);
      targetCtx.restore();

      // Inner recessed love-crimson / filigree heart frame + twin intertwined ring loops
      drawGoldHeart(targetCtx, 0, -56, 102, isBump ? '#505050' : (isRoughness ? '#969696' : '#581216'), inkLine, 3.2);
      drawGoldHeart(targetCtx, 0, -40, 74, null, goldFill, 4.2);

      // Two intertwined subtle gold rings at heart center
      [-18, 18].forEach((rxOff, rIdx) => {
        targetCtx.strokeStyle = rIdx === 0 ? goldFill : goldMid;
        targetCtx.lineWidth = 5;
        targetCtx.beginPath();
        targetCtx.arc(rxOff, 8, 22, 0, Math.PI * 2);
        targetCtx.stroke();
      });

      // Tiny 4-point romantic starlight glints flanking the crest
      [[-108, -74, 14], [108, -74, 14], [-98, 72, 10], [98, 72, 10]].forEach(([sx, sy, sr]) => {
        targetCtx.save();
        targetCtx.translate(sx, sy);
        targetCtx.beginPath();
        for (let k = 0; k < 8; k += 1) {
          const ang = (k * Math.PI) / 4;
          const rad = k % 2 === 0 ? sr : sr * 0.28;
          if (k === 0) targetCtx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
          else targetCtx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        }
        targetCtx.closePath();
        targetCtx.fillStyle = goldFill;
        targetCtx.fill();
        targetCtx.restore();
      });

      targetCtx.restore();

      // Romantic embossed gold typography above & below the Love Crest
      targetCtx.textAlign = 'center';
      if (!isRoughness && !isBump) {
        targetCtx.shadowColor = 'rgba(18, 4, 5, 0.88)';
        targetCtx.shadowBlur = 9;
        targetCtx.shadowOffsetY = 3;
      }
      targetCtx.fillStyle = isBump ? '#B0B0B0' : (isRoughness ? '#4A4A4A' : '#F2CB78');
      targetCtx.font = '600 28px "Plus Jakarta Sans", sans-serif';
      targetCtx.fillText('THE BOOK OF LOVE • 2026', ecx, 240);

      targetCtx.font = '700 84px "Cormorant Garamond", Georgia, serif';
      const titleText = `${bookData.partnerA} & ${bookData.partnerB}`;
      targetCtx.fillText(titleText, ecx, 954);

      // Tiny gold hearts flanking ME & YOU
      drawGoldHeart(targetCtx, ecx - 230, 918, 22, goldFill, inkLine, 1.8);
      drawGoldHeart(targetCtx, ecx + 230, 918, 22, goldFill, inkLine, 1.8);

      targetCtx.font = 'italic 500 38px "Cormorant Garamond", Georgia, serif';
      targetCtx.fillText('Our Love Story & Memories', ecx, 1020);

      targetCtx.font = '500 24px "Plus Jakarta Sans", sans-serif';
      targetCtx.fillText(bookData.since, ecx, 1086);
      targetCtx.shadowColor = 'transparent';
    };

    drawLoveBookEmblem(ctx, false, false);
    drawLoveBookEmblem(rctx, true, false);
    drawLoveBookEmblem(bctx, false, true);

    // Light weathered scuff scratches across gold emblem & borders so foil looks authentically aged
    ctx.strokeStyle = 'rgba(42, 14, 9, 0.52)';
    ctx.lineWidth = 2.2;
    [
      [390, 415, 455, 450],
      [585, 610, 665, 645],
      [430, 680, 495, 720],
      [96, 360, 130, 395],
      [TEX_W - 120, 940, TEX_W - 82, 985]
    ].forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    });

    const map = new THREE.CanvasTexture(c);
    map.encoding = THREE.sRGBEncoding;
    const roughnessMap = new THREE.CanvasTexture(rc);
    const bumpMap = new THREE.CanvasTexture(bc);
    if (renderer) {
      const aniso = renderer.capabilities.getMaxAnisotropy();
      map.anisotropy = aniso;
      roughnessMap.anisotropy = aniso;
      bumpMap.anisotropy = aniso;
    }
    return { map, roughnessMap, bumpMap };
  }

  function drawInsideEndpaperTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 680;
    const ctx = c.getContext('2d');

    // Turned-in weathered chestnut leather rim matching outer cover & backCover seamlessly
    const rimGrad = ctx.createLinearGradient(0, 0, 512, 680);
    rimGrad.addColorStop(0, '#4E1D13');
    rimGrad.addColorStop(0.5, '#42170F');
    rimGrad.addColorStop(1, '#31100A');
    ctx.fillStyle = rimGrad;
    ctx.fillRect(0, 0, 512, 680);

    // Worn suede scuffs along inner leather rim & corners
    [
      [24, 28, 42, 34],
      [488, 28, 46, 38],
      [24, 652, 48, 40],
      [488, 652, 48, 42],
      [320, 668, 56, 22]
    ].forEach(([wx, wy, wrx, wry]) => {
      const wg = ctx.createRadialGradient(wx, wy, 2, wx, wy, Math.max(wrx, wry));
      wg.addColorStop(0, 'rgba(148, 98, 60, 0.48)');
      wg.addColorStop(1, 'rgba(70, 25, 17, 0)');
      ctx.fillStyle = wg;
      ctx.beginPath();
      ctx.ellipse(wx, wy, wrx, wry, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    // Subtle dark leather pastedown inset tucked cleanly beneath the open pages
    const pad = 42;
    const g = ctx.createLinearGradient(pad, pad, 512 - pad, 680 - pad);
    g.addColorStop(0, '#36130D');
    g.addColorStop(0.5, '#2A0D09');
    g.addColorStop(1, '#1F0805');
    ctx.fillStyle = g;
    ctx.fillRect(pad, pad, 512 - pad * 2, 680 - pad * 2);

    // Aged smudges & corner tears inside the leather rim & pastedown
    for (let i = 0; i < 12; i += 1) {
      const sx = 24 + Math.random() * 464;
      const sy = 24 + Math.random() * 632;
      const sr = 20 + Math.random() * 48;
      const sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, sr);
      sg.addColorStop(0, 'rgba(14, 4, 2, 0.28)');
      sg.addColorStop(1, 'rgba(14, 4, 2, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = 'rgba(218, 174, 96, 0.24)';
    ctx.lineWidth = 2;
    ctx.strokeRect(pad + 6, pad + 6, 512 - (pad + 6) * 2, 680 - (pad + 6) * 2);

    // Inside edge leather cracks & torn rim splits visible around open pages
    ctx.strokeStyle = 'rgba(12, 3, 2, 0.85)';
    ctx.lineCap = 'round';
    [
      [[318, 680], [322, 646], [312, 616]],
      [[398, 0], [392, 30], [402, 54]],
      [[18, 520], [52, 504], [74, 514]],
      [[496, 188], [462, 198], [442, 186]]
    ].forEach((pts) => {
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let k = 1; k < pts.length; k += 1) ctx.lineTo(pts[k][0], pts[k][1]);
      ctx.stroke();
    });

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function drawPaperEdgeTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#E5D5B6';
    ctx.fillRect(0, 0, 512, 512);

    // Organic hand-inked horizontal wavy page layers + broken/torn signature splits like explorer tome
    for (let y = 10; y < 504; y += 7) {
      const isDeepSplit = y % 63 === 3 || y === 178 || y === 346;
      ctx.strokeStyle = isDeepSplit
        ? 'rgba(24, 10, 4, 0.85)'
        : (y % 14 === 0 ? 'rgba(48, 26, 12, 0.5)' : 'rgba(104, 70, 36, 0.3)');
      ctx.lineWidth = isDeepSplit ? 3.8 : (y % 21 === 0 ? 2.1 : 1.2);
      ctx.beginPath();
      for (let x = 0; x <= 512; x += 24) {
        const dy = Math.sin(x * 0.028 + y * 0.14) * 3.1 + Math.cos(x * 0.07 - y * 0.05) * 1.1;
        if (x === 0) ctx.moveTo(x, y + dy);
        else ctx.lineTo(x, y + dy);
      }
      ctx.stroke();
    }

    // Small dark chipped paper nicks / vertical hairline slits along the stacked pages
    ctx.strokeStyle = 'rgba(22, 9, 4, 0.78)';
    [
      [96, 120, 92, 165],
      [286, 210, 294, 258],
      [340, 310, 334, 372],
      [182, 390, 188, 434]
    ].forEach(([x1, y1, x2, y2]) => {
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    });

    // Thumbed age smudges & foxing spots on page stack
    for (let i = 0; i < 20; i += 1) {
      const sx = Math.random() * 512;
      const sy = 36 + Math.random() * 440;
      const sr = 18 + Math.random() * 48;
      const sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, sr);
      sg.addColorStop(0, 'rgba(84, 50, 22, 0.28)');
      sg.addColorStop(1, 'rgba(84, 50, 22, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    const topAO = ctx.createLinearGradient(0, 0, 0, 74);
    topAO.addColorStop(0, 'rgba(28, 10, 4, 0.56)');
    topAO.addColorStop(1, 'rgba(28, 10, 4, 0)');
    ctx.fillStyle = topAO;
    ctx.fillRect(0, 0, 512, 74);

    const botAO = ctx.createLinearGradient(0, 438, 0, 512);
    botAO.addColorStop(0, 'rgba(28, 10, 4, 0)');
    botAO.addColorStop(1, 'rgba(28, 10, 4, 0.56)');
    ctx.fillStyle = botAO;
    ctx.fillRect(0, 438, 512, 74);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function drawSubPageParchmentTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 680;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#9E7D50';
    ctx.fillRect(0, 0, 512, 680);

    // Subtle aged mottled stains & darker margin AO so exposed sub-sheets look shaded under top tear
    for (let i = 0; i < 24; i += 1) {
      const sx = Math.random() * 512;
      const sy = Math.random() * 680;
      const sr = 28 + Math.random() * 75;
      const sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, sr);
      sg.addColorStop(0, 'rgba(62, 38, 16, 0.28)');
      sg.addColorStop(1, 'rgba(62, 38, 16, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    const edgeFade = (x0, y0, x1, y1, w, h) => {
      const g = ctx.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0, 'rgba(46, 28, 10, 0.62)');
      g.addColorStop(1, 'rgba(46, 28, 10, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(Math.min(x0, x1), Math.min(y0, y1), w, h);
    };
    edgeFade(0, 0, 0, 96, 512, 96);
    edgeFade(0, 680, 0, 584, 512, 96);
    edgeFade(0, 0, 96, 0, 96, 680);
    edgeFade(512, 0, 416, 0, 96, 680);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function drawCascadeFillerPageTexture(variant = 0) {
    const fw = 768;
    const fh = 1020;
    const c = document.createElement('canvas');
    c.width = fw;
    c.height = fh;
    const ctx = c.getContext('2d');

    if (!cachedParchmentRight) cachedParchmentRight = buildParchmentCanvas('right');
    if (!cachedParchmentLeft) cachedParchmentLeft = buildParchmentCanvas('left');
    ctx.drawImage(variant % 2 === 0 ? cachedParchmentRight : cachedParchmentLeft, 0, 0, fw, fh);

    // Vintage double inner margin frame
    ctx.strokeStyle = 'rgba(105, 68, 32, 0.34)';
    ctx.lineWidth = 2;
    ctx.strokeRect(46, 52, fw - 92, fh - 116);
    ctx.strokeStyle = 'rgba(105, 68, 32, 0.16)';
    ctx.lineWidth = 1;
    ctx.strokeRect(56, 62, fw - 112, fh - 136);

    // Symmetric botanical/compass header ornament (reads cleanly from both sides!)
    ctx.strokeStyle = 'rgba(128, 36, 28, 0.58)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(fw / 2 - 140, 108);
    ctx.lineTo(fw / 2 - 26, 108);
    ctx.moveTo(fw / 2 + 26, 108);
    ctx.lineTo(fw / 2 + 140, 108);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(fw / 2, 108, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(fw / 2, 108, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(128, 36, 28, 0.65)';
    ctx.fill();

    // Taped vintage Polaroid photo frame with painted scenic memory silhouette (looks great front & back!)
    const drawMiniPolaroid = (px, py, pw, ph, rotDeg, toneHex, hillShift) => {
      ctx.save();
      ctx.translate(px + pw / 2, py + ph / 2);
      ctx.rotate((rotDeg * Math.PI) / 180);
      ctx.fillStyle = 'rgba(26, 14, 6, 0.24)';
      ctx.fillRect(-pw / 2 + 6, -ph / 2 + 8, pw, ph + 24);
      ctx.fillStyle = '#F3EAD8';
      ctx.fillRect(-pw / 2, -ph / 2, pw, ph + 24);
      ctx.fillStyle = toneHex;
      ctx.fillRect(-pw / 2 + 14, -ph / 2 + 14, pw - 28, ph - 20);

      // Warm sepia sky & horizon hills silhouette inside photo frame
      const sky = ctx.createLinearGradient(0, -ph / 2 + 14, 0, ph / 2 - 6);
      sky.addColorStop(0, 'rgba(218, 174, 114, 0.35)');
      sky.addColorStop(0.6, 'rgba(130, 82, 46, 0.22)');
      sky.addColorStop(1, 'rgba(42, 24, 14, 0.45)');
      ctx.fillStyle = sky;
      ctx.fillRect(-pw / 2 + 14, -ph / 2 + 14, pw - 28, ph - 20);

      ctx.fillStyle = 'rgba(44, 26, 16, 0.55)';
      ctx.beginPath();
      ctx.moveTo(-pw / 2 + 14, ph / 2 - 6);
      ctx.lineTo(-pw / 2 + 14, ph * 0.14);
      ctx.quadraticCurveTo(hillShift, -ph * 0.08, pw / 2 - 14, ph * 0.18);
      ctx.lineTo(pw / 2 - 14, ph / 2 - 6);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(225, 188, 128, 0.4)';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(-pw / 2 + 20, -ph / 2 + 20, pw - 40, ph - 32);

      // Handwritten-style ink squiggle caption at bottom of Polaroid
      ctx.strokeStyle = 'rgba(72, 42, 20, 0.62)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let s = -pw * 0.24; s <= pw * 0.24; s += 10) {
        const sy = ph / 2 + 10 + Math.sin(s * 0.22 + hillShift) * 2.5;
        if (s === -pw * 0.24) ctx.moveTo(s, sy);
        else ctx.lineTo(s, sy);
      }
      ctx.stroke();

      // Washi tape across top of Polaroid
      ctx.fillStyle = 'rgba(235, 220, 186, 0.72)';
      ctx.fillRect(-26, -ph / 2 - 10, 52, 18);
      ctx.restore();
    };

    // Ruled ink diary lines + organic cursive handwriting script strokes (reversible without mirrored letters)
    const drawDiaryScript = (lx, ly, lw, count, lineGap = 44) => {
      for (let i = 0; i < count; i += 1) {
        const yPos = ly + i * lineGap;
        ctx.strokeStyle = 'rgba(112, 74, 38, 0.22)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(lx, yPos + 8);
        ctx.lineTo(lx + lw, yPos + 8);
        ctx.stroke();

        const lineLen = lw * (i === count - 1 ? 0.58 : (0.78 + ((i + variant) % 3) * 0.08));
        ctx.strokeStyle = 'rgba(60, 34, 16, 0.64)';
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        for (let sx = 0; sx <= lineLen; sx += 9) {
          const gap = (sx % 63 > 52) ? 0 : 1;
          const wy = yPos - 2 + Math.sin(sx * 0.28 + i * 1.9 + variant) * 3.8 * gap + Math.cos(sx * 0.61) * 1.6 * gap;
          if (sx === 0) ctx.moveTo(lx + sx, wy);
          else ctx.lineTo(lx + sx, wy);
        }
        ctx.stroke();
      }
    };

    if (variant === 0) {
      drawMiniPolaroid(88, 152, 280, 220, -2.5, '#3E271C', -24);
      drawDiaryScript(88, 456, fw - 176, 7, 46);
      drawMiniPolaroid(408, 192, 268, 200, 3.0, '#4B3124', 18);
    } else if (variant === 1) {
      drawMiniPolaroid(110, 178, 320, 248, 1.8, '#3B281E', -18);
      drawMiniPolaroid(358, 470, 310, 238, -2.2, '#4A2E22', 26);
      drawDiaryScript(88, 782, fw - 176, 3, 42);
    } else if (variant === 2) {
      drawDiaryScript(88, 170, fw - 176, 5, 44);
      drawMiniPolaroid(136, 432, 496, 320, -1.2, '#352219', 12);
      drawDiaryScript(148, 822, fw - 296, 2, 42);
    } else {
      drawMiniPolaroid(86, 154, 270, 210, 2.4, '#432A1E', -14);
      drawMiniPolaroid(402, 168, 278, 215, -2.0, '#392319', 22);
      drawMiniPolaroid(140, 440, 480, 260, 1.1, '#4C3022', -8);
      drawDiaryScript(96, 770, fw - 192, 4, 42);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function drawSmoothWalnutDesk() {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 1024;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(512, 512, 60, 512, 512, 720);
    g.addColorStop(0, '#361F14');
    g.addColorStop(0.55, '#24130B');
    g.addColorStop(1, '#120905');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1024, 1024);

    // Subtle fine organic wood pores (not distracting stripes)
    for (let i = 0; i < 1800; i += 1) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 200, 150, 0.018)' : 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(Math.random() * 1024, Math.random() * 1024, 16 + Math.random() * 48, 1.5);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function drawCoverPhotoInRect(ctx, img, x, y, w, h) {
    if (!img || img.isAnalog) {
      const code = img?.code || '01';
      // Realistic 35mm darkroom analog film slot with subtle light-leak & fine grain
      const bg = ctx.createRadialGradient(x + w * 0.45, y + h * 0.42, w * 0.08, x + w * 0.5, y + h * 0.5, w * 0.85);
      bg.addColorStop(0, '#3C2B23');
      bg.addColorStop(0.6, '#241814');
      bg.addColorStop(1, '#120C0A');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);

      // Subtle warm amber analog light-leak on edge
      const leak = ctx.createLinearGradient(x, y, x + w * 0.4, y + h * 0.5);
      leak.addColorStop(0, 'rgba(225, 130, 62, 0.22)');
      leak.addColorStop(1, 'rgba(225, 130, 62, 0)');
      ctx.fillStyle = leak;
      ctx.fillRect(x, y, w, h);

      // Subtle film grain
      ctx.fillStyle = 'rgba(255, 235, 210, 0.04)';
      for (let i = 0; i < 420; i += 1) {
        ctx.fillRect(x + Math.random() * w, y + Math.random() * h, 1.5, 1.5);
      }

      // Fine hairline viewfinder frame
      ctx.strokeStyle = 'rgba(235, 205, 165, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 16, y + 16, w - 32, h - 32);

      ctx.save();
      ctx.fillStyle = 'rgba(245, 224, 192, 0.85)';
      ctx.textAlign = 'center';
      ctx.font = 'italic 600 26px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(`Frame ${code} — Slot Foto Asli`, x + w / 2, y + h / 2 - 4);
      ctx.fillStyle = 'rgba(217, 185, 145, 0.65)';
      ctx.font = '500 17px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Slot Foto Asli • Arsip 2026', x + w / 2, y + h / 2 + 26);
      ctx.restore();
      return;
    }
    const iw = img.isVideo ? (img.video.videoWidth || img.width || 720) : img.width;
    const ih = img.isVideo ? (img.video.videoHeight || img.height || 1280) : img.height;
    const drawable = img.isVideo ? img.video : img;
    if (!iw || !ih) return;
    const imgRatio = iw / ih;
    const boxRatio = w / h;
    let sx = 0;
    let sy = 0;
    let sw = iw;
    let sh = ih;
    if (imgRatio > boxRatio) {
      sw = ih * boxRatio;
      sx = (iw - sw) / 2;
    } else {
      sh = iw / boxRatio;
      sy = (ih - sh) * 0.35;
    }
    ctx.drawImage(drawable, sx, sy, sw, sh, x, y, w, h);
  }

  function wrapLines(ctx, text, maxWidth) {
    const words = String(text || '').split(/\s+/);
    const lines = [];
    let line = '';
    words.forEach((w) => {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = w;
      } else {
        line = test;
      }
    });
    if (line) lines.push(line);
    return lines;
  }

  function drawMaskingTape(ctx, x, y, w, h, angleDeg) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((angleDeg * Math.PI) / 180);
    ctx.fillStyle = 'rgba(232, 214, 174, 0.72)';
    ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.strokeStyle = 'rgba(180, 155, 110, 0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(-w / 2, -h / 2, w, h);
    ctx.restore();
  }

  function drawTiltedPhoto(ctx, img, cx, cy, w, h, angleDeg) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((angleDeg * Math.PI) / 180);
    ctx.shadowColor = 'rgba(20, 12, 8, 0.28)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 10;
    ctx.fillStyle = '#FAF6EE';
    ctx.fillRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28);
    ctx.shadowColor = 'transparent';
    drawCoverPhotoInRect(ctx, img, -w / 2, -h / 2, w, h);
    if (img && img.isVideo) {
      if (Array.isArray(ctx._videoHooks)) {
        ctx._videoHooks.push({ cx, cy, w, h, angleDeg, img });
      }
      ctx.fillStyle = 'rgba(26, 14, 8, 0.76)';
      ctx.beginPath();
      ctx.arc(w / 2 - 22, -h / 2 + 22, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F7DFAB';
      ctx.beginPath();
      ctx.moveTo(w / 2 - 26, -h / 2 + 15);
      ctx.lineTo(w / 2 - 14, -h / 2 + 22);
      ctx.lineTo(w / 2 - 26, -h / 2 + 29);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    drawMaskingTape(ctx, cx - w * 0.32, cy - h * 0.48, 84, 24, angleDeg - 18);
  }

  function drawCurvedArrow(ctx, x1, y1, cx, cy, x2, y2) {
    ctx.save();
    ctx.strokeStyle = '#241B18';
    ctx.lineWidth = 3.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.stroke();

    const ang = Math.atan2(y2 - cy, x2 - cx);
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 16 * Math.cos(ang - 0.5), y2 - 16 * Math.sin(ang - 0.5));
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 16 * Math.cos(ang + 0.5), y2 - 16 * Math.sin(ang + 0.5));
    ctx.stroke();
    ctx.restore();
  }

  function drawHandText(ctx, text, x, y, maxW, size = 38, color = '#241B18', align = 'left') {
    ctx.save();
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.font = `600 ${size}px "Caveat", cursive`;
    const lines = wrapLines(ctx, text, maxW);
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, x, y + idx * (size * 1.08));
    });
    ctx.restore();
  }

  let cachedParchmentLeft = null;
  let cachedParchmentRight = null;

  function buildValueNoiseGrid(gridSize) {
    const grid = new Float32Array(gridSize * gridSize);
    for (let i = 0; i < grid.length; i += 1) grid[i] = Math.random();
    return grid;
  }

  function sampleBilinear(grid, gridSize, nx, ny) {
    const x = nx * (gridSize - 1);
    const y = ny * (gridSize - 1);
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const x1 = Math.min(gridSize - 1, x0 + 1);
    const y1 = Math.min(gridSize - 1, y0 + 1);
    const fx = x - x0;
    const fy = y - y0;
    const v00 = grid[y0 * gridSize + x0];
    const v10 = grid[y0 * gridSize + x1];
    const v01 = grid[y1 * gridSize + x0];
    const v11 = grid[y1 * gridSize + x1];
    const i1 = v00 + (v10 - v00) * fx;
    const i2 = v01 + (v11 - v01) * fx;
    return i1 + (i2 - i1) * fy;
  }

  function buildParchmentCanvas(side) {
    const c = document.createElement('canvas');
    c.width = TEX_W;
    c.height = TEX_H;
    const ctx = c.getContext('2d');

    // Multi-octave organic parchment cloud noise (authentic old mottled paper!)
    const n1 = buildValueNoiseGrid(12);
    const n2 = buildValueNoiseGrid(32);
    const n3 = buildValueNoiseGrid(96);
    const img = ctx.createImageData(TEX_W, TEX_H);

    for (let y = 0; y < TEX_H; y += 1) {
      const ny = y / TEX_H;
      for (let x = 0; x < TEX_W; x += 1) {
        const nx = x / TEX_W;
        const fbm =
          sampleBilinear(n1, 12, nx, ny) * 0.52 +
          sampleBilinear(n2, 32, nx, ny) * 0.30 +
          sampleBilinear(n3, 96, nx, ny) * 0.18;

        // Distance from outer edges & spine for realistic weathered darkening
        const distLeft = side === 'left' ? nx : 1 - nx;
        const distSpine = side === 'left' ? 1 - nx : nx;
        const edgeDark = Math.pow(Math.max(0, 1 - distLeft * 7.5), 1.8) * 0.34;
        const topBotDark = (Math.pow(Math.max(0, 1 - ny * 11), 2) + Math.pow(Math.max(0, 1 - (1 - ny) * 11), 2)) * 0.28;
        const spineDark = Math.pow(Math.max(0, 1 - distSpine * 9), 2.1) * 0.42;

        const grain = (Math.random() - 0.5) * 0.045;
        const tone = Math.max(0.18, Math.min(1, 0.72 + (fbm - 0.5) * 0.36 - edgeDark - topBotDark - spineDark + grain));

        const idx = (y * TEX_W + x) * 4;
        // Exact warm antique olive-ochre parchment palette matching reference image
        img.data[idx] = Math.round(62 + tone * 168);
        img.data[idx + 1] = Math.round(48 + tone * 140);
        img.data[idx + 2] = Math.round(28 + tone * 102);
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);

    // Subtle wavy antique page edge lines along bottom & outer border
    ctx.save();
    ctx.strokeStyle = 'rgba(58, 38, 18, 0.36)';
    ctx.lineWidth = 2;
    for (let layer = 0; layer < 4; layer += 1) {
      ctx.beginPath();
      const yOff = TEX_H - 8 - layer * 5;
      for (let x = 0; x <= TEX_W; x += 24) {
        const wy = yOff + Math.sin(x * 0.035 + layer * 1.4) * 2.5;
        if (x === 0) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }

    // Ornate antique filigree scroll border along bottom margin (matches reference old book)
    ctx.strokeStyle = 'rgba(92, 60, 26, 0.62)';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    const baseY = TEX_H - 64;
    const count = 7;
    const step = (TEX_W - 140) / count;
    for (let i = 0; i < count; i += 1) {
      const cx = 70 + step * (i + 0.5);
      // Graceful S-volute scrolls + teardrop curl
      ctx.beginPath();
      ctx.arc(cx - 22, baseY, 16, Math.PI * 0.15, Math.PI * 1.65);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 22, baseY, 16, Math.PI * 1.35, Math.PI * 0.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 8, baseY + 6);
      ctx.quadraticCurveTo(cx, baseY - 18, cx + 8, baseY + 6);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, baseY + 12, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(92, 60, 26, 0.55)';
      ctx.fill();
    }

    // Aged interior page damage: faint tea/water tide rings, foxing flecks, dog-ear fold & margin tears
    const outerX = side === 'left' ? 0 : TEX_W;
    const inDir = side === 'left' ? 1 : -1;

    // 1. Soft faded water / tea stain rings near outer corners (keeps central area bright & legible)
    const stainSpots = [
      [outerX + inDir * 88, 102, 56],
      [outerX + inDir * 84, TEX_H - 112, 68],
      [TEX_W * 0.5 + inDir * 240, TEX_H - 68, 48]
    ];
    stainSpots.forEach(([sx, sy, sr]) => {
      const sg = ctx.createRadialGradient(sx, sy, sr * 0.45, sx, sy, sr);
      sg.addColorStop(0, 'rgba(96, 62, 28, 0.03)');
      sg.addColorStop(0.75, 'rgba(84, 52, 22, 0.09)');
      sg.addColorStop(0.92, 'rgba(64, 36, 14, 0.16)');
      sg.addColorStop(1, 'rgba(64, 36, 14, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    });

    // 2. Scattered aged foxing specks along outer & bottom margins
    for (let i = 0; i < 42; i += 1) {
      const nearEdge = i % 2 === 0;
      const fx = nearEdge ? outerX + inDir * (14 + Math.random() * 140) : 60 + Math.random() * (TEX_W - 120);
      const fy = nearEdge ? 30 + Math.random() * (TEX_H - 60) : (Math.random() < 0.5 ? 16 + Math.random() * 90 : TEX_H - 110 + Math.random() * 90);
      const fr = 1.4 + Math.random() * 3.8;
      ctx.fillStyle = `rgba(82, 48, 20, ${0.14 + Math.random() * 0.22})`;
      ctx.beginPath();
      ctx.arc(fx, fy, fr, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Soft dog-ear diagonal fold crease at outer bottom corner
    const foldX = outerX + inDir * 98;
    const foldY = TEX_H - 108;
    const dogGrad = ctx.createLinearGradient(foldX, foldY, outerX, TEX_H);
    dogGrad.addColorStop(0, 'rgba(42, 24, 10, 0.18)');
    dogGrad.addColorStop(0.18, 'rgba(246, 232, 198, 0.10)');
    dogGrad.addColorStop(1, 'rgba(54, 32, 14, 0.16)');
    ctx.fillStyle = dogGrad;
    ctx.beginPath();
    ctx.moveTo(outerX, foldY);
    ctx.lineTo(foldX, TEX_H);
    ctx.lineTo(outerX, TEX_H);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(48, 28, 12, 0.28)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(outerX, foldY);
    ctx.lineTo(foldX, TEX_H);
    ctx.stroke();

    // 4. Delicate tapered paper margin tears & dark deckled border shadow staying safely outside photo frames
    const pageTears = [
      [[outerX, TEX_H * 0.34], [outerX + inDir * 24, TEX_H * 0.334], [outerX + inDir * 44, TEX_H * 0.348]],
      [[outerX, TEX_H * 0.72], [outerX + inDir * 22, TEX_H * 0.728], [outerX + inDir * 40, TEX_H * 0.718]],
      [[TEX_W * 0.68, TEX_H], [TEX_W * 0.672, TEX_H - 30], [TEX_W * 0.684, TEX_H - 54]],
      [[TEX_W * 0.32, 0], [TEX_W * 0.328, 26], [TEX_W * 0.318, 48]]
    ];
    pageTears.forEach((pts) => {
      for (let s = 0; s < pts.length - 1; s += 1) {
        const taper = 1 - s / pts.length;
        ctx.strokeStyle = 'rgba(248, 236, 206, 0.38)';
        ctx.lineWidth = 4.2 * taper + 1.2;
        ctx.beginPath();
        ctx.moveTo(pts[s][0] + 1.5, pts[s][1] + 1.5);
        ctx.lineTo(pts[s + 1][0] + 1.5, pts[s + 1][1] + 1.5);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(34, 18, 8, 0.78)';
        ctx.lineWidth = 2.4 * taper + 0.8;
        ctx.beginPath();
        ctx.moveTo(pts[s][0], pts[s][1]);
        ctx.lineTo(pts[s + 1][0], pts[s + 1][1]);
        ctx.stroke();
      }
    });
    ctx.restore();

    return c;
  }

  function drawAgedParchmentBase(ctx, side) {
    if (!cachedParchmentLeft) cachedParchmentLeft = buildParchmentCanvas('left');
    if (!cachedParchmentRight) cachedParchmentRight = buildParchmentCanvas('right');
    ctx.drawImage(side === 'left' ? cachedParchmentLeft : cachedParchmentRight, 0, 0);
  }

  function addPageGutterShading(ctx, side) {
    const g = side === 'left'
      ? ctx.createLinearGradient(TEX_W - 140, 0, TEX_W, 0)
      : ctx.createLinearGradient(0, 0, 140, 0);
    if (side === 'left') {
      g.addColorStop(0, 'rgba(30, 18, 8, 0)');
      g.addColorStop(0.65, 'rgba(30, 18, 8, 0.16)');
      g.addColorStop(1, 'rgba(20, 10, 4, 0.45)');
      ctx.fillStyle = g;
      ctx.fillRect(TEX_W - 140, 0, 140, TEX_H);
    } else {
      g.addColorStop(0, 'rgba(20, 10, 4, 0.45)');
      g.addColorStop(0.35, 'rgba(30, 18, 8, 0.16)');
      g.addColorStop(1, 'rgba(30, 18, 8, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 140, TEX_H);
    }
  }

  const FILM_BUF_SCALE = 2;
  const _sceneWorkCanvas = document.createElement('canvas');
  _sceneWorkCanvas.width = 780 * FILM_BUF_SCALE;
  _sceneWorkCanvas.height = 439 * FILM_BUF_SCALE;
  const _sceneWorkCtx = _sceneWorkCanvas.getContext('2d');

  const _fxBrushCanvas = document.createElement('canvas');
  _fxBrushCanvas.width = 780 * FILM_BUF_SCALE;
  _fxBrushCanvas.height = 439 * FILM_BUF_SCALE;
  const _fxBrushCtx = _fxBrushCanvas.getContext('2d');

  const _grayFilmCache = new WeakMap();

  function getGrayscaleFilmPair(img) {
    if (!img || !img.width || !img.height) return null;
    if (_grayFilmCache.has(img)) return _grayFilmCache.get(img);

    const maxW = 960;
    const scale = Math.min(1, maxW / img.width);
    const w = Math.max(1, Math.round(img.width * scale));
    const h = Math.max(1, Math.round(img.height * scale));

    const crisp = document.createElement('canvas');
    crisp.width = w;
    crisp.height = h;
    const cctx = crisp.getContext('2d');
    cctx.drawImage(img, 0, 0, w, h);

    try {
      const imgData = cctx.getImageData(0, 0, w, h);
      const d = imgData.data;
      for (let i = 0; i < d.length; i += 4) {
        const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        const boosted = Math.max(0, Math.min(255, (lum - 128) * 1.16 + 123));
        d[i] = boosted;
        d[i + 1] = boosted;
        d[i + 2] = boosted;
      }
      cctx.putImageData(imgData, 0, 0);
    } catch {
      cctx.globalCompositeOperation = 'saturation';
      cctx.fillStyle = '#808080';
      cctx.fillRect(0, 0, w, h);
      cctx.globalCompositeOperation = 'source-over';
    }

    const bw = Math.max(16, Math.round(w * 0.22));
    const bh = Math.max(16, Math.round(h * 0.22));
    const tiny = document.createElement('canvas');
    tiny.width = bw;
    tiny.height = bh;
    const tctx = tiny.getContext('2d');
    tctx.imageSmoothingEnabled = true;
    tctx.imageSmoothingQuality = 'high';
    tctx.drawImage(crisp, 0, 0, bw, bh);

    const soft = document.createElement('canvas');
    soft.width = Math.max(32, Math.round(w * 0.5));
    soft.height = Math.max(32, Math.round(h * 0.5));
    const sctx2 = soft.getContext('2d');
    sctx2.imageSmoothingEnabled = true;
    sctx2.imageSmoothingQuality = 'high';
    sctx2.drawImage(tiny, 0, 0, soft.width, soft.height);

    const pair = { crisp, soft };
    _grayFilmCache.set(img, pair);
    return pair;
  }

  function drawEndAnimeFilmFrame(ctx, film, elapsedMs) {
    if (!ctx || !film) return;
    const { fx, fy, fw, fh, imgs } = film;
    const t = ((elapsedMs % END_FILM_LOOP_MS) + END_FILM_LOOP_MS) % END_FILM_LOOP_MS;
    const sec = t / 1000;

    // Logical design space 780x439 scales cleanly to both the 3D book texture and 1280x720+ fullscreen
    const LW = 780;
    const LH = 439;
    const topBarH = 48;
    const botBarH = 58;
    const vx = 0;
    const vy = topBarH;
    const vw = LW;
    const vh = LH - topBarH - botBarH;

    const easeInOut = (x) => {
      const c = Math.max(0, Math.min(1, x));
      return c * c * (3 - 2 * c);
    };

    const sceneFade = (startS, endS, fi = 0.6, fo = 0.6) => {
      const aIn = Math.min(1, Math.max(0, (sec - startS) / fi));
      const aOut = Math.min(1, Math.max(0, (endS - sec) / fo));
      return aIn * aOut;
    };

    const useWorkBuf = (sec >= 4.0 && sec < 21.5) || (sec >= 60.0 && sec < 64.5);
    const sCtx = useWorkBuf ? _sceneWorkCtx : ctx;
    if (useWorkBuf) {
      _sceneWorkCtx.setTransform(1, 0, 0, 1, 0, 0);
      _sceneWorkCtx.clearRect(0, 0, _sceneWorkCanvas.width, _sceneWorkCanvas.height);
      _sceneWorkCtx.setTransform(FILM_BUF_SCALE, 0, 0, FILM_BUF_SCALE, 0, 0);
    }
    let masterViewportAlpha = 1;

    const drawKenBurns = (img, p, z0, z1, px0, py0, px1, py1, alpha = 1, targetCtx = sCtx) => {
      if (!img || !img.width || !img.height || alpha <= 0.005) return;
      const e = easeInOut(p);
      const z = z0 + (z1 - z0) * e;
      const px = px0 + (px1 - px0) * e;
      const py = py0 + (py1 - py0) * e;
      targetCtx.save();
      targetCtx.globalAlpha = Math.max(0, Math.min(1, alpha));
      targetCtx.translate(vx + vw / 2 + px * vw, vy + vh / 2 + py * vh);
      targetCtx.scale(z, z);
      drawCoverPhotoInRect(targetCtx, img, -vw / 2, -vh / 2, vw, vh);
      targetCtx.restore();
    };

    const withCoverSpace = (img, p, z0, z1, px0, py0, px1, py1, alpha, fn, targetCtx = sCtx) => {
      if (!img || !img.width || !img.height || alpha <= 0.005) return;
      const iw = img.width;
      const ih = img.height;
      const imgRatio = iw / ih;
      const boxRatio = vw / vh;
      let sx = 0, sy = 0, sw = iw, sh = ih;
      if (imgRatio > boxRatio) {
        sw = ih * boxRatio;
        sx = (iw - sw) / 2;
      } else {
        sh = iw / boxRatio;
        sy = (ih - sh) * 0.35;
      }
      const k = vw / sw;
      const e = easeInOut(p);
      const z = z0 + (z1 - z0) * e;
      const px = px0 + (px1 - px0) * e;
      const py = py0 + (py1 - py0) * e;

      const mapPt = (u, v) => ({
        x: -vw / 2 + ((u * iw - sx) / sw) * vw,
        y: -vh / 2 + ((v * ih - sy) / sh) * vh
      });

      const drawWaveZone = (u, v, ru, rv, opts = {}) => {
        const pt = mapPt(u, v);
        const rx = ru * iw * k;
        const ry = rv * ih * k;
        const amp = opts.amp ?? 2.8;
        const freq = opts.freq ?? 2.3;
        const phase = opts.phase ?? 0;
        const waves = opts.waves ?? 1.25;
        const bands = opts.bands ?? 28;

        const srcX = Math.max(0, (u - ru * 1.15) * iw);
        const srcMaxW = Math.min(iw - srcX, ru * 2.3 * iw);
        const destX0 = -vw / 2 + ((srcX - sx) / sw) * vw;
        const destW = srcMaxW * k;
        const yTop = v - rv;
        const sliceUvH = (rv * 2) / bands;
        const sliceSrcH = sliceUvH * ih;

        const bctx = _fxBrushCtx;
        bctx.setTransform(1, 0, 0, 1, 0, 0);
        bctx.clearRect(0, 0, _fxBrushCanvas.width, _fxBrushCanvas.height);
        bctx.save();
        bctx.setTransform(FILM_BUF_SCALE, 0, 0, FILM_BUF_SCALE, 0, 0);
        bctx.beginPath();
        bctx.rect(vx, vy, vw, vh);
        bctx.clip();
        bctx.translate(vx + vw / 2 + px * vw, vy + vh / 2 + py * vh);
        bctx.scale(z, z);

        // Draw strictly contiguous, non-overlapping strips at 100% opacity so zero horizontal scanlines ever form
        for (let i = 0; i < bands; i++) {
          const t = (i + 0.5) / bands;
          const env = Math.pow(Math.sin(t * Math.PI), 1.35);
          const dx = Math.sin(sec * freq + t * waves * Math.PI * 2 + phase) * amp * env;
          const curSrcY = Math.max(0, (yTop + i * sliceUvH) * ih);
          const nextSrcY = Math.min(ih, (yTop + (i + 1) * sliceUvH) * ih);
          const curDestY = -vh / 2 + ((curSrcY - sy) / sh) * vh;
          const nextDestY = -vh / 2 + ((nextSrcY - sy) / sh) * vh;
          const curDestH = Math.max(0.5, nextDestY - curDestY);
          // 0.5px overlap inside opaque 100% _fxBrushCtx eliminates subpixel seams without any alpha striping
          bctx.drawImage(img, srcX, curSrcY, srcMaxW, Math.max(0.5, nextSrcY - curSrcY), destX0 + dx, curDestY, destW, curDestH + 0.5);
        }

        // Feather entire elliptical patch cleanly to alpha 0 at perimeter via destination-in gradient
        bctx.globalCompositeOperation = 'destination-in';
        bctx.translate(pt.x, pt.y);
        bctx.scale(1, Math.max(0.1, ry / Math.max(1, rx)));
        const maskG = bctx.createRadialGradient(0, 0, rx * 0.22, 0, 0, rx * 0.96);
        maskG.addColorStop(0, 'rgba(0, 0, 0, 1)');
        maskG.addColorStop(0.55, 'rgba(0, 0, 0, 0.72)');
        maskG.addColorStop(0.85, 'rgba(0, 0, 0, 0.18)');
        maskG.addColorStop(1, 'rgba(0, 0, 0, 0)');
        bctx.fillStyle = maskG;
        bctx.beginPath();
        bctx.arc(0, 0, rx, 0, Math.PI * 2);
        bctx.fill();
        bctx.restore();

        // Stamp feathered brush cleanly onto target canvas without any extra opacity stacking
        targetCtx.save();
        if (targetCtx === _sceneWorkCtx) {
          targetCtx.setTransform(FILM_BUF_SCALE, 0, 0, FILM_BUF_SCALE, 0, 0);
        }
        targetCtx.globalAlpha = Math.max(0, Math.min(1, alpha));
        targetCtx.drawImage(
          _fxBrushCanvas,
          vx * FILM_BUF_SCALE,
          vy * FILM_BUF_SCALE,
          vw * FILM_BUF_SCALE,
          vh * FILM_BUF_SCALE,
          vx,
          vy,
          vw,
          vh
        );
        targetCtx.restore();
      };

      const drawGlowSpot = (u, v, ru, colorRgba, pulseFreq = 2.0, phase = 0) => {
        const pt = mapPt(u, v);
        const r = ru * iw * k;
        const lum = 0.72 + 0.28 * Math.sin(sec * pulseFreq + phase);
        targetCtx.save();
        targetCtx.globalAlpha *= lum;
        const g = targetCtx.createRadialGradient(pt.x, pt.y, 1, pt.x, pt.y, r);
        g.addColorStop(0, colorRgba);
        g.addColorStop(1, 'rgba(255, 255, 255, 0)');
        targetCtx.fillStyle = g;
        targetCtx.beginPath();
        targetCtx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.restore();
      };

      targetCtx.save();
      targetCtx.globalAlpha = Math.max(0, Math.min(1, alpha));
      targetCtx.translate(vx + vw / 2 + px * vw, vy + vh / 2 + py * vh);
      targetCtx.scale(z, z);
      fn({ mapPt, k, iw, ih, drawWaveZone, drawGlowSpot, targetCtx });
      targetCtx.restore();
    };

    const drawCursor = (cx, cy, clicking) => {
      ctx.save();
      ctx.translate(cx, cy);
      const sc = clicking ? 0.84 : 1;
      ctx.scale(sc, sc);
      ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 2;
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#141418';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 26);
      ctx.lineTo(7, 20);
      ctx.lineTo(13, 30);
      ctx.lineTo(17, 28);
      ctx.lineTo(11, 18);
      ctx.lineTo(20, 17);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };

    ctx.save();
    ctx.beginPath();
    ctx.rect(fx, fy, fw, fh);
    ctx.clip();
    ctx.translate(fx, fy);
    ctx.scale(fw / LW, fh / LH);

    ctx.fillStyle = '#09090C';
    ctx.fillRect(0, 0, LW, LH);

    ctx.save();
    ctx.beginPath();
    ctx.rect(vx, vy, vw, vh);
    ctx.clip();

    ctx.fillStyle = '#0E0B0E';
    ctx.fillRect(vx, vy, vw, vh);

    const [
      imgMonitor,
      imgBoySmile,
      imgCamera,
      imgHer,
      imgTogether,
      imgFebAnime,
      imgNovAnime,
      imgDecAnime,
      imgMonitorFg,
      imgBoySmileFg,
      imgCameraFg,
      imgHerFg,
      imgTogetherFg
    ] = imgs;

    // Foreground subject callbacks drawn AFTER the 2D lyric layer so lyrics appear behind people/cards
    const fgPasses = [];

    if (sec < 4.0) {
      // Scene 1 (0-4s): Solid minimal dark title card (only main title)
      const a = sceneFade(0, 4.0, 0.55, 0.5);
      ctx.fillStyle = '#0A080C';
      ctx.fillRect(vx, vy, vw, vh);

      ctx.save();
      ctx.globalAlpha = a;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFF9F0';
      ctx.font = '700 38px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('SETIAP DETIK BERSAMAMU', vx + vw / 2, vy + vh / 2 + 8);
      ctx.restore();
    } else if (sec < 11.5) {
      // Scene 2 (4-11.5s): Composed at 100% into _sceneWorkCtx then faded cleanly as ONE unified frame (zero ellipse/alpha circles!)
      if (sec < 7.5) {
        const p = (sec - 4.0) / 3.5;
        masterViewportAlpha = sceneFade(4.0, 7.5, 0.45, 0.32);
        const s2FX = (fxCtxImg) => withCoverSpace(fxCtxImg, p, 1.02, 1.12, -0.02, 0.01, 0.02, -0.01, 1, (api) => {
          api.drawWaveZone(0.455, 0.255, 0.032, 0.045, { amp: 1.5, freq: 2.3 });
          api.drawGlowSpot(0.69, 0.46, 0.20, 'rgba(130, 198, 255, 0.16)', 3.1, 0.5);
        });
        drawKenBurns(imgMonitor, p, 1.02, 1.12, -0.02, 0.01, 0.02, -0.01, 1);
        s2FX(imgMonitor);
        fgPasses.push(() => {
          drawKenBurns(imgMonitorFg, p, 1.02, 1.12, -0.02, 0.01, 0.02, -0.01, 1);
          s2FX(imgMonitor);
        });
      } else {
        const p = (sec - 7.5) / 4.0;
        masterViewportAlpha = sceneFade(7.5, 11.5, 0.32, 0.45);
        const s3BgFX = () => withCoverSpace(imgBoySmile, p, 1.03, 1.11, 0.01, 0, -0.01, -0.01, 1, (api) => {
          api.drawWaveZone(0.72, 0.26, 0.09, 0.22, { amp: 2.2, freq: 1.9, phase: 0.4 });
          api.drawGlowSpot(0.58, 0.42, 0.16, 'rgba(255, 200, 120, 0.15)', 2.4, 1.0);
        });
        const s3FgFX = () => withCoverSpace(imgBoySmile, p, 1.03, 1.11, 0.01, 0, -0.01, -0.01, 1, (api) => {
          api.drawWaveZone(0.47, 0.245, 0.085, 0.045, { amp: 1.5, freq: 2.6 });
        });
        drawKenBurns(imgBoySmile, p, 1.03, 1.11, 0.01, 0, -0.01, -0.01, 1);
        s3BgFX();
        s3FgFX();
        fgPasses.push(() => {
          drawKenBurns(imgBoySmileFg, p, 1.03, 1.11, 0.01, 0, -0.01, -0.01, 1);
          s3FgFX();
        });
      }
      const glow = sCtx.createRadialGradient(vx + vw * 0.56, vy + vh * 0.45, 20, vx + vw * 0.56, vy + vh * 0.45, vw * 0.55);
      glow.addColorStop(0, 'rgba(255, 205, 130, 0.14)');
      glow.addColorStop(1, 'rgba(10, 8, 12, 0.30)');
      sCtx.fillStyle = glow;
      sCtx.fillRect(vx, vy, vw, vh);
    } else if (sec < 21.5) {
      // Scene 3 (11.5-21.5s): Retro Camera LCD -> Sunlit Kebaya (unified 100% offscreen composition)
      if (sec < 16.5) {
        const p = (sec - 11.5) / 5.0;
        masterViewportAlpha = sceneFade(11.5, 16.5, 0.42, 0.32);
        const s4FX = () => withCoverSpace(imgCamera, p, 1.12, 1.02, 0.01, 0.01, -0.01, 0, 1, (api) => {
          const afPulse = 0.45 + 0.4 * Math.sin(sec * 3.5);
          const pTL = api.mapPt(0.39, 0.43);
          const pBR = api.mapPt(0.58, 0.62);
          const br = 8;
          sCtx.save();
          sCtx.strokeStyle = `rgba(145, 255, 175, ${0.55 * afPulse})`;
          sCtx.lineWidth = 1.4;
          sCtx.beginPath();
          sCtx.moveTo(pTL.x, pTL.y + br); sCtx.lineTo(pTL.x, pTL.y); sCtx.lineTo(pTL.x + br, pTL.y);
          sCtx.moveTo(pBR.x - br, pTL.y); sCtx.lineTo(pBR.x, pTL.y); sCtx.lineTo(pBR.x, pTL.y + br);
          sCtx.moveTo(pTL.x, pBR.y - br); sCtx.lineTo(pTL.x, pBR.y); sCtx.lineTo(pTL.x + br, pBR.y);
          sCtx.moveTo(pBR.x - br, pBR.y); sCtx.lineTo(pBR.x, pBR.y); sCtx.lineTo(pBR.x, pBR.y - br);
          sCtx.stroke();
          sCtx.restore();
        });
        drawKenBurns(imgCamera, p, 1.12, 1.02, 0.01, 0.01, -0.01, 0, 1);
        s4FX();
        fgPasses.push(() => {
          drawKenBurns(imgCameraFg, p, 1.12, 1.02, 0.01, 0.01, -0.01, 0, 1);
          s4FX();
        });
        if (sec < 12.1) {
          sCtx.fillStyle = `rgba(255, 250, 238, ${0.42 * (1 - (sec - 11.5) / 0.6)})`;
          sCtx.fillRect(vx, vy, vw, vh);
        }
      } else {
        const p = (sec - 16.5) / 5.0;
        masterViewportAlpha = sceneFade(16.5, 21.5, 0.32, 0.45);
        const s5BgFX = () => withCoverSpace(imgHer, p, 1.03, 1.12, -0.01, 0.02, 0.01, -0.02, 1, (api) => {
          api.drawWaveZone(0.20, 0.22, 0.11, 0.16, { amp: 3.0, freq: 2.0, phase: 0.3 });
          api.drawWaveZone(0.80, 0.26, 0.18, 0.22, { amp: 3.2, freq: 2.2, phase: 1.5 });
          api.drawGlowSpot(0.68, 0.22, 0.24, 'rgba(255, 238, 175, 0.20)', 1.8, 0.2);
        });
        const s5FgFX = () => withCoverSpace(imgHer, p, 1.03, 1.12, -0.01, 0.02, 0.01, -0.02, 1, (api) => {
          api.drawWaveZone(0.585, 0.43, 0.065, 0.16, { amp: 3.6, freq: 2.8, waves: 1.5, phase: 0.6 });
          api.drawWaveZone(0.448, 0.34, 0.024, 0.075, { amp: 1.8, freq: 2.9, phase: 1.1 });
        });
        drawKenBurns(imgHer, p, 1.03, 1.12, -0.01, 0.02, 0.01, -0.02, 1);
        s5BgFX();
        s5FgFX();
        fgPasses.push(() => {
          drawKenBurns(imgHerFg, p, 1.03, 1.12, -0.01, 0.02, 0.01, -0.02, 1);
          s5FgFX();
        });
      }
    } else if (sec < 28.5) {
      // Scene 4 (21.5-28.5s / 02:26.5-02:33.5): Orchestral strings buildup -> Desktop Folder Browser
      const localS = sec - 21.5;
      const a = sceneFade(21.5, 28.5, 0.45, 0.45);
      drawKenBurns(imgMonitor, localS / 7.0, 1.14, 1.22, 0.02, -0.01, 0.03, -0.02, 0.35 * a);
      ctx.fillStyle = `rgba(16, 14, 22, ${0.66 * a})`;
      ctx.fillRect(vx, vy, vw, vh);

      ctx.save();
      ctx.globalAlpha = a;
      const wx = vx + 88;
      const wy = vy + 24;
      const ww = vw - 176;
      const wh = vh - 48;
      ctx.fillStyle = '#F6F1E8';
      ctx.strokeStyle = '#3C322A';
      ctx.lineWidth = 2;
      ctx.fillRect(wx, wy, ww, wh);
      ctx.strokeRect(wx, wy, ww, wh);

      ctx.fillStyle = '#3E2B22';
      ctx.fillRect(wx, wy, ww, 30);
      ['#E26D5A', '#E8B84E', '#6FB37A'].forEach((dot, idx) => {
        ctx.fillStyle = dot;
        ctx.beginPath();
        ctx.arc(wx + 18 + idx * 16, wy + 15, 4.5, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = '#F9EFE2';
      ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Arsip Foto — Kilas Balik Kita 2026', wx + 68, wy + 20);

      const thumbs = [imgFebAnime || imgHer, imgHer, imgTogether];
      const labels = ['01_Awal_Tahun.jpg', '02_Hari_Kebaya.jpg', '03_Malam_Senja.jpg'];
      const hoverIdx = localS > 2.4 ? (localS > 4.2 ? 1 : 0) : -1;
      thumbs.forEach((th, idx) => {
        const tx = wx + 28 + idx * 184;
        const ty = wy + 46;
        const tw = 166;
        const thH = 116;
        ctx.fillStyle = hoverIdx === idx ? '#FFF5DE' : '#FFFDF9';
        ctx.fillRect(tx - 5, ty - 5, tw + 10, thH + 40);
        ctx.strokeStyle = hoverIdx === idx ? '#8A2B22' : '#CBB9A0';
        ctx.lineWidth = hoverIdx === idx ? 2.4 : 1.2;
        ctx.strokeRect(tx - 5, ty - 5, tw + 10, thH + 40);
        if (th && th.width) drawCoverPhotoInRect(ctx, th, tx, ty, tw, thH);
        ctx.fillStyle = '#2B1B12';
        ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(labels[idx], tx + tw / 2, ty + thH + 22);
      });

      const bx = wx + ww / 2 - 130;
      const by = wy + 224;
      const clickedOpen = localS >= 4.45;
      ctx.fillStyle = clickedOpen ? '#2E7D57' : '#7D241C';
      ctx.fillRect(bx, by, 260, 38);
      ctx.fillStyle = '#FFF8EE';
      ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(clickedOpen ? 'Memutar Kenangan 2026 ▶' : 'Putar Kilas Balik 2026', bx + 130, by + 24);

      const moveP = easeInOut(Math.min(1, Math.max(0, (localS - 0.6) / 3.5)));
      const curX = (wx + 70) + ((bx + 150) - (wx + 70)) * moveP;
      const curY = (wy + 80) + ((by + 20) - (wy + 80)) * moveP;
      drawCursor(curX, curY, localS >= 4.3 && localS <= 4.65);
      ctx.restore();
    } else if (sec < 34.0) {
      // Scene 5 (28.5-34.0s / 02:33.5-02:39.0): "Simpan Kenangan 2026" click right into the cymbal/guitar drop!
      const localS = sec - 28.5;
      const a = sceneFade(28.5, 34.0, 0.4, 0.25);
      drawKenBurns(imgMonitor, localS / 5.5, 1.18, 1.24, 0.02, -0.02, 0.03, -0.03, 0.35 * a);
      ctx.fillStyle = `rgba(18, 16, 24, ${0.65 * a})`;
      ctx.fillRect(vx, vy, vw, vh);

      ctx.save();
      ctx.globalAlpha = a;
      const wx = vx + 100;
      const wy = vy + 46;
      const ww = vw - 200;
      const wh = vh - 92;
      ctx.fillStyle = '#F6F1E8';
      ctx.strokeStyle = '#3C322A';
      ctx.lineWidth = 2;
      ctx.fillRect(wx, wy, ww, wh);
      ctx.strokeRect(wx, wy, ww, wh);

      ctx.fillStyle = '#3E2B22';
      ctx.fillRect(wx, wy, ww, 34);
      ctx.fillStyle = '#F9EFE2';
      ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Simpan Kenangan 2026', wx + 18, wy + 22);

      const clicked = localS >= 2.7;
      const isClicking = localS >= 2.6 && localS <= 2.95;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#2B1B12';
      ctx.font = '700 20px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(
        clicked ? 'Kenangan 2026 tersimpan selamanya! ♡' : 'Arsipkan seluruh cerita 2026 ke halaman terakhir?',
        wx + ww / 2,
        wy + 92
      );

      const progW = ww - 130;
      const progX = wx + 65;
      const progY = wy + 114;
      ctx.fillStyle = '#E4D8C5';
      ctx.fillRect(progX, progY, progW, 11);
      const fillRatio = clicked ? Math.min(1, (localS - 2.7) / 1.1) : 0.12;
      ctx.fillStyle = clicked ? '#2E7D57' : '#8A2B22';
      ctx.fillRect(progX, progY, progW * fillRatio, 11);

      const bx1 = wx + 76;
      const bx2 = wx + ww - 280;
      const by = wy + 150;
      ctx.fillStyle = '#E8DFD1';
      ctx.fillRect(bx1, by, 148, 40);
      ctx.fillStyle = '#5B4636';
      ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Tunggu Dulu', bx1 + 74, by + 25);

      ctx.fillStyle = clicked ? '#2E7D57' : '#8A2B22';
      ctx.fillRect(bx2, by, 204, 40);
      ctx.fillStyle = '#FFF8EE';
      ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(clicked ? 'Tersimpan ✓ 100%' : 'Simpan Selamanya ♥', bx2 + 102, by + 25);

      const moveP = easeInOut(Math.min(1, Math.max(0, (localS - 0.4) / 2.1)));
      const curX = (wx + 100) + ((bx2 + 110) - (wx + 100)) * moveP;
      const curY = (wy + 70) + ((by + 20) - (wy + 70)) * moveP;
      if (localS >= 2.6 && localS <= 3.3) {
        const ripP = (localS - 2.6) / 0.7;
        ctx.strokeStyle = `rgba(255, 225, 77, ${1 - ripP})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(bx2 + 110, by + 20, 8 + ripP * 28, 0, Math.PI * 2);
        ctx.stroke();
      }
      drawCursor(curX, curY, isClicking);
      ctx.restore();
    } else if (sec < 53.0) {
      // Scene 6 (34.0-53.0s / 02:39.0-02:58.0): ULTRA-FAST GRAYSCALE + RADIAL BLUR ANIME MONTAGE
      const localS = sec - 34.0;
      const beatDur = 0.16;
      const beatIdx = Math.floor(localS / beatDur);
      const beatPhase = (localS % beatDur) / beatDur;

      const animeSeq = [
        imgHer,
        imgFebAnime,
        imgCamera,
        imgNovAnime,
        imgDecAnime,
        imgBoySmile,
        imgTogether,
        imgMonitor,
        imgFebAnime,
        imgHer,
        imgDecAnime,
        imgNovAnime
      ];

      ctx.save();

      if (beatIdx % 6 === 5) {
        const gridImgs = [
          animeSeq[(beatIdx) % animeSeq.length],
          animeSeq[(beatIdx + 1) % animeSeq.length],
          animeSeq[(beatIdx + 2) % animeSeq.length],
          animeSeq[(beatIdx + 3) % animeSeq.length]
        ];
        const drawGrayGrid = (scaleMul, alphaVal, useSoft) => {
          ctx.save();
          ctx.globalAlpha = alphaVal;
          ctx.translate(vx + vw / 2, vy + vh / 2);
          ctx.scale(scaleMul, scaleMul);
          ctx.fillStyle = '#D6D6D8';
          ctx.fillRect(-vw / 2, -vh / 2, vw, vh);
          const padX = 76;
          const padY = 18;
          const gap = 16;
          const cellW = (vw - padX * 2 - gap) / 2;
          const cellH = (vh - padY * 2 - gap) / 2;
          gridImgs.forEach((gImg, gi) => {
            const gx = -vw / 2 + padX + (gi % 2) * (cellW + gap);
            const gy = -vh / 2 + padY + Math.floor(gi / 2) * (cellH + gap);
            ctx.fillStyle = '#F2F2F4';
            ctx.fillRect(gx - 4, gy - 4, cellW + 8, cellH + 8);
            const grayPair = getGrayscaleFilmPair(gImg);
            const srcFrame = (grayPair && (useSoft ? grayPair.soft : grayPair.crisp)) || gImg;
            if (srcFrame && srcFrame.width) drawCoverPhotoInRect(ctx, srcFrame, gx, gy, cellW, cellH);
          });
          ctx.restore();
        };
        drawGrayGrid(1.0, 1.0, false);
        // Radial zoom-blur streaks around center (cross-browser without ctx.filter)
        [
          { s: 1.038, a: 0.24 },
          { s: 1.078, a: 0.16 },
          { s: 1.12, a: 0.09 }
        ].forEach((rb) => drawGrayGrid(rb.s, rb.a, true));
      } else {
        const curAnime = animeSeq[beatIdx % animeSeq.length];
        const grayPair = getGrayscaleFilmPair(curAnime);
        const zoomKick = 1.04 + beatPhase * 0.08;
        const tilt = ((beatIdx % 3) - 1) * 0.015;
        if (grayPair && grayPair.crisp.width) {
          // Base crisp pixel-grayscale frame (works identically on iOS Safari & mobile WebKit)
          ctx.save();
          ctx.translate(vx + vw / 2, vy + vh / 2);
          ctx.rotate(tilt);
          ctx.scale(zoomKick, zoomKick);
          drawCoverPhotoInRect(ctx, grayPair.crisp, -vw / 2, -vh / 2, vw, vh);
          ctx.restore();

          // Radial zoom-blur echo rings radiating outward from the center
          const radialPasses = [
            { mul: 1.035, alpha: 0.26 },
            { mul: 1.072, alpha: 0.20 },
            { mul: 1.112, alpha: 0.14 },
            { mul: 1.155, alpha: 0.09 },
            { mul: 1.202, alpha: 0.05 }
          ];
          radialPasses.forEach((rp) => {
            ctx.save();
            ctx.globalAlpha = rp.alpha;
            ctx.translate(vx + vw / 2, vy + vh / 2);
            ctx.rotate(tilt);
            ctx.scale(zoomKick * rp.mul, zoomKick * rp.mul);
            drawCoverPhotoInRect(ctx, grayPair.soft, -vw / 2, -vh / 2, vw, vh);
            ctx.restore();
          });
        }
      }
      ctx.restore();

      // Subtle monochrome vignette to accentuate the radial center burst + scanlines
      const radVig = ctx.createRadialGradient(vx + vw / 2, vy + vh / 2, vw * 0.18, vx + vw / 2, vy + vh / 2, vw * 0.65);
      radVig.addColorStop(0, 'rgba(255, 255, 255, 0)');
      radVig.addColorStop(1, 'rgba(8, 8, 10, 0.42)');
      ctx.fillStyle = radVig;
      ctx.fillRect(vx, vy, vw, vh);

      ctx.fillStyle = 'rgba(18, 18, 20, 0.14)';
      for (let sy = vy; sy < vy + vh; sy += 6) {
        ctx.fillRect(vx, sy, vw, 1.5);
      }
      if (beatPhase < 0.22) {
        ctx.fillStyle = `rgba(245, 245, 248, ${0.34 * (1 - beatPhase / 0.22)})`;
        ctx.fillRect(vx, vy, vw, vh);
      }
    } else if (sec < 60.0) {
      // Scene 7 (53.0-60.0s / 02:58.0-03:05.0): Floating Anime Polaroids — "Melihatmu bersemi dan bermekaran"
      const localS = sec - 53.0;
      const p = localS / 7.0;
      const a = sceneFade(53.0, 60.0, 0.6, 0.6);
      drawKenBurns(imgTogether, p, 1.06, 1.12, 0, 0, 0.01, -0.01, 0.28 * a);
      ctx.fillStyle = `rgba(18, 12, 10, ${0.46 * a})`;
      ctx.fillRect(vx, vy, vw, vh);

      fgPasses.push(() => {
        const cards = [
          { img: imgBoySmile, label: 'Mengenang 2026', x: vx + 150, y: vy + 204 + Math.sin(localS * 1.4) * 4, rot: -5.5 },
          { img: imgNovAnime, label: 'Pencapaianmu', x: vx + 390, y: vy + 196 + Math.cos(localS * 1.5) * 4, rot: 2.0 },
          { img: imgDecAnime, label: 'Penghujung 2026', x: vx + 630, y: vy + 206 + Math.sin(localS * 1.3 + 1) * 4, rot: 5.0 }
        ];
        ctx.save();
        ctx.globalAlpha = a;
        cards.forEach((cCard) => {
          ctx.save();
          ctx.translate(cCard.x, cCard.y);
          ctx.rotate((cCard.rot * Math.PI) / 180);
          ctx.scale(0.86, 0.86);
          ctx.shadowColor = 'rgba(0,0,0,0.45)';
          ctx.shadowBlur = 14;
          ctx.fillStyle = '#FAF5EA';
          ctx.fillRect(-105, -126, 210, 250);
          ctx.shadowColor = 'transparent';
          if (cCard.img && cCard.img.width) {
            drawCoverPhotoInRect(ctx, cCard.img, -92, -114, 184, 182);
          }
          ctx.fillStyle = '#381B0E';
          ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(cCard.label, 0, 98);
          ctx.restore();
        });
        ctx.restore();
      });
    } else if (sec < 64.5) {
      // Scene 8 (60.0-64.5s): Composed at 100% into _sceneWorkCtx then faded cleanly as ONE unified frame
      const p = (sec - 60.0) / 4.5;
      masterViewportAlpha = sceneFade(60.0, 64.5, 0.55, 0.55);
      const s8BgFX = () => withCoverSpace(imgTogether, p, 1.02, 1.11, 0, 0.02, 0, -0.01, 1, (api) => {
        api.drawWaveZone(0.16, 0.28, 0.11, 0.20, { amp: 2.8, freq: 1.9, phase: 0.4 });
        api.drawWaveZone(0.89, 0.22, 0.11, 0.22, { amp: 3.2, freq: 2.3, phase: 1.2 });
        api.drawGlowSpot(0.11, 0.24, 0.09, 'rgba(255, 200, 95, 0.22)', 2.8, 0.3);
        api.drawGlowSpot(0.22, 0.36, 0.07, 'rgba(255, 195, 90, 0.18)', 3.1, 1.7);
      });
      const s8FgFX = () => withCoverSpace(imgTogether, p, 1.02, 1.11, 0, 0.02, 0, -0.01, 1, (api) => {
        api.drawWaveZone(0.725, 0.62, 0.09, 0.22, { amp: 3.8, freq: 2.6, waves: 1.4, phase: 0.7 });
        api.drawWaveZone(0.405, 0.275, 0.09, 0.045, { amp: 1.6, freq: 2.4, phase: 0.2 });
      });
      drawKenBurns(imgTogether, p, 1.02, 1.11, 0, 0.02, 0, -0.01, 1);
      s8BgFX();
      s8FgFX();
      const warm = sCtx.createRadialGradient(vx + vw * 0.5, vy + vh * 0.38, 15, vx + vw * 0.5, vy + vh * 0.38, vw * 0.65);
      warm.addColorStop(0, 'rgba(255, 195, 110, 0.22)');
      warm.addColorStop(1, 'rgba(18, 10, 8, 0.24)');
      sCtx.fillStyle = warm;
      sCtx.fillRect(vx, vy, vw, vh);
      fgPasses.push(() => {
        drawKenBurns(imgTogetherFg, p, 1.02, 1.11, 0, 0.02, 0, -0.01, 1);
        s8FgFX();
      });
    } else {
      // Scene 9 (64.5-67.5s): Clean simple dark closing card (no background photo, no eyebrow text)
      const a = sceneFade(64.5, 67.5, 0.45, 0.55);
      ctx.fillStyle = '#0A080C';
      ctx.fillRect(vx, vy, vw, vh);

      ctx.save();
      ctx.globalAlpha = a;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFF9F0';
      ctx.font = '700 36px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(`${bookData.partnerA} & ${bookData.partnerB}`, vx + vw / 2, vy + vh / 2 - 12);

      ctx.fillStyle = 'rgba(255, 225, 130, 0.9)';
      ctx.font = 'italic 600 22px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('Sampai jumpa di lembaran 2027 ♥', vx + vw / 2, vy + vh / 2 + 26);
      ctx.restore();
    }

    // Camera-locked subtle semi-3D typography: pans & zooms 1:1 with the scene + blends naturally into each room/lighting
    const drawKineticVideoLyric = (startS, endS, scriptText, serifText, opts = {}) => {
      if (sec < startS || sec >= endS) return;
      const dur = Math.max(0.5, endS - startS);
      const ls = sec - startS;
      const fadeIn = Math.min(1, ls / 0.45);
      const fadeOut = Math.min(1, (endS - sec) / 0.45);
      const alpha = fadeIn * fadeOut * (opts.baseAlpha ?? 0.88);
      const settle = easeInOut(Math.min(1, ls / 0.55));
      const popScale = 1.03 - settle * 0.03;
      const chromaPx = Math.max(0, 1 - ls / 0.45) * 1.8;
      const lineGap = opts.lineGap ?? 30;
      const shearY = opts.shearY ?? 0;
      const planeScaleX = opts.planeScaleX ?? 1.0;

      sCtx.save();
      sCtx.globalAlpha = alpha;

      // Match active scene Ken Burns transform so text sticks to walls/surfaces instead of floating frozen on screen
      if (opts.cam) {
        const { s0, s1, z0, z1, px0, px1, py0, py1 } = opts.cam;
        const ce = easeInOut((sec - s0) / Math.max(0.1, s1 - s0));
        const cz = z0 + (z1 - z0) * ce;
        const cpx = px0 + (px1 - px0) * ce;
        const cpy = py0 + (py1 - py0) * ce;
        sCtx.translate(vx + vw * 0.5 + cpx * vw, vy + vh * 0.5 + cpy * vh);
        sCtx.scale(cz, cz);
        sCtx.translate(((opts.xRatio ?? 0.5) - 0.5) * vw, ((opts.yRatio ?? 0.5) - 0.5) * vh - (ls / dur) * 2.5);
      } else {
        sCtx.translate(vx + vw * (opts.xRatio ?? 0.5), vy + vh * (opts.yRatio ?? 0.5) - (ls / dur) * 2.5);
      }

      // Subtle architectural wall tilt without breaking or stretching letter proportions
      sCtx.transform(planeScaleX, shearY, 0, 1, 0, 0);
      sCtx.scale(popScale, popScale);
      sCtx.textAlign = 'center';
      sCtx.textBaseline = 'middle';

      const drawIntegratedText = (txt, fontSpec, fillHex, glowHex, ty) => {
        if (!txt) return;
        sCtx.font = fontSpec;
        if (chromaPx > 0.2) {
          sCtx.save();
          sCtx.globalAlpha = alpha * 0.34;
          sCtx.fillStyle = '#36F2FF';
          sCtx.fillText(txt, -chromaPx, ty);
          sCtx.fillStyle = '#FF3848';
          sCtx.fillText(txt, chromaPx, ty);
          sCtx.restore();
        }
        sCtx.save();
        sCtx.shadowColor = 'rgba(8, 5, 12, 0.32)';
        sCtx.shadowBlur = 5;
        sCtx.shadowOffsetX = 1;
        sCtx.shadowOffsetY = 2;
        sCtx.fillStyle = fillHex;
        sCtx.fillText(txt, 0, ty);
        sCtx.restore();

        sCtx.save();
        sCtx.shadowColor = glowHex;
        sCtx.shadowBlur = 10;
        sCtx.fillStyle = fillHex;
        sCtx.fillText(txt, 0, ty);
        sCtx.restore();
      };

      if (scriptText && serifText) {
        drawIntegratedText(
          scriptText,
          `700 ${opts.scriptSize || 34}px "Caveat", cursive`,
          opts.scriptColor || '#F4F7FC',
          opts.scriptGlow || 'rgba(220, 234, 255, 0.55)',
          -lineGap * 0.5
        );
        drawIntegratedText(
          serifText,
          `700 ${opts.serifSize || 28}px "Cormorant Garamond", Georgia, serif`,
          opts.serifColor || '#FFF5E8',
          opts.serifGlow || 'rgba(255, 238, 210, 0.52)',
          lineGap * 0.5
        );
      } else if (scriptText) {
        drawIntegratedText(
          scriptText,
          `700 ${opts.scriptSize || 48}px "Caveat", cursive`,
          opts.scriptColor || '#FFF7E8',
          opts.scriptGlow || 'rgba(255, 235, 195, 0.58)',
          0
        );
      } else if (serifText) {
        drawIntegratedText(
          serifText,
          `700 ${opts.serifSize || 32}px "Cormorant Garamond", Georgia, serif`,
          opts.serifColor || '#F4F0E8',
          opts.serifGlow || 'rgba(235, 228, 215, 0.55)',
          0
        );
      }
      sCtx.restore();
    };

    // Scene 2a (monitor room): camera-locked onto the left bedroom wall beside his shoulder
    drawKineticVideoLyric(4.0, 7.5, 'Perih yang', 'TERASA', {
      xRatio: 0.135,
      yRatio: 0.35,
      scriptSize: 31,
      serifSize: 27,
      lineGap: 27,
      scriptColor: '#DCE8F8',
      scriptGlow: 'rgba(170, 208, 255, 0.48)',
      serifColor: '#E8EFFA',
      serifGlow: 'rgba(190, 220, 255, 0.48)',
      shearY: 0.08,
      planeScaleX: 0.94,
      baseAlpha: 0.86,
      cam: { s0: 4.0, s1: 7.5, z0: 1.02, z1: 1.12, px0: -0.02, px1: 0.02, py0: 0.01, py1: -0.01 }
    });
    // Scene 2b (boy smiling): camera-locked on left bedroom wall + right curtain behind boy
    drawKineticVideoLyric(7.5, 11.5, 'Sakit yang', '', {
      xRatio: 0.155,
      yRatio: 0.37,
      scriptColor: '#EE675E',
      scriptGlow: 'rgba(245, 92, 82, 0.52)',
      scriptSize: 40,
      shearY: 0.07,
      planeScaleX: 0.94,
      baseAlpha: 0.88,
      cam: { s0: 7.5, s1: 11.5, z0: 1.03, z1: 1.11, px0: 0.01, px1: -0.01, py0: 0, py1: -0.01 }
    });
    drawKineticVideoLyric(7.5, 11.5, '', 'TAK SIRNA', {
      xRatio: 0.705,
      yRatio: 0.35,
      serifColor: '#EFE8DB',
      serifGlow: 'rgba(255, 225, 180, 0.50)',
      serifSize: 30,
      shearY: -0.07,
      planeScaleX: 0.94,
      baseAlpha: 0.86,
      cam: { s0: 7.5, s1: 11.5, z0: 1.03, z1: 1.11, px0: 0.01, px1: -0.01, py0: 0, py1: -0.01 }
    });
    // Scene 3a (camera LCD): camera-locked along back monitor/wall above the camera & hands
    drawKineticVideoLyric(11.5, 16.5, 'Harapan', 'AKANKAH ADA...', {
      xRatio: 0.50,
      yRatio: 0.115,
      scriptSize: 32,
      serifSize: 21,
      lineGap: 22,
      scriptColor: '#EAF2FF',
      scriptGlow: 'rgba(180, 215, 255, 0.52)',
      serifColor: '#F3F7FF',
      serifGlow: 'rgba(190, 220, 255, 0.48)',
      shearY: 0.02,
      planeScaleX: 0.98,
      baseAlpha: 0.88,
      cam: { s0: 11.5, s1: 16.5, z0: 1.12, z1: 1.02, px0: 0.01, px1: -0.01, py0: 0.01, py1: 0 }
    });
    // Scene 3b (sunlit kebaya): warm sunlit cream anchored cleanly to left gazebo opening
    drawKineticVideoLyric(16.5, 21.5, 'Berubah...', '', {
      xRatio: 0.20,
      yRatio: 0.43,
      scriptSize: 50,
      scriptColor: '#FFF7E4',
      scriptGlow: 'rgba(255, 222, 150, 0.55)',
      shearY: 0.07,
      planeScaleX: 0.95,
      baseAlpha: 0.90,
      cam: { s0: 16.5, s1: 21.5, z0: 1.03, z1: 1.12, px0: -0.01, px1: 0.01, py0: 0.02, py1: -0.02 }
    });
    // Scene 7 (floating polaroids): gallery back wall above the 3 Polaroids
    drawKineticVideoLyric(53.5, 60.0, 'Melihatmu bersemi', 'DAN BERMEKARAN', {
      xRatio: 0.50,
      yRatio: 0.195,
      scriptSize: 40,
      serifSize: 32,
      lineGap: 32,
      scriptColor: '#FFF7EA',
      scriptGlow: 'rgba(255, 225, 165, 0.52)',
      serifColor: '#FBF2E2',
      serifGlow: 'rgba(255, 225, 170, 0.48)',
      shearY: -0.02,
      baseAlpha: 0.92
    });
    // Scene 8 (twilight couple): warm twilight gold anchored cleanly inside sunset sky behind her hair
    drawKineticVideoLyric(60.0, 64.5, 'Tawa candamu', 'BERIKAN KEKUATAN', {
      xRatio: 0.825,
      yRatio: 0.24,
      scriptSize: 29,
      serifSize: 18,
      lineGap: 22,
      scriptColor: '#FFF3DC',
      scriptGlow: 'rgba(255, 214, 130, 0.55)',
      serifColor: '#FFEEC6',
      serifGlow: 'rgba(255, 210, 125, 0.52)',
      shearY: -0.06,
      planeScaleX: 0.96,
      baseAlpha: 0.88,
      cam: { s0: 60.0, s1: 64.5, z0: 1.02, z1: 1.11, px0: 0, px1: 0, py0: 0.02, py1: -0.01 }
    });

    // Draw foreground subject cutout / Polaroids ON TOP of the 2D lyric layer!
    fgPasses.forEach((fn) => fn());

    // Flush unified offscreen scene onto main viewport ONCE with sceneFade so zero double-alpha circles or stripes ever form
    if (useWorkBuf) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, masterViewportAlpha));
      ctx.drawImage(
        _sceneWorkCanvas,
        vx * FILM_BUF_SCALE,
        vy * FILM_BUF_SCALE,
        vw * FILM_BUF_SCALE,
        vh * FILM_BUF_SCALE,
        vx,
        vy,
        vw,
        vh
      );
      ctx.restore();
    }

    // Floating warm golden dust motes across the cinema frame
    for (let i = 0; i < 16; i++) {
      const mx = vx + ((i * 73 + sec * (12 + (i % 4) * 5)) % vw);
      const my = vy + vh - (((i * 47 + sec * (18 + (i % 3) * 6)) % (vh + 20)) - 10);
      const r = 1.4 + (i % 3) * 0.8;
      ctx.fillStyle = `rgba(255, 232, 168, ${0.18 + 0.16 * Math.sin(sec * 2 + i)})`;
      ctx.beginPath();
      ctx.arc(mx, my, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore(); // End viewport clip

    // Cinematic black letterbox bars top & bottom (kept clean and minimal)
    ctx.fillStyle = '#07070A';
    ctx.fillRect(0, 0, LW, topBarH);
    ctx.fillRect(0, LH - botBarH, LW, botBarH);

    ctx.restore();
  }

  async function renderSpreadTextures(spreadIdx) {
    const ch = bookData.chapters[spreadIdx];
    const imgs = await Promise.all(ch.photos.map(loadImage));
    const endFilmImgs = ch.type === 'end'
      ? await Promise.all([
          loadImage('assets/photos/end_anim/scene_2_monitor.jpg'),
          loadImage('assets/photos/end_anim/scene_3_boy_smile.jpg'),
          loadImage('assets/photos/end_anim/scene_4_camera_lcd.jpg'),
          loadImage('assets/photos/end_anim/scene_5_her_sunlight.jpg'),
          loadImage('assets/photos/end_anim/scene_6_together.jpg'),
          loadImage('assets/photos/end_anim/scene_feb_park.jpg'),
          loadImage('assets/photos/end_anim/scene_nov_piagam.jpg'),
          loadImage('assets/photos/end_anim/scene_dec_night.jpg'),
          loadImage('assets/photos/end_anim/scene_2_monitor_fg.png'),
          loadImage('assets/photos/end_anim/scene_3_boy_smile_fg.png'),
          loadImage('assets/photos/end_anim/scene_4_camera_lcd_fg.png'),
          loadImage('assets/photos/end_anim/scene_5_her_sunlight_fg.png'),
          loadImage('assets/photos/end_anim/scene_6_together_fg.png')
        ])
      : null;
    let endFilm = null;

    const leftCanvas = document.createElement('canvas');
    leftCanvas.width = TEX_W;
    leftCanvas.height = TEX_H;
    const lctx = leftCanvas.getContext('2d');
    lctx._videoHooks = [];

    const rightCanvas = document.createElement('canvas');
    rightCanvas.width = TEX_W;
    rightCanvas.height = TEX_H;
    const rctx = rightCanvas.getContext('2d');
    rctx._videoHooks = [];

    drawAgedParchmentBase(lctx, 'left');
    drawAgedParchmentBase(rctx, 'right');

    if (ch.type === 'chapter-title') {
      /* LEFT: Antique dedication page on aged parchment */
      lctx.textAlign = 'center';
      lctx.fillStyle = 'rgba(110, 42, 24, 0.14)';
      lctx.font = '700 280px "Cormorant Garamond", Georgia, serif';
      lctx.fillText(String(ch.chapterNum).padStart(2, '0'), TEX_W / 2, 720);

      lctx.fillStyle = '#3D2718';
      lctx.font = 'italic 600 42px "Cormorant Garamond", Georgia, serif';
      const qLines = wrapLines(lctx, ch.quote || ch.subtitle, TEX_W - 220);
      qLines.forEach((ln, i) => {
        lctx.fillText(ln, TEX_W / 2, 650 + i * 56);
      });

      lctx.fillStyle = '#5B3F28';
      lctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
      lctx.fillText(`${bookData.partnerA.toUpperCase()} & ${bookData.partnerB.toUpperCase()} • 2026`, TEX_W / 2, 1140);

      /* RIGHT: FULL PAGE "BAB X" directly on aged parchment */
      rctx.strokeStyle = 'rgba(105, 68, 32, 0.45)';
      rctx.lineWidth = 2.5;
      rctx.strokeRect(72, 72, TEX_W - 144, TEX_H - 185);

      rctx.textAlign = 'center';
      rctx.fillStyle = '#5E1A14';
      rctx.font = '700 165px "Cormorant Garamond", Georgia, serif';
      rctx.fillText(ch.heading, TEX_W / 2, 600);

      rctx.strokeStyle = 'rgba(105, 68, 32, 0.65)';
      rctx.lineWidth = 3;
      rctx.beginPath();
      rctx.moveTo(TEX_W / 2 - 90, 665);
      rctx.lineTo(TEX_W / 2 + 90, 665);
      rctx.stroke();

      rctx.fillStyle = '#281A10';
      rctx.font = 'italic 600 76px "Cormorant Garamond", Georgia, serif';
      rctx.fillText(ch.subtitle, TEX_W / 2, 765);

      rctx.fillStyle = '#5A3E26';
      rctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
      rctx.fillText('Balik halaman untuk melihat foto-foto', TEX_W / 2, 1140);
    } else if (ch.type === 'end') {
      lctx.textAlign = 'center';
      lctx.fillStyle = '#5E1A14';
      lctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
      lctx.fillText('HALAMAN PENUTUP • 2026', TEX_W / 2, 340);

      lctx.fillStyle = '#24160D';
      lctx.font = '700 104px "Cormorant Garamond", Georgia, serif';
      lctx.fillText('END OF', TEX_W / 2, 500);
      lctx.fillText('THE YEAR', TEX_W / 2, 605);

      lctx.fillStyle = '#4A311E';
      lctx.font = 'italic 600 54px "Cormorant Garamond", Georgia, serif';
      lctx.fillText(`${bookData.partnerA} & ${bookData.partnerB}`, TEX_W / 2, 705);

      lctx.beginPath();
      lctx.arc(TEX_W / 2, 875, 86, 0, Math.PI * 2);
      lctx.fillStyle = '#751B14';
      lctx.fill();
      lctx.setLineDash([8, 6]);
      lctx.strokeStyle = '#EAD0AC';
      lctx.lineWidth = 3;
      lctx.beginPath();
      lctx.arc(TEX_W / 2, 875, 68, 0, Math.PI * 2);
      lctx.stroke();
      lctx.setLineDash([]);
      lctx.fillStyle = '#F7E7CE';
      lctx.font = '700 52px "Cormorant Garamond", serif';
      lctx.fillText('2026', TEX_W / 2, 894);

      lctx.fillStyle = '#4E3520';
      lctx.font = '600 28px "Plus Jakarta Sans", sans-serif';
      lctx.fillText(ch.notes[2] || '365 Hari Kenangan', TEX_W / 2, 1050);

      rctx.fillStyle = '#5E1A14';
      rctx.font = '700 54px "Cormorant Garamond", Georgia, serif';
      rctx.fillText('Catatan Penutup Tahun', 110, 200);

      rctx.fillStyle = '#26180F';
      rctx.font = '500 31px "Cormorant Garamond", Georgia, serif';
      const lines = wrapLines(rctx, ch.notes[0], TEX_W - 220);
      lines.forEach((ln, idx) => {
        rctx.fillText(ln, 110, 276 + idx * 45);
      });

      drawHandText(rctx, ch.notes[1], 110, 588, TEX_W - 220, 40, '#5E1A14');

      // Animated anime short-film Polaroid frame placed below the closing letter
      const fx = 148;
      const fy = 710;
      const fw = 780;
      const fh = 439;
      const pad = 16;
      const botPad = 46;

      rctx.save();
      rctx.shadowColor = 'rgba(20, 10, 4, 0.34)';
      rctx.shadowBlur = 18;
      rctx.shadowOffsetX = 4;
      rctx.shadowOffsetY = 9;
      rctx.fillStyle = '#F6F0E3';
      rctx.fillRect(fx - pad, fy - pad, fw + pad * 2, fh + pad + botPad);
      rctx.restore();

      rctx.save();
      rctx.strokeStyle = 'rgba(92, 62, 34, 0.32)';
      rctx.lineWidth = 2;
      rctx.strokeRect(fx - pad, fy - pad, fw + pad * 2, fh + pad + botPad);
      rctx.fillStyle = '#5E1A14';
      rctx.textAlign = 'center';
      rctx.font = 'italic 600 24px "Cormorant Garamond", Georgia, serif';
      rctx.fillText('Film Mini', fx + fw / 2, fy + fh + 31);
      rctx.restore();

      endFilm = {
        fx,
        fy,
        fw,
        fh,
        imgs: endFilmImgs || []
      };
      endFilmDataRef = endFilm;
      drawEndAnimeFilmFrame(rctx, endFilm, 1400);
      drawMaskingTape(rctx, fx + 36, fy - pad - 4, 118, 30, -8);
      drawMaskingTape(rctx, fx + fw - 36, fy - pad - 4, 118, 30, 8);
    } else if (ch.style === 'zine') {
      [lctx, rctx].forEach((ctx, sideIdx) => {
        ctx.fillStyle = '#5A412A';
        ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(sideIdx === 0 ? 'EDISI ANIVERSARI 2026' : `${bookData.partnerA.toUpperCase()} & ${bookData.partnerB.toUpperCase()}`, 68, 72);
        ctx.textAlign = 'right';
        ctx.fillText(`HAL. ${spreadIdx * 2 + sideIdx + 1}`, TEX_W - 68, 72);
        ctx.textAlign = 'left';
        ctx.strokeStyle = 'rgba(105, 74, 42, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(68, 92);
        ctx.lineTo(TEX_W - 68, 92);
        ctx.stroke();
      });

      lctx.fillStyle = '#24160D';
      lctx.font = '700 54px "Cormorant Garamond", Georgia, serif';
      lctx.fillText(ch.heading, 68, 172, 585);
      lctx.fillStyle = '#523A27';
      lctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
      lctx.fillText(ch.subtitle, 68, 220, 585);

      lctx.fillStyle = 'rgba(120, 84, 46, 0.14)';
      lctx.fillRect(685, 125, 270, 108);
      lctx.setLineDash([6, 5]);
      lctx.strokeStyle = '#7C5D3B';
      lctx.strokeRect(685, 125, 270, 108);
      lctx.setLineDash([]);
      lctx.fillStyle = '#2E1D11';
      lctx.font = '700 23px "Plus Jakarta Sans", sans-serif';
      lctx.fillText(bookData.partnerA, 708, 166);
      lctx.font = '500 21px "Plus Jakarta Sans", sans-serif';
      lctx.fillText(`Arsip #2026-${ch.chapterNum}`, 708, 204);

      if (imgs.length >= 6) {
        drawTiltedPhoto(lctx, imgs[0], 335, 580, 390, 505, -3.5);
        drawTiltedPhoto(lctx, imgs[1], 765, 545, 310, 400, 4);
        drawTiltedPhoto(lctx, imgs[2], 715, 1005, 335, 435, -2.5);
        drawHandText(lctx, ch.notes[1], 600, 260, 370, 30, '#24170E');
        drawHandText(lctx, ch.notes[0], 74, 965, 410, 40, '#24170E');
        drawCurvedArrow(lctx, 430, 1085, 480, 1055, 520, 1030);

        drawTiltedPhoto(rctx, imgs[3], 285, 375, 330, 430, -3.8);
        drawTiltedPhoto(rctx, imgs[4], 715, 445, 350, 455, 3.5);
        drawTiltedPhoto(rctx, imgs[5], 365, 930, 390, 505, 2.5);
        drawHandText(rctx, ch.notes[2], 615, 765, 340, 38, '#24170E');
        drawCurvedArrow(rctx, 735, 730, 745, 705, 740, 682);
        drawHandText(rctx, ch.notes[3], 615, 960, 340, 38, '#5E1A14');
        drawCurvedArrow(rctx, 610, 1035, 590, 1020, 575, 1005);
      } else {
        drawTiltedPhoto(lctx, imgs[0], 340, 615, 430, 555, -2.5);
        drawTiltedPhoto(lctx, imgs[2], 760, 915, 315, 410, 3.5);
        drawHandText(lctx, ch.notes[0], 600, 290, 350, 36, '#24170E');
        drawCurvedArrow(lctx, 610, 400, 585, 440, 575, 475);
        drawHandText(lctx, ch.notes[1], 76, 1005, 450, 40, '#24170E');
        drawCurvedArrow(lctx, 480, 1070, 535, 1045, 580, 1020);

        drawTiltedPhoto(rctx, imgs[3], 715, 370, 330, 430, 4);
        drawTiltedPhoto(rctx, imgs[1], 335, 795, 460, 595, -2);
        drawHandText(rctx, ch.notes[2], 74, 210, 410, 42, '#24170E');
        drawCurvedArrow(rctx, 350, 265, 455, 290, 530, 345);
        drawHandText(rctx, ch.notes[3], 605, 760, 345, 40, '#24170E');
      }

      rctx.fillStyle = 'rgba(120, 84, 46, 0.14)';
      rctx.fillRect(685, 1130, 270, 96);
      rctx.setLineDash([6, 5]);
      rctx.strokeStyle = '#7C5D3B';
      rctx.strokeRect(685, 1130, 270, 96);
      rctx.setLineDash([]);
      rctx.fillStyle = '#2E1D11';
      rctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
      rctx.fillText(bookData.partnerB, 710, 1173);
      rctx.font = '500 21px "Plus Jakarta Sans", sans-serif';
      rctx.fillText('Edisi 2026', 710, 1207);
    } else if (ch.style === 'scrapbook') {
      /* VINTAGE SCRAPBOOK OVER AGED PARCHMENT (keeps authentic old book feel!) */
      lctx.fillStyle = 'rgba(135, 98, 48, 0.14)';
      for (let x = 70; x < TEX_W - 70; x += 42) {
        for (let y = 70; y < TEX_H - 130; y += 42) {
          lctx.beginPath();
          lctx.arc(x, y, 3.5, 0, Math.PI * 2);
          lctx.fill();
        }
      }

      lctx.fillStyle = '#382211';
      lctx.font = '700 44px "Cormorant Garamond", Georgia, serif';
      lctx.fillText(ch.heading, 68, 98, 880);

      lctx.save();
      lctx.translate(TEX_W / 2 + 65, 585);
      lctx.fillStyle = '#E5D3B0';
      lctx.shadowColor = 'rgba(30, 18, 8, 0.34)';
      lctx.shadowBlur = 24;
      lctx.fillRect(-235, -315, 470, 630);
      lctx.shadowColor = 'transparent';
      lctx.strokeStyle = '#7D6037';
      lctx.lineWidth = 5;
      lctx.setLineDash([12, 10]);
      lctx.strokeRect(-221, -301, 442, 602);
      lctx.setLineDash([]);
      drawCoverPhotoInRect(lctx, imgs[0], -200, -275, 400, 535);
      lctx.restore();

      drawTiltedPhoto(lctx, imgs[2], 235, 360, 265, 345, -5);

      lctx.fillStyle = 'rgba(235, 217, 182, 0.85)';
      lctx.strokeStyle = '#6E261E';
      lctx.lineWidth = 3;
      lctx.fillRect(90, 975, 830, 100);
      lctx.strokeRect(90, 975, 830, 100);
      drawHandText(lctx, ch.notes[0], TEX_W / 2, 1036, 760, 42, '#5E1B14', 'center');
      drawHandText(lctx, ch.notes[1], TEX_W / 2, 1150, 820, 40, '#24160D', 'center');

      rctx.fillStyle = 'rgba(110, 78, 42, 0.2)';
      for (let x = 68; x < TEX_W - 68; x += 42) {
        for (let y = 68; y < TEX_H - 130; y += 42) {
          rctx.beginPath();
          rctx.arc(x, y, 3.5, 0, Math.PI * 2);
          rctx.fill();
        }
      }

      rctx.save();
      rctx.translate(TEX_W / 2 - 10, 470);
      rctx.rotate((-3.5 * Math.PI) / 180);
      rctx.fillStyle = '#181615';
      rctx.shadowColor = 'rgba(0, 0, 0, 0.32)';
      rctx.shadowBlur = 24;
      rctx.fillRect(-160, -355, 320, 735);
      rctx.shadowColor = 'transparent';
      drawCoverPhotoInRect(rctx, imgs[1], -135, -330, 270, 330);
      drawCoverPhotoInRect(rctx, imgs[3], -135, 22, 270, 330);
      rctx.restore();

      rctx.save();
      const px = 190;
      const py = 720;
      const pw = 644;
      const ph = 380;
      rctx.fillStyle = '#2B486E';
      rctx.shadowColor = 'rgba(18, 24, 36, 0.36)';
      rctx.shadowBlur = 26;
      rctx.beginPath();
      rctx.moveTo(px, py);
      rctx.lineTo(px + pw, py);
      rctx.lineTo(px + pw, py + ph - 90);
      rctx.quadraticCurveTo(px + pw, py + ph, px + pw / 2, py + ph);
      rctx.quadraticCurveTo(px, py + ph, px, py + ph - 90);
      rctx.closePath();
      rctx.fill();
      rctx.shadowColor = 'transparent';

      rctx.strokeStyle = '#D9B15E';
      rctx.lineWidth = 4;
      rctx.setLineDash([12, 8]);
      rctx.strokeRect(px + 20, py + 20, pw - 40, ph - 80);
      rctx.setLineDash([]);

      drawHandText(rctx, ch.notes[2], TEX_W / 2, py + 138, 520, 44, '#FFF7E0', 'center');
      rctx.fillStyle = '#F3D89B';
      rctx.textAlign = 'center';
      rctx.font = '500 26px "Plus Jakarta Sans", sans-serif';
      rctx.fillText(ch.notes[3], TEX_W / 2, py + 288, 540);
      rctx.restore();

      rctx.save();
      rctx.translate(TEX_W / 2, 1185);
      rctx.fillStyle = '#EFE3C9';
      rctx.strokeStyle = '#9E855F';
      rctx.lineWidth = 3;
      rctx.beginPath();
      rctx.ellipse(-55, -10, 52, 26, -0.35, 0, Math.PI * 2);
      rctx.fill();
      rctx.stroke();
      rctx.beginPath();
      rctx.ellipse(55, -10, 52, 26, 0.35, 0, Math.PI * 2);
      rctx.fill();
      rctx.stroke();
      rctx.beginPath();
      rctx.arc(0, -6, 16, 0, Math.PI * 2);
      rctx.fill();
      rctx.stroke();
      rctx.restore();
    } else if (ch.style === 'polaroid') {
      [lctx, rctx].forEach((ctx, sideIdx) => {
        ctx.fillStyle = '#5A412A';
        ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(sideIdx === 0 ? `MOMEN ${String(ch.chapterNum).padStart(2, '0')} • POLAROID` : `${bookData.partnerA.toUpperCase()} & ${bookData.partnerB.toUpperCase()}`, 68, 72);
        ctx.textAlign = 'right';
        ctx.fillText(`HAL. ${spreadIdx * 2 + sideIdx + 1}`, TEX_W - 68, 72);
        ctx.textAlign = 'left';
      });

      // Prangko momen vintage di pojok kanan atas halaman kiri
      const stampName = (ch.momentName || ch.monthName || `MOMEN ${ch.chapterNum}`).toUpperCase();
      lctx.save();
      lctx.translate(825, 165);
      lctx.rotate(0.08);
      lctx.fillStyle = '#EFE1C2';
      lctx.strokeStyle = '#6D231B';
      lctx.lineWidth = 3;
      lctx.fillRect(-105, -52, 210, 104);
      lctx.setLineDash([7, 5]);
      lctx.strokeRect(-96, -43, 192, 86);
      lctx.setLineDash([]);
      lctx.fillStyle = '#6D231B';
      lctx.textAlign = 'center';
      lctx.font = '700 21px "Cormorant Garamond", Georgia, serif';
      lctx.fillText(stampName, 0, -4, 178);
      lctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
      lctx.fillText('EDITION 2026', 0, 26);
      lctx.restore();

      lctx.fillStyle = '#2A180D';
      lctx.font = '700 52px "Cormorant Garamond", Georgia, serif';
      lctx.fillText(ch.heading, 68, 175, 620);
      lctx.fillStyle = '#573D28';
      lctx.font = 'italic 500 30px "Cormorant Garamond", Georgia, serif';
      lctx.fillText(ch.subtitle, 68, 224, 620);

      drawTiltedPhoto(lctx, imgs[0], 305, 535, 370, 480, -4.5);
      drawTiltedPhoto(lctx, imgs[1], 720, 840, 365, 470, 4);
      drawHandText(lctx, ch.notes[0], 80, 905, 390, 38, '#2A180D');
      drawHandText(lctx, ch.notes[1], 545, 315, 390, 36, '#5E1A14');

      drawTiltedPhoto(rctx, imgs[2], 312, 405, 362, 468, 3.2);
      drawTiltedPhoto(rctx, imgs[3], 698, 922, 368, 474, -3.5);
      drawHandText(rctx, ch.notes[2], 592, 245, 345, 38, '#2A180D');
      drawCurvedArrow(rctx, 645, 345, 580, 385, 535, 412);
      drawHandText(rctx, ch.notes[3], 76, 955, 325, 38, '#5E1A14');
      drawCurvedArrow(rctx, 405, 990, 455, 965, 495, 935);
    } else {
      /* GALLERY: Tata letak bingkai klasik & kartu surat catatan di halaman kanan */
      lctx.strokeStyle = 'rgba(110, 74, 34, 0.36)';
      lctx.lineWidth = 2;
      lctx.strokeRect(56, 56, TEX_W - 112, TEX_H - 160);
      rctx.strokeStyle = 'rgba(110, 74, 34, 0.36)';
      rctx.lineWidth = 2;
      rctx.strokeRect(56, 56, TEX_W - 112, TEX_H - 160);

      lctx.fillStyle = '#5E1A14';
      lctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
      lctx.fillText(`ARSIP KENANGAN • HAL. ${spreadIdx * 2 + 1}`, 88, 108);
      lctx.fillStyle = '#24160D';
      lctx.font = '700 50px "Cormorant Garamond", Georgia, serif';
      lctx.fillText(ch.heading, 88, 168, 840);

      drawTiltedPhoto(lctx, imgs[0], 355, 555, 425, 545, -1.8);
      drawTiltedPhoto(lctx, imgs[1], 750, 910, 315, 410, 3.2);
      drawHandText(lctx, ch.notes[0], 605, 325, 330, 38, '#24160D');
      drawHandText(lctx, ch.notes[1], 92, 995, 425, 38, '#5E1A14');

      drawTiltedPhoto(rctx, imgs[2], 325, 385, 330, 425, -3.2);
      drawTiltedPhoto(rctx, imgs[3], 695, 425, 330, 425, 3.6);

      // Kartu surat catatan kenangan di separuh bawah halaman kanan
      rctx.save();
      rctx.fillStyle = 'rgba(237, 221, 190, 0.78)';
      rctx.strokeStyle = '#7C5D3B';
      rctx.lineWidth = 2.5;
      rctx.fillRect(108, 740, TEX_W - 216, 430);
      rctx.strokeRect(108, 740, TEX_W - 216, 430);
      rctx.fillStyle = '#5E1A14';
      rctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
      rctx.fillText(`CATATAN ${(ch.momentName || ch.monthName || '').toUpperCase()} • HAL. ${spreadIdx * 2 + 2}`, 148, 796);
      drawHandText(rctx, ch.notes[2], 148, 875, TEX_W - 300, 44, '#24160D');
      drawHandText(rctx, ch.notes[3], 148, 1005, TEX_W - 300, 42, '#5E1A14');
      rctx.fillStyle = '#4B321E';
      rctx.textAlign = 'right';
      rctx.font = 'italic 600 32px "Cormorant Garamond", Georgia, serif';
      rctx.fillText(`— ${bookData.partnerA} & ${bookData.partnerB}`, TEX_W - 148, 1136);
      rctx.restore();
    }

    addPageGutterShading(lctx, 'left');
    addPageGutterShading(rctx, 'right');

    const leftTex = new THREE.CanvasTexture(leftCanvas);
    const rightTex = new THREE.CanvasTexture(rightCanvas);
    leftTex.encoding = THREE.sRGBEncoding;
    rightTex.encoding = THREE.sRGBEncoding;
    if (renderer) {
      const aniso = renderer.capabilities.getMaxAnisotropy();
      leftTex.anisotropy = aniso;
      rightTex.anisotropy = aniso;
    }
    return {
      leftTex,
      rightTex,
      leftCtx: lctx,
      rightCtx: rctx,
      leftVideoHooks: lctx._videoHooks,
      rightVideoHooks: rctx._videoHooks,
      endFilm
    };
  }

  /* =========================================================
     REALISTIC 3D SCENE (PEDESTAL TABLE + GOD RAYS + BOOK)
     ========================================================= */
  let scene, camera, renderer, raycaster;
  let bookGroup, frontCoverPivot, leftPagesPivot, leftBlockMesh, leftPageMesh, rightPageMesh, turningFront, turningBack, turningGroup;
  let landingFront, landingBack, landingGroup, parchmentFlipTex;
  let subFlipPool = [];
  let subFlipPlan = [];
  let flipDurNow = 1400;
  let flipMaxLag = 0;
  let frontCoverMesh, backCoverMesh, closeTabGroup, chapterTabsGroup, godRayMats = [];
  let gramophoneGroup, vinylPlatterPivot, tonearmPivot, vinylBackPlaque;
  let vinylPickGroups = [];
  let chapterTabMeshes = [];
  let hoveredChapterTabIdx = -1;
  let isHoveringCloseTab = false;
  let spreadTextureCache = [];

  const CAM_TARGETS = {
    desk: { pos: new THREE.Vector3(-0.35, 2.35, 11.6), look: new THREE.Vector3(0, 0.18, 0.5) },
    mid: { pos: new THREE.Vector3(-0.62, 2.75, 4.78), look: new THREE.Vector3(-0.62, 0.28, -0.04) },
    vinyl: { pos: new THREE.Vector3(-1.62, 2.52, 2.86), look: new THREE.Vector3(-2.32, 0.64, 0.05) },
    zoom: { pos: new THREE.Vector3(0.08, 6.25, 1.38), look: new THREE.Vector3(0, 0.1, 0.05) },
    open: { pos: new THREE.Vector3(0, 6.8, 1.15), look: new THREE.Vector3(0, 0.1, 0.12) }
  };

  const MOBILE_CAM_TARGETS = {
    desk: { pos: new THREE.Vector3(-0.25, 2.95, 13.6), look: new THREE.Vector3(-0.15, 0.22, 0.3) },
    mid: { pos: new THREE.Vector3(-0.48, 4.55, 8.75), look: new THREE.Vector3(-0.48, 0.22, -0.12) },
    vinyl: { pos: new THREE.Vector3(-1.42, 3.35, 4.90), look: new THREE.Vector3(-2.15, 0.66, 0.02) },
    zoom: { pos: new THREE.Vector3(0.18, 7.75, 1.72), look: new THREE.Vector3(0.16, 0.1, 0.05) }
  };

  function isMobilePortraitView(aspect = window.innerWidth / Math.max(1, window.innerHeight)) {
    return aspect > 0 && aspect < 0.90;
  }

  let mobileOpenSide = 'left';
  let lastTouchSwipeMs = 0;

  function computeResponsiveFov(aspect) {
    if (!aspect || aspect >= 1.15) return 40;
    const t = THREE.MathUtils.clamp((1.15 - aspect) / 0.70, 0, 1);
    return 40 + t * 10;
  }

  function getStageCameraTarget(stage, aspect = window.innerWidth / Math.max(1, window.innerHeight)) {
    const deskBase = CAM_TARGETS[stage] || CAM_TARGETS.desk;
    const fov = computeResponsiveFov(aspect);
    if (aspect >= 1.15) {
      return { pos: deskBase.pos.clone(), look: deskBase.look.clone(), fov };
    }
    const portraitT = THREE.MathUtils.clamp((1.15 - aspect) / 0.68, 0, 1);
    if (stage === 'open') {
      const halfVFovRad = THREE.MathUtils.degToRad(fov * 0.5);
      const horizTan = Math.tan(halfVFovRad) * Math.max(0.42, aspect);
      const dir = deskBase.pos.clone().sub(deskBase.look);
      const baseDist = dir.length() || 6.89;
      if (isMobilePortraitView(aspect)) {
        const desiredDist = THREE.MathUtils.clamp(3.22 / (2 * horizTan), 6.2, 8.6);
        const sideX = mobileOpenSide === 'right' ? 1.42 : -1.42;
        const targetLook = new THREE.Vector3(sideX, deskBase.look.y, deskBase.look.z);
        dir.multiplyScalar(desiredDist / baseDist);
        return { pos: targetLook.clone().add(dir), look: targetLook, fov };
      }
      const desiredDist = THREE.MathUtils.clamp(6.18 / (2 * horizTan), 6.9, 14.5);
      dir.multiplyScalar(desiredDist / baseDist);
      return { pos: deskBase.look.clone().add(dir), look: deskBase.look.clone(), fov };
    }
    const mob = MOBILE_CAM_TARGETS[stage] || deskBase;
    return {
      pos: deskBase.pos.clone().lerp(mob.pos, portraitT),
      look: deskBase.look.clone().lerp(mob.look, portraitT),
      fov
    };
  }

  let camStartPos = CAM_TARGETS.desk.pos.clone();
  let camEndPos = CAM_TARGETS.desk.pos.clone();
  let camStartLook = CAM_TARGETS.desk.look.clone();
  let camEndLook = CAM_TARGETS.desk.look.clone();
  let camTweenT = 1;
  let camTweenDur = 1850; // slow cinematic camera glide (ms)

  let openAnim = 0;
  let openStart = 0;
  let openTarget = 0;
  let openTweenT = 1;
  const OPEN_DUR = 3600; // slow, graceful book opening (3.6 seconds!)

  let isFlipping = false;
  let isPreparingFlip = false;
  let flipDir = 1;
  let flipStartMs = 0;
  const FLIP_DUR = 1400; // slow graceful page flip (1.4 seconds!)
  let pendingSpread = 0;

  // Chunky weathered explorer tome proportions (wider overhang frames open pages cleanly on all 4 edges)
  const PAGE_W = 2.6;
  const PAGE_H = 3.45;
  const PAPER_H = 0.28;
  const COVER_H = 0.036;
  const OVERHANG = 0.12;

  function easeInOutCubic(x) {
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }

  function computePageDeckleOffset(u, z, waveSeed = 0.5, isTopSheet = true) {
    const v = z / (PAGE_H / 2); // -1..+1
    const outerX = THREE.MathUtils.smoothstep(u, 0.90, 1.0);
    const outerZ = THREE.MathUtils.smoothstep(Math.abs(v), 0.90, 1.0) * THREE.MathUtils.smoothstep(u, 0.14, 0.35);
    let deckleR = 0;
    let deckleZ = 0;
    if (outerX > 0) {
      const nick1 = Math.exp(-Math.pow((z + PAGE_H * 0.16) / 0.058, 2));
      const nick2 = Math.exp(-Math.pow((z - PAGE_H * 0.22) / 0.048, 2));
      deckleR = (Math.sin(z * 11 + waveSeed) * 0.004 - (isTopSheet ? 0.05 : 0.004) * nick1 - (isTopSheet ? 0.042 : 0.003) * nick2) * outerX;
    }
    if (outerZ > 0) {
      const chipBot = v > 0.90 ? Math.exp(-Math.pow((u - 0.68) / 0.065, 2)) : 0;
      const chipTop = v < -0.90 ? Math.exp(-Math.pow((u - 0.32) / 0.058, 2)) : 0;
      deckleZ = (Math.sin(u * 16 + waveSeed * 1.3) * 0.004 - (isTopSheet ? 0.048 : 0.004) * (chipBot + chipTop)) * outerZ;
    }
    const dogEar = isTopSheet
      ? THREE.MathUtils.smoothstep(u, 0.90, 1.0) * THREE.MathUtils.smoothstep(v, 0.86, 1.0) * 0.006
      : 0;
    return { deckleR, deckleZ, dogEar };
  }

  function createCurvedPageGeometry(side, archHeight = 0.22, edgeLift = 0.07, waveSeed = 0, isTopSheet = false) {
    const geo = new THREE.PlaneGeometry(PAGE_W, PAGE_H, isTopSheet ? 44 : 28, isTopSheet ? 32 : 18);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i += 1) {
      let x = pos.getX(i);
      let z = pos.getZ(i);
      x = side === 'right' ? x + PAGE_W / 2 : x - PAGE_W / 2;
      const u = Math.abs(x) / PAGE_W;

      const { deckleR, deckleZ, dogEar } = computePageDeckleOffset(u, z, waveSeed, isTopSheet);
      x += (side === 'right' ? 1 : -1) * deckleR;
      z += Math.sign(z) * deckleZ;

      const wave = Math.sin(z * 4.5 + waveSeed) * 0.014 * u;
      const arch = Math.sin(u * Math.PI) * archHeight + Math.pow(u, 2.2) * edgeLift + wave + dogEar;

      pos.setXYZ(i, x, arch, z);
      const uvX = side === 'right' ? x / PAGE_W : (x + PAGE_W) / PAGE_W;
      const uvY = 1 - (z + PAGE_H / 2) / PAGE_H;
      uv.setXY(i, THREE.MathUtils.clamp(uvX, 0, 1), THREE.MathUtils.clamp(uvY, 0, 1));
    }
    pos.needsUpdate = true;
    uv.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }

  function deformLeafGeometry(frontMesh, backMesh, raw, dir = 1, archScale = 1, segW = 44, segH = 32) {
    const fronts = frontMesh.geometry.attributes.position;
    const backs = backMesh ? backMesh.geometry.attributes.position : null;
    let idx = 0;

    for (let iy = 0; iy <= segH; iy += 1) {
      const v = iy / segH;
      const z0 = (v - 0.5) * PAGE_H;
      for (let ix = 0; ix <= segW; ix += 1) {
        const u = ix / segW;
        const { deckleR, deckleZ, dogEar } = computePageDeckleOffset(u, z0, 0.5, true);
        const r = u * PAGE_W + deckleR;
        const z = z0 + Math.sign(z0) * deckleZ;
        const localT = THREE.MathUtils.clamp(raw * 1.16 - u * 0.16, 0, 1);
        const eased = easeInOutCubic(localT);
        const theta = dir > 0 ? eased * Math.PI : (1 - eased) * Math.PI;
        const baseArch = (Math.sin(u * Math.PI) * 0.17 + Math.pow(u, 2.2) * 0.055 + Math.sin(z * 4.5 + 0.5) * 0.014 * u + dogEar) * archScale;
        const flipArc = Math.sin(eased * Math.PI) * 0.16 * u;

        const px = Math.cos(theta) * r;
        const py = Math.sin(theta) * r + baseArch * Math.abs(Math.cos(theta)) + flipArc;

        fronts.setXYZ(idx, px, py, z);
        if (backs) {
          const backX = -0.0022 * Math.sin(theta);
          const backY = -0.0022 * Math.cos(theta);
          backs.setXYZ(idx, px + backX, py + backY, z);
        }
        idx += 1;
      }
    }
    fronts.needsUpdate = true;
    frontMesh.geometry.computeVertexNormals();
    if (backs) {
      backs.needsUpdate = true;
      backMesh.geometry.computeVertexNormals();
    }
  }

  function updateTurningPageGeometry(raw, dir = 1, archScale = 1) {
    deformLeafGeometry(turningFront, turningBack, raw, dir, archScale, 44, 32);
  }

  function createWarmEnvironment(rendererInstance) {
    const pmrem = new THREE.PMREMGenerator(rendererInstance);
    pmrem.compileEquirectangularShader();
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x0b0503);

    // Overhead warm amber softbox
    const topBox = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 10),
      new THREE.MeshBasicMaterial({ color: 0xffd58f, side: THREE.DoubleSide })
    );
    topBox.position.set(0, 8, 0);
    topBox.rotation.x = Math.PI / 2;
    envScene.add(topBox);

    // Warm side bounce panels for realistic specular roll-off on brass, gold foil & polished wood
    const leftBounce = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 6),
      new THREE.MeshBasicMaterial({ color: 0x8f5228, side: THREE.DoubleSide })
    );
    leftBounce.position.set(-8, 3, 2);
    leftBounce.rotation.y = Math.PI / 2;
    envScene.add(leftBounce);

    const rightBounce = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 6),
      new THREE.MeshBasicMaterial({ color: 0x6b3a1b, side: THREE.DoubleSide })
    );
    rightBounce.position.set(8, 3, 2);
    rightBounce.rotation.y = -Math.PI / 2;
    envScene.add(rightBounce);

    const envRT = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return envRT.texture;
  }

  function createBeveledBoxGeo(w, h, d, bevel = 0.025, segs = 4) {
    const shape = new THREE.Shape();
    const hw = (w - bevel * 2) / 2;
    const hd = (d - bevel * 2) / 2;
    const r = Math.min(0.04, bevel * 1.4);
    shape.moveTo(-hw + r, -hd);
    shape.lineTo(hw - r, -hd);
    shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
    shape.lineTo(hw, hd - r);
    shape.quadraticCurveTo(hw, hd, hw - r, hd);
    shape.lineTo(-hw + r, hd);
    shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
    shape.lineTo(-hw, -hd + r);
    shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: Math.max(0.005, h - bevel * 2),
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: segs
    });
    geo.rotateX(Math.PI / 2);
    geo.center();

    // Normalize UVs cleanly to [0..1] based on bounding box so wood grain never tiles excessively
    geo.computeBoundingBox();
    const min = geo.boundingBox.min;
    const size = new THREE.Vector3();
    geo.boundingBox.getSize(size);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i += 1) {
      const u = (pos.getX(i) - min.x) / Math.max(0.001, size.x);
      const v = (pos.getZ(i) - min.z) / Math.max(0.001, size.z);
      uv.setXY(i, u, v);
    }
    uv.needsUpdate = true;
    return geo;
  }

  function drawRichWalnutMaps() {
    const size = 1024;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');

    const rc = document.createElement('canvas');
    rc.width = size;
    rc.height = size;
    const rctx = rc.getContext('2d');

    // Smooth rich mahogany wood base (like reference image)
    const base = ctx.createLinearGradient(0, 0, 0, size);
    base.addColorStop(0, '#5A2912');
    base.addColorStop(0.5, '#6B3116');
    base.addColorStop(1, '#4B200D');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, size, size);

    rctx.fillStyle = '#7A7A7A';
    rctx.fillRect(0, 0, size, size);

    // Subtle straight horizontal wood grain fibers (smooth & natural, no squiggly waves)
    for (let y = 0; y < size; y += 3) {
      const alpha = (Math.sin(y * 0.045) * 0.5 + 0.5) * 0.08;
      ctx.fillStyle = y % 6 === 0 ? `rgba(25, 8, 2, ${alpha})` : `rgba(210, 125, 65, ${alpha * 0.6})`;
      ctx.fillRect(0, y, size, 2);
      const rv = 115 + Math.round(Math.sin(y * 0.045) * 18);
      rctx.fillStyle = `rgb(${rv},${rv},${rv})`;
      rctx.fillRect(0, y, size, 2);
    }

    const map = new THREE.CanvasTexture(c);
    map.encoding = THREE.sRGBEncoding;
    const roughnessMap = new THREE.CanvasTexture(rc);
    if (renderer) {
      const aniso = renderer.capabilities.getMaxAnisotropy();
      map.anisotropy = aniso;
      roughnessMap.anisotropy = aniso;
    }
    return { map, bumpMap: roughnessMap, roughnessMap };
  }

  function addWoodenPedestalTable() {
    const wood = drawRichWalnutMaps();
    const woodMat = new THREE.MeshStandardMaterial({
      map: wood.map,
      bumpMap: wood.bumpMap,
      bumpScale: 0.0025,
      roughnessMap: wood.roughnessMap,
      roughness: 0.42,
      metalness: 0.05,
      envMapIntensity: 1.05
    });
    const darkTrimMat = new THREE.MeshStandardMaterial({
      map: wood.map,
      color: 0x6b351b,
      roughness: 0.54,
      metalness: 0.04,
      envMapIntensity: 0.85
    });

    const tableGroup = new THREE.Group();

    // Main carved tabletop slab (top sits right at y = 0; generous width/depth for companion books & desk props)
    const topSlab = new THREE.Mesh(createBeveledBoxGeo(9.4, 0.22, 6.2, 0.038, 5), woodMat);
    topSlab.position.set(0, -0.11, 0);
    topSlab.receiveShadow = true;
    topSlab.castShadow = true;
    tableGroup.add(topSlab);

    // Subtle inlaid molding groove along tabletop perimeter
    const inlay = new THREE.Mesh(createBeveledBoxGeo(8.65, 0.02, 5.45, 0.008, 2), darkTrimMat);
    inlay.position.set(0, -0.006, 0);
    inlay.receiveShadow = true;
    tableGroup.add(inlay);

    // Stepped wooden molding trim underneath tabletop
    const step1 = new THREE.Mesh(createBeveledBoxGeo(8.9, 0.16, 5.75, 0.028, 4), darkTrimMat);
    step1.position.set(0, -0.29, 0);
    step1.receiveShadow = true;
    tableGroup.add(step1);

    const step2 = new THREE.Mesh(createBeveledBoxGeo(8.1, 0.18, 5.05, 0.03, 4), woodMat);
    step2.position.set(0, -0.46, 0);
    tableGroup.add(step2);

    // Pedestal base pillar
    const baseCol = new THREE.Mesh(createBeveledBoxGeo(5.2, 3.6, 3.2, 0.035, 3), darkTrimMat);
    baseCol.position.set(0, -2.32, 0);
    tableGroup.add(baseCol);

    scene.add(tableGroup);
    return { woodMat, darkTrimMat };
  }

  function createBlurredForegroundChairSetup() {
    const chairScene = new THREE.Scene();
    chairScene.add(new THREE.HemisphereLight(0x633c22, 0x0a0502, 0.36));

    // Warm desk backlight + subtle soft fill so wood grain reads cleanly while staying moody/dark
    const backRim = new THREE.PointLight(0xffbc68, 1.45, 16, 1.7);
    backRim.position.set(0, 1.8, 2.2);
    chairScene.add(backRim);

    const wood = drawRichWalnutMaps();
    const darkOakMat = new THREE.MeshStandardMaterial({
      map: wood.map,
      bumpMap: wood.bumpMap,
      bumpScale: 0.002,
      color: new THREE.Color(0x704a2b).convertSRGBToLinear(),
      roughness: 0.62,
      metalness: 0.03
    });
    const deeperOakMat = new THREE.MeshStandardMaterial({
      map: wood.map,
      color: new THREE.Color(0x52331b).convertSRGBToLinear(),
      roughness: 0.68,
      metalness: 0.03
    });

    const chair = new THREE.Group();
    const seatY = -1.62;
    const floorY = -3.9;
    const legH = seatY - floorY;

    // Clean sleek solid wooden seat pan (no leather cushion)
    const seatGeo = new THREE.BoxGeometry(2.18, 0.085, 1.94, 18, 2, 14);
    const sPos = seatGeo.attributes.position;
    for (let i = 0; i < sPos.count; i += 1) {
      let x = sPos.getX(i);
      const y = sPos.getY(i);
      const z = sPos.getZ(i);
      // Slight natural chair-seat taper toward back (+Z) & softened corners
      const nx = x / 1.09;
      const nz = z / 0.97;
      x *= 1 - 0.05 * Math.max(0, nz);
      const edgeFade = Math.pow(nx * nx * 0.7 + nz * nz * 0.7, 3);
      sPos.setXYZ(i, x, y * (1 - Math.min(0.45, edgeFade * 0.35)), z);
    }
    seatGeo.computeVertexNormals();
    const seatMesh = new THREE.Mesh(seatGeo, darkOakMat);
    seatMesh.position.set(0, seatY, 0);
    chair.add(seatMesh);

    // Subtle recessed wooden apron frame under the seat
    const apron = new THREE.Mesh(createBeveledBoxGeo(1.86, 0.14, 1.66, 0.018, 2), deeperOakMat);
    apron.position.set(0, seatY - 0.11, 0.02);
    chair.add(apron);

    // Four clean splayed tapered cylindrical wooden legs (no lower crossbars)
    const legGeo = new THREE.CylinderGeometry(0.072, 0.048, legH, 16);
    [
      { x: -0.86, z: -0.78, rx: -0.04, rz: 0.03 },
      { x: 0.86, z: -0.78, rx: -0.04, rz: -0.03 },
      { x: -0.84, z: 0.8, rx: 0.05, rz: 0.03 },
      { x: 0.84, z: 0.8, rx: 0.05, rz: -0.03 }
    ].forEach((ls) => {
      const leg = new THREE.Mesh(legGeo, deeperOakMat);
      leg.position.set(ls.x, floorY + legH / 2, ls.z);
      leg.rotation.set(ls.rx, 0, ls.rz);
      chair.add(leg);
    });

    // Open minimalist backrest: 2 tapered round wooden posts + 1 wide curved horizontal backrest panel
    const backGrp = new THREE.Group();
    backGrp.position.set(0, seatY + 0.02, 0.84);
    backGrp.rotation.x = 0.09;
    chair.add(backGrp);

    const postH = 2.42;
    [-0.78, 0.78].forEach((px) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.068, postH, 16), deeperOakMat);
      post.position.set(px, postH / 2, 0);
      backGrp.add(post);
    });

    // Wide gently curved solid-wood horizontal backrest with rounded corners (matches reference chair)
    const panelGeo = new THREE.BoxGeometry(2.28, 0.76, 0.095, 24, 8, 2);
    const pPos = panelGeo.attributes.position;
    for (let i = 0; i < pPos.count; i += 1) {
      const x = pPos.getX(i);
      let y = pPos.getY(i);
      let z = pPos.getZ(i);
      const u = x / 1.14;
      const v = y / 0.38;
      // Gentle ergonomic wrap curving forward (-Z) at outer left/right wings
      z -= 0.16 * u * u;
      // Softly rounded top/bottom outer corners matching reference backrest
      const cornerRound = Math.pow(Math.max(0, Math.abs(u) - 0.72) / 0.28, 2) * Math.pow(Math.max(0, Math.abs(v) - 0.45) / 0.55, 2);
      y *= 1 - Math.min(0.24, cornerRound * 0.22);
      pPos.setXYZ(i, x, y, z);
    }
    panelGeo.computeVertexNormals();
    const backPanel = new THREE.Mesh(panelGeo, darkOakMat);
    backPanel.position.set(0, postH - 0.26, 0.05);
    backGrp.add(backPanel);

    // Positioned in the lower-left foreground in front of the desk
    chair.position.set(-0.98, 0, 6.85);
    chair.rotation.y = 0.26;
    chairScene.add(chair);

    const rtW = Math.min(1440, Math.max(480, Math.floor(window.innerWidth * 0.75)));
    const rtH = Math.min(900, Math.max(300, Math.floor(window.innerHeight * 0.75)));
    const chairRT = new THREE.WebGLRenderTarget(rtW, rtH, {
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter
    });

    const blurOrthoCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const blurQuadScene = new THREE.Scene();
    const blurQuadMat = new THREE.ShaderMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
      uniforms: {
        tChair: { value: chairRT.texture },
        uTexel: { value: new THREE.Vector2(1 / rtW, 1 / rtH) },
        uBlurPx: { value: 4.5 },
        uFade: { value: 0.98 }
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D tChair;
        uniform vec2 uTexel;
        uniform float uBlurPx;
        uniform float uFade;
        varying vec2 vUv;
        void main() {
          vec4 accum = vec4(0.0);
          const int SAMPLES = 24;
          const float GA = 2.39996323;
          for (int i = 0; i < SAMPLES; i++) {
            float fi = float(i);
            float r = sqrt((fi + 0.5) / float(SAMPLES)) * uBlurPx;
            float ang = fi * GA;
            vec2 offset = vec2(cos(ang), sin(ang)) * r * uTexel;
            accum += texture2D(tChair, clamp(vUv + offset, 0.0, 1.0));
          }
          vec4 avg = accum / float(SAMPLES);
          if (avg.a < 0.002) discard;
          vec3 col = pow(clamp(avg.rgb / avg.a, 0.0, 1.0), vec3(0.4545)) * 0.85;
          gl_FragColor = vec4(col, clamp(avg.a * uFade, 0.0, 1.0));
        }
      `
    });
    blurQuadScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), blurQuadMat));

    return { chairScene, chairRT, blurOrthoCam, blurQuadScene, blurQuadMat };
  }

  function addVolumetricGodRays() {
    godRayMats = [];

    // Seamless GLSL Volumetric Sunbeam Shader (integer multiples of 2*PI = ZERO seam!)
    const rayShaderMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uColor: { value: new THREE.Color(0xffcc73) },
        uOpacity: { value: 0.44 },
        uTime: { value: 0 }
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        void main() {
          vUv = uv;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          vNormalView = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uOpacity;
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        void main() {
          vec3 viewDir = normalize(vViewPos);
          float edgeFade = pow(abs(dot(vNormalView, viewDir)), 2.8);
          float vertFade = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.42, vUv.y);
          // Integer multiples of TAU (6.2831853) eliminate the cylinder UV seam completely!
          float tau = 6.2831853;
          float streak = 0.78 + 0.22 * sin(vUv.x * tau * 6.0 + uTime * 0.2) * cos(vUv.x * tau * 4.0 - uTime * 0.14);
          // Subtle horizontal diffused atmospheric bands like reference image
          float bands = 0.88 + 0.12 * sin(vUv.y * 44.0);
          float alpha = edgeFade * vertFade * streak * bands * uOpacity;
          gl_FragColor = vec4(uColor, alpha);
        }
      `
    });

    const outerCone = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 3.35, 8.2, 64, 1, true), rayShaderMat);
    outerCone.position.set(0, 3.9, -0.1);
    outerCone.rotation.y = Math.PI;
    scene.add(outerCone);
    godRayMats.push({ mat: rayShaderMat, isShader: true, baseOpacity: 0.44 });

    const innerMat = rayShaderMat.clone();
    innerMat.uniforms = {
      uColor: { value: new THREE.Color(0xffe6a8) },
      uOpacity: { value: 0.3 },
      uTime: { value: 0 }
    };
    const innerCone = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 2.1, 8.0, 64, 1, true), innerMat);
    innerCone.position.set(0, 3.85, -0.05);
    innerCone.rotation.y = Math.PI;
    scene.add(innerCone);
    godRayMats.push({ mat: innerMat, isShader: true, baseOpacity: 0.3 });

    // Soft warm glow pool focused tightly under hero book
    const haloTex = createSoftBokehSprite();
    const halo = new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 3.2),
      new THREE.MeshBasicMaterial({
        map: haloTex,
        color: 0xffc66e,
        transparent: true,
        opacity: 0.26,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    halo.rotation.x = -Math.PI / 2;
    halo.position.set(0, 0.004, 0);
    scene.add(halo);
    godRayMats.push({ mat: halo.material, isShader: false, baseOpacity: 0.26 });
  }

  function drawCompanionCoverTexture(baseHex, midHex, edgeHex) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 680;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(240, 300, 30, 256, 340, 440);
    g.addColorStop(0, midHex);
    g.addColorStop(0.6, baseHex);
    g.addColorStop(1, edgeHex);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 680);

    for (let i = 0; i < 1600; i += 1) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,235,200,0.025)' : 'rgba(0,0,0,0.06)';
      ctx.fillRect(Math.random() * 512, Math.random() * 680, 2, 2);
    }

    ctx.strokeStyle = 'rgba(218, 174, 96, 0.34)';
    ctx.lineWidth = 2.2;
    ctx.strokeRect(48, 48, 416, 584);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createClosedPropBook({ w, h, d, colorHex, texPair, leatherBump, edgeMat, goldMat }) {
    const grp = new THREE.Group();
    const coverH = 0.028;
    const paperH = h - coverH * 2;
    const overhang = 0.06;

    const leatherMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(colorHex).convertSRGBToLinear(),
      bumpMap: leatherBump,
      bumpScale: 0.01,
      roughness: 0.74,
      metalness: 0.04
    });
    const topCoverMat = new THREE.MeshStandardMaterial({
      map: drawCompanionCoverTexture(texPair[0], texPair[1], texPair[2]),
      bumpMap: leatherBump,
      bumpScale: 0.01,
      roughness: 0.68,
      metalness: 0.1
    });

    // Back board
    const back = new THREE.Mesh(new THREE.BoxGeometry(w, coverH, d), leatherMat);
    back.position.set(0, coverH / 2, 0);
    back.castShadow = true;
    back.receiveShadow = true;
    grp.add(back);

    // Cream page block
    const block = new THREE.Mesh(new THREE.BoxGeometry(w - overhang, paperH, d - overhang * 2), edgeMat);
    block.position.set(overhang * 0.3, coverH + paperH / 2, 0);
    block.castShadow = true;
    block.receiveShadow = true;
    grp.add(block);

    // Top cover board
    const topMatArr = [leatherMat, leatherMat, topCoverMat, leatherMat, leatherMat, leatherMat];
    const front = new THREE.Mesh(new THREE.BoxGeometry(w, coverH, d), topMatArr);
    front.position.set(0, coverH + paperH + coverH / 2, 0);
    front.castShadow = true;
    front.receiveShadow = true;
    grp.add(front);

    // Clean rounded cloth/leather spine (no bulky gold bands)
    const spineR = h / 2;
    const spine = new THREE.Mesh(
      new THREE.CylinderGeometry(spineR, spineR, d, 18, 1, false, Math.PI, Math.PI),
      leatherMat
    );
    spine.rotation.x = Math.PI / 2;
    spine.position.set(-w / 2, h / 2, 0);
    spine.castShadow = true;
    grp.add(spine);

    return grp;
  }

  function addDeskCompanionBooks(leatherBump, edgeMat, goldMat) {
    const dimBookEdgeMat = new THREE.MeshStandardMaterial({
      map: edgeMat.map,
      color: 0x8d8272,
      roughness: 0.94
    });
    // Left stack: 2 deep moody leather-bound books stacked slightly askew (dark green + dark brown)
    const leftBottom = createClosedPropBook({
      w: 1.24,
      h: 0.24,
      d: 1.78,
      colorHex: 0x102018,
      texPair: ['#11241a', '#193225', '#09140e'],
      leatherBump,
      edgeMat: dimBookEdgeMat,
      goldMat
    });
    leftBottom.position.set(-4.18, 0, -2.14);
    leftBottom.rotation.y = 0.16;
    scene.add(leftBottom);

    const leftTop = createClosedPropBook({
      w: 1.08,
      h: 0.18,
      d: 1.52,
      colorHex: 0x32180e,
      texPair: ['#381b10', '#482416', '#1f0e07'],
      leatherBump,
      edgeMat: dimBookEdgeMat,
      goldMat
    });
    leftTop.position.set(-4.22, 0.24, -2.18);
    leftTop.rotation.y = 0.36;
    scene.add(leftTop);

    // Right side: recessed dark navy-leather journal beside the hero book
    const rightSideBook = createClosedPropBook({
      w: 0.96,
      h: 0.19,
      d: 1.48,
      colorHex: 0x111b29,
      texPair: ['#121d2e', '#1b2b42', '#0a101a'],
      leatherBump,
      edgeMat: dimBookEdgeMat,
      goldMat
    });
    rightSideBook.position.set(4.18, 0, -0.45);
    rightSideBook.rotation.y = -0.18;
    scene.add(rightSideBook);
  }

  function drawAncientMapTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 384;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#cfb27f';
    ctx.fillRect(0, 0, 512, 384);

    // Aged vignette & blotches
    const g = ctx.createRadialGradient(256, 192, 40, 256, 192, 320);
    g.addColorStop(0, 'rgba(242, 224, 184, 0.45)');
    g.addColorStop(0.7, 'rgba(186, 146, 92, 0.32)');
    g.addColorStop(1, 'rgba(92, 60, 28, 0.72)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 384);

    // Navigation latitude/longitude grid lines
    ctx.strokeStyle = 'rgba(78, 52, 26, 0.35)';
    ctx.lineWidth = 1.2;
    for (let x = 32; x < 512; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 384);
      ctx.stroke();
    }
    for (let y = 32; y < 384; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    // Hand-drawn vintage coastline contours
    ctx.strokeStyle = 'rgba(62, 38, 18, 0.65)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(45, 290);
    ctx.bezierCurveTo(110, 230, 140, 270, 200, 190);
    ctx.bezierCurveTo(260, 130, 310, 165, 385, 110);
    ctx.stroke();

    // Dotted travel route + X mark
    ctx.save();
    ctx.setLineDash([7, 7]);
    ctx.strokeStyle = 'rgba(128, 34, 24, 0.78)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(95, 250);
    ctx.quadraticCurveTo(230, 210, 355, 138);
    ctx.stroke();
    ctx.restore();

    // Compass rose in corner
    ctx.save();
    ctx.translate(115, 115);
    ctx.strokeStyle = 'rgba(58, 34, 16, 0.65)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, 0, 36, 0, Math.PI * 2);
    ctx.stroke();
    for (let a = 0; a < 8; a += 1) {
      const ang = (a * Math.PI) / 4;
      const len = a % 2 === 0 ? 42 : 24;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(ang) * len, Math.sin(ang) * len);
      ctx.stroke();
    }
    ctx.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function drawCompassDialTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    const cx = 256;
    const cy = 256;

    const g = ctx.createRadialGradient(cx, cy, 18, cx, cy, 246);
    g.addColorStop(0, '#f4e7c6');
    g.addColorStop(0.76, '#dec89a');
    g.addColorStop(1, '#9c7d4a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = '#332314';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, 224, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 188, 0, Math.PI * 2);
    ctx.stroke();

    // Degree tick marks
    for (let deg = 0; deg < 360; deg += 5) {
      const rad = (deg * Math.PI) / 180;
      const r1 = deg % 30 === 0 ? 194 : deg % 15 === 0 ? 204 : 212;
      ctx.lineWidth = deg % 30 === 0 ? 2.8 : 1.3;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(rad) * r1, cy + Math.sin(rad) * r1);
      ctx.lineTo(cx + Math.cos(rad) * 222, cy + Math.sin(rad) * 222);
      ctx.stroke();
    }

    // 8-point compass rose star
    for (let i = 0; i < 8; i += 1) {
      const ang = (i * Math.PI) / 4 - Math.PI / 2;
      const rTip = i % 2 === 0 ? 142 : 95;
      const sideA = ang - 0.19;
      const sideB = ang + 0.19;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(sideA) * 32, cy + Math.sin(sideA) * 32);
      ctx.lineTo(cx + Math.cos(ang) * rTip, cy + Math.sin(ang) * rTip);
      ctx.closePath();
      ctx.fillStyle = i % 2 === 0 ? '#2b1e12' : '#735834';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(ang) * rTip, cy + Math.sin(ang) * rTip);
      ctx.lineTo(cx + Math.cos(sideB) * 32, cy + Math.sin(sideB) * 32);
      ctx.closePath();
      ctx.fillStyle = '#c4a874';
      ctx.fill();
    }

    // Cardinal letters
    ctx.fillStyle = '#22160c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 32px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('N', cx, cy - 165);
    ctx.fillText('S', cx, cy + 165);
    ctx.fillText('E', cx + 165, cy);
    ctx.fillText('W', cx - 165, cy);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function drawAntiqueCoinTextures() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');

    const b = document.createElement('canvas');
    b.width = 256;
    b.height = 256;
    const bctx = b.getContext('2d');

    const g = ctx.createRadialGradient(128, 128, 16, 128, 128, 128);
    g.addColorStop(0, '#c89b4b');
    g.addColorStop(0.65, '#9b7130');
    g.addColorStop(1, '#583d16');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);

    bctx.fillStyle = '#707070';
    bctx.fillRect(0, 0, 256, 256);

    // Engraved concentric rings & ancient eye/sun medallion motif
    [ctx, bctx].forEach((t, isBump) => {
      t.strokeStyle = isBump ? '#dcdcdc' : '#4a3210';
      t.lineWidth = 8;
      t.beginPath();
      t.arc(128, 128, 108, 0, Math.PI * 2);
      t.stroke();

      t.lineWidth = 3;
      t.beginPath();
      t.arc(128, 128, 88, 0, Math.PI * 2);
      t.stroke();

      // Ancient sun / eye carving
      t.lineWidth = 5;
      t.beginPath();
      t.moveTo(64, 128);
      t.quadraticCurveTo(128, 82, 192, 128);
      t.quadraticCurveTo(128, 174, 64, 128);
      t.stroke();

      t.fillStyle = isBump ? '#e6e6e6' : '#d8ad5d';
      t.beginPath();
      t.arc(128, 128, 22, 0, Math.PI * 2);
      t.fill();
    });

    const map = new THREE.CanvasTexture(c);
    map.encoding = THREE.sRGBEncoding;
    const bumpMap = new THREE.CanvasTexture(b);
    return { map, bumpMap };
  }

  function drawEnvelopeTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 320;
    const ctx = c.getContext('2d');

    const g = ctx.createLinearGradient(0, 0, 512, 320);
    g.addColorStop(0, '#cfc2aa');
    g.addColorStop(1, '#b09e80');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 320);

    // Subtle paper fibers
    for (let i = 0; i < 1200; i += 1) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,250,235,0.06)' : 'rgba(60,40,20,0.04)';
      ctx.fillRect(Math.random() * 512, Math.random() * 320, 2, 2);
    }

    // Folded triangular envelope flap crease & soft shadow
    ctx.fillStyle = 'rgba(64, 44, 24, 0.14)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(256, 175);
    ctx.lineTo(512, 0);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(84, 58, 32, 0.42)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(256, 168);
    ctx.lineTo(512, 0);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(72, 48, 26, 0.25)';
    ctx.strokeRect(2, 2, 508, 316);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function drawSmallPhotoTexture(variant) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 320;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#e8dfc9';
    ctx.fillRect(0, 0, 256, 320);

    // Inner vintage sepia-slate snapshot
    const g = ctx.createLinearGradient(0, 20, 0, 290);
    if (variant === 0) {
      g.addColorStop(0, '#5a6e7a');
      g.addColorStop(0.55, '#8fa0a8');
      g.addColorStop(0.56, '#27343d');
      g.addColorStop(1, '#12191e');
    } else {
      g.addColorStop(0, '#786b56');
      g.addColorStop(0.5, '#b8a88d');
      g.addColorStop(0.51, '#3d3326');
      g.addColorStop(1, '#1a140e');
    }
    ctx.fillStyle = g;
    ctx.fillRect(16, 16, 224, 266);

    // Silhouette hill/arch for authentic memory look
    ctx.fillStyle = variant === 0 ? '#182228' : '#2a2117';
    ctx.beginPath();
    ctx.moveTo(16, 195);
    ctx.lineTo(95, 130);
    ctx.lineTo(168, 175);
    ctx.lineTo(240, 145);
    ctx.lineTo(240, 282);
    ctx.lineTo(16, 282);
    ctx.closePath();
    ctx.fill();

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createWoodenPencil() {
    const pGroup = new THREE.Group();
    const barrelMat = new THREE.MeshStandardMaterial({ color: 0x744d17, roughness: 0.72 });
    const woodConeMat = new THREE.MeshStandardMaterial({ color: 0x785c3a, roughness: 0.9 });
    const leadMat = new THREE.MeshStandardMaterial({ color: 0x1d1b1b, roughness: 0.55 });
    const ferruleMat = new THREE.MeshStandardMaterial({ color: 0x947239, metalness: 0.72, roughness: 0.38 });
    const eraserMat = new THREE.MeshStandardMaterial({ color: 0x824640, roughness: 0.88 });

    // Hexagonal wooden shaft along X axis
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.15, 6), barrelMat);
    shaft.rotation.z = Math.PI / 2;
    shaft.castShadow = true;
    pGroup.add(shaft);

    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.031, 0.14, 12), woodConeMat);
    cone.rotation.z = -Math.PI / 2;
    cone.position.x = 0.645;
    cone.castShadow = true;
    pGroup.add(cone);

    const lead = new THREE.Mesh(new THREE.ConeGeometry(0.011, 0.048, 10), leadMat);
    lead.rotation.z = -Math.PI / 2;
    lead.position.x = 0.725;
    pGroup.add(lead);

    const ferrule = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.09, 16), ferruleMat);
    ferrule.rotation.z = Math.PI / 2;
    ferrule.position.x = -0.62;
    ferrule.castShadow = true;
    pGroup.add(ferrule);

    const rubber = new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.031, 0.075, 16), eraserMat);
    rubber.rotation.z = Math.PI / 2;
    rubber.position.x = -0.7;
    rubber.castShadow = true;
    pGroup.add(rubber);

    pGroup.position.y = 0.032;
    return pGroup;
  }

  function addDeskExplorerProps(goldMat) {
    // 1. Top-Left Torn Parchment Map + Emerald Green Pushpin
    const mapShape = new THREE.Shape();
    mapShape.moveTo(-0.88, -0.65);
    mapShape.lineTo(-0.22, -0.68);
    mapShape.lineTo(0.18, -0.61);
    mapShape.lineTo(0.84, -0.66);
    mapShape.lineTo(0.79, -0.18);
    mapShape.lineTo(0.88, 0.22);
    mapShape.lineTo(0.76, 0.64);
    mapShape.lineTo(0.15, 0.59);
    mapShape.lineTo(-0.34, 0.67);
    mapShape.lineTo(-0.86, 0.62);
    mapShape.lineTo(-0.81, 0.08);
    mapShape.closePath();

    const mapGeo = new THREE.ShapeGeometry(mapShape);
    mapGeo.computeBoundingBox();
    const mMin = mapGeo.boundingBox.min;
    const mSize = new THREE.Vector3();
    mapGeo.boundingBox.getSize(mSize);
    const mPos = mapGeo.attributes.position;
    const mUv = mapGeo.attributes.uv;
    for (let i = 0; i < mPos.count; i += 1) {
      mUv.setXY(
        i,
        (mPos.getX(i) - mMin.x) / Math.max(0.001, mSize.x),
        1 - (mPos.getY(i) - mMin.y) / Math.max(0.001, mSize.y)
      );
    }
    mapGeo.rotateX(-Math.PI / 2);

    const mapMesh = new THREE.Mesh(
      mapGeo,
      new THREE.MeshStandardMaterial({ map: drawAncientMapTexture(), color: 0x9c896d, roughness: 0.94 })
    );
    mapMesh.position.set(-3.68, 0.004, -2.26);
    mapMesh.rotation.y = 0.22;
    mapMesh.receiveShadow = true;
    scene.add(mapMesh);

    const pinGroup = new THREE.Group();
    const pinMetal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.01, 0.004, 0.14, 10),
      new THREE.MeshStandardMaterial({ color: 0xbcbcbc, metalness: 0.85, roughness: 0.25 })
    );
    pinMetal.position.y = 0.07;
    pinGroup.add(pinMetal);
    const pinMat = new THREE.MeshStandardMaterial({ color: 0x3b6e28, roughness: 0.28, metalness: 0.08 });
    const pinBase = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.045, 20), pinMat);
    pinBase.position.y = 0.14;
    pinBase.castShadow = true;
    pinGroup.add(pinBase);
    const pinNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.052, 0.09, 18), pinMat);
    pinNeck.position.y = 0.2;
    pinNeck.castShadow = true;
    pinGroup.add(pinNeck);
    const pinKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.072, 0.055, 20), pinMat);
    pinKnob.position.y = 0.26;
    pinKnob.castShadow = true;
    pinGroup.add(pinKnob);
    pinGroup.position.set(-3.94, 0.004, -2.32);
    pinGroup.rotation.z = 0.12;
    scene.add(pinGroup);

    // 2. Bottom-Left Antique Brass Compass + Draped Golden Chain (subdued along outer rim clear of gramophone)
    const compassGrp = new THREE.Group();
    const brassBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.47, 0.12, 36),
      new THREE.MeshStandardMaterial({ color: 0x8e6931, metalness: 0.78, roughness: 0.38 })
    );
    brassBody.position.y = 0.06;
    brassBody.castShadow = true;
    brassBody.receiveShadow = true;
    compassGrp.add(brassBody);

    const bezelRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.045, 14, 36),
      new THREE.MeshStandardMaterial({ color: 0xa17d40, metalness: 0.8, roughness: 0.32 })
    );
    bezelRing.rotation.x = Math.PI / 2;
    bezelRing.position.y = 0.115;
    bezelRing.castShadow = true;
    compassGrp.add(bezelRing);

    const dial = new THREE.Mesh(
      new THREE.CircleGeometry(0.39, 36),
      new THREE.MeshStandardMaterial({ map: drawCompassDialTexture(), color: 0x9c8b6f, roughness: 0.78 })
    );
    dial.rotation.x = -Math.PI / 2;
    dial.position.y = 0.122;
    compassGrp.add(dial);

    // Metallic red/silver compass needle
    const needleRed = new THREE.Mesh(
      new THREE.ConeGeometry(0.032, 0.22, 4),
      new THREE.MeshStandardMaterial({ color: 0x8e241b, metalness: 0.45, roughness: 0.35 })
    );
    needleRed.rotation.z = -Math.PI / 2;
    needleRed.position.set(0.11, 0.132, 0);
    compassGrp.add(needleRed);

    const needleDark = new THREE.Mesh(
      new THREE.ConeGeometry(0.032, 0.22, 4),
      new THREE.MeshStandardMaterial({ color: 0x262626, metalness: 0.65, roughness: 0.3 })
    );
    needleDark.rotation.z = Math.PI / 2;
    needleDark.position.set(-0.11, 0.132, 0);
    compassGrp.add(needleDark);

    const centerPin = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.022, 16), goldMat);
    centerPin.position.y = 0.134;
    compassGrp.add(centerPin);

    // Glass crystal lens over compass face
    const compassGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.4, 0.4, 0.012, 32),
      new THREE.MeshStandardMaterial({
        color: 0xf7f2e4,
        transparent: true,
        opacity: 0.22,
        roughness: 0.08,
        metalness: 0.15
      })
    );
    compassGlass.position.y = 0.142;
    compassGrp.add(compassGlass);

    // Crown stem & suspension loop
    const crownNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.11, 16), goldMat);
    crownNeck.rotation.x = Math.PI / 2;
    crownNeck.position.set(0, 0.08, -0.49);
    compassGrp.add(crownNeck);

    const crownLoop = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.022, 10, 22), goldMat);
    crownLoop.rotation.x = Math.PI / 2;
    crownLoop.position.set(0, 0.08, -0.58);
    compassGrp.add(crownLoop);

    compassGrp.position.set(-3.68, 0, 1.56);
    compassGrp.rotation.y = 0.48;
    scene.add(compassGrp);

    // Golden linked chain draped cleanly around bottom-left compass, completely clear of gramophone & vinyl rack
    const chainPts = [
      new THREE.Vector3(-3.95, 0.022, 1.04),
      new THREE.Vector3(-4.26, 0.016, 1.08),
      new THREE.Vector3(-4.48, 0.016, 1.38),
      new THREE.Vector3(-4.44, 0.016, 1.76),
      new THREE.Vector3(-4.18, 0.016, 2.04),
      new THREE.Vector3(-3.82, 0.018, 2.12),
      new THREE.Vector3(-3.52, 0.020, 2.06)
    ];
    const chainCurve = new THREE.CatmullRomCurve3(chainPts);
    const linkCount = 28;
    const linkGeo = new THREE.TorusGeometry(0.036, 0.011, 8, 14);
    for (let i = 0; i <= linkCount; i += 1) {
      const t = i / linkCount;
      const pt = chainCurve.getPointAt(t);
      const tan = chainCurve.getTangentAt(t);
      const link = new THREE.Mesh(linkGeo, goldMat);
      link.position.copy(pt);
      link.rotation.y = Math.atan2(tan.x, tan.z);
      link.rotation.x = i % 2 === 0 ? Math.PI / 2 : 0.35;
      link.castShadow = true;
      scene.add(link);
    }

    // 3. Top-Center-Right Vintage Two-Tone Eraser (toned down so it stays moody in shadow)
    const eraserGrp = new THREE.Group();
    const beigePart = new THREE.Mesh(
      createBeveledBoxGeo(0.32, 0.11, 0.38, 0.016, 2),
      new THREE.MeshStandardMaterial({ color: 0x8c816f, roughness: 0.9 })
    );
    beigePart.position.set(0, 0.055, -0.09);
    beigePart.castShadow = true;
    eraserGrp.add(beigePart);
    const redPart = new THREE.Mesh(
      createBeveledBoxGeo(0.32, 0.11, 0.24, 0.016, 2),
      new THREE.MeshStandardMaterial({ color: 0x6b3e39, roughness: 0.92 })
    );
    redPart.position.set(0, 0.055, 0.2);
    redPart.castShadow = true;
    eraserGrp.add(redPart);
    eraserGrp.position.set(2.48, 0, -2.28);
    eraserGrp.rotation.y = -0.38;
    scene.add(eraserGrp);

    // 4. Top-Right Antique Brass & Leather Spyglass Telescope
    const spyGrp = new THREE.Group();
    const brassMat = new THREE.MeshStandardMaterial({ color: 0x967036, metalness: 0.78, roughness: 0.34 });
    const spyLeatherMat = new THREE.MeshStandardMaterial({ color: 0x35180d, roughness: 0.8 });

    const leatherBody = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.31, 0.92, 32), spyLeatherMat);
    leatherBody.rotation.z = Math.PI / 2;
    leatherBody.position.x = 0.42;
    leatherBody.castShadow = true;
    spyGrp.add(leatherBody);

    const brassBell = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.35, 0.36, 32), brassMat);
    brassBell.rotation.z = Math.PI / 2;
    brassBell.position.x = -0.2;
    brassBell.castShadow = true;
    spyGrp.add(brassBell);

    const brassRim = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.045, 14, 32), brassMat);
    brassRim.rotation.y = Math.PI / 2;
    brassRim.position.x = -0.38;
    brassRim.castShadow = true;
    spyGrp.add(brassRim);

    const spyLens = new THREE.Mesh(
      new THREE.SphereGeometry(0.35, 24, 16, 0, Math.PI * 2, 0, 0.55),
      new THREE.MeshStandardMaterial({
        color: 0xaac4cf,
        metalness: 0.35,
        roughness: 0.08,
        transparent: true,
        opacity: 0.75
      })
    );
    spyLens.rotation.z = Math.PI / 2;
    spyLens.position.x = -0.02;
    spyGrp.add(spyLens);

    spyGrp.position.set(3.18, 0.34, -1.62);
    spyGrp.rotation.y = -0.56;
    spyGrp.rotation.z = 0.06;
    scene.add(spyGrp);

    // 5. Mid-Right Two Small Vintage Snapshots
    [0, 1].forEach((idx) => {
      const snap = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, 0.005, 0.58),
        new THREE.MeshStandardMaterial({ map: drawSmallPhotoTexture(idx), color: 0x948774, roughness: 0.82 })
      );
      snap.position.set(2.98 + idx * 0.05, 0.004 + idx * 0.006, 0.72 + idx * 0.24);
      snap.rotation.y = idx === 0 ? 0.24 : -0.18;
      snap.castShadow = true;
      snap.receiveShadow = true;
      scene.add(snap);
    });

    // 6. Bottom-Right Two Stacked Antique Gold Medallions / Coins
    const coinTex = drawAntiqueCoinTextures();
    const coinMat = new THREE.MeshStandardMaterial({
      map: coinTex.map,
      bumpMap: coinTex.bumpMap,
      bumpScale: 0.015,
      metalness: 0.78,
      roughness: 0.36
    });
    const coinRimMat = new THREE.MeshStandardMaterial({ color: 0x7c5824, metalness: 0.78, roughness: 0.4 });
    const coin1 = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.045, 32), [coinRimMat, coinMat, coinMat]);
    coin1.position.set(3.05, 0.022, 1.72);
    coin1.rotation.y = 0.4;
    coin1.castShadow = true;
    scene.add(coin1);

    const coin2 = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.045, 32), [coinRimMat, coinMat, coinMat]);
    coin2.position.set(3.26, 0.056, 1.48);
    coin2.rotation.y = -0.3;
    coin2.rotation.z = -0.14;
    coin2.castShadow = true;
    scene.add(coin2);

    // 7. Bottom-Center Two Vintage Envelopes + Two Pencils (deep aged kraft in foreground shadow)
    const envTex = drawEnvelopeTexture();
    const envMat = new THREE.MeshStandardMaterial({ map: envTex, color: 0x62533e, roughness: 0.96 });
    const env1 = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.008, 0.88), envMat);
    env1.position.set(0.08, 0.004, 2.18);
    env1.rotation.y = 0.14;
    env1.receiveShadow = true;
    scene.add(env1);

    const env2 = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.008, 0.9), envMat);
    env2.position.set(0.46, 0.011, 2.24);
    env2.rotation.y = -0.09;
    env2.castShadow = true;
    env2.receiveShadow = true;
    scene.add(env2);

    const pencil1 = createWoodenPencil();
    pencil1.position.set(0.04, 0.044, 2.08);
    pencil1.rotation.y = 0.62;
    scene.add(pencil1);

    const pencil2 = createWoodenPencil();
    pencil2.position.set(0.56, 0.044, 2.18);
    pencil2.rotation.y = 0.56;
    scene.add(pencil2);
  }

  function drawVinylDiscTexture(track) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    const cx = 256;
    const cy = 256;

    // Deep glossy black vinyl disc base with fine concentric micro-grooves
    const baseGrad = ctx.createRadialGradient(cx, cy, 40, cx, cy, 256);
    baseGrad.addColorStop(0, '#1B1A1D');
    baseGrad.addColorStop(0.65, '#111013');
    baseGrad.addColorStop(1, '#080709');
    ctx.fillStyle = baseGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, 256, 0, Math.PI * 2);
    ctx.fill();

    // Subtle specular sheen wedges across grooves
    for (let a = 0; a < 2; a += 1) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(a * Math.PI + 0.55);
      const sg = ctx.createLinearGradient(-120, -240, 120, 240);
      sg.addColorStop(0, 'rgba(255, 240, 210, 0)');
      sg.addColorStop(0.5, 'rgba(255, 240, 210, 0.14)');
      sg.addColorStop(1, 'rgba(255, 240, 210, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 250, -0.35, 0.35);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    for (let r = 122; r < 248; r += 3.4) {
      ctx.strokeStyle = r % 14 < 4 ? 'rgba(255, 244, 224, 0.11)' : 'rgba(0, 0, 0, 0.45)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    const labelR = 114;
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;

    function paintVinylLabelOverlay() {
      // Gold & dark double ring framing custom album art label
      ctx.strokeStyle = track.ring;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(cx, cy, labelR - 5, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(0, 0, 0, 0.42)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, labelR, 0, Math.PI * 2);
      ctx.stroke();

      // Center spindle hole
      ctx.fillStyle = '#120906';
      ctx.beginPath();
      ctx.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = track.ring;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    // Clip album artwork inside circular record label
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, labelR, 0, Math.PI * 2);
    ctx.clip();

    if (track.artTheme === 'overnight') {
      // Overnight • Kita Lewati Berdua: rainy night twilight, glowing amber lantern, two silhouettes in rain
      const sky = ctx.createLinearGradient(cx, cy - labelR, cx, cy + labelR);
      sky.addColorStop(0, '#091021');
      sky.addColorStop(0.55, '#162442');
      sky.addColorStop(0.82, '#35314B');
      sky.addColorStop(1, '#12101A');
      ctx.fillStyle = sky;
      ctx.fillRect(cx - labelR, cy - labelR, labelR * 2, labelR * 2);

      // Warm amber street lantern glow in rain
      const glow = ctx.createRadialGradient(cx, cy + 16, 4, cx, cy + 16, 84);
      glow.addColorStop(0, 'rgba(255, 206, 120, 0.92)');
      glow.addColorStop(0.32, 'rgba(222, 138, 62, 0.45)');
      glow.addColorStop(1, 'rgba(22, 36, 66, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(cx - labelR, cy - labelR, labelR * 2, labelR * 2);

      // Fine slanted rain streaks
      const rng = makeGramophoneRng(202407);
      ctx.strokeStyle = 'rgba(204, 224, 255, 0.28)';
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 42; i += 1) {
        const rx = cx - labelR + rng() * labelR * 2;
        const ry = cy - labelR + rng() * labelR * 2;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 8, ry + 22);
        ctx.stroke();
      }

      // Silhouette couple standing close in warm lantern halo below center hole
      ctx.fillStyle = '#0D0E18';
      ctx.beginPath();
      ctx.arc(cx - 24, cy + 36, 8, 0, Math.PI * 2);
      ctx.arc(cx + 24, cy + 39, 7.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(cx - 32, cy + 44, 16, 44);
      ctx.fillRect(cx + 17, cy + 46, 14, 42);

      // Text rotated upright for platter reading
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-Math.PI / 2);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#F7D78A';
      ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(track.artist, 0, -56);
      ctx.fillStyle = '#FFF7E8';
      ctx.font = '700 15px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(track.label, 0, -34);
      ctx.fillStyle = '#EAD29E';
      ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('BERDUA • 2024', 0, 56);
      ctx.restore();
    } else if (track.artTheme === 'tulus') {
      // Tulus • Diri (Album Manusia): serene deep cobalt/cerulean blue canvas + calm self-peace halo
      const blueBg = ctx.createLinearGradient(cx - labelR, cy - labelR, cx + labelR, cy + labelR);
      blueBg.addColorStop(0, '#0F2B56');
      blueBg.addColorStop(0.5, '#1D4D8F');
      blueBg.addColorStop(1, '#123363');
      ctx.fillStyle = blueBg;
      ctx.fillRect(cx - labelR, cy - labelR, labelR * 2, labelR * 2);

      // Painterly brush sheen & subtle warm sky glow
      const halo = ctx.createRadialGradient(cx, cy, 18, cx, cy, 98);
      halo.addColorStop(0, 'rgba(218, 236, 255, 0.34)');
      halo.addColorStop(0.65, 'rgba(92, 152, 224, 0.14)');
      halo.addColorStop(1, 'rgba(15, 43, 86, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(cx - labelR, cy - labelR, labelR * 2, labelR * 2);

      // Delicate minimalist concentric ripple rings (calm breath / "berdamai dengan diri")
      ctx.strokeStyle = 'rgba(214, 234, 255, 0.22)';
      ctx.lineWidth = 1.4;
      [44, 68, 90].forEach((rr) => {
        ctx.beginPath();
        ctx.arc(cx, cy, rr, 0, Math.PI * 2);
        ctx.stroke();
      });

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-Math.PI / 2);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(track.artist, 0, -52);
      ctx.fillStyle = '#E8F3FF';
      ctx.font = '700 26px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(track.label, 0, 44);
      ctx.fillStyle = '#A6CCF5';
      ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('MANUSIA', 0, 68);
      ctx.restore();
    } else {
      // Barasuara • Terbuang Dalam Waktu (ocean slate-teal + crimson title fallback while photo loads)
      const sea = ctx.createRadialGradient(cx, cy, 12, cx, cy, labelR);
      sea.addColorStop(0, '#2B5360');
      sea.addColorStop(1, '#162C34');
      ctx.fillStyle = sea;
      ctx.fillRect(cx - labelR, cy - labelR, labelR * 2, labelR * 2);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-Math.PI / 2);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#E55B4D';
      ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(track.artist, 0, -52);
      ctx.fillStyle = '#F2F6F7';
      ctx.font = '700 14px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(track.label, 0, 50);
      ctx.restore();
    }

    ctx.restore();
    paintVinylLabelOverlay();

    // If user configured a custom album photo in track.coverSrc, paint it upright & cover-fit into the circular label
    if (track.coverSrc) {
      const coverImg = new Image();
      coverImg.onload = () => {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, labelR - 4, 0, Math.PI * 2);
        ctx.clip();
        ctx.translate(cx, cy);
        ctx.rotate(-Math.PI / 2);
        const box = labelR * 2;
        const scale = Math.max(box / Math.max(1, coverImg.width), box / Math.max(1, coverImg.height)) * 1.04;
        const dw = coverImg.width * scale;
        const dh = coverImg.height * scale;
        ctx.drawImage(coverImg, -dw * 0.5, -dh * 0.5, dw, dh);
        ctx.restore();
        paintVinylLabelOverlay();
        tex.needsUpdate = true;
      };
      coverImg.src = track.coverSrc;
    }

    return tex;
  }

  function makeGramophoneRng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function drawGramophonePlateTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 192;
    const ctx = c.getContext('2d');
    const rand = makeGramophoneRng(192601);
    ctx.clearRect(0, 0, 256, 192);

    // Tarnished antique brass front control escutcheon with grime & patina
    const bg = ctx.createLinearGradient(0, 16, 0, 176);
    bg.addColorStop(0, '#9E7B3B');
    bg.addColorStop(0.55, '#86652E');
    bg.addColorStop(1, '#5F441C');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(20, 176);
    ctx.lineTo(20, 86);
    ctx.quadraticCurveTo(20, 16, 128, 16);
    ctx.quadraticCurveTo(236, 16, 236, 86);
    ctx.lineTo(236, 176);
    ctx.closePath();
    ctx.fill();

    ctx.save();
    ctx.clip();
    for (let i = 0; i < 42; i += 1) {
      const px = 16 + rand() * 224;
      const py = 14 + rand() * 164;
      const pr = 8 + rand() * 24;
      ctx.fillStyle = rand() > 0.35
        ? `rgba(38, 26, 10, ${0.12 + rand() * 0.24})`
        : `rgba(195, 160, 88, ${0.08 + rand() * 0.12})`;
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 24; i += 1) {
      const sx = 24 + rand() * 208;
      const sy = 24 + rand() * 144;
      ctx.strokeStyle = `rgba(34, 22, 8, ${0.22 + rand() * 0.25})`;
      ctx.lineWidth = 0.8 + rand() * 1.1;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + (rand() - 0.5) * 28, sy + (rand() - 0.5) * 14);
      ctx.stroke();
    }
    ctx.restore();

    ctx.strokeStyle = '#2B1808';
    ctx.lineWidth = 7;
    ctx.stroke();

    ctx.strokeStyle = '#B8944C';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(32, 166);
    ctx.lineTo(32, 88);
    ctx.quadraticCurveTo(32, 28, 128, 28);
    ctx.quadraticCurveTo(224, 28, 224, 88);
    ctx.lineTo(224, 166);
    ctx.closePath();
    ctx.stroke();

    // Fine speaker perforation dots with dark oxidized grime rings
    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 7; col += 1) {
        const px = 64 + col * 21;
        const py = 54 + row * 18;
        ctx.fillStyle = 'rgba(26, 15, 6, 0.35)';
        ctx.beginPath();
        ctx.arc(px, py, 5.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1B0D05';
        ctx.beginPath();
        ctx.arc(px, py, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Center nameplate strip
    ctx.fillStyle = '#211207';
    ctx.fillRect(62, 128, 132, 28);
    ctx.strokeStyle = '#80622D';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(62, 128, 132, 28);
    ctx.fillStyle = '#C9A55A';
    ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('HIS MASTER • 1926', 128, 142);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function drawAgedGramophoneWoodMaps() {
    const size = 512;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');

    const bc = document.createElement('canvas');
    bc.width = size;
    bc.height = size;
    const bctx = bc.getContext('2d');

    const rc = document.createElement('canvas');
    rc.width = size;
    rc.height = size;
    const rctx = rc.getContext('2d');

    const rand = makeGramophoneRng(88421);

    const base = ctx.createLinearGradient(0, 0, size, size);
    base.addColorStop(0, '#5A361F');
    base.addColorStop(0.45, '#472814');
    base.addColorStop(1, '#361D0E');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, size, size);

    bctx.fillStyle = '#888888';
    bctx.fillRect(0, 0, size, size);
    rctx.fillStyle = '#A8A8A8';
    rctx.fillRect(0, 0, size, size);

    // Organic aged oak/walnut wood fibers + dark grain pores
    for (let y = 0; y < size; y += 2) {
      const wave = Math.sin(y * 0.032) * 0.5 + 0.5;
      const tone = rand();
      ctx.fillStyle = tone > 0.45
        ? `rgba(22, 10, 4, ${0.12 + wave * 0.16})`
        : `rgba(128, 84, 48, ${0.06 + wave * 0.10})`;
      ctx.fillRect(0, y, size, 1.5);

      const bv = Math.round(108 + wave * 34 + (rand() - 0.5) * 18);
      bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bctx.fillRect(0, y, size, 2);

      const rv = Math.round(150 + (1 - wave) * 44);
      rctx.fillStyle = `rgb(${rv},${rv},${rv})`;
      rctx.fillRect(0, y, size, 2);
    }

    // Subtle cathedral grain rings / knots
    for (let k = 0; k < 5; k += 1) {
      const kx = rand() * size;
      const ky = rand() * size;
      for (let ring = 1; ring <= 6; ring += 1) {
        ctx.strokeStyle = `rgba(24, 11, 4, ${0.14 - ring * 0.015})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(kx, ky, ring * 26, ring * 9, (rand() - 0.5) * 0.3, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Dark aged patina blotches & edge grime
    for (let i = 0; i < 48; i += 1) {
      const px = rand() * size;
      const py = rand() * size;
      const pr = 18 + rand() * 52;
      const g = ctx.createRadialGradient(px, py, 2, px, py, pr);
      g.addColorStop(0, `rgba(18, 9, 4, ${0.18 + rand() * 0.22})`);
      g.addColorStop(1, 'rgba(18, 9, 4, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(px - pr, py - pr, pr * 2, pr * 2);

      rctx.fillStyle = `rgba(218, 218, 218, ${0.22 + rand() * 0.25})`;
      rctx.beginPath();
      rctx.arc(px, py, pr * 0.7, 0, Math.PI * 2);
      rctx.fill();
    }

    // Worn antique varnish scratches, nicks & light scuffs
    for (let i = 0; i < 64; i += 1) {
      const x1 = rand() * size;
      const y1 = rand() * size;
      const len = 14 + rand() * 68;
      const ang = (rand() - 0.5) * 0.7;
      const x2 = x1 + Math.cos(ang) * len;
      const y2 = y1 + Math.sin(ang) * len;
      const isLightScuff = rand() > 0.42;
      ctx.strokeStyle = isLightScuff
        ? `rgba(154, 110, 68, ${0.20 + rand() * 0.26})`
        : `rgba(16, 7, 2, ${0.28 + rand() * 0.28})`;
      ctx.lineWidth = 0.9 + rand() * 1.6;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      bctx.strokeStyle = 'rgba(42, 42, 42, 0.55)';
      bctx.lineWidth = 1.4;
      bctx.beginPath();
      bctx.moveTo(x1, y1);
      bctx.lineTo(x2, y2);
      bctx.stroke();

      rctx.strokeStyle = 'rgba(232, 232, 232, 0.48)';
      rctx.lineWidth = 1.8;
      rctx.beginPath();
      rctx.moveTo(x1, y1);
      rctx.lineTo(x2, y2);
      rctx.stroke();
    }

    // Antique wormholes & pit dings
    for (let i = 0; i < 24; i += 1) {
      const hx = rand() * size;
      const hy = rand() * size;
      const hr = 1.2 + rand() * 2.1;
      ctx.fillStyle = 'rgba(14, 6, 2, 0.75)';
      ctx.beginPath();
      ctx.arc(hx, hy, hr, 0, Math.PI * 2);
      ctx.fill();
      bctx.fillStyle = '#181818';
      bctx.beginPath();
      bctx.arc(hx, hy, hr + 0.8, 0, Math.PI * 2);
      bctx.fill();
    }

    // Darkened perimeter edge grime
    const edge = ctx.createRadialGradient(size * 0.5, size * 0.5, size * 0.26, size * 0.5, size * 0.5, size * 0.72);
    edge.addColorStop(0, 'rgba(0,0,0,0)');
    edge.addColorStop(1, 'rgba(14, 6, 2, 0.42)');
    ctx.fillStyle = edge;
    ctx.fillRect(0, 0, size, size);

    const map = new THREE.CanvasTexture(c);
    map.encoding = THREE.sRGBEncoding;
    const bumpMap = new THREE.CanvasTexture(bc);
    const roughnessMap = new THREE.CanvasTexture(rc);
    if (renderer) {
      const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      map.anisotropy = aniso;
      bumpMap.anisotropy = aniso;
      roughnessMap.anisotropy = aniso;
    }
    return { map, bumpMap, roughnessMap };
  }

  function drawAgedHornBrassMaps() {
    const w = 1024;
    const h = 512;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');

    const bc = document.createElement('canvas');
    bc.width = w;
    bc.height = h;
    const bctx = bc.getContext('2d');

    const rc = document.createElement('canvas');
    rc.width = w;
    rc.height = h;
    const rctx = rc.getContext('2d');

    const rand = makeGramophoneRng(51926);

    // V=0 (top in canvas or bottom depending on CanvasTexture flipY=true -> canvas y=h*(1-v))
    // In Three.js CanvasTexture flipY=true: v=0 (throat) is at y = h, v=1 (bell rim) is at y = 0.
    const base = ctx.createLinearGradient(0, h, 0, 0);
    base.addColorStop(0, '#6E5828');
    base.addColorStop(0.28, '#8E7339');
    base.addColorStop(0.68, '#7A622E');
    base.addColorStop(0.92, '#57441D');
    base.addColorStop(1, '#3D2F14');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, w, h);
    rctx.fillStyle = '#9C9C9C';
    rctx.fillRect(0, 0, w, h);

    // Soft smoked patina washes & oxidized bronze/verdigris tarnish (feathered radial gradients)
    for (let i = 0; i < 140; i += 1) {
      const px = rand() * w;
      const py = rand() * h;
      const pr = 14 + rand() * 44;
      const pick = rand();
      const rgb = pick < 0.54 ? '32, 24, 10' : (pick < 0.80 ? '58, 60, 32' : '168, 138, 76');
      const alpha = 0.14 + rand() * 0.20;
      const g = ctx.createRadialGradient(px, py, 1, px, py, pr);
      g.addColorStop(0, `rgba(${rgb}, ${alpha})`);
      g.addColorStop(0.55, `rgba(${rgb}, ${alpha * 0.45})`);
      g.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = g;
      ctx.fillRect(px - pr, py - pr, pr * 2, pr * 2);

      const rv = pick < 0.80 ? 195 + Math.round(rand() * 42) : 112 + Math.round(rand() * 28);
      const rg = rctx.createRadialGradient(px, py, 1, px, py, pr * 0.9);
      rg.addColorStop(0, `rgba(${rv},${rv},${rv},0.42)`);
      rg.addColorStop(1, `rgba(${rv},${rv},${rv},0)`);
      rctx.fillStyle = rg;
      rctx.fillRect(px - pr, py - pr, pr * 2, pr * 2);
    }

    // Fine brushed lengthwise scratches & concentric throat turning rings
    for (let i = 0; i < 110; i += 1) {
      const x = rand() * w;
      const y1 = rand() * h;
      const y2 = Math.max(0, Math.min(h, y1 + (rand() - 0.5) * 140));
      ctx.strokeStyle = rand() > 0.35
        ? `rgba(28, 21, 9, ${0.16 + rand() * 0.22})`
        : `rgba(202, 175, 108, ${0.12 + rand() * 0.16})`;
      ctx.lineWidth = 0.8 + rand() * 1.4;
      ctx.beginPath();
      ctx.moveTo(x, y1);
      ctx.lineTo(x + (rand() - 0.5) * 12, y2);
      ctx.stroke();

      bctx.strokeStyle = `rgba(60, 60, 60, 0.35)`;
      bctx.lineWidth = 1.1;
      bctx.beginPath();
      bctx.moveTo(x, y1);
      bctx.lineTo(x + (rand() - 0.5) * 12, y2);
      bctx.stroke();
    }

    // 10 folded panel seam lines aligned with u = (k + 0.5) / 10 troughs
    for (let k = 0; k < 10; k += 1) {
      const seamX = ((k + 0.5) / 10) * w;
      const seamG = ctx.createLinearGradient(seamX - 18, 0, seamX + 18, 0);
      seamG.addColorStop(0, 'rgba(32, 24, 10, 0)');
      seamG.addColorStop(0.45, 'rgba(28, 21, 9, 0.52)');
      seamG.addColorStop(0.5, 'rgba(18, 13, 5, 0.72)');
      seamG.addColorStop(0.55, 'rgba(28, 21, 9, 0.48)');
      seamG.addColorStop(1, 'rgba(32, 24, 10, 0)');
      ctx.fillStyle = seamG;
      ctx.fillRect(seamX - 18, 0, 36, h * 0.88);

      bctx.fillStyle = '#383838';
      bctx.fillRect(seamX - 2, 0, 4, h * 0.86);

      rctx.fillStyle = 'rgba(226, 226, 226, 0.68)';
      rctx.fillRect(seamX - 8, 0, 16, h * 0.88);
    }

    // Dark soot & corroded lip along bell opening (v near 1 -> y near 0)
    const lipGrad = ctx.createLinearGradient(0, 0, 0, 56);
    lipGrad.addColorStop(0, 'rgba(26, 19, 8, 0.72)');
    lipGrad.addColorStop(0.55, 'rgba(42, 33, 16, 0.28)');
    lipGrad.addColorStop(1, 'rgba(42, 33, 16, 0)');
    ctx.fillStyle = lipGrad;
    ctx.fillRect(0, 0, w, 56);

    rctx.fillStyle = 'rgba(228, 228, 228, 0.72)';
    rctx.fillRect(0, 0, w, 34);

    // Hammered micro-pitting noise across whole brass sheet
    for (let i = 0; i < 650; i += 1) {
      const px = rand() * w;
      const py = rand() * h;
      const r = 0.8 + rand() * 1.8;
      ctx.fillStyle = rand() > 0.5 ? 'rgba(24, 18, 8, 0.25)' : 'rgba(205, 178, 114, 0.16)';
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
      bctx.fillStyle = rand() > 0.5 ? '#555555' : '#AEAEAE';
      bctx.fillRect(px, py, r * 1.4, r * 1.4);
    }

    const map = new THREE.CanvasTexture(c);
    map.encoding = THREE.sRGBEncoding;
    map.wrapS = THREE.RepeatWrapping;
    const bumpMap = new THREE.CanvasTexture(bc);
    bumpMap.wrapS = THREE.RepeatWrapping;
    const roughnessMap = new THREE.CanvasTexture(rc);
    roughnessMap.wrapS = THREE.RepeatWrapping;
    if (renderer) {
      const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      map.anisotropy = aniso;
      bumpMap.anisotropy = aniso;
      roughnessMap.anisotropy = aniso;
    }
    return { map, bumpMap, roughnessMap };
  }

  function drawAgedMetalMaps(kind) {
    const size = 256;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');

    const bc = document.createElement('canvas');
    bc.width = size;
    bc.height = size;
    const bctx = bc.getContext('2d');

    const rc = document.createElement('canvas');
    rc.width = size;
    rc.height = size;
    const rctx = rc.getContext('2d');

    const isIron = kind === 'iron';
    const rand = makeGramophoneRng(isIron ? 31415 : 27182);

    ctx.fillStyle = isIron ? '#2F2C29' : '#8A6F37';
    ctx.fillRect(0, 0, size, size);
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, size, size);
    rctx.fillStyle = isIron ? '#B8B8B8' : '#A2A2A2';
    rctx.fillRect(0, 0, size, size);

    for (let i = 0; i < 95; i += 1) {
      const px = rand() * size;
      const py = rand() * size;
      const pr = 6 + rand() * 24;
      ctx.fillStyle = isIron
        ? (rand() > 0.3 ? `rgba(20, 18, 16, ${0.22 + rand() * 0.25})` : `rgba(92, 62, 42, ${0.18 + rand() * 0.20})`)
        : (rand() > 0.35 ? `rgba(38, 28, 12, ${0.18 + rand() * 0.24})` : `rgba(182, 152, 86, ${0.14 + rand() * 0.16})`);
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();

      const rv = 155 + Math.round(rand() * 75);
      rctx.fillStyle = `rgba(${rv},${rv},${rv},0.4)`;
      rctx.beginPath();
      rctx.arc(px, py, pr * 0.85, 0, Math.PI * 2);
      rctx.fill();
    }

    for (let i = 0; i < 280; i += 1) {
      const px = rand() * size;
      const py = rand() * size;
      const sz = 1 + rand() * 2.2;
      ctx.fillStyle = rand() > 0.5 ? 'rgba(15, 12, 10, 0.35)' : 'rgba(180, 165, 138, 0.14)';
      ctx.fillRect(px, py, sz, sz);
      bctx.fillStyle = rand() > 0.5 ? '#484848' : '#ADADAD';
      bctx.fillRect(px, py, sz, sz);
    }

    const map = new THREE.CanvasTexture(c);
    map.encoding = THREE.sRGBEncoding;
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    const bumpMap = new THREE.CanvasTexture(bc);
    bumpMap.wrapS = THREE.RepeatWrapping;
    bumpMap.wrapT = THREE.RepeatWrapping;
    const roughnessMap = new THREE.CanvasTexture(rc);
    roughnessMap.wrapS = THREE.RepeatWrapping;
    roughnessMap.wrapT = THREE.RepeatWrapping;
    return { map, bumpMap, roughnessMap };
  }

  function drawAgedFeltMap() {
    const size = 256;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    const rand = makeGramophoneRng(7711);

    ctx.fillStyle = '#1B1815';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 900; i += 1) {
      const px = rand() * size;
      const py = rand() * size;
      ctx.fillStyle = rand() > 0.5 ? 'rgba(46, 40, 32, 0.32)' : 'rgba(10, 9, 8, 0.45)';
      ctx.fillRect(px, py, 2, 1 + rand() * 2);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function drawBackToTablePlaqueTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 96;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#331A0F';
    ctx.fillRect(0, 0, 256, 96);
    ctx.strokeStyle = '#B88D40';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 240, 80);
    ctx.fillStyle = '#ECCE8E';
    ctx.font = '700 19px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('KEMBALI KE MEJA →', 128, 49);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createFlutedGramophoneHornGeo() {
    // 10-petal scalloped Morning-Glory brass horn with crisp vintage panel creases
    const segT = 30;
    const segPhi = 80;
    const positions = [];
    const uvs = [];
    const indices = [];

    for (let it = 0; it <= segT; it += 1) {
      const t = it / segT;
      // Curve gently forward & right toward the book (0,0,0) -> (+0.08, 0.22, 0.72)
      const cx = 0.08 * Math.pow(t, 1.4);
      const cy = 0.22 * Math.sin(t * Math.PI * 0.52);
      const cz = t * 0.72;
      const baseR = 0.052 + Math.pow(t, 2.05) * 0.34 + (t > 0.84 ? Math.pow((t - 0.84) / 0.16, 2) * 0.085 : 0);

      for (let ip = 0; ip <= segPhi; ip += 1) {
        const phi = (ip / segPhi) * Math.PI * 2;
        const lobe = Math.pow(Math.abs(Math.cos(phi * 5)), 0.72); // 10 creased antique petals
        const fluteWeight = THREE.MathUtils.smoothstep(t, 0.20, 0.96);
        const r = baseR * (1 + 0.135 * lobe * fluteWeight);
        const lipZ = 0.030 * lobe * Math.pow(t, 3);
        const px = cx + Math.cos(phi) * r;
        const py = cy + Math.sin(phi) * r;
        const pz = cz + lipZ;
        positions.push(px, py, pz);
        uvs.push(ip / segPhi, t);
      }
    }

    const row = segPhi + 1;
    for (let it = 0; it < segT; it += 1) {
      for (let ip = 0; ip < segPhi; ip += 1) {
        const a = it * row + ip;
        const b = a + 1;
        const d = a + row;
        const e = d + 1;
        indices.push(a, d, b, b, d, e);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  function addGramophoneAndVinyls(goldMat) {
    gramophoneGroup = new THREE.Group();
    gramophoneGroup.position.set(-2.52, 0, -0.52);
    gramophoneGroup.rotation.y = 0.28;
    scene.add(gramophoneGroup);

    const agedWood = drawAgedGramophoneWoodMaps();
    const walnutMat = new THREE.MeshStandardMaterial({
      map: agedWood.map,
      bumpMap: agedWood.bumpMap,
      bumpScale: 0.018,
      roughnessMap: agedWood.roughnessMap,
      roughness: 0.78,
      metalness: 0.04,
      envMapIntensity: 0.75
    });
    const darkTrimMat = new THREE.MeshStandardMaterial({
      map: agedWood.map,
      bumpMap: agedWood.bumpMap,
      bumpScale: 0.016,
      roughnessMap: agedWood.roughnessMap,
      color: 0x744d33,
      roughness: 0.82,
      metalness: 0.04,
      envMapIntensity: 0.70
    });
    const hornMaps = drawAgedHornBrassMaps();
    const brassHornMat = new THREE.MeshStandardMaterial({
      map: hornMaps.map,
      bumpMap: hornMaps.bumpMap,
      bumpScale: 0.016,
      roughnessMap: hornMaps.roughnessMap,
      color: 0xffffff,
      metalness: 0.68,
      roughness: 0.78,
      envMapIntensity: 0.92,
      side: THREE.DoubleSide
    });
    const agedBrassMaps = drawAgedMetalMaps('brass');
    const agedBrassMat = new THREE.MeshStandardMaterial({
      map: agedBrassMaps.map,
      bumpMap: agedBrassMaps.bumpMap,
      bumpScale: 0.010,
      roughnessMap: agedBrassMaps.roughnessMap,
      metalness: 0.68,
      roughness: 0.76,
      envMapIntensity: 0.90
    });
    const ironMaps = drawAgedMetalMaps('iron');
    const ironMat = new THREE.MeshStandardMaterial({
      map: ironMaps.map,
      bumpMap: ironMaps.bumpMap,
      bumpScale: 0.013,
      roughnessMap: ironMaps.roughnessMap,
      metalness: 0.56,
      roughness: 0.82,
      envMapIntensity: 0.78
    });

    // 1. Stepped carved antique walnut cabinet base matching reference gramophone
    const bottomPlinth = new THREE.Mesh(createBeveledBoxGeo(1.16, 0.075, 1.08, 0.02, 3), darkTrimMat);
    bottomPlinth.position.set(0, 0.037, 0);
    bottomPlinth.castShadow = true;
    bottomPlinth.receiveShadow = true;
    gramophoneGroup.add(bottomPlinth);

    const mainCabinet = new THREE.Mesh(createBeveledBoxGeo(0.98, 0.34, 0.90, 0.022, 3), walnutMat);
    mainCabinet.position.set(0, 0.245, 0);
    mainCabinet.castShadow = true;
    mainCabinet.receiveShadow = true;
    gramophoneGroup.add(mainCabinet);

    // Carved vertical antique corner pilasters on front face (echoing reference gramophone)
    [-0.41, -0.34, -0.27, 0.27, 0.34, 0.41].forEach((px) => {
      const flute = new THREE.Mesh(createBeveledBoxGeo(0.036, 0.29, 0.022, 0.005, 1), darkTrimMat);
      flute.position.set(px, 0.245, 0.452);
      flute.castShadow = true;
      gramophoneGroup.add(flute);
    });

    const topCrown = new THREE.Mesh(createBeveledBoxGeo(1.06, 0.055, 0.98, 0.018, 3), darkTrimMat);
    topCrown.position.set(0, 0.43, 0);
    topCrown.castShadow = true;
    gramophoneGroup.add(topCrown);

    // Front tarnished brass arched control plate + miniature dial knobs
    const frontPlate = new THREE.Mesh(
      new THREE.PlaneGeometry(0.46, 0.28),
      new THREE.MeshStandardMaterial({
        map: drawGramophonePlateTexture(),
        transparent: true,
        metalness: 0.58,
        roughness: 0.58
      })
    );
    frontPlate.position.set(0, 0.245, 0.454);
    gramophoneGroup.add(frontPlate);

    [[-0.10, 0.24], [0.10, 0.24], [0, 0.19]].forEach(([kx, ky]) => {
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.028, 16), agedBrassMat);
      knob.rotation.x = Math.PI / 2;
      knob.position.set(kx, ky, 0.46);
      gramophoneGroup.add(knob);
    });

    // Aged brass hand crank on right side of cabinet
    const crankArm = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.18, 10), agedBrassMat);
    crankArm.rotation.z = Math.PI / 2;
    crankArm.position.set(0.56, 0.24, 0.06);
    gramophoneGroup.add(crankArm);
    const crankHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.11, 12), darkTrimMat);
    crankHandle.rotation.x = Math.PI / 2;
    crankHandle.position.set(0.64, 0.24, 0.11);
    gramophoneGroup.add(crankHandle);

    // 2. Turntable platter & 3 physical vinyl records (1 on platter at boot, 2 resting in front rack)
    const vinylTextures = VINYL_TRACKS.map((t) => drawVinylDiscTexture(t));
    vinylTextures.forEach((t) => {
      t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    });
    gramophoneGroup.userData.vinylTextures = vinylTextures;

    const platterRing = new THREE.Mesh(new THREE.CylinderGeometry(0.395, 0.405, 0.032, 40), ironMat);
    platterRing.position.set(0.03, 0.472, 0.05);
    platterRing.castShadow = true;
    gramophoneGroup.add(platterRing);

    const platterMat = new THREE.MeshStandardMaterial({
      map: drawAgedFeltMap(),
      roughness: 0.90,
      metalness: 0.04
    });
    const platterFelt = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.004, 40), platterMat);
    platterFelt.position.set(0.03, 0.489, 0.05);
    platterFelt.receiveShadow = true;
    gramophoneGroup.add(platterFelt);

    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.016, 0.08, 14), agedBrassMat);
    spindle.position.set(0.03, 0.525, 0.05);
    gramophoneGroup.add(spindle);

    // 3. Articulated cast-iron elbow + 10-petal fluted antique brass horn facing toward the Love Book
    const hornBracket = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.072, 0.08, 18), ironMat);
    hornBracket.position.set(-0.40, 0.49, -0.36);
    gramophoneGroup.add(hornBracket);

    const elbowCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.40, 0.51, -0.36),
      new THREE.Vector3(-0.40, 0.74, -0.36),
      new THREE.Vector3(-0.30, 0.86, -0.28),
      new THREE.Vector3(-0.18, 0.89, -0.18)
    ]);
    const elbowMesh = new THREE.Mesh(new THREE.TubeGeometry(elbowCurve, 18, 0.044, 16, false), ironMat);
    elbowMesh.castShadow = true;
    gramophoneGroup.add(elbowMesh);

    const brassCollar = new THREE.Mesh(new THREE.TorusGeometry(0.054, 0.013, 10, 20), agedBrassMat);
    brassCollar.position.set(-0.18, 0.89, -0.18);
    brassCollar.rotation.y = 0.58;
    gramophoneGroup.add(brassCollar);

    const flutedHorn = new THREE.Mesh(createFlutedGramophoneHornGeo(), brassHornMat);
    flutedHorn.position.set(-0.18, 0.89, -0.18);
    flutedHorn.rotation.set(-0.30, 0.68, -0.06);
    flutedHorn.castShadow = true;
    flutedHorn.receiveShadow = true;
    gramophoneGroup.add(flutedHorn);

    // Tonearm pedestal & soundbox on the right rim clear of the platter and vinyl disc
    const tonearmBase = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.036, 0.07, 14), agedBrassMat);
    tonearmBase.position.set(0.41, 0.492, -0.23);
    tonearmBase.castShadow = true;
    gramophoneGroup.add(tonearmBase);

    tonearmPivot = new THREE.Group();
    tonearmPivot.position.set(0.41, 0.535, -0.23);
    tonearmPivot.rotation.y = -0.44;
    gramophoneGroup.add(tonearmPivot);

    const armCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-0.01, 0.018, 0.17),
      new THREE.Vector3(0.01, 0.002, 0.34)
    ]);
    const armTube = new THREE.Mesh(new THREE.TubeGeometry(armCurve, 12, 0.015, 10, false), ironMat);
    armTube.castShadow = true;
    tonearmPivot.add(armTube);

    const soundbox = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.024, 20), agedBrassMat);
    soundbox.rotation.z = Math.PI / 2;
    soundbox.position.set(0.01, -0.012, 0.36);
    soundbox.castShadow = true;
    tonearmPivot.add(soundbox);

    // 4. Carved Walnut 3-Slot Cradle Rack (holds 2 idle vinyls + 1 empty slot where active disc came from)
    const rackGroup = new THREE.Group();
    rackGroup.position.set(0, 0, 0.80);
    gramophoneGroup.add(rackGroup);

    const rackTray = new THREE.Mesh(createBeveledBoxGeo(1.42, 0.055, 0.32, 0.016, 2), darkTrimMat);
    rackTray.position.set(0, 0.027, 0);
    rackTray.castShadow = true;
    rackTray.receiveShadow = true;
    rackGroup.add(rackTray);

    const slotGrooveMat = new THREE.MeshStandardMaterial({ color: 0x160904, roughness: 0.92 });
    VINYL_TRACKS.forEach((_, sIdx) => {
      const groove = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.01, 0.045), slotGrooveMat);
      groove.position.set((sIdx - 1) * 0.45, 0.054, 0);
      rackGroup.add(groove);
    });

    vinylPickGroups = [];
    const platterRestPos = new THREE.Vector3(0.03, 0.496, 0.05);
    VINYL_TRACKS.forEach((track, idx) => {
      const rackPos = new THREE.Vector3((idx - 1) * 0.45, 0.24, 0.80);
      const discGrp = new THREE.Group();
      discGrp.rotation.order = 'YXZ';
      discGrp.userData.rackPos = rackPos;
      discGrp.userData.platterPos = platterRestPos;
      discGrp.userData.vinylIdx = idx;

      const discMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.355, 0.355, 0.012, 42),
        [
          new THREE.MeshStandardMaterial({ color: 0x0b0b0c, roughness: 0.35 }),
          new THREE.MeshStandardMaterial({ map: vinylTextures[idx], roughness: 0.32, metalness: 0.18 }),
          new THREE.MeshStandardMaterial({ map: vinylTextures[idx], roughness: 0.32, metalness: 0.18 })
        ]
      );
      discMesh.castShadow = true;
      discMesh.receiveShadow = true;
      discMesh.userData.vinylIdx = idx;
      discGrp.add(discMesh);

      if (idx === activeVinylIdx) {
        discGrp.position.copy(platterRestPos);
        discGrp.rotation.set(0, 0, 0);
        discGrp.scale.setScalar(1.0);
      } else {
        discGrp.position.copy(rackPos);
        discGrp.rotation.set(Math.PI / 2 - 0.36, 0, 0);
        discGrp.scale.setScalar(0.58);
      }

      gramophoneGroup.add(discGrp);
      vinylPickGroups.push(discGrp);
    });

    // Small engraved brass-framed "KEMBALI KE MEJA" plaque beside vinyl rack
    const plaqueGrp = new THREE.Group();
    plaqueGrp.position.set(0.54, 0.018, 1.12);
    plaqueGrp.rotation.y = -0.08;
    const plaqueBox = new THREE.Mesh(createBeveledBoxGeo(0.42, 0.028, 0.16, 0.006, 2), darkTrimMat);
    plaqueBox.userData.isBackToMid = true;
    plaqueGrp.add(plaqueBox);
    const plaqueFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.39, 0.135),
      new THREE.MeshStandardMaterial({ map: drawBackToTablePlaqueTexture(), roughness: 0.48, metalness: 0.25 })
    );
    plaqueFace.rotation.x = -Math.PI / 2;
    plaqueFace.position.y = 0.016;
    plaqueFace.userData.isBackToMid = true;
    plaqueGrp.add(plaqueFace);
    plaqueGrp.visible = false;
    gramophoneGroup.add(plaqueGrp);
    vinylBackPlaque = plaqueGrp;

    // 5. Floating 3D poetic lyrics & warm music notes drifting out of the gramophone horn
    lyricGroup = new THREE.Group();
    gramophoneGroup.add(lyricGroup);

    function drawLyricSpriteTexture(text, glyph) {
      const c = document.createElement('canvas');
      c.width = 640;
      c.height = 128;
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, 640, 128);

      let fontSize = 31;
      ctx.font = `italic 600 ${fontSize}px "Cormorant Garamond", Georgia, serif`;
      const fullLine = `${glyph} ${text}`;
      while (ctx.measureText(fullLine).width > 580 && fontSize > 22) {
        fontSize -= 1;
        ctx.font = `italic 600 ${fontSize}px "Cormorant Garamond", Georgia, serif`;
      }

      const glyphW = ctx.measureText(`${glyph} `).width;
      const textW = ctx.measureText(text).width;
      const startX = Math.max(24, (640 - (glyphW + textW)) * 0.5);
      const cy = 66;

      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';

      // Dark warm contrast halo so lyrics read clearly over dark wood or warm brass
      ctx.save();
      ctx.shadowColor = 'rgba(12, 6, 3, 0.92)';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#E8BE6B';
      ctx.fillText(`${glyph} `, startX, cy);
      ctx.fillStyle = '#FFF2D6';
      ctx.fillText(text, startX + glyphW, cy);
      ctx.restore();

      // Soft golden bloom pass
      ctx.save();
      ctx.shadowColor = 'rgba(248, 200, 114, 0.55)';
      ctx.shadowBlur = 10;
      ctx.fillStyle = '#FFF5DF';
      ctx.fillText(text, startX + glyphW, cy);
      ctx.restore();

      const tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;
      if (renderer) renderer.initTexture(tex);
      return tex;
    }

    function drawMusicNoteTexture(sym) {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, 64, 64);
      ctx.font = '600 38px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'rgba(255, 206, 116, 0.8)';
      ctx.shadowBlur = 10;
      ctx.fillStyle = '#F5CF7E';
      ctx.fillText(sym, 32, 34);
      const tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;
      if (renderer) renderer.initTexture(tex);
      return tex;
    }

    // Pre-build textures for all tracks & lyric lines for hitch-free synced playback
    VINYL_TRACKS.forEach((tr, tIdx) => {
      const lines = tr.timedLyrics
        ? tr.timedLyrics.map((c) => c.text)
        : (tr.lyrics || []);
      lines.forEach((line, lIdx) => {
        const glyph = lIdx % 2 === 0 ? '♪' : '♫';
        lyricTextureCache.set(`${tIdx}:${lIdx}`, drawLyricSpriteTexture(line, glyph));
      });
    });

    lyricPool = [];
    for (let i = 0; i < 6; i += 1) {
      const mat = new THREE.SpriteMaterial({
        map: lyricTextureCache.get('0:0'),
        transparent: true,
        opacity: 0,
        depthWrite: false
      });
      const sprite = new THREE.Sprite(mat);
      sprite.visible = false;
      sprite.renderOrder = 6;
      lyricGroup.add(sprite);
      lyricPool.push({
        sprite,
        active: false,
        audioTracked: false,
        cueStart: 0,
        cueEnd: 0,
        bornMs: 0,
        dur: 4500,
        fadeOutStart: 0,
        startPos: new THREE.Vector3(),
        endPos: new THREE.Vector3(),
        swayPhase: i * 1.4
      });
    }

    const noteTexA = drawMusicNoteTexture('♪');
    const noteTexB = drawMusicNoteTexture('♫');
    notePool = [];
    for (let i = 0; i < 4; i += 1) {
      const mat = new THREE.SpriteMaterial({
        map: i % 2 === 0 ? noteTexA : noteTexB,
        transparent: true,
        opacity: 0,
        depthWrite: false
      });
      const sprite = new THREE.Sprite(mat);
      sprite.visible = false;
      sprite.scale.set(0.11, 0.11, 1);
      sprite.renderOrder = 6;
      lyricGroup.add(sprite);
      notePool.push({
        sprite,
        active: false,
        bornMs: 0,
        dur: 2800,
        fadeOutStart: 0,
        startPos: new THREE.Vector3(),
        endPos: new THREE.Vector3(),
        swayPhase: i * 1.9
      });
    }
  }

  function drawCloseBookTabTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 160;
    const ctx = c.getContext('2d');

    // Deep weathered espresso-chestnut leather matching the hero tome (not bright orange)
    const grad = ctx.createLinearGradient(0, 0, 256, 160);
    grad.addColorStop(0, '#542015');
    grad.addColorStop(0.55, '#3B130C');
    grad.addColorStop(1, '#240A06');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 160);

    for (let i = 0; i < 8; i += 1) {
      const sx = 24 + Math.random() * 208;
      const sy = 20 + Math.random() * 120;
      const sr = 20 + Math.random() * 44;
      const sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, sr);
      sg.addColorStop(0, 'rgba(18, 5, 2, 0.38)');
      sg.addColorStop(1, 'rgba(18, 5, 2, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Dark hand-stitched perimeter thread
    ctx.strokeStyle = 'rgba(18, 5, 2, 0.85)';
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 6]);
    ctx.strokeRect(12, 12, 232, 136);
    ctx.setLineDash([]);

    // Muted antique brass/parchment serif label "TUTUP" positioned cleanly in exposed left portion
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(14, 3, 2, 0.88)';
    ctx.font = '700 34px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('TUTUP', 104, 80);
    ctx.fillStyle = '#CCA45E';
    ctx.fillText('TUTUP', 104, 78);

    ctx.strokeStyle = 'rgba(204, 164, 94, 0.48)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(58, 104);
    ctx.lineTo(150, 104);
    ctx.stroke();

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function drawChapterTabTexture(label, bgHex, edgeHex, textHex, isBack = false) {
    const c = document.createElement('canvas');
    c.width = 320;
    c.height = 112;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 320, 112);

    const toRgba = (hex, a) => {
      const h = hex.replace('#', '');
      const r = parseInt(h.slice(0, 2), 16);
      const g = parseInt(h.slice(2, 4), 16);
      const b = parseInt(h.slice(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${a})`;
    };

    const rad = 18;
    ctx.beginPath();
    if (!isBack) {
      ctx.moveTo(0, 4);
      ctx.lineTo(316 - rad, 4);
      ctx.quadraticCurveTo(316, 4, 316, 4 + rad);
      ctx.lineTo(316, 108 - rad);
      ctx.quadraticCurveTo(316, 108, 316 - rad, 108);
      ctx.lineTo(0, 108);
    } else {
      ctx.moveTo(320, 4);
      ctx.lineTo(4 + rad, 4);
      ctx.quadraticCurveTo(4, 4, 4, 4 + rad);
      ctx.lineTo(4, 108 - rad);
      ctx.quadraticCurveTo(4, 108, 4 + rad, 108);
      ctx.lineTo(320, 108);
    }
    ctx.closePath();
    ctx.clip();

    // Gentle adhesive strip over page (0..0.33) + crisp matte paper tab sticking outward (0.35..1)
    const grad = ctx.createLinearGradient(0, 0, 320, 0);
    if (!isBack) {
      grad.addColorStop(0.0, toRgba(bgHex, 0.0));
      grad.addColorStop(0.10, toRgba(bgHex, 0.24));
      grad.addColorStop(0.32, toRgba(bgHex, 0.42));
      grad.addColorStop(0.36, toRgba(bgHex, 0.94));
      grad.addColorStop(0.88, toRgba(bgHex, 0.97));
      grad.addColorStop(1.0, toRgba(edgeHex, 0.99));
    } else {
      grad.addColorStop(0.0, toRgba(edgeHex, 0.99));
      grad.addColorStop(0.12, toRgba(bgHex, 0.97));
      grad.addColorStop(0.64, toRgba(bgHex, 0.94));
      grad.addColorStop(0.68, toRgba(bgHex, 0.42));
      grad.addColorStop(0.90, toRgba(bgHex, 0.24));
      grad.addColorStop(1.0, toRgba(bgHex, 0.0));
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 320, 112);

    for (let i = 0; i < 56; i += 1) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(32, 16, 6, 0.08)' : 'rgba(255, 246, 228, 0.09)';
      ctx.fillRect(Math.random() * 320, 6 + Math.random() * 100, 2 + Math.random() * 5, 1.4);
    }

    // Subtle hairline fold seam where sticky strip exits the page edge
    ctx.fillStyle = 'rgba(255, 248, 232, 0.26)';
    ctx.fillRect(!isBack ? 109 : 209, 6, 2, 100);

    const topFade = ctx.createLinearGradient(0, 4, 0, 18);
    topFade.addColorStop(0, 'rgba(255, 244, 224, 0.18)');
    topFade.addColorStop(1, 'rgba(255, 244, 224, 0)');
    ctx.fillStyle = topFade;
    ctx.fillRect(0, 4, 320, 14);

    const botFade = ctx.createLinearGradient(0, 94, 0, 108);
    botFade.addColorStop(0, 'rgba(24, 10, 4, 0)');
    botFade.addColorStop(1, 'rgba(24, 10, 4, 0.24)');
    ctx.fillStyle = botFade;
    ctx.fillRect(0, 94, 320, 14);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const fontSize = label.length >= 6 ? 37 : 42;
    ctx.font = `700 ${fontSize}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillStyle = textHex;
    ctx.fillText(label, isBack ? 94 : 226, 57);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createPaperBookmarkTabGeo(w, d, seed = 0, droopAmt = 0.014) {
    // Adhesive half (0..0.34*w) lies flush along page slope; outer tip (0.34..1.0*w) droops gently while canvas alpha supplies smooth rounded corners
    const geo = new THREE.PlaneGeometry(w, d, 16, 5);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i) + w / 2; // 0 (glued inner edge) -> w (outer tip)
      let z = pos.getZ(i);
      const u = THREE.MathUtils.clamp(x / w, 0, 1);

      const outT = THREE.MathUtils.clamp((u - 0.34) / 0.66, 0, 1);
      z += Math.sin(u * 11 + seed) * 0.0018 * outT;
      const curl = outT > 0 ? (-Math.pow(outT, 1.65) * droopAmt + Math.sin(outT * Math.PI) * 0.0022) : 0;
      pos.setXYZ(i, x, curl, z);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }

  function createExplorerCoverGeo(w, h, d, isFront = true) {
    // High-segment cover sculpted with pillowed contour, physical V-notch tear revealing pages, ragged chips & curled overhang
    const geo = new THREE.BoxGeometry(w, h, d, 88, 6, 72);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    const norm = geo.attributes.normal;
    const cornerR = 0.065;
    const bevelZone = 0.042;

    for (let i = 0; i < pos.count; i += 1) {
      let x0 = pos.getX(i);
      let y0 = pos.getY(i);
      let z0 = pos.getZ(i);
      const ny = norm.getY(i);

      // 1. Soft rounded outer corners (keep spine side -X straight)
      const cxLim = w / 2 - cornerR;
      const czLim = d / 2 - cornerR;
      if (x0 > cxLim && Math.abs(z0) > czLim) {
        const dx = x0 - cxLim;
        const dz = Math.abs(z0) - czLim;
        const dist = Math.hypot(dx, dz);
        if (dist > cornerR) {
          const s = cornerR / dist;
          x0 = cxLim + dx * s;
          z0 = Math.sign(z0) * (czLim + dz * s);
        }
      }

      const xFromSpine = x0 + w / 2;
      const u = THREE.MathUtils.clamp(xFromSpine / w, 0, 1);
      const v = THREE.MathUtils.clamp(z0 / (d / 2), -1, 1);
      const spineBlend = THREE.MathUtils.smoothstep(u, 0.0, 0.12);

      // 2. Real physical V-notch tear (bottom edge) + irregular chipped leather nibbles on top & fore-edge
      const outerWeightX = THREE.MathUtils.smoothstep(u, 0.72, 1.0);
      const outerWeightZ = THREE.MathUtils.smoothstep(Math.abs(v), 0.56, 1.0) * spineBlend;
      if (outerWeightX > 0) {
        const chipTopRight = Math.exp(-Math.pow((z0 + 0.63) / 0.085, 2));
        const chipLowRight = Math.exp(-Math.pow((z0 - 0.48) / 0.072, 2));
        const edgeJitter = Math.sin(z0 * 14.5 + (isFront ? 0.4 : 1.7)) * 0.005 + Math.sin(z0 * 4.2) * 0.006;
        x0 += (edgeJitter - (isFront ? 0.095 : 0.045) * chipTopRight - (isFront ? 0.062 : 0.032) * chipLowRight) * outerWeightX;
      }
      if (outerWeightZ > 0) {
        let notchZ = 0;
        if (v > 0.56) {
          // Dramatic slanted V-notch cutout at bottom cover edge (deep enough to reveal cream pages underneath!)
          const slantCx = w * 0.62 + (1 - v) * 0.036;
          const vShape = Math.max(0, 1 - Math.abs(xFromSpine - slantCx) / 0.092);
          const vNotch = (isFront ? 0.215 : 0.065) * Math.pow(vShape, 1.25);
          const minorChip = 0.038 * Math.exp(-Math.pow((xFromSpine - w * 0.28) / 0.068, 2));
          notchZ = vNotch + minorChip;
        } else if (v < -0.56) {
          const topChip = (isFront ? 0.105 : 0.048) * Math.exp(-Math.pow((xFromSpine - w * 0.78) / 0.078, 2));
          const topNib = 0.032 * Math.exp(-Math.pow((xFromSpine - w * 0.4) / 0.062, 2));
          notchZ = topChip + topNib;
        }
        const edgeJitterZ = Math.sin(xFromSpine * 13.8 + (isFront ? 0.9 : 2.1)) * 0.005 + Math.sin(xFromSpine * 4.0) * 0.006;
        z0 += (edgeJitterZ - Math.sign(z0) * notchZ) * outerWeightZ;
      }

      // 3. Soft rounded leather bevel around outer rim (kept full thickness at spine edge)
      const bx = Math.max(0, x0 - (w / 2 - bevelZone)) / bevelZone;
      const bz = (Math.max(0, Math.abs(z0) - (d / 2 - bevelZone)) / bevelZone) * spineBlend;
      const edgeT = Math.min(1, Math.hypot(bx, bz));
      if (edgeT > 0) {
        y0 *= 1 - 0.44 * edgeT * edgeT;
      }

      // 4. Supple leather pillow dome + inward-curling overhanging edges (pinned flush along spine!)
      const pillow = Math.sin(u * Math.PI) * (1 - 0.38 * v * v);
      const rimMask = Math.max(Math.pow(u, 4), Math.pow(Math.abs(v), 4)) * spineBlend;
      let flexY = 0;
      if (isFront) {
        flexY = 0.024 * pillow - 0.026 * rimMask;
      } else {
        flexY = -0.01 * pillow + 0.02 * rimMask;
      }

      // 5. Gentle seamless spine hinge transition
      const gDist = (xFromSpine - 0.085) / 0.028;
      const creaseDip = Math.exp(-gDist * gDist);
      if (y0 > 0) flexY += -0.004 * creaseDip;

      // Overlap 0.018 into spine so cover and spine form one continuous leather wrap
      const xFinal = (x0 + w / 2) - 0.018 * (1 - spineBlend);
      pos.setXYZ(i, xFinal, y0 + h / 2 + flexY, z0);

      // Re-project top & bottom face UVs cleanly after notch sculpting so cover art never smears
      if (Math.abs(ny) > 0.5) {
        const uvX = THREE.MathUtils.clamp((x0 + w / 2) / w, 0, 1);
        const uvY = ny > 0
          ? THREE.MathUtils.clamp(1 - (z0 + d / 2) / d, 0, 1)
          : THREE.MathUtils.clamp((z0 + d / 2) / d, 0, 1);
        uv.setXY(i, uvX, uvY);
      }
    }

    pos.needsUpdate = true;
    uv.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }

  function createOrganicPaperBlockGeo(w, h, d) {
    // Cupped waist & deckled crinkled page edge silhouette with small worn page chips
    const geo = new THREE.BoxGeometry(w, h, d, 24, 14, 34);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i += 1) {
      let x = pos.getX(i);
      const y = pos.getY(i);
      let z = pos.getZ(i);
      const yn = y / (h / 2); // -1..+1
      const waist = 1 - yn * yn;
      if (x > w * 0.35) {
        const xChip = Math.exp(-Math.pow((z + d * 0.24) / 0.14, 2)) * (0.012 + 0.008 * Math.sin(yn * 6));
        x -= 0.018 * waist + Math.sin(z * 5.8 + yn * 2.1) * 0.009 + Math.cos(z * 12) * 0.003 + xChip;
      }
      if (Math.abs(z) > d * 0.38) {
        const zChip = Math.exp(-Math.pow((x - w * 0.12) / 0.14, 2)) * 0.012;
        z -= Math.sign(z) * (0.015 * waist + Math.sin(x * 5.6 + yn * 1.9) * 0.008 + Math.cos(x * 11) * 0.003 + zChip);
      }
      pos.setXYZ(i, x, y, z);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }

  function createCurvedStrapFlapGeo(w, h, d) {
    // Supple curved tan leather strap tongue wrapping over the cover's fore-edge
    const geo = new THREE.BoxGeometry(w, h, d, 18, 4, 14);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i += 1) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);
      const u = (x + w / 2) / w; // 0 (left tip) -> 1 (right edge wrapping down)
      const v = Math.abs(z) / (d / 2);
      // Round strap corners & beveled edge
      if (u < 0.18 && v > 0.72) {
        x += 0.025 * Math.pow((0.18 - u) / 0.18, 2) * Math.pow((v - 0.72) / 0.28, 2);
      }
      const bevel = Math.max(0, v - 0.85) / 0.15;
      y *= 1 - 0.38 * bevel * bevel;
      // Gently hug cover dome on left and bend smoothly down around right fore-edge
      const arcY = 0.016 * (1 - u) - 0.068 * Math.pow(Math.max(0, u - 0.62) / 0.38, 2.1);
      pos.setXYZ(i, x, y + arcY, z);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }

  function createCurvedSideStrapGeo(w, h, d) {
    const geo = new THREE.BoxGeometry(w, h, d, 4, 14, 12);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i += 1) {
      let x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const yn = y / (h / 2); // -1..+1
      // Gentle outward belly curve like wrapped thick leather strap
      x += 0.036 * Math.cos(yn * Math.PI * 0.5);
      pos.setXYZ(i, x, y, z);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }

  function initThreeBook() {
    const canvas = document.getElementById('book-webgl');
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.03;

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x090403);
    scene.fog = new THREE.FogExp2(0x090403, 0.024);
    scene.environment = createWarmEnvironment(renderer);

    const initAspect = window.innerWidth / Math.max(1, window.innerHeight);
    const initCam = getStageCameraTarget('desk', initAspect);
    camera = new THREE.PerspectiveCamera(initCam.fov, initAspect, 0.1, 70);
    camera.position.copy(initCam.pos);
    camera.lookAt(initCam.look);
    camStartPos.copy(initCam.pos);
    camEndPos.copy(initCam.pos);
    camStartLook.copy(initCam.look);
    camEndLook.copy(initCam.look);

    raycaster = new THREE.Raycaster();

    // Moody Dark Library Fill + Theatrical Hero Spotlight angled 3/4 to avoid harsh overhead hotspot
    const hemiLight = new THREE.HemisphereLight(0xd8a872, 0x0c0502, 0.22);
    scene.add(hemiLight);

    const keyLight = new THREE.SpotLight(0xffd28e, 2.45, 22, Math.PI / 6.0, 0.85, 1.6);
    keyLight.position.set(-0.65, 7.6, -0.75);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const frontEdgeGlow = new THREE.PointLight(0xffbe6b, 0.5, 6.5, 2);
    frontEdgeGlow.position.set(0, 1.35, 2.6);
    scene.add(frontEdgeGlow);

    const bookHaloLight = new THREE.PointLight(0xffcc7a, 0.65, 3.8, 2.2);
    bookHaloLight.position.set(0, 1.55, 0.15);
    scene.add(bookHaloLight);

    // Carved Wooden Pedestal Table + Volumetric Light Rays
    addWoodenPedestalTable();
    addVolumetricGodRays();

    // Cozy soft-focus curved library room surrounding the table + dark wooden floor
    const libTex = new THREE.TextureLoader().load('assets/library-bg.jpg');
    libTex.encoding = THREE.sRGBEncoding;
    libTex.repeat.set(1, 0.62);
    libTex.offset.set(0, 0.38);
    const libCurvedWall = new THREE.Mesh(
      new THREE.CylinderGeometry(16, 16, 15, 36, 1, true, Math.PI * 0.62, Math.PI * 0.76),
      new THREE.MeshBasicMaterial({
        map: libTex,
        color: 0x8a613c,
        transparent: true,
        opacity: 0.54,
        side: THREE.BackSide,
        fog: false
      })
    );
    libCurvedWall.position.set(0, 3.8, 3.5);
    scene.add(libCurvedWall);

    const floorMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(44, 44),
      new THREE.MeshStandardMaterial({ color: 0x100805, roughness: 0.88 })
    );
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -3.9;
    scene.add(floorMesh);

    // Book Group (spine sits at x = 0; lifted 0.012 so paper props underneath never z-fight)
    bookGroup = new THREE.Group();
    bookGroup.position.set(-PAGE_W / 2, 0.012, 0);
    scene.add(bookGroup);

    // Unified deep chestnut weathered explorer leather matching front cover sRGB color seamlessly
    const leatherBump = drawLeatherBumpMap();
    const leatherMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x461911).convertSRGBToLinear(),
      bumpMap: leatherBump,
      bumpScale: 0.007,
      roughness: 0.85,
      metalness: 0.02,
      envMapIntensity: 0.45
    });
    const edgeMat = new THREE.MeshStandardMaterial({
      map: drawPaperEdgeTexture(),
      roughness: 0.9
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd19f4f,
      roughness: 0.32,
      metalness: 0.82
    });

    // Companion vintage books + explorer archive props (toned metal) + optical blurred dark chair foreground
    const propGoldMat = new THREE.MeshStandardMaterial({ color: 0x9c7438, roughness: 0.38, metalness: 0.78 });
    const chairDof = createBlurredForegroundChairSetup();
    addDeskCompanionBooks(leatherBump, edgeMat, propGoldMat);
    addDeskExplorerProps(propGoldMat);
    addGramophoneAndVinyls(goldMat);

    const gramophoneLight = new THREE.PointLight(0xffcf88, 0.38, 4.2, 2);
    gramophoneLight.position.set(-2.15, 1.85, 0.65);
    scene.add(gramophoneLight);

    // Sculpted Organic Explorer Leather Back Board (no flat plank)
    backCoverMesh = new THREE.Mesh(
      createExplorerCoverGeo(PAGE_W + OVERHANG, COVER_H, PAGE_H + OVERHANG * 2, false),
      leatherMat
    );
    backCoverMesh.castShadow = true;
    backCoverMesh.receiveShadow = true;
    bookGroup.add(backCoverMesh);

    // Rich Saddle-Tan Leather Strap + Seamless Latch Clasp Hardware
    const tanStrapMat = new THREE.MeshStandardMaterial({
      map: drawTanStrapTexture(),
      roughness: 0.84,
      metalness: 0.02
    });
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x6f7782,
      roughness: 0.34,
      metalness: 0.78
    });

    // Articulated 2-joint saddle-tan leather strap (stays 100% visible, unhooks & rests on right side when open)
    const backStrapAnchor = new THREE.Mesh(createBeveledBoxGeo(0.24, COVER_H + 0.006, 0.58, 0.008, 2), tanStrapMat);
    backStrapAnchor.position.set(PAGE_W + OVERHANG - 0.1, COVER_H / 2, 0);
    bookGroup.add(backStrapAnchor);

    const strapShoulderPivot = new THREE.Group();
    strapShoulderPivot.position.set(PAGE_W + OVERHANG, COVER_H * 0.72, 0);
    bookGroup.add(strapShoulderPivot);
    bookGroup.userData.strapShoulderPivot = strapShoulderPivot;

    const strapBridgeH = PAPER_H + COVER_H * 1.15;
    const sideStrapBridge = new THREE.Mesh(createCurvedSideStrapGeo(0.038, strapBridgeH, 0.58), tanStrapMat);
    sideStrapBridge.position.set(-0.006, strapBridgeH / 2, 0);
    sideStrapBridge.castShadow = true;
    strapShoulderPivot.add(sideStrapBridge);

    const frontStrapPivot = new THREE.Group();
    frontStrapPivot.position.set(0, strapBridgeH, 0);
    strapShoulderPivot.add(frontStrapPivot);
    bookGroup.userData.frontStrapPivot = frontStrapPivot;

    const frontStrapFlap = new THREE.Mesh(createCurvedStrapFlapGeo(0.46, 0.026, 0.58), tanStrapMat);
    frontStrapFlap.position.set(-0.21, 0.016, 0);
    frontStrapFlap.castShadow = true;
    frontStrapPivot.add(frontStrapFlap);

    [-0.16, 0.16].forEach((rz) => {
      const stud = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 0.022, 16), goldMat);
      stud.position.set(-0.14, 0.036, rz);
      stud.castShadow = true;
      frontStrapPivot.add(stud);
    });

    // Stepped leather keeper collar + tapered punched tongue with brass eyelet grommet (locks snugly onto cover mushroom stud)
    const strapKeeper = new THREE.Mesh(createBeveledBoxGeo(0.075, 0.036, 0.60, 0.01, 2), tanStrapMat);
    strapKeeper.position.set(-0.36, 0.022, 0);
    strapKeeper.castShadow = true;
    frontStrapPivot.add(strapKeeper);

    const strapTongue = new THREE.Mesh(createBeveledBoxGeo(0.24, 0.022, 0.24, 0.01, 2), tanStrapMat);
    strapTongue.position.set(-0.47, 0.015, 0);
    strapTongue.castShadow = true;
    frontStrapPivot.add(strapTongue);

    const eyeletHole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.036, 0.025, 18),
      new THREE.MeshStandardMaterial({ color: 0x160a05, roughness: 0.95 })
    );
    eyeletHole.position.set(-0.50, 0.015, 0);
    frontStrapPivot.add(eyeletHole);

    const claspGrommet = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.012, 12, 24), goldMat);
    claspGrommet.rotation.x = Math.PI / 2;
    claspGrommet.position.set(-0.50, 0.025, 0);
    claspGrommet.castShadow = true;
    frontStrapPivot.add(claspGrommet);

    // Organic Deckled Paper Stack Block (cupped inside curved leather overhang)
    const rightBlock = new THREE.Mesh(createOrganicPaperBlockGeo(PAGE_W, PAPER_H, PAGE_H), edgeMat);
    rightBlock.position.set(PAGE_W / 2, COVER_H + PAPER_H / 2, 0);
    rightBlock.castShadow = true;
    rightBlock.receiveShadow = true;
    bookGroup.add(rightBlock);
    bookGroup.userData.rightBlock = rightBlock;

    // Left Paper Stack Block (kept subtle/hidden in favor of fanned sheets)
    leftBlockMesh = new THREE.Mesh(new THREE.BoxGeometry(PAGE_W, PAPER_H * 0.2, PAGE_H), edgeMat);
    leftBlockMesh.position.set(-PAGE_W / 2, COVER_H + 0.02, 0);
    leftBlockMesh.visible = false;
    bookGroup.add(leftBlockMesh);

    // Tight, solid rounded leather spine (closed ends + shallow curve so it unifies with the cover boards)
    const spinePivot = new THREE.Group();
    spinePivot.position.set(0, COVER_H + PAPER_H / 2, 0);
    spinePivot.scale.x = 0.36;
    bookGroup.add(spinePivot);
    bookGroup.userData.spinePivot = spinePivot;

    const spineMat = new THREE.MeshStandardMaterial({
      map: drawSpineWearTexture(),
      bumpMap: leatherBump,
      bumpScale: 0.008,
      roughness: 0.92,
      metalness: 0.02
    });
    const spineMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(PAPER_H / 2 + COVER_H, PAPER_H / 2 + COVER_H, PAGE_H + OVERHANG * 1.98, 28, 1, false, Math.PI - 0.06, Math.PI + 0.12),
      spineMat
    );
    spineMesh.rotation.x = Math.PI / 2;
    spineMesh.castShadow = true;
    spineMesh.receiveShadow = true;
    spinePivot.add(spineMesh);

    const endbandMat = new THREE.MeshStandardMaterial({ color: 0x3b120d, roughness: 0.86 });
    [-PAGE_H / 2 + 0.015, PAGE_H / 2 - 0.015].forEach((ez) => {
      const endband = new THREE.Mesh(
        new THREE.CylinderGeometry(PAPER_H / 2 + 0.002, PAPER_H / 2 + 0.002, 0.026, 18, 1, false, Math.PI, Math.PI),
        endbandMat
      );
      endband.rotation.x = Math.PI / 2;
      endband.position.z = ez;
      spinePivot.add(endband);
    });

    // Hinged Front Cover (includes burgundy endpaper on underside!)
    frontCoverPivot = new THREE.Group();
    frontCoverPivot.position.set(0, COVER_H + PAPER_H, 0);
    bookGroup.add(frontCoverPivot);

    const coverTex = drawCoverTextureSet();
    const frontTopMat = new THREE.MeshStandardMaterial({
      map: coverTex.map,
      roughnessMap: coverTex.roughnessMap,
      bumpMap: coverTex.bumpMap,
      bumpScale: 0.011,
      roughness: 0.96,
      metalness: 0.14
    });
    const insideCoverMat = new THREE.MeshStandardMaterial({
      map: drawInsideEndpaperTexture(),
      roughness: 0.88
    });

    const coverMaterials = [
      leatherMat,
      leatherMat,
      frontTopMat,
      insideCoverMat, // Underside visible smoothly as cover opens!
      leatherMat,
      leatherMat
    ];
    frontCoverMesh = new THREE.Mesh(
      createExplorerCoverGeo(PAGE_W + OVERHANG, COVER_H, PAGE_H + OVERHANG * 2, true),
      coverMaterials
    );
    frontCoverMesh.castShadow = true;
    frontCoverPivot.add(frontCoverMesh);

    // Book-integrated dark espresso-leather "TUTUP" bookmark tab at TRUE TOP-LEFT outer cover edge (clear of BAB 1)
    closeTabGroup = new THREE.Group();
    closeTabGroup.position.set(PAGE_W + OVERHANG + 0.11, -0.009, -1.5);
    closeTabGroup.rotation.z = Math.PI;
    closeTabGroup.visible = false;
    frontCoverPivot.add(closeTabGroup);

    const closeTabMat = new THREE.MeshStandardMaterial({
      map: drawCloseBookTabTexture(),
      roughness: 0.9,
      metalness: 0.03
    });
    const closeTabGeo = createBeveledBoxGeo(0.42, 0.018, 0.24, 0.008, 2);
    const closeTabUv = closeTabGeo.attributes.uv;
    for (let i = 0; i < closeTabUv.count; i += 1) {
      closeTabUv.setY(i, 1 - closeTabUv.getY(i));
    }
    closeTabUv.needsUpdate = true;
    const closeTabLeather = new THREE.Mesh(closeTabGeo, closeTabMat);
    closeTabLeather.castShadow = true;
    closeTabLeather.receiveShadow = true;
    closeTabGroup.add(closeTabLeather);

    [-0.058, 0.058].forEach((rz) => {
      const rivet = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.019, 0.022, 14), propGoldMat);
      rivet.position.set(0.138, 0.006, rz);
      rivet.castShadow = true;
      closeTabGroup.add(rivet);
    });

    // Riveted brass escutcheon plate + mushroom collar stud (buttons snugly through leather strap eyelet)
    const catchX = PAGE_W + OVERHANG - 0.50;
    const catchPlate = new THREE.Mesh(createBeveledBoxGeo(0.16, 0.012, 0.22, 0.005, 2), goldMat);
    catchPlate.position.set(catchX, COVER_H + 0.011, 0);
    catchPlate.castShadow = true;
    frontCoverPivot.add(catchPlate);

    [-0.072, 0.072].forEach((rz) => {
      const plateRivet = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.016, 12), propGoldMat);
      plateRivet.position.set(catchX, COVER_H + 0.018, rz);
      plateRivet.castShadow = true;
      frontCoverPivot.add(plateRivet);
    });

    const catchNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.034, 0.036, 16), goldMat);
    catchNeck.position.set(catchX, COVER_H + 0.032, 0);
    catchNeck.castShadow = true;
    frontCoverPivot.add(catchNeck);

    const catchHead = new THREE.Mesh(new THREE.SphereGeometry(0.044, 18, 12), goldMat);
    catchHead.scale.set(1, 0.58, 1);
    catchHead.position.set(catchX, COVER_H + 0.056, 0);
    catchHead.castShadow = true;
    frontCoverPivot.add(catchHead);

    // Exposed Chestnut Leather Turn-In & Endpaper Lining on Right Back Cover (matches left cover seamlessly)
    const rightEndpaper = new THREE.Mesh(
      new THREE.PlaneGeometry(PAGE_W + OVERHANG * 0.9, PAGE_H + OVERHANG * 1.85),
      insideCoverMat
    );
    rightEndpaper.rotation.x = -Math.PI / 2;
    rightEndpaper.position.set((PAGE_W + OVERHANG * 0.9) / 2, COVER_H + 0.004, 0);
    rightEndpaper.receiveShadow = true;
    bookGroup.add(rightEndpaper);

    // Left pages grouped on a pivot that rides seamlessly ABOVE the descending/lifting left cover (zero clipping!)
    leftPagesPivot = new THREE.Group();
    leftPagesPivot.position.set(0, COVER_H, 0);
    leftPagesPivot.visible = false;
    bookGroup.add(leftPagesPivot);

    // Open Curved Top Pages + 5 Airy Fanned Sub-Sheets per side (synchronized wave phase, zero poking through!)
    leftPageMesh = new THREE.Mesh(
      createCurvedPageGeometry('left', 0.17, 0.055, 0.5, true),
      new THREE.MeshStandardMaterial({ color: 0xf6f0e4, roughness: 0.88 })
    );
    leftPageMesh.position.set(0, 0.125, 0);
    leftPageMesh.receiveShadow = true;
    leftPagesPivot.add(leftPageMesh);

    rightPageMesh = new THREE.Mesh(
      createCurvedPageGeometry('right', 0.17, 0.055, 0.5, true),
      new THREE.MeshStandardMaterial({ color: 0xf6f0e4, roughness: 0.88 })
    );
    rightPageMesh.position.set(0, COVER_H + 0.125, 0);
    rightPageMesh.visible = false;
    rightPageMesh.receiveShadow = true;
    bookGroup.add(rightPageMesh);

    // 13 Supple Paper Chapter Index Tabs (BAB 1..12 + END): stuck to active sheet, flip left-to-right WITH turning pages!
    chapterTabsGroup = new THREE.Group();
    chapterTabsGroup.visible = true;
    bookGroup.add(chapterTabsGroup);
    chapterTabMeshes = [];

    const tabPalettes = [
      ['#B6966A', '#806039', '#24140A'],
      ['#875639', '#57311B', '#F0D8B4'],
      ['#6E7253', '#494D36', '#EFE2C6'],
      ['#7A3328', '#4D1C14', '#F2D6AE'],
      ['#9D7A4C', '#6B4F29', '#24140A']
    ];
    const totalTabs = CHAPTER_MOMENTS.length + 1; // BAB 1..N + END
    for (let i = 0; i < totalTabs; i += 1) {
      const isEnd = i === totalTabs - 1;
      const label = isEnd ? 'END' : `BAB ${i + 1}`;
      const pal = isEnd ? ['#661E17', '#3D100B', '#F2CA78'] : tabPalettes[i % tabPalettes.length];
      const spreadIdx = isEnd ? bookData.chapters.length - 1 : i * 2;
      const tabZSlots = totalTabs === 10
        ? [-1.26, -0.98, -0.70, -0.42, 0.0, 0.42, 0.69, 0.96, 1.23, 1.50]
        : null;
      const zPos = (tabZSlots ? tabZSlots[i] : (-1.24 + (2.74 / (totalTabs - 1)) * i)) + Math.sin(i * 3.1) * 0.006;

      const droopAmt = 0.012 + (i % 3) * 0.0035;
      const tabGeoF = createPaperBookmarkTabGeo(0.48, 0.172, i * 1.9, droopAmt);
      const tabGeoB = tabGeoF.clone();
      const tabUvB = tabGeoB.attributes.uv;
      for (let k = 0; k < tabUvB.count; k += 1) {
        tabUvB.setX(k, 1 - tabUvB.getX(k));
      }
      tabUvB.needsUpdate = true;

      const tabMatF = new THREE.MeshStandardMaterial({
        map: drawChapterTabTexture(label, pal[0], pal[1], pal[2], false),
        roughness: 0.9,
        metalness: 0.0,
        transparent: true,
        alphaTest: 0.03,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -4,
        polygonOffsetUnits: -4,
        side: THREE.FrontSide
      });
      const tabMatB = new THREE.MeshStandardMaterial({
        map: drawChapterTabTexture(label, pal[0], pal[1], pal[2], true),
        roughness: 0.9,
        metalness: 0.0,
        transparent: true,
        alphaTest: 0.03,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -4,
        polygonOffsetUnits: -4,
        side: THREE.BackSide
      });

      const tabGroup = new THREE.Group();
      tabGroup.renderOrder = 3;
      const frontLeaf = new THREE.Mesh(tabGeoF, tabMatF);
      frontLeaf.castShadow = false;
      frontLeaf.receiveShadow = true;
      frontLeaf.renderOrder = 3;
      frontLeaf.userData.tabIdx = i;
      frontLeaf.userData.spreadIdx = spreadIdx;
      tabGroup.add(frontLeaf);

      const backLeaf = new THREE.Mesh(tabGeoB, tabMatB);
      backLeaf.position.y = 0;
      backLeaf.castShadow = false;
      backLeaf.receiveShadow = true;
      backLeaf.renderOrder = 3;
      backLeaf.userData.tabIdx = i;
      backLeaf.userData.spreadIdx = spreadIdx;
      tabGroup.add(backLeaf);

      const isBehindStrap = Math.abs(zPos) < 0.36;
      const xJitter = Math.cos(i * 1.7) * 0.012;
      const xClosed = (isBehindStrap ? PAGE_W - 0.34 : PAGE_W - 0.05) + (isBehindStrap ? 0 : xJitter);
      const xOpen = PAGE_W - 0.14 + xJitter;
      const uRootVal = THREE.MathUtils.clamp(xOpen / PAGE_W, 0, 1);
      const slopeMag = -(
        Math.PI * Math.cos(uRootVal * Math.PI) * 0.17 +
        2.2 * Math.pow(uRootVal, 1.2) * 0.055 +
        Math.sin(zPos * 4.5 + 0.5) * 0.014
      ) / PAGE_W;
      const waveTiltZ = Math.atan(4.5 * Math.cos(zPos * 4.5 + 0.5) * 0.014 * uRootVal);
      const yClosed = COVER_H + PAPER_H - 0.048 - (i / (totalTabs - 1)) * (PAPER_H - 0.098);
      const yOpenUnder = COVER_H + 0.178 - (i / (totalTabs - 1)) * 0.056;
      const yLeftUnder = COVER_H + 0.122 + (i / (totalTabs - 1)) * 0.056;

      tabGroup.position.set(xClosed, yClosed, zPos);
      tabGroup.rotation.order = 'XZY';
      tabGroup.rotation.y = Math.sin(i * 2.1 + 0.4) * 0.02;
      tabGroup.userData.tabIdx = i;
      tabGroup.userData.spreadIdx = spreadIdx;
      tabGroup.userData.zPos = zPos;
      tabGroup.userData.isBehindStrap = isBehindStrap;
      tabGroup.userData.xClosed = xClosed;
      tabGroup.userData.xOpen = xOpen;
      tabGroup.userData.slopeMag = slopeMag;
      tabGroup.userData.waveTiltZ = waveTiltZ;
      tabGroup.userData.yClosed = yClosed;
      tabGroup.userData.yOpenUnder = yOpenUnder;
      tabGroup.userData.yLeftUnder = yLeftUnder;
      tabGroup.userData.flipRole = 'stay';
      chapterTabsGroup.add(tabGroup);
      chapterTabMeshes.push(tabGroup);
    }

    const subPageMat = new THREE.MeshStandardMaterial({
      map: drawSubPageParchmentTexture(),
      roughness: 0.94,
      side: THREE.DoubleSide
    });
    const fanSpecs = [
      { y: 0.025, arch: 0.045, lift: 0.012, scaleX: 0.955, seed: 0.5 },
      { y: 0.05, arch: 0.078, lift: 0.024, scaleX: 0.968, seed: 0.5 },
      { y: 0.074, arch: 0.11, lift: 0.036, scaleX: 0.98, seed: 0.5 },
      { y: 0.096, arch: 0.138, lift: 0.045, scaleX: 0.99, seed: 0.5 },
      { y: 0.112, arch: 0.154, lift: 0.049, scaleX: 0.996, seed: 0.5 }
    ];
    fanSpecs.forEach((spec) => {
      const subR = new THREE.Mesh(createCurvedPageGeometry('right', spec.arch, spec.lift, spec.seed), subPageMat);
      subR.position.set(0, COVER_H + spec.y, 0);
      subR.scale.x = spec.scaleX;
      subR.userData.baseY = spec.y;
      subR.receiveShadow = true;
      subR.castShadow = true;
      subR.visible = false;
      bookGroup.add(subR);
      rightPageMesh.userData.subPages = rightPageMesh.userData.subPages || [];
      rightPageMesh.userData.subPages.push(subR);

      const subL = new THREE.Mesh(createCurvedPageGeometry('left', spec.arch, spec.lift, spec.seed), subPageMat);
      subL.position.set(0, spec.y, 0);
      subL.scale.x = spec.scaleX;
      subL.userData.baseY = spec.y;
      subL.receiveShadow = true;
      subL.castShadow = true;
      leftPagesPivot.add(subL);
      leftPageMesh.userData.subPages = leftPageMesh.userData.subPages || [];
      leftPageMesh.userData.subPages.push(subL);
    });

    parchmentFlipTex = drawCascadeFillerPageTexture(0);
    const cascadeFillerTextures = [
      parchmentFlipTex,
      drawCascadeFillerPageTexture(1),
      drawCascadeFillerPageTexture(2),
      drawCascadeFillerPageTexture(3)
    ];
    cascadeFillerTextures.forEach((tex) => {
      tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      renderer.initTexture(tex);
    });
    bookGroup.userData.cascadeFillerTextures = cascadeFillerTextures;

    // Dynamic 3D Turning Page Leaf (exact matching torn silhouette & safe clearance across entire turn)
    turningGroup = new THREE.Group();
    turningGroup.position.set(0, COVER_H + 0.1265, 0);
    turningGroup.visible = false;
    bookGroup.add(turningGroup);

    const turnGeoF = new THREE.PlaneGeometry(PAGE_W, PAGE_H, 44, 32);
    turnGeoF.rotateX(-Math.PI / 2);
    const turnGeoB = new THREE.PlaneGeometry(PAGE_W, PAGE_H, 44, 32);
    turnGeoB.rotateX(-Math.PI / 2);
    const uvF = turnGeoF.attributes.uv;
    const uvB = turnGeoB.attributes.uv;
    let turnUvIdx = 0;
    for (let iy = 0; iy <= 32; iy += 1) {
      const z0 = (iy / 32 - 0.5) * PAGE_H;
      for (let ix = 0; ix <= 44; ix += 1) {
        const u = ix / 44;
        const { deckleR, deckleZ } = computePageDeckleOffset(u, z0, 0.5, true);
        const uvX = THREE.MathUtils.clamp((u * PAGE_W + deckleR) / PAGE_W, 0, 1);
        const uvY = THREE.MathUtils.clamp(1 - (z0 + Math.sign(z0) * deckleZ + PAGE_H / 2) / PAGE_H, 0, 1);
        uvF.setXY(turnUvIdx, uvX, uvY);
        uvB.setXY(turnUvIdx, 1 - uvX, uvY);
        turnUvIdx += 1;
      }
    }
    uvF.needsUpdate = true;
    uvB.needsUpdate = true;

    turningFront = new THREE.Mesh(
      turnGeoF,
      new THREE.MeshStandardMaterial({
        color: 0xf6f0e4,
        roughness: 0.86,
        side: THREE.FrontSide,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2
      })
    );
    turningFront.castShadow = true;
    turningGroup.add(turningFront);

    turningBack = new THREE.Mesh(
      turnGeoB,
      new THREE.MeshStandardMaterial({
        color: 0xf6f0e4,
        roughness: 0.86,
        side: THREE.BackSide,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2
      })
    );
    turningGroup.add(turningBack);

    // Final Cascade Landing Sheet (used when jumping across multiple chapters so final spread lands seamlessly on top)
    landingGroup = new THREE.Group();
    landingGroup.position.set(0, COVER_H + 0.1265, 0);
    landingGroup.visible = false;
    bookGroup.add(landingGroup);

    landingFront = new THREE.Mesh(
      turnGeoF.clone(),
      new THREE.MeshStandardMaterial({
        color: 0xf6f0e4,
        roughness: 0.86,
        side: THREE.FrontSide,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2
      })
    );
    landingGroup.add(landingFront);

    landingBack = new THREE.Mesh(
      turnGeoB.clone(),
      new THREE.MeshStandardMaterial({
        color: 0xf6f0e4,
        roughness: 0.86,
        side: THREE.BackSide,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2
      })
    );
    landingGroup.add(landingBack);

    // Reusable Pooled Fanned Parchment Leaves for Multi-Chapter Jumps (carry intermediate chapter tabs cleanly over top)
    const subLeafBaseGeo = new THREE.PlaneGeometry(PAGE_W, PAGE_H, 28, 18);
    subLeafBaseGeo.rotateX(-Math.PI / 2);
    const subUv = subLeafBaseGeo.attributes.uv;
    let subUvIdx = 0;
    for (let iy = 0; iy <= 18; iy += 1) {
      const z0 = (iy / 18 - 0.5) * PAGE_H;
      for (let ix = 0; ix <= 28; ix += 1) {
        const u = ix / 28;
        const { deckleR, deckleZ } = computePageDeckleOffset(u, z0, 0.5, true);
        const uvX = THREE.MathUtils.clamp((u * PAGE_W + deckleR) / PAGE_W, 0, 1);
        const uvY = THREE.MathUtils.clamp(1 - (z0 + Math.sign(z0) * deckleZ + PAGE_H / 2) / PAGE_H, 0, 1);
        subUv.setXY(subUvIdx, uvX, uvY);
        subUvIdx += 1;
      }
    }
    subUv.needsUpdate = true;

    subFlipPool = [];
    for (let i = 0; i < 12; i += 1) {
      const fillerMat = new THREE.MeshStandardMaterial({
        map: cascadeFillerTextures[i % cascadeFillerTextures.length],
        color: 0xf6f0e4,
        roughness: 0.88,
        side: THREE.DoubleSide
      });
      const subMesh = new THREE.Mesh(subLeafBaseGeo.clone(), fillerMat);
      subMesh.position.set(0, COVER_H + 0.118, 0);
      subMesh.visible = false;
      subMesh.receiveShadow = true;
      subMesh.castShadow = false;
      bookGroup.add(subMesh);
      subFlipPool.push(subMesh);
    }

    // Delicate Warm Dust Specks
    const dustCount = 26;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i += 1) {
      dustPos[i * 3] = (Math.random() - 0.5) * 5.2;
      dustPos[i * 3 + 1] = 0.4 + Math.random() * 3.5;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 4.2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustPts = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        map: createSoftBokehSprite(),
        size: 0.07,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        opacity: 0.48
      })
    );
    scene.add(dustPts);

    window.addEventListener('resize', () => {
      const aspect = window.innerWidth / Math.max(1, window.innerHeight);
      const tgt = getStageCameraTarget(currentStage, aspect);
      camera.fov = tgt.fov;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      camEndPos.copy(tgt.pos);
      camEndLook.copy(tgt.look);
      if (camTweenT >= 1) {
        camStartPos.copy(tgt.pos);
        camStartLook.copy(tgt.look);
        camera.position.copy(tgt.pos);
        camera.lookAt(tgt.look);
      }
      renderer.setSize(window.innerWidth, window.innerHeight);
      const rtW = Math.min(1440, Math.max(480, Math.floor(window.innerWidth * 0.75)));
      const rtH = Math.min(900, Math.max(300, Math.floor(window.innerHeight * 0.75)));
      chairDof.chairRT.setSize(rtW, rtH);
      chairDof.blurQuadMat.uniforms.uTexel.value.set(1 / rtW, 1 / rtH);
    });

    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
    }, false);
    canvas.addEventListener('selectstart', (e) => e.preventDefault());
    canvas.addEventListener('dragstart', (e) => e.preventDefault());
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener('click', onCanvasClick);
    canvas.addEventListener('pointermove', onCanvasHover);
    window.addEventListener('wheel', onCanvasWheel, { passive: false });

    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartTime = 0;
    canvas.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchStartTime = performance.now();
    }, { passive: true });
    canvas.addEventListener('touchend', (e) => {
      if (currentStage !== 'open' || isOpeningBook || isFlipping || endFilmZoomOpen || document.querySelector('dialog[open]')) return;
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      const dtTouch = performance.now() - touchStartTime;
      if (dtTouch < 650 && Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.25) {
        lastTouchSwipeMs = performance.now();
        if (dx < 0) stepForward();
        else stepBackward();
      }
    }, { passive: true });

    let lastMs = performance.now();
    let openStartMs = 0;

    function animate(nowMs) {
      requestAnimationFrame(animate);
      const dt = Math.min(50, nowMs - lastMs);
      lastMs = nowMs;

      // Stage-balanced hero lighting: bright & crisp on book at desk/mid/zoom with zero sudden flash on zoom 2
      const stageLighting = {
        desk: { key: 2.45, angle: Math.PI / 6.0, halo: 0.65, edge: 0.5, ray: 0.9, exp: 1.03, gram: 0.48 },
        mid: { key: 2.55, angle: Math.PI / 5.4, halo: 0.72, edge: 0.68, ray: 0.48, exp: 1.05, gram: 1.05 },
        vinyl: { key: 1.55, angle: Math.PI / 5.2, halo: 0.38, edge: 0.44, ray: 0.22, exp: 1.04, gram: 1.48 },
        zoom: { key: 2.35, angle: Math.PI / 5.8, halo: 0.6, edge: 0.44, ray: 0.14, exp: 1.02, gram: 0.35 },
        open: { key: 2.2, angle: Math.PI / 4.3, halo: 0.55, edge: 0.34, ray: 0.06, exp: 1.02, gram: 0.35 }
      };
      const lt = stageLighting[currentStage] || stageLighting.desk;
      const lLerp = Math.min(1, dt * 0.0045);
      keyLight.intensity += (lt.key - keyLight.intensity) * lLerp;
      keyLight.angle += (lt.angle - keyLight.angle) * lLerp;
      bookHaloLight.intensity += (lt.halo - bookHaloLight.intensity) * lLerp;
      frontEdgeGlow.intensity += (lt.edge - frontEdgeGlow.intensity) * lLerp;
      if (typeof gramophoneLight !== 'undefined') {
        gramophoneLight.intensity += (lt.gram - gramophoneLight.intensity) * lLerp;
      }
      renderer.toneMappingExposure += (lt.exp - renderer.toneMappingExposure) * lLerp;

      godRayMats.forEach((item) => {
        if (item.isShader) {
          item.mat.uniforms.uTime.value = nowMs * 0.001;
          item.mat.uniforms.uOpacity.value += (item.baseOpacity * lt.ray - item.mat.uniforms.uOpacity.value) * lLerp;
        } else {
          item.mat.opacity += (item.baseOpacity * lt.ray - item.mat.opacity) * lLerp;
        }
      });

      // Drift bokeh dust gently
      const dp = dustGeo.attributes.position;
      for (let i = 0; i < dustCount; i += 1) {
        let y = dp.getY(i) + dt * 0.00022;
        if (y > 4.0) y = 0.35;
        dp.setY(i, y);
      }
      dp.needsUpdate = true;

      // Smooth time-based camera transition
      if (camTweenT < 1) {
        camTweenT = Math.min(1, camTweenT + dt / camTweenDur);
        const k = easeInOutCubic(camTweenT);
        camera.position.lerpVectors(camStartPos, camEndPos, k);
        const look = new THREE.Vector3().lerpVectors(camStartLook, camEndLook, k);
        camera.lookAt(look);
      }

      // Slow, graceful hardcover open/close: strap unhooks first, stays visible resting to the right
      if (openTweenT < 1) {
        openTweenT = Math.min(1, openTweenT + dt / OPEN_DUR);
        const k = easeInOutCubic(openTweenT);
        openAnim = THREE.MathUtils.lerp(openStart, openTarget, k);

        // Phase 1 (0..0.38): articulated strap unhooks upward off brass stud & unfolds right onto table
        const strapAnim = THREE.MathUtils.clamp(openAnim / 0.38, 0, 1);
        const unhookT = easeInOutCubic(THREE.MathUtils.clamp(strapAnim / 0.34, 0, 1));
        const unfoldT = easeInOutCubic(THREE.MathUtils.clamp((strapAnim - 0.12) / 0.88, 0, 1));
        const ssp = bookGroup.userData.strapShoulderPivot;
        const fsp = bookGroup.userData.frontStrapPivot;
        if (ssp && fsp) {
          ssp.rotation.z = -unfoldT * (Math.PI * 0.48);
          ssp.position.y = THREE.MathUtils.lerp(COVER_H * 0.72, 0.038, unfoldT);
          fsp.rotation.z = -unhookT * 0.26 - unfoldT * (Math.PI * 0.2);
        }

        // Phase 2 (0.16..1.0): front cover swings open after strap clears the brass post
        const coverAnim = easeInOutCubic(THREE.MathUtils.clamp((openAnim - 0.16) / 0.84, 0, 1));

        bookGroup.position.x = THREE.MathUtils.lerp(-PAGE_W / 2, 0, coverAnim);
        const coverAngle = coverAnim * (Math.PI - 0.015);
        frontCoverPivot.rotation.z = coverAngle;
        frontCoverPivot.position.y = THREE.MathUtils.lerp(COVER_H + PAPER_H, COVER_H, coverAnim);

        if (closeTabGroup) {
          const tabT = THREE.MathUtils.smoothstep(coverAnim, 0.72, 1.0);
          closeTabGroup.visible = tabT > 0.02;
          closeTabGroup.userData.baseX = THREE.MathUtils.lerp(PAGE_W + OVERHANG - 0.16, PAGE_W + OVERHANG + 0.11, tabT);
        }

        const sp = bookGroup.userData.spinePivot;
        if (sp) {
          const openSq = coverAnim * coverAnim;
          sp.rotation.z = openSq * (Math.PI / 2);
          sp.scale.x = THREE.MathUtils.lerp(0.36, 0.22, coverAnim);
          sp.scale.y = THREE.MathUtils.lerp(1.0, 0.55, Math.sin(coverAnim * Math.PI * 0.5));
          sp.position.x = Math.sin(coverAnim * Math.PI) * 0.078;
          sp.position.y = THREE.MathUtils.lerp(COVER_H + PAPER_H / 2, COVER_H + 0.008, openSq);
        }

        // Clean handoff from closed paper block (0..0.22) -> open right pages (0.22..1.0)
        const rb = bookGroup.userData.rightBlock;
        if (rb) {
          rb.visible = coverAnim < 0.22;
          const closedScale = Math.max(0.08, 1 - (coverAnim / 0.22) * 0.85);
          rb.scale.y = closedScale;
          rb.position.y = COVER_H + (PAPER_H * closedScale) / 2;
        }

        const rightRevealed = coverAnim >= 0.22;
        rightPageMesh.visible = rightRevealed;
        (rightPageMesh.userData.subPages || []).forEach((subR) => {
          subR.visible = rightRevealed;
        });

        // Left pages ride parallel & safely ABOVE the descending/lifting left cover (zero burial/clipping!)
        const leftRevealed = coverAnim >= 0.52;
        leftBlockMesh.visible = false;
        leftPagesPivot.visible = leftRevealed;
        if (leftRevealed) {
          const rem = Math.max(0, (Math.PI - 0.015) - coverAngle);
          leftPagesPivot.rotation.z = -rem;
          leftPagesPivot.position.y = frontCoverPivot.position.y;
        }
      }
      const wasBookAnimating = document.body.classList.contains('is-book-animating');
      const isBookAnimatingNow = openTweenT < 1;
      document.body.classList.toggle('is-book-animating', isBookAnimatingNow);
      if (wasBookAnimating && !isBookAnimatingNow && openTarget === 0 && currentStage !== 'open') {
        const promptEl = document.getElementById('prompt-text');
        const curText = promptEl?.dataset.fullText || promptEl?.textContent;
        if (curText) setSubtitleText(curText);
      }

      if (closeTabGroup && closeTabGroup.visible) {
        const baseX = closeTabGroup.userData.baseX ?? (PAGE_W + OVERHANG + 0.11);
        const targetX = baseX + (isHoveringCloseTab ? 0.032 : 0);
        closeTabGroup.position.x += (targetX - closeTabGroup.position.x) * 0.18;
      }

      // Compute flipping progress for single-sheet turns or fanned multi-chapter cascades
      let flipRawNow = 0;
      let cascadeSourceClearT = 1;
      const tabActiveFlipState = {};
      if (isFlipping) {
        const elapsed = nowMs - flipStartMs;
        flipRawNow = Math.min(1, elapsed / flipDurNow);
        if (flipRawNow >= 1) {
          finishFlip();
        } else {
          if (subFlipPlan.length > 1) {
            // Smoothly raise ONLY the uncovered source stack back to 0.125 after the cascade peels off; keep dest stack recessed beneath landing sheets until finishFlip()
            const clearStart = Math.min(0.72, flipMaxLag + 0.22);
            const clearEnd = Math.min(0.96, clearStart + 0.26);
            cascadeSourceClearT = easeInOutCubic(THREE.MathUtils.smoothstep(flipRawNow, clearStart, clearEnd));
            const baseLocalY = THREE.MathUtils.lerp(0.084, 0.125, cascadeSourceClearT);
            const subScale = baseLocalY / 0.125;
            if (flipDir > 0) {
              rightPageMesh.position.y = COVER_H + baseLocalY;
              (rightPageMesh.userData.subPages || []).forEach((subR) => {
                subR.position.y = COVER_H + (subR.userData.baseY || 0.05) * subScale;
                subR.scale.y = subScale;
              });
            } else {
              leftPageMesh.position.y = baseLocalY;
              (leftPageMesh.userData.subPages || []).forEach((subL) => {
                subL.position.y = (subL.userData.baseY || 0.05) * subScale;
                subL.scale.y = subScale;
              });
            }
          }

          subFlipPlan.forEach((slot) => {
            const sRaw = THREE.MathUtils.clamp((flipRawNow - slot.lagStart) / slot.dur, 0, 1);
            const sEased = easeInOutCubic(sRaw);
            const archNow = THREE.MathUtils.lerp(slot.archStart, slot.archEnd, sEased);
            const yBaseNow = THREE.MathUtils.lerp(slot.yBaseStart, slot.yBaseEnd, sEased) + Math.sin(sRaw * Math.PI) * 0.014;

            if (slot.kind === 'turning') {
              turningGroup.position.y = yBaseNow;
              turningFront.castShadow = sRaw < 0.78 && (flipDir > 0 || sRaw > 0.25);
              turningBack.castShadow = flipDir < 0 && sRaw > 0.15 && sRaw < 0.68;
              updateTurningPageGeometry(sRaw, flipDir, archNow);
            } else if (slot.kind === 'landing') {
              landingGroup.position.y = yBaseNow;
              deformLeafGeometry(landingFront, landingBack, sRaw, flipDir, archNow, 44, 32);
            } else if (slot.kind === 'sub') {
              const subMesh = subFlipPool[slot.subMeshIdx];
              if (subMesh) {
                subMesh.position.y = yBaseNow;
                deformLeafGeometry(subMesh, null, sRaw, flipDir, archNow, 28, 18);
              }
            }

            if (slot.tabIdx >= 0) {
              tabActiveFlipState[slot.tabIdx] = { sRaw, sEased, archNow, yBaseNow };
            }
          });
        }
      }

      // Update all paper chapter tabs cleanly: glued strip conforms in X-curvature & Z-wave with zero slicing
      if (chapterTabsGroup) {
        const strapAnimNow = THREE.MathUtils.clamp(openAnim / 0.38, 0, 1);
        const strapReleaseT = THREE.MathUtils.smoothstep(strapAnimNow, 0.35, 0.95);
        const coverAnimNow = easeInOutCubic(THREE.MathUtils.clamp((openAnim - 0.16) / 0.84, 0, 1));
        const tabYT = THREE.MathUtils.smoothstep(coverAnimNow, 0.0, 0.35);
        const openSlopeT = THREE.MathUtils.smoothstep(coverAnimNow, 0.55, 1.0);
        const isOpenRead = currentStage === 'open' && openAnim >= 0.85;

        chapterTabMeshes.forEach((tab, idx) => {
          const zPos = tab.userData.zPos;
          const rRoot = tab.userData.xOpen;
          const uRoot = THREE.MathUtils.clamp(rRoot / PAGE_W, 0, 1);
          const { dogEar } = computePageDeckleOffset(uRoot, zPos, 0.5, true);
          const baseArch = Math.sin(uRoot * Math.PI) * 0.17 + Math.pow(uRoot, 2.2) * 0.055 + Math.sin(zPos * 4.5 + 0.5) * 0.014 * uRoot + dogEar;
          const pageArchAtRoot = COVER_H + 0.125 + baseArch;
          const tabSpread = tab.userData.spreadIdx;
          const pageSlopeMag = tab.userData.slopeMag ?? 0.148;
          const waveTiltZ = tab.userData.waveTiltZ ?? 0;
          const hoverPush = isOpenRead && idx === hoveredChapterTabIdx ? 0.042 : 0;

          if (isFlipping) {
            const flipState = tabActiveFlipState[idx];
            if (flipState) {
              const { sRaw, archNow, yBaseNow } = flipState;
              const sampleLeafPt = (uSample) => {
                const lt = THREE.MathUtils.clamp(sRaw * 1.16 - uSample * 0.16, 0, 1);
                const es = easeInOutCubic(lt);
                const th = flipDir > 0 ? es * Math.PI : (1 - es) * Math.PI;
                const rS = uSample * PAGE_W;
                const { dogEar: dE } = computePageDeckleOffset(uSample, zPos, 0.5, true);
                const archS = (Math.sin(uSample * Math.PI) * 0.17 + Math.pow(uSample, 2.2) * 0.055 + Math.sin(zPos * 4.5 + 0.5) * 0.014 * uSample + dE) * archNow;
                const arcS = Math.sin(es * Math.PI) * 0.16 * uSample;
                return {
                  px: Math.cos(th) * rS,
                  py: yBaseNow + Math.sin(th) * rS + archS * Math.abs(Math.cos(th)) + arcS,
                  th
                };
              };
              const p0 = sampleLeafPt(Math.max(0.05, uRoot - 0.035));
              const pC = sampleLeafPt(uRoot);
              const p1 = sampleLeafPt(Math.min(1.0, uRoot + 0.035));
              let tanAngle = Math.atan2(p1.py - p0.py, p1.px - p0.px);
              if (tanAngle < -Math.PI * 0.5) tanAngle += Math.PI * 2;
              tab.position.x = pC.px;
              tab.position.y = pC.py + 0.0048;
              tab.rotation.z = tanAngle;
              tab.rotation.x = -waveTiltZ * Math.abs(Math.cos(pC.th));
              return;
            }

            const role = tab.userData.flipRole || 'stay';
            if (role === 'revealOnRight') {
              const revT = subFlipPlan.length > 1
                ? cascadeSourceClearT
                : easeInOutCubic(THREE.MathUtils.smoothstep(flipRawNow, 0.22, 0.65));
              const sourceBaseY = subFlipPlan.length > 1 ? (rightPageMesh.position.y + baseArch) : pageArchAtRoot;
              tab.position.x = rRoot + hoverPush;
              tab.position.y = THREE.MathUtils.lerp(tab.userData.yOpenUnder, sourceBaseY + 0.0048, revT);
              tab.rotation.z = THREE.MathUtils.lerp(0, -pageSlopeMag, revT);
              tab.rotation.x = -waveTiltZ * revT;
              return;
            }

            if (role === 'revealOnLeft') {
              const revT = subFlipPlan.length > 1
                ? cascadeSourceClearT
                : easeInOutCubic(THREE.MathUtils.smoothstep(flipRawNow, 0.35, 0.78));
              const sourceBaseY = subFlipPlan.length > 1 ? (COVER_H + leftPageMesh.position.y + baseArch) : pageArchAtRoot;
              tab.position.x = -(rRoot + hoverPush);
              tab.position.y = THREE.MathUtils.lerp(tab.userData.yLeftUnder, sourceBaseY + 0.0048, revT);
              tab.rotation.z = THREE.MathUtils.lerp(Math.PI, Math.PI + pageSlopeMag, revT);
              tab.rotation.x = -waveTiltZ * revT;
              return;
            }

            if (role === 'tuckOnLeft') {
              const tuckT = easeInOutCubic(THREE.MathUtils.smoothstep(flipRawNow, 0.32, 0.72));
              tab.position.x = -(rRoot + hoverPush);
              tab.position.y = THREE.MathUtils.lerp(pageArchAtRoot + 0.0048, tab.userData.yLeftUnder, tuckT);
              tab.rotation.z = THREE.MathUtils.lerp(Math.PI + pageSlopeMag, Math.PI, tuckT);
              tab.rotation.x = -waveTiltZ * (1 - tuckT);
              return;
            }

            if (role === 'tuckOnRight') {
              const tuckT = easeInOutCubic(THREE.MathUtils.smoothstep(flipRawNow, 0.32, 0.72));
              tab.position.x = rRoot + hoverPush;
              tab.position.y = THREE.MathUtils.lerp(pageArchAtRoot + 0.0048, tab.userData.yOpenUnder, tuckT);
              tab.rotation.z = THREE.MathUtils.lerp(-pageSlopeMag, 0, tuckT);
              tab.rotation.x = -waveTiltZ * (1 - tuckT);
              return;
            }
          }

          const spreadForRest = currentSpread;
          const isOnLeft = spreadForRest > tabSpread;

          if (isOnLeft) {
            const isTopLeft = spreadForRest === tabSpread + 1;
            const yLeftOpen = isTopLeft ? (pageArchAtRoot + 0.0048) : tab.userData.yLeftUnder;
            const rotLeftOpen = isTopLeft ? Math.PI + pageSlopeMag : Math.PI;
            const targetRotX = isTopLeft ? -waveTiltZ * coverAnimNow : 0;
            if (coverAnimNow >= 0.995) {
              tab.position.x += (-(rRoot + hoverPush) - tab.position.x) * 0.22;
              tab.position.y += (yLeftOpen - tab.position.y) * 0.22;
              tab.rotation.z += (rotLeftOpen - tab.rotation.z) * 0.22;
              tab.rotation.x += (targetRotX - tab.rotation.x) * 0.22;
            } else {
              // Follow the exact hinged arc of leftPagesPivot & frontCoverPivot so tabs stay glued onto closing pages
              const coverAngleNow = coverAnimNow * Math.PI;
              const pivotYNow = THREE.MathUtils.lerp(COVER_H + PAPER_H, COVER_H, coverAnimNow);
              const closedX = tab.userData.isBehindStrap
                ? THREE.MathUtils.lerp(tab.userData.xClosed, rRoot, strapReleaseT)
                : tab.userData.xClosed;
              const slideClosedT = THREE.MathUtils.smoothstep(coverAnimNow, 0.0, 0.18);
              const radialX = THREE.MathUtils.lerp(closedX, rRoot, slideClosedT);
              const dInside = THREE.MathUtils.lerp((COVER_H + PAPER_H) - tab.userData.yClosed, yLeftOpen - COVER_H, coverAnimNow);
              tab.position.x = Math.cos(coverAngleNow) * radialX + Math.sin(coverAngleNow) * dInside;
              tab.position.y = pivotYNow + Math.sin(coverAngleNow) * radialX - Math.cos(coverAngleNow) * dInside;
              tab.rotation.z = coverAngleNow + (isTopLeft ? pageSlopeMag * coverAnimNow : 0);
              tab.rotation.x = targetRotX;
            }
          } else {
            const isTopRight = coverAnimNow > 0.55 && spreadForRest === tabSpread;
            const targetY = isTopRight
              ? THREE.MathUtils.lerp(tab.userData.yOpenUnder, pageArchAtRoot + 0.0048, openSlopeT)
              : THREE.MathUtils.lerp(tab.userData.yClosed, tab.userData.yOpenUnder, tabYT);
            const targetRotZ = isTopRight ? -pageSlopeMag * openSlopeT : 0;
            const targetRotX = isTopRight ? -waveTiltZ * openSlopeT : 0;
            const baseRestX = tab.userData.isBehindStrap
              ? THREE.MathUtils.lerp(tab.userData.xClosed, rRoot, strapReleaseT)
              : THREE.MathUtils.lerp(tab.userData.xClosed, rRoot, coverAnimNow);
            const targetX = baseRestX + hoverPush;
            if (coverAnimNow >= 0.995) {
              tab.position.x += (targetX - tab.position.x) * 0.22;
              tab.position.y += (targetY - tab.position.y) * 0.22;
              tab.rotation.z += (targetRotZ - tab.rotation.z) * 0.22;
              tab.rotation.x += (targetRotX - tab.rotation.x) * 0.22;
            } else {
              tab.position.x = targetX;
              tab.position.y = targetY;
              tab.rotation.z = targetRotZ;
              tab.rotation.x = targetRotX;
            }
          }
        });
      }

      // Animate 1 physical vinyl on gramophone platter + 2 idle vinyls in rack + smooth 3D swap flight
      if (gramophoneGroup) {
        const coverAnimGram = easeInOutCubic(THREE.MathUtils.clamp((openAnim - 0.16) / 0.84, 0, 1));
        gramophoneGroup.position.x = THREE.MathUtils.lerp(-2.52, -3.86, coverAnimGram);
        gramophoneGroup.position.z = THREE.MathUtils.lerp(-0.52, -0.78, coverAnimGram);
        gramophoneGroup.rotation.y = THREE.MathUtils.lerp(0.28, 0.34, coverAnimGram);

        if (vinylBackPlaque) {
          vinylBackPlaque.visible = currentStage === 'vinyl';
        }

        let swapRaw = 1;
        if (vinylSwap) {
          swapRaw = Math.min(1, (nowMs - vinylSwap.startMs) / vinylSwap.dur);
          if (swapRaw >= 1) {
            vinylSwap = null;
            if (isMusicOn) {
              startMusicLoop();
            }
          }
        }

        // Floating lyrics & music notes emerging out of the gramophone horn
        const wantLyricVis = (currentStage === 'vinyl' || currentStage === 'mid' || currentStage === 'desk') ? 1 : 0;
        lyricStageAlpha += (wantLyricVis - lyricStageAlpha) * Math.min(1, dt * 0.008);

        if (isMusicOn && !vinylSwap && lyricPool.length > 0) {
          const curTrack = VINYL_TRACKS[activeVinylIdx] || VINYL_TRACKS[0];

          const spawnLyricSprite = (texKey, cueStart = 0, cueEnd = 0) => {
            const slot = lyricPool.find((s) => !s.active)
              || lyricPool.reduce((oldest, cur) => (cur.bornMs < oldest.bornMs ? cur : oldest), lyricPool[0]);
            const tex = lyricTextureCache.get(texKey);
            if (!tex || !slot) return;
            slot.sprite.material.map = tex;
            slot.sprite.material.needsUpdate = true;
            const lane = lyricLaneCursor % 4;
            lyricLaneCursor += 1;
            const yStarts = [1.32, 1.17, 1.02, 0.88];
            const yEnds = [1.42, 1.27, 1.12, 0.98];
            const zStarts = [0.23, 0.25, 0.27, 0.28];
            const zEnds = [0.21, 0.23, 0.25, 0.26];
            slot.startPos.set(0.70 + (lane % 2) * 0.03, yStarts[lane], zStarts[lane]);
            slot.endPos.set(1.16 + (lane % 2) * 0.04, yEnds[lane], zEnds[lane]);
            slot.bornMs = nowMs;
            slot.dur = cueEnd > cueStart ? Math.max(2500, (cueEnd - cueStart) * 1000) : 4500;
            slot.audioTracked = cueEnd > cueStart;
            slot.cueStart = cueStart;
            slot.cueEnd = cueEnd;
            slot.fadeOutStart = 0;
            slot.active = true;
            slot.sprite.visible = true;
          };

          if (curTrack.audioSrc && trackAudioEl && currentAudioSrc === curTrack.audioSrc && (
            trackAudioEl.ended ||
            (Number.isFinite(trackAudioEl.duration) && trackAudioEl.duration > 1 && trackAudioEl.currentTime >= trackAudioEl.duration - 0.12)
          )) {
            selectVinylTrack((activeVinylIdx + 1) % VINYL_TRACKS.length, true);
          } else if (curTrack.audioSrc && curTrack.timedLyrics && trackAudioEl && !trackAudioEl.paused) {
            const tSec = trackAudioEl.currentTime || 0;
            if (tSec + 0.8 < prevAudioTimeSec) {
              timedCueCursor = 0;
            }
            prevAudioTimeSec = tSec;
            while (timedCueCursor < curTrack.timedLyrics.length && tSec >= curTrack.timedLyrics[timedCueCursor].time) {
              const cue = curTrack.timedLyrics[timedCueCursor];
              if (tSec < cue.endTime - 0.5) {
                spawnLyricSprite(`${activeVinylIdx}:${timedCueCursor}`, cue.time, cue.endTime);
              }
              timedCueCursor += 1;
            }
          } else if (!curTrack.audioSrc) {
            const lyrics = curTrack.lyrics || [];
            if (lyrics.length > 0 && nowMs >= lyricNextSpawnMs) {
              spawnLyricSprite(`${activeVinylIdx}:${lyricLineCursor}`, 0, 0);
              lyricLineCursor = (lyricLineCursor + 1) % lyrics.length;
              lyricNextSpawnMs = nowMs + 1450;
            }
          }

          if (notePool.length > 0 && nowMs >= noteNextSpawnMs) {
            const nSlot = notePool.find((s) => !s.active)
              || notePool.reduce((oldest, cur) => (cur.bornMs < oldest.bornMs ? cur : oldest), notePool[0]);
            if (nSlot) {
              const nl = noteLaneCursor % 3;
              noteLaneCursor += 1;
              nSlot.startPos.set(0.38 + nl * 0.06, 1.32 + nl * 0.03, 0.24);
              nSlot.endPos.set(0.78 + nl * 0.08, 1.52 + nl * 0.03, 0.14);
              nSlot.bornMs = nowMs;
              nSlot.dur = 2400;
              nSlot.fadeOutStart = 0;
              nSlot.active = true;
              nSlot.sprite.visible = true;
            }
            noteNextSpawnMs = nowMs + 1050;
          }
        }

        lyricPool.forEach((slot) => {
          if (!slot.active) return;
          const age = nowMs - slot.bornMs;
          const fastFade = slot.fadeOutStart ? Math.max(0, 1 - (nowMs - slot.fadeOutStart) / 420) : 1;
          let t = age / slot.dur;
          let fadeIn = THREE.MathUtils.smoothstep(t, 0, 0.16);
          let fadeOut = 1 - THREE.MathUtils.smoothstep(t, 0.68, 1.0);

          if (slot.audioTracked && trackAudioEl) {
            const tSec = trackAudioEl.currentTime || 0;
            const span = Math.max(2.0, slot.cueEnd - slot.cueStart);
            if (tSec < slot.cueStart - 0.5) {
              t = 1;
            } else {
              t = (tSec - slot.cueStart) / span;
              fadeIn = THREE.MathUtils.clamp((tSec - slot.cueStart) / 0.45, 0, 1);
              fadeOut = THREE.MathUtils.clamp((slot.cueEnd - tSec) / 0.65, 0, 1);
            }
          }

          if (t >= 1 || fastFade <= 0.01) {
            slot.active = false;
            slot.sprite.visible = false;
            slot.sprite.material.opacity = 0;
            return;
          }
          const ease = 1 - Math.pow(1 - t, 1.7);
          slot.sprite.position.lerpVectors(slot.startPos, slot.endPos, ease);
          slot.sprite.position.y += Math.sin(age * 0.0024 + slot.swayPhase) * 0.022;
          slot.sprite.material.opacity = fadeIn * fadeOut * fastFade * lyricStageAlpha;
          const s = THREE.MathUtils.lerp(0.76, 1.05, ease);
          slot.sprite.scale.set(1.12 * s, 0.224 * s, 1);
        });

        notePool.forEach((slot) => {
          if (!slot.active) return;
          const age = nowMs - slot.bornMs;
          const t = age / slot.dur;
          const fastFade = slot.fadeOutStart ? Math.max(0, 1 - (nowMs - slot.fadeOutStart) / 360) : 1;
          if (t >= 1 || fastFade <= 0.01) {
            slot.active = false;
            slot.sprite.visible = false;
            slot.sprite.material.opacity = 0;
            return;
          }
          const ease = 1 - Math.pow(1 - t, 1.5);
          slot.sprite.position.lerpVectors(slot.startPos, slot.endPos, ease);
          slot.sprite.position.y += Math.sin(age * 0.004 + slot.swayPhase) * 0.032;
          const fadeIn = THREE.MathUtils.smoothstep(t, 0, 0.18);
          const fadeOut = 1 - THREE.MathUtils.smoothstep(t, 0.62, 1.0);
          slot.sprite.material.opacity = fadeIn * fadeOut * fastFade * lyricStageAlpha * 0.85;
          const s = THREE.MathUtils.lerp(0.75, 1.15, ease);
          slot.sprite.scale.set(0.11 * s, 0.11 * s, 1);
        });

        if (isMusicOn && !vinylSwap) {
          platterSpinY -= dt * 0.0024;
        }
        if (tonearmPivot) {
          const targetArmY = vinylSwap ? 0.04 : (isMusicOn ? -0.44 : 0.02);
          const armRate = vinylSwap ? 0.009 : 0.012;
          tonearmPivot.rotation.y += (targetArmY - tonearmPivot.rotation.y) * Math.min(1, dt * armRate);
        }

        vinylPickGroups.forEach((discGrp, vIdx) => {
          const rackPos = discGrp.userData.rackPos;
          const platterPos = discGrp.userData.platterPos;
          const rackRotX = Math.PI / 2 - 0.36;

          if (vinylSwap && vIdx === vinylSwap.fromIdx) {
            const tOut = easeInOutCubic(THREE.MathUtils.clamp(swapRaw / 0.90, 0, 1));
            discGrp.position.copy(vinylSwap.outCurve.getPoint(tOut));
            discGrp.rotation.x = THREE.MathUtils.smoothstep(tOut, 0.55, 0.95) * rackRotX;
            discGrp.rotation.y = THREE.MathUtils.lerp(vinylSwap.fromStartSpinY, 0, THREE.MathUtils.smoothstep(tOut, 0, 0.65));
            discGrp.rotation.z = Math.sin(tOut * Math.PI) * 0.14;
            discGrp.scale.setScalar(THREE.MathUtils.lerp(1.0, 0.58, THREE.MathUtils.smoothstep(tOut, 0.10, 0.82)));
            return;
          }

          if (vinylSwap && vIdx === vinylSwap.toIdx) {
            const tIn = easeInOutCubic(THREE.MathUtils.clamp((swapRaw - 0.08) / 0.92, 0, 1));
            discGrp.position.copy(vinylSwap.inCurve.getPoint(tIn));
            discGrp.rotation.x = (1 - THREE.MathUtils.smoothstep(tIn, 0.08, 0.44)) * rackRotX;
            discGrp.rotation.y = Math.sin(tIn * Math.PI) * 0.25;
            discGrp.rotation.z = -Math.sin(tIn * Math.PI) * 0.12;
            discGrp.scale.setScalar(THREE.MathUtils.lerp(0.58, 1.0, THREE.MathUtils.smoothstep(tIn, 0.20, 0.88)));
            return;
          }

          if (vIdx === activeVinylIdx) {
            discGrp.position.copy(platterPos);
            discGrp.rotation.set(0, platterSpinY, 0);
            discGrp.scale.setScalar(1.0);
          } else {
            const isHover = vIdx === hoveredVinylIdx && (currentStage === 'vinyl' || currentStage === 'mid');
            const targetY = rackPos.y + (isHover ? 0.045 : 0);
            const targetZ = rackPos.z + (isHover ? 0.035 : 0);
            discGrp.position.x += (rackPos.x - discGrp.position.x) * 0.18;
            discGrp.position.y += (targetY - discGrp.position.y) * 0.18;
            discGrp.position.z += (targetZ - discGrp.position.z) * 0.18;
            discGrp.rotation.set(rackRotX, 0, 0);
            discGrp.scale.setScalar(0.58);
          }
        });
      }

      // Live-updating video polaroids (BAB 9) & END OF THE YEAR anime short film synced to barasuara-end-reff.m4a
      if (endFilmZoomOpen || (currentStage === 'open' && !isFlipping && activeEndFilm)) {
        if (endFilmAudioEl && !endFilmAudioEl.paused && endFilmAudioEl.readyState >= 1 && endFilmAudioEl.currentTime > 0.05) {
          endFilmElapsedMs = (endFilmAudioEl.currentTime * 1000) % END_FILM_LOOP_MS;
        } else {
          endFilmElapsedMs = (endFilmElapsedMs + dt) % END_FILM_LOOP_MS;
        }
      }

      if (endFilmZoomOpen && endFilmDataRef) {
        const zCanvas = document.getElementById('end-film-zoom-canvas');
        const zCtx = zCanvas?.getContext('2d');
        if (zCtx) {
          drawEndAnimeFilmFrame(
            zCtx,
            { fx: 0, fy: 0, fw: zCanvas.width, fh: zCanvas.height, imgs: endFilmDataRef.imgs },
            endFilmElapsedMs
          );
        }
      }

      if (currentStage === 'open' && !isFlipping && (activeVideoHooks || activeEndFilm) && nowMs - lastVideoDrawMs > (activeEndFilm ? 25 : 50)) {
        lastVideoDrawMs = nowMs;
        if (activeVideoHooks) {
          const redrawSide = (ctx, hooks, tex) => {
            if (!ctx || !hooks || hooks.length === 0 || !tex) return;
            let updated = false;
            hooks.forEach((hk) => {
              const vid = hk.img && hk.img.video;
              if (!vid || vid.readyState < 2) return;
              ctx.save();
              ctx.translate(hk.cx, hk.cy);
              ctx.rotate((hk.angleDeg * Math.PI) / 180);
              drawCoverPhotoInRect(ctx, hk.img, -hk.w / 2, -hk.h / 2, hk.w, hk.h);
              ctx.fillStyle = 'rgba(26, 14, 8, 0.76)';
              ctx.beginPath();
              ctx.arc(hk.w / 2 - 22, -hk.h / 2 + 22, 14, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#F7DFAB';
              ctx.beginPath();
              ctx.moveTo(hk.w / 2 - 26, -hk.h / 2 + 15);
              ctx.lineTo(hk.w / 2 - 14, -hk.h / 2 + 22);
              ctx.lineTo(hk.w / 2 - 26, -hk.h / 2 + 29);
              ctx.closePath();
              ctx.fill();
              ctx.restore();
              updated = true;
            });
            if (updated) tex.needsUpdate = true;
          };
          redrawSide(activeVideoHooks.leftCtx, activeVideoHooks.leftVideoHooks, activeVideoHooks.leftTex);
          redrawSide(activeVideoHooks.rightCtx, activeVideoHooks.rightVideoHooks, activeVideoHooks.rightTex);
        }
        if (activeEndFilm && activeEndFilm.endFilm && activeEndFilm.rightCtx && activeEndFilm.rightTex) {
          drawEndAnimeFilmFrame(activeEndFilm.rightCtx, activeEndFilm.endFilm, endFilmElapsedMs);
          activeEndFilm.rightTex.needsUpdate = true;
        }
      }

      const chairVis = THREE.MathUtils.clamp((camera.position.z - 5.4) / 2.6, 0, 1);
      if (chairVis > 0.01) {
        const prevAutoClear = renderer.autoClear;
        renderer.autoClear = false;

        renderer.setRenderTarget(chairDof.chairRT);
        renderer.setClearColor(0x000000, 0);
        renderer.clear();
        renderer.render(chairDof.chairScene, camera);

        renderer.setRenderTarget(null);
        renderer.setClearColor(0x090403, 1);
        renderer.clear();
        renderer.render(scene, camera);

        chairDof.blurQuadMat.uniforms.uFade.value = chairVis * 0.98;
        chairDof.blurQuadMat.uniforms.uBlurPx.value = THREE.MathUtils.clamp(3.8 + (11.6 - camera.position.z) * 0.7, 3.8, 6.4);
        renderer.clearDepth();
        renderer.render(chairDof.blurQuadScene, chairDof.blurOrthoCam);

        renderer.autoClear = prevAutoClear;
      } else {
        renderer.setRenderTarget(null);
        renderer.render(scene, camera);
      }
    }
    requestAnimationFrame(animate);
  }

  function startCameraTween(stage, duration = 1850) {
    const tgt = getStageCameraTarget(stage, camera.aspect);
    if (Math.abs(camera.fov - tgt.fov) > 0.05) {
      camera.fov = tgt.fov;
      camera.updateProjectionMatrix();
    }
    camStartPos.copy(camera.position);
    camEndPos.copy(tgt.pos);
    camStartLook.copy(camEndLook);
    camEndLook.copy(tgt.look);
    camTweenDur = duration;
    camTweenT = 0;
  }

  function startBookOpenTween(toOpen) {
    if (Math.abs(openAnim - toOpen) < 0.001) {
      openAnim = toOpen;
      openTarget = toOpen;
      openTweenT = 1;
      return;
    }
    openStart = openAnim;
    openTarget = toOpen;
    openTweenT = 0;
  }

  async function ensureSpreadTextures(idx) {
    if (!spreadTextureCache[idx]) {
      const rendered = await renderSpreadTextures(idx);
      if (renderer) {
        renderer.initTexture(rendered.leftTex);
        renderer.initTexture(rendered.rightTex);
      }
      spreadTextureCache[idx] = rendered;
    }
    return spreadTextureCache[idx];
  }

  function stopSpreadVideos() {
    activeSpreadMedia.forEach((vid) => {
      try {
        vid.pause();
      } catch {
        // Ignore
      }
    });
    activeSpreadMedia = [];
    activeVideoHooks = null;
    if (activeEndFilm) {
      activeEndFilm._startMs = 0;
      activeEndFilm = null;
      closeEndFilmZoom();
      stopEndFilmChorus();
    }
  }

  function activateSpreadVideos(spread) {
    stopSpreadVideos();
    if (!spread || currentStage !== 'open') return;
    const allHooks = [...(spread.leftVideoHooks || []), ...(spread.rightVideoHooks || [])];
    if (allHooks.length > 0) {
      activeVideoHooks = spread;
      allHooks.forEach((hk) => {
        const vid = hk.img && hk.img.video;
        if (vid) {
          vid.play().catch(() => {});
          activeSpreadMedia.push(vid);
        }
      });
    }
    if (spread.endFilm) {
      endFilmDataRef = spread.endFilm;
      if (!activeEndFilm) endFilmElapsedMs = 0;
      activeEndFilm = spread;
      startEndFilmChorus(true);
    }
  }

  async function applySpreadToBook(idx) {
    stopSpreadVideos();
    const spread = await ensureSpreadTextures(idx);
    const { leftTex, rightTex } = spread;
    leftPageMesh.material.map = leftTex;
    leftPageMesh.material.needsUpdate = true;
    rightPageMesh.material.map = rightTex;
    rightPageMesh.material.needsUpdate = true;
    activateSpreadVideos(spread);
    updateHud();
    if (idx + 1 < bookData.chapters.length) {
      ensureSpreadTextures(idx + 1);
    }
  }

  function calcTabBaseArch(tab) {
    const zPos = tab.userData.zPos;
    const rRoot = tab.userData.xOpen;
    const uRoot = THREE.MathUtils.clamp(rRoot / PAGE_W, 0, 1);
    const { dogEar } = computePageDeckleOffset(uRoot, zPos, 0.5, true);
    return Math.sin(uRoot * Math.PI) * 0.17 + Math.pow(uRoot, 2.2) * 0.055 + Math.sin(zPos * 4.5 + 0.5) * 0.014 * uRoot + dogEar;
  }

  async function turnToSpread(nextIdx, targetSide = null) {
    if (isFlipping || isPreparingFlip || nextIdx === currentSpread || nextIdx < 0 || nextIdx >= bookData.chapters.length) return;
    isPreparingFlip = true;
    let curTex, nxtTex;
    try {
      stopSpreadVideos();
      [curTex, nxtTex] = await Promise.all([
        ensureSpreadTextures(currentSpread),
        ensureSpreadTextures(nextIdx)
      ]);
    } finally {
      isPreparingFlip = false;
    }
    if (currentStage !== 'open' || isFlipping || nextIdx === currentSpread) return;

    isFlipping = true;
    pendingSpread = nextIdx;
    flipDir = nextIdx > currentSpread ? 1 : -1;
    mobileOpenSide = targetSide || (flipDir > 0 ? 'left' : 'right');
    if (isMobilePortraitView()) {
      startCameraTween('open', 1050);
    }

    subFlipPlan = [];
    landingGroup.visible = false;
    subFlipPool.forEach((m) => {
      m.visible = false;
    });

    const tabsBetween = chapterTabMeshes
      .filter((tab) => {
        const ts = tab.userData.spreadIdx;
        return flipDir > 0
          ? (currentSpread <= ts && ts < nextIdx)
          : (nextIdx <= ts && ts < currentSpread);
      })
      .sort((a, b) => (flipDir > 0
        ? a.userData.spreadIdx - b.userData.spreadIdx
        : b.userData.spreadIdx - a.userData.spreadIdx));

    const leadTab = tabsBetween[0];
    const leadHasTab = Boolean(
      leadTab && (flipDir > 0 ? leadTab.userData.spreadIdx === currentSpread : leadTab.userData.spreadIdx + 1 === currentSpread)
    );

    const restTabs = leadHasTab ? tabsBetween.slice(1) : tabsBetween;
    const rawSlots = [{ kind: 'turning', tab: leadHasTab ? leadTab : null }];
    if (restTabs.length > 0) {
      restTabs.forEach((t, rIdx) => {
        if (rIdx === restTabs.length - 1) {
          rawSlots.push({ kind: 'landing', tab: t });
        } else {
          rawSlots.push({ kind: 'sub', subMeshIdx: rIdx, tab: t });
        }
      });
    }

    const totalSheets = rawSlots.length;
    flipMaxLag = totalSheets > 1 ? Math.min(0.44, 0.10 * (totalSheets - 1)) : 0;
    const singleDur = 1 - flipMaxLag;
    flipDurNow = totalSheets > 1 ? Math.min(2350, FLIP_DUR + (totalSheets - 1) * 180) : FLIP_DUR;

    subFlipPlan = rawSlots.map((item, sIdx) => {
      const isTopStart = sIdx === 0;
      const isTopEnd = sIdx === totalSheets - 1;
      const lagStart = totalSheets > 1 ? (flipMaxLag * sIdx) / (totalSheets - 1) : 0;

      // Keep every turning & cascade leaf cleanly above the stationary/recessed stacks so zero clipping ever occurs
      const yBaseStart = totalSheets === 1
        ? COVER_H + 0.130
        : (isTopStart ? COVER_H + 0.132 : COVER_H + 0.128 - sIdx * 0.0014);
      const archStart = totalSheets === 1
        ? 1.0
        : (isTopStart ? 1.0 : Math.max(0.90, 0.96 - sIdx * 0.006));

      const depthFromTop = (totalSheets - 1) - sIdx;
      const yBaseEnd = totalSheets === 1
        ? COVER_H + 0.130
        : (isTopEnd ? COVER_H + 0.134 : COVER_H + 0.131 - depthFromTop * 0.0014);
      const archEnd = totalSheets === 1
        ? 1.0
        : (isTopEnd ? 1.0 : Math.max(0.92, 0.98 - depthFromTop * 0.006));

      return {
        kind: item.kind,
        subMeshIdx: item.subMeshIdx ?? -1,
        tabIdx: item.tab ? item.tab.userData.tabIdx : -1,
        lagStart,
        dur: singleDur,
        yBaseStart,
        yBaseEnd,
        archStart,
        archEnd
      };
    });

    chapterTabMeshes.forEach((tab) => {
      const ts = tab.userData.spreadIdx;
      let role = 'stay';
      if (flipDir > 0) {
        if (ts === nextIdx) role = 'revealOnRight';
        else if (ts + 1 === currentSpread) role = 'tuckOnLeft';
      } else {
        if (ts + 1 === nextIdx) role = 'revealOnLeft';
        else if (ts === currentSpread) role = 'tuckOnRight';
      }
      tab.userData.flipRole = role;
    });

    if (totalSheets === 1) {
      if (flipDir > 0) {
        turningFront.material.map = curTex.rightTex;
        turningBack.material.map = nxtTex.leftTex;
        rightPageMesh.material.map = nxtTex.rightTex;
        rightPageMesh.material.needsUpdate = true;
      } else {
        turningFront.material.map = nxtTex.rightTex;
        turningBack.material.map = curTex.leftTex;
        leftPageMesh.material.map = nxtTex.leftTex;
        leftPageMesh.material.needsUpdate = true;
      }
      updateTurningPageGeometry(0, flipDir, 1);
    } else {
      const fillers = bookGroup.userData.cascadeFillerTextures || [parchmentFlipTex];
      const fillerA = fillers[(currentSpread + 1) % fillers.length];
      const fillerB = fillers[(nextIdx + 2) % fillers.length];
      const recScale = 0.084 / 0.125;
      // Recess BOTH source & destination base stacks so all fanned intermediate sheets glide cleanly over them
      rightPageMesh.position.y = COVER_H + 0.084;
      (rightPageMesh.userData.subPages || []).forEach((subR) => {
        subR.position.y = COVER_H + (subR.userData.baseY || 0.05) * recScale;
        subR.scale.y = recScale;
      });
      leftPageMesh.position.y = 0.084;
      (leftPageMesh.userData.subPages || []).forEach((subL) => {
        subL.position.y = (subL.userData.baseY || 0.05) * recScale;
        subL.scale.y = recScale;
      });

      if (flipDir > 0) {
        turningFront.material.map = curTex.rightTex;
        turningBack.material.map = fillerA;
        landingFront.material.map = fillerB;
        landingBack.material.map = nxtTex.leftTex;
        rightPageMesh.material.map = nxtTex.rightTex;
        rightPageMesh.material.needsUpdate = true;
      } else {
        turningFront.material.map = fillerA;
        turningBack.material.map = curTex.leftTex;
        landingFront.material.map = nxtTex.rightTex;
        landingBack.material.map = fillerB;
        leftPageMesh.material.map = nxtTex.leftTex;
        leftPageMesh.material.needsUpdate = true;
      }
      landingFront.material.needsUpdate = true;
      landingBack.material.needsUpdate = true;
      landingGroup.visible = true;

      subFlipPlan.forEach((slot) => {
        if (slot.kind === 'turning') {
          turningGroup.position.y = slot.yBaseStart;
          updateTurningPageGeometry(0, flipDir, slot.archStart);
        } else if (slot.kind === 'landing') {
          landingGroup.position.y = slot.yBaseStart;
          deformLeafGeometry(landingFront, landingBack, 0, flipDir, slot.archStart, 44, 32);
        } else if (slot.kind === 'sub') {
          const subMesh = subFlipPool[slot.subMeshIdx];
          if (subMesh) {
            subMesh.position.y = slot.yBaseStart;
            deformLeafGeometry(subMesh, null, 0, flipDir, slot.archStart, 28, 18);
            subMesh.visible = true;
          }
        }
      });
    }

    turningFront.material.needsUpdate = true;
    turningBack.material.needsUpdate = true;
    turningFront.castShadow = flipDir > 0;
    turningBack.castShadow = false;
    flipStartMs = performance.now();
    turningGroup.visible = true;
  }

  function finishFlip() {
    isFlipping = false;
    currentSpread = pendingSpread;
    subFlipPlan = [];
    chapterTabMeshes.forEach((tab) => {
      tab.userData.flipRole = 'stay';
    });
    const cached = spreadTextureCache[currentSpread];
    if (cached) {
      leftPageMesh.material.map = cached.leftTex;
      leftPageMesh.material.needsUpdate = true;
      rightPageMesh.material.map = cached.rightTex;
      rightPageMesh.material.needsUpdate = true;
      activateSpreadVideos(cached);
    }
    rightPageMesh.position.y = COVER_H + 0.125;
    (rightPageMesh.userData.subPages || []).forEach((subR) => {
      subR.position.y = COVER_H + (subR.userData.baseY || 0.05);
      subR.scale.y = 1;
    });
    leftPageMesh.position.y = 0.125;
    (leftPageMesh.userData.subPages || []).forEach((subL) => {
      subL.position.y = subL.userData.baseY || 0.05;
      subL.scale.y = 1;
    });
    turningGroup.visible = false;
    turningGroup.position.y = COVER_H + 0.1265;
    landingGroup.visible = false;
    landingGroup.position.y = COVER_H + 0.1265;
    subFlipPool.forEach((m) => {
      m.visible = false;
    });
    updateHud();
    if (currentSpread + 1 < bookData.chapters.length) {
      const preloadIdx = currentSpread + 1;
      setTimeout(() => {
        ensureSpreadTextures(preloadIdx);
      }, 120);
    }
  }

  function isCloseBookObject(obj) {
    let cur = obj;
    while (cur) {
      if (cur === closeTabGroup || cur === frontCoverMesh || cur === backCoverMesh || cur === bookGroup.userData.strapShoulderPivot) {
        return true;
      }
      cur = cur.parent;
    }
    return false;
  }

  function getPointerHits(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    const mouse = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
    raycaster.setFromCamera(mouse, camera);
    const targets = currentStage === 'open'
      ? [chapterTabsGroup, closeTabGroup, leftPageMesh, rightPageMesh, frontCoverMesh, backCoverMesh, bookGroup.userData.strapShoulderPivot, gramophoneGroup].filter(Boolean)
      : [bookGroup, gramophoneGroup].filter(Boolean);
    return raycaster.intersectObjects(targets, true).filter((h) => {
      let obj = h.object;
      while (obj) {
        if (!obj.visible) return false;
        obj = obj.parent;
      }
      return true;
    });
  }

  function isObjectInGroup(obj, group) {
    let cur = obj;
    while (cur) {
      if (cur === group) return true;
      cur = cur.parent;
    }
    return false;
  }

  function getCanvasRelX(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    if (!rect.width) return 0.5;
    return (e.clientX - rect.left) / rect.width;
  }

  function stepForward() {
    if (isOpeningBook) return;
    if (currentStage === 'desk') setStage('mid');
    else if (currentStage === 'mid') setStage('zoom');
    else if (currentStage === 'vinyl') setStage('mid');
    else if (currentStage === 'zoom') openTheBook();
    else if (currentStage === 'open') {
      if (isMobilePortraitView() && mobileOpenSide === 'left') {
        if (isFlipping || isPreparingFlip) return;
        mobileOpenSide = 'right';
        startCameraTween('open', 620);
      } else {
        turnToSpread(currentSpread + 1, 'left');
      }
    }
  }

  function stepBackward() {
    if (isOpeningBook || isFlipping) return;
    if (currentStage === 'mid') setStage('desk');
    else if (currentStage === 'vinyl') setStage('mid');
    else if (currentStage === 'zoom') setStage('mid');
    else if (currentStage === 'open') {
      if (isMobilePortraitView() && mobileOpenSide === 'right') {
        mobileOpenSide = 'left';
        startCameraTween('open', 620);
      } else if (currentSpread > 0) {
        turnToSpread(currentSpread - 1, 'right');
      } else {
        setStage('zoom');
      }
    }
  }

  function isHitInEndFilmArea(hit) {
    if (!hit || hit.object !== rightPageMesh || !hit.uv) return false;
    const ch = bookData.chapters[currentSpread];
    if (!ch || ch.type !== 'end') return false;
    const px = hit.uv.x * TEX_W;
    const py = (1 - hit.uv.y) * TEX_H;
    return (
      px >= END_FILM_BOOK_RECT.xMin &&
      px <= END_FILM_BOOK_RECT.xMax &&
      py >= END_FILM_BOOK_RECT.yMin &&
      py <= END_FILM_BOOK_RECT.yMax
    );
  }

  function openEndFilmZoom() {
    const zoomOverlay = document.getElementById('end-film-zoom');
    if (!zoomOverlay || !endFilmDataRef) return;
    if (endFilmAudioEl && endFilmAudioEl.paused) {
      startEndFilmChorus(false);
    }
    const zCanvas = document.getElementById('end-film-zoom-canvas');
    const zCtx = zCanvas?.getContext('2d');
    if (zCtx) {
      drawEndAnimeFilmFrame(
        zCtx,
        { fx: 0, fy: 0, fw: zCanvas.width, fh: zCanvas.height, imgs: endFilmDataRef.imgs },
        endFilmElapsedMs
      );
    }
    zoomOverlay.hidden = false;
    endFilmZoomOpen = true;
  }

  function closeEndFilmZoom() {
    const zoomOverlay = document.getElementById('end-film-zoom');
    endFilmZoomOpen = false;
    if (zoomOverlay) zoomOverlay.hidden = true;
  }

  function onCanvasHover(e) {
    if (currentStage === 'opening' || endFilmZoomOpen || document.querySelector('dialog[open]')) return;
    const isRightArea = getCanvasRelX(e) >= 0.5;
    isHoveringCloseTab = false;
    hoveredChapterTabIdx = -1;
    hoveredVinylIdx = -1;
    isHoveringGramophone = false;
    isHoveringVinylBack = false;

    if (currentStage === 'desk') {
      renderer.domElement.style.cursor = 'zoom-in';
    } else if (currentStage === 'mid') {
      const hits = getPointerHits(e);
      if (hits.length > 0 && isObjectInGroup(hits[0].object, gramophoneGroup)) {
        isHoveringGramophone = true;
        if (hits[0].object.userData?.vinylIdx !== undefined) {
          hoveredVinylIdx = hits[0].object.userData.vinylIdx;
        }
        renderer.domElement.style.cursor = 'zoom-in';
      } else if (hits.length > 0 && isObjectInGroup(hits[0].object, bookGroup)) {
        renderer.domElement.style.cursor = 'zoom-in';
      } else {
        renderer.domElement.style.cursor = getCanvasRelX(e) < 0.42 ? 'zoom-in' : 'zoom-in';
      }
    } else if (currentStage === 'vinyl') {
      const hits = getPointerHits(e);
      if (hits.length > 0) {
        const hitObj = hits[0].object;
        if (hitObj.userData?.vinylIdx !== undefined) {
          if (hitObj.userData.vinylIdx !== activeVinylIdx) {
            hoveredVinylIdx = hitObj.userData.vinylIdx;
          }
          renderer.domElement.style.cursor = 'pointer';
          return;
        }
        if (hitObj.userData?.isBackToMid || isObjectInGroup(hitObj, bookGroup)) {
          isHoveringVinylBack = true;
          renderer.domElement.style.cursor = 'zoom-out';
          return;
        }
        if (isObjectInGroup(hitObj, gramophoneGroup)) {
          isHoveringGramophone = true;
          renderer.domElement.style.cursor = 'pointer';
          return;
        }
      }
      renderer.domElement.style.cursor = getCanvasRelX(e) > 0.68 ? 'zoom-out' : 'default';
    } else if (currentStage === 'zoom') {
      renderer.domElement.style.cursor = isRightArea ? 'zoom-in' : 'zoom-out';
    } else if (currentStage === 'open') {
      const hits = getPointerHits(e);
      if (hits.length > 0) {
        const hitObj = hits[0].object;
        if (hitObj.userData && hitObj.userData.tabIdx !== undefined) {
          hoveredChapterTabIdx = hitObj.userData.tabIdx;
          renderer.domElement.style.cursor = 'pointer';
        } else if (isCloseBookObject(hitObj)) {
          isHoveringCloseTab = true;
          renderer.domElement.style.cursor = 'pointer';
        } else if (hitObj.userData?.vinylIdx !== undefined) {
          hoveredVinylIdx = hitObj.userData.vinylIdx;
          renderer.domElement.style.cursor = 'pointer';
        } else if (isObjectInGroup(hitObj, gramophoneGroup)) {
          renderer.domElement.style.cursor = 'pointer';
        } else if (hitObj === rightPageMesh) {
          if (isHitInEndFilmArea(hits[0])) {
            renderer.domElement.style.cursor = 'zoom-in';
          } else {
            renderer.domElement.style.cursor = currentSpread < bookData.chapters.length - 1 ? 'pointer' : 'default';
          }
        } else {
          renderer.domElement.style.cursor = currentSpread > 0 ? 'pointer' : 'zoom-out';
        }
      } else if (isRightArea) {
        renderer.domElement.style.cursor = currentSpread < bookData.chapters.length - 1 ? 'pointer' : 'default';
      } else {
        renderer.domElement.style.cursor = currentSpread > 0 ? 'pointer' : 'zoom-out';
      }
    }
  }

  function onCanvasClick(e) {
    if (e.button !== 0 || currentStage === 'opening' || endFilmZoomOpen || document.querySelector('dialog[open]')) return;
    if (performance.now() - lastTouchSwipeMs < 350) return;
    if (initialMusicPending && !activeEndFilm) {
      startMusicLoop();
    }
    if (currentStage === 'desk') {
      setStage('mid');
      return;
    }
    const relX = getCanvasRelX(e);
    const isRightArea = relX >= 0.5;
    if (currentStage === 'mid') {
      const hits = getPointerHits(e);
      if (hits.length > 0 && isObjectInGroup(hits[0].object, gramophoneGroup)) {
        setStage('vinyl');
        return;
      }
      if (hits.length > 0 && isObjectInGroup(hits[0].object, bookGroup)) {
        setStage('zoom');
        return;
      }
      setStage(relX < 0.42 ? 'vinyl' : 'zoom');
      return;
    }
    if (currentStage === 'vinyl') {
      const hits = getPointerHits(e);
      if (hits.length > 0) {
        const hitObj = hits[0].object;
        if (hitObj.userData?.vinylIdx !== undefined) {
          const clickedIdx = hitObj.userData.vinylIdx;
          if (clickedIdx === activeVinylIdx) {
            toggleMusic();
          } else {
            selectVinylTrack(clickedIdx, true);
          }
          return;
        }
        if (hitObj.userData?.isBackToMid || isObjectInGroup(hitObj, bookGroup)) {
          setStage('mid');
          return;
        }
        if (isObjectInGroup(hitObj, gramophoneGroup)) {
          toggleMusic();
          return;
        }
      }
      if (relX > 0.68 || relX < 0.14) setStage('mid');
      return;
    }
    if (currentStage === 'open') {
      const mobilePortrait = isMobilePortraitView();
      const hits = getPointerHits(e);
      if (hits.length > 0) {
        const hitObj = hits[0].object;
        if (hitObj.userData && hitObj.userData.spreadIdx !== undefined) {
          turnToSpread(hitObj.userData.spreadIdx, 'left');
          return;
        }
        if (isCloseBookObject(hitObj)) {
          isHoveringCloseTab = false;
          hoveredChapterTabIdx = -1;
          setStage('zoom');
          return;
        }
        if (hitObj.userData?.vinylIdx !== undefined) {
          const clickedIdx = hitObj.userData.vinylIdx;
          if (clickedIdx === activeVinylIdx) {
            toggleMusic();
          } else {
            selectVinylTrack(clickedIdx, true);
          }
          return;
        }
        if (isObjectInGroup(hitObj, gramophoneGroup)) {
          toggleMusic();
          return;
        }
        if (hitObj === rightPageMesh && isHitInEndFilmArea(hits[0])) {
          openEndFilmZoom();
          return;
        }
        if (!mobilePortrait) {
          if (hitObj === rightPageMesh) {
            turnToSpread(currentSpread + 1);
            return;
          }
          if (hitObj === leftPageMesh) {
            if (currentSpread > 0) turnToSpread(currentSpread - 1);
            else setStage('zoom');
            return;
          }
        }
      }
      if (isRightArea) stepForward();
      else stepBackward();
      return;
    }
    if (isRightArea) stepForward();
    else stepBackward();
  }

  function onCanvasWheel(e) {
    if (currentStage === 'opening' || endFilmZoomOpen || document.querySelector('dialog[open]')) return;
    if (e.target && e.target.closest && e.target.closest('.book-hud, dialog')) return;
    e.preventDefault();
    if (Math.abs(e.deltaY) < 6) return;
    const nowMs = performance.now();
    if (isOpeningBook || isFlipping || (openTarget === 1 && openTweenT < 0.75) || nowMs - lastWheelNavMs < 620) return;
    lastWheelNavMs = nowMs;
    if (e.deltaY < 0) stepForward();
    else stepBackward();
  }

  let subtitleTimer = null;

  function setSubtitleText(text) {
    const prompt = document.getElementById('prompt-text');
    if (!prompt) return;
    if (subtitleTimer) {
      clearTimeout(subtitleTimer);
      subtitleTimer = null;
    }
    prompt.dataset.fullText = text;
    prompt.textContent = '';
    prompt.classList.add('is-typing');
    let idx = 0;
    const typeNext = () => {
      if (prompt.dataset.fullText !== text) return;
      idx += 1;
      prompt.textContent = text.slice(0, idx);
      if (idx < text.length) {
        subtitleTimer = setTimeout(typeNext, 46);
      } else {
        subtitleTimer = setTimeout(() => {
          if (prompt.dataset.fullText === text) prompt.classList.remove('is-typing');
        }, 900);
      }
    };
    subtitleTimer = setTimeout(typeNext, 60);
  }

  function setStage(stage) {
    const prevStage = currentStage;
    currentStage = stage;
    document.body.setAttribute('data-stage', stage);
    if (stage !== 'open') {
      stopSpreadVideos();
    }
    if (stage !== 'open' && isFlipping) {
      finishFlip();
    }
    if (stage === 'desk') {
      isHoveringCloseTab = false;
      startBookOpenTween(0);
      startCameraTween('desk', 1800);
      setSubtitleText('Terlihat sebuah buku di atas meja...');
    } else if (stage === 'mid') {
      isHoveringCloseTab = false;
      startBookOpenTween(0);
      startCameraTween('mid', 1900);
      setSubtitleText('Antara lembar kenangan, atau melodi dari piringan tua...');
    } else if (stage === 'vinyl') {
      isHoveringCloseTab = false;
      startBookOpenTween(0);
      startCameraTween('vinyl', 1800);
      setSubtitleText('Pilih piringan nada yang ingin kau dengar...');
    } else if (stage === 'zoom') {
      isHoveringCloseTab = false;
      startBookOpenTween(0);
      startCameraTween('zoom', prevStage === 'open' ? 3000 : 1900);
      setSubtitleText('Sepertinya buku ini menunggu untuk dibuka...');
    } else if (stage === 'open') {
      startBookOpenTween(1);
      startCameraTween('open', 3400);
    }
  }

  async function openTheBook() {
    if (isOpeningBook) return;
    isOpeningBook = true;
    try {
      currentSpread = 0;
      mobileOpenSide = 'left';
      await applySpreadToBook(0);
      if (bookData.chapters.length > 1) ensureSpreadTextures(1);
      setStage('open');
    } finally {
      isOpeningBook = false;
    }
  }

  function updateHud() {
    const ch = bookData.chapters[currentSpread];
    const mLabel = ch.momentName || ch.monthName || '';
    const label = ch.type === 'chapter-title'
      ? `${ch.heading} (${mLabel})`
      : ch.heading;
    document.getElementById('hud-chapter-name').textContent = label;
    document.getElementById('hud-page-num').textContent = `${currentSpread + 1} / ${bookData.chapters.length}`;
    document.getElementById('prev-btn').disabled = currentSpread === 0;
    document.getElementById('next-btn').disabled = currentSpread === bookData.chapters.length - 1;
  }

  function refreshCoverTexture() {
    const texSet = drawCoverTextureSet();
    frontCoverMesh.material[2].map = texSet.map;
    frontCoverMesh.material[2].roughnessMap = texSet.roughnessMap;
    frontCoverMesh.material[2].bumpMap = texSet.bumpMap;
    frontCoverMesh.material[2].needsUpdate = true;
    document.getElementById('opening-names').textContent = `${bookData.partnerA} & ${bookData.partnerB}`;
  }

  function compressImage(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxW = 900;
          const scale = Math.min(1, maxW / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });
  }

  function openToc() {
    const grid = document.getElementById('toc-grid');
    grid.innerHTML = '';
    bookData.chapters.forEach((ch, idx) => {
      if (ch.type === 'month-photos') return; // Keep TOC clean: BAB 1..N + END OF THE YEAR
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `toc-item ${idx === currentSpread || idx + 1 === currentSpread ? 'is-current' : ''}`;
      const mLabel = ch.momentName || ch.monthName || '';
      const titleText = ch.type === 'chapter-title' ? `${ch.heading}: ${mLabel}` : ch.heading;
      btn.innerHTML = `<small>${ch.type === 'end' ? 'Penutup' : 'Momen & Foto'}</small>${titleText}`;
      btn.addEventListener('click', () => {
        document.getElementById('toc-dialog').close();
        turnToSpread(idx);
      });
      grid.appendChild(btn);
    });
    document.getElementById('toc-dialog').showModal();
  }

  function openEditor() {
    // If on chapter-title spread, edit its paired photo spread too or current spread
    const ch = bookData.chapters[currentSpread];
    document.getElementById('ed-a').value = bookData.partnerA;
    document.getElementById('ed-b').value = bookData.partnerB;
    document.getElementById('ed-since').value = bookData.since;
    document.getElementById('ed-style').value = ch.style === 'end' ? 'zine' : ch.style;
    document.getElementById('ed-style').disabled = ch.type !== 'month-photos';
    document.getElementById('ed-chapter-legend').textContent = `Konten ${ch.heading}`;
    document.getElementById('ed-heading').value = ch.heading;
    document.getElementById('ed-sub').value = ch.subtitle;
    document.getElementById('ed-n1').value = ch.notes[0] || '';
    document.getElementById('ed-n2').value = ch.notes[1] || '';
    document.getElementById('ed-n3').value = ch.notes[2] || '';
    document.getElementById('ed-n4').value = ch.notes[3] || '';
    ['ed-p1', 'ed-p2', 'ed-p3', 'ed-p4'].forEach((id) => {
      document.getElementById(id).value = '';
    });
    document.getElementById('editor-dialog').showModal();
  }

  function bindUI() {
    document.getElementById('opening-names').textContent = `${bookData.partnerA} & ${bookData.partnerB}`;

    document.getElementById('unlock-btn').addEventListener('click', () => {
      setStage('desk');
    });

    document.getElementById('prev-btn').addEventListener('click', () => turnToSpread(currentSpread - 1));
    document.getElementById('next-btn').addEventListener('click', () => turnToSpread(currentSpread + 1));
    document.getElementById('toc-btn').addEventListener('click', openToc);
    document.getElementById('edit-btn').addEventListener('click', openEditor);
    document.getElementById('music-btn').addEventListener('click', toggleMusic);
    document.getElementById('close-book-btn').addEventListener('click', () => setStage('zoom'));
    document.getElementById('replay-btn').addEventListener('click', () => setStage('desk'));

    document.getElementById('end-film-zoom')?.addEventListener('click', closeEndFilmZoom);

    document.addEventListener('keydown', (e) => {
      if (endFilmZoomOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeEndFilmZoom();
        }
        return;
      }
      if (document.querySelector('dialog[open]')) return;
      if (e.shiftKey && e.key.toLowerCase() === 'm') {
        e.preventDefault();
        toggleMusic();
        return;
      }
      if (currentStage !== 'open') return;
      if (e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        openEditor();
        return;
      }
      if (e.shiftKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        openToc();
        return;
      }
      if (e.key === 'ArrowRight') turnToSpread(currentSpread + 1);
      if (e.key === 'ArrowLeft') turnToSpread(currentSpread - 1);
    });

    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => document.getElementById(btn.getAttribute('data-close'))?.close());
    });

    document.getElementById('editor-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      bookData.partnerA = document.getElementById('ed-a').value.trim() || 'ME';
      bookData.partnerB = document.getElementById('ed-b').value.trim() || 'YOU';
      bookData.since = document.getElementById('ed-since').value.trim() || '4 Tahun Bersama • Momen 2026';

      const ch = bookData.chapters[currentSpread];
      if (ch.type === 'month-photos') ch.style = document.getElementById('ed-style').value;
      ch.heading = document.getElementById('ed-heading').value.trim() || ch.heading;
      ch.subtitle = document.getElementById('ed-sub').value.trim();
      ch.notes = [
        document.getElementById('ed-n1').value.trim(),
        document.getElementById('ed-n2').value.trim(),
        document.getElementById('ed-n3').value.trim(),
        document.getElementById('ed-n4').value.trim()
      ];

      const inputs = ['ed-p1', 'ed-p2', 'ed-p3', 'ed-p4'];
      for (let i = 0; i < inputs.length; i += 1) {
        const f = document.getElementById(inputs[i]).files?.[0];
        if (f) ch.photos[i] = await compressImage(f);
      }

      if (ch.type === 'chapter-title') {
        const paired = bookData.chapters[currentSpread + 1];
        if (paired && paired.type === 'month-photos') {
          paired.notes = [...ch.notes];
          paired.photos = [...ch.photos];
          spreadTextureCache[currentSpread + 1] = null;
        }
      }

      spreadTextureCache[currentSpread] = null;
      saveBook();
      refreshCoverTexture();
      await applySpreadToBook(currentSpread);
      document.getElementById('editor-dialog').close();
    });

    document.getElementById('export-btn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(bookData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `buku-2026-${bookData.partnerA}-${bookData.partnerB}.json`.toLowerCase().replace(/\s+/g, '-');
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });

    document.getElementById('import-input').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (parsed && Array.isArray(parsed.chapters)) {
            bookData = parsed;
            spreadTextureCache = [];
            saveBook();
            refreshCoverTexture();
            await applySpreadToBook(currentSpread);
            document.getElementById('toc-dialog').close();
          }
        } catch {
          // Ignore invalid JSON
        } finally {
          e.target.value = '';
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('reset-btn').addEventListener('click', async () => {
      localStorage.removeItem(STORAGE_KEY);
      bookData = createDefaultBook();
      spreadTextureCache = [];
      currentSpread = 0;
      refreshCoverTexture();
      await applySpreadToBook(0);
      document.getElementById('toc-dialog').close();
    });
  }

  initOpeningParticles();
  initThreeBook();
  bindUI();
  preloadInitialMusic();
  setSubtitleText('Terlihat sebuah buku di atas meja...');

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      spreadTextureCache = [];
      refreshCoverTexture();
      applySpreadToBook(currentSpread);
    });
  }
})();
