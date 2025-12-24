/* ===================== DATA VIDEO ===================== */
let videoFinished = false;

const videos = [
  {
    title: "Apa itu Algoritma?",
    videoId: "5JuNp0o4YEE",
    quizzes: [
      {
        pauseTime: 40,
        question: "Apa yang dimaksud dengan algoritma?",
        options: [
          "Bahasa pemrograman",
          "Langkah-langkah logis untuk menyelesaikan masalah",
          "Perangkat keras komputer"
        ],
        answer: 1
      }
    ]
  },
  {
    title: "Karakteristik Algoritma",
    videoId: "VmG6dF8tU5g",
    quizzes: [
      {
        pauseTime: 50,
        question: "Algoritma harus memiliki akhir yang jelas disebut?",
        options: ["Definiteness", "Finiteness", "Input"],
        answer: 1
      }
    ]
  },
  {
    title: "Dasar Bahasa Pemrograman untuk Pemula",
    videoId: "i1VhiPHcdzw",
    quizzes: [
      {
        pauseTime: 60,
        question: "Bahasa pemrograman digunakan untuk?",
        options: [
          "Mengatur perangkat keras",
          "Memberi instruksi ke komputer",
          "Menyimpan data manual"
        ],
        answer: 1
      }
    ]
  },
  {
    title: "Struktur Dasar Algoritma Bagian 1",
    videoId: "N9CYNGIMPJ8",
    quizzes: [
      {
        pauseTime: 70,
        question: "Struktur algoritma pertama adalah?",
        options: ["Percabangan", "Sekuensial", "Pengulangan"],
        answer: 1
      }
    ]
  },
  {
    title: "Struktur Dasar Algoritma Bagian 2",
    videoId: "_qPo5Pvr23I",
    quizzes: [
      {
        pauseTime: 60,
        question: "Struktur percabangan menggunakan?",
        options: ["If-Else", "Loop", "Array"],
        answer: 0
      }
    ]
  },
  {
    title: "Tipe Data Bagian 1",
    videoId: "rKoRsJT8ITA",
    quizzes: [
      {
        pauseTime: 50,
        question: "Integer adalah tipe data untuk?",
        options: ["Bilangan bulat", "Huruf", "Desimal"],
        answer: 0
      }
    ]
  },
  {
    title: "Tipe Data Bagian 2",
    videoId: "AFMVeww0QiQ",
    quizzes: [
      {
        pauseTime: 55,
        question: "String digunakan untuk menyimpan?",
        options: ["Angka", "Karakter atau teks", "Logika"],
        answer: 1
      }
    ]
  },
  {
    title: "Tipe Data Bagian 3",
    videoId: "S8TwNygWMa4",
    quizzes: [
      {
        pauseTime: 60,
        question: "Boolean hanya memiliki nilai?",
        options: ["1 dan 2", "Benar dan Salah", "Huruf dan angka"],
        answer: 1
      }
    ]
  },
  {
    title: "Nilai",
    videoId: "echl1b4qvk4",
    quizzes: [
      {
        pauseTime: 45,
        question: "Nilai dalam algoritma berfungsi sebagai?",
        options: ["Output", "Input atau hasil proses", "Komentar"],
        answer: 1
      }
    ]
  },
  {
    title: "Pseudo Code",
    videoId: "yhQvnKxFod8",
    quizzes: [
      {
        pauseTime: 50,
        question: "Pseudocode bertujuan untuk?",
        options: [
          "Menjalankan program",
          "Menjelaskan alur algoritma",
          "Mengganti bahasa pemrograman"
        ],
        answer: 1
      }
    ]
  },
  {
    title: "If Else",
    videoId: "fBa4VKgn21I",
    quizzes: [
      {
        pauseTime: 55,
        question: "If Else digunakan untuk?",
        options: ["Perulangan", "Percabangan", "Penyimpanan data"],
        answer: 1
      }
    ]
  },
  {
    title: "Pengulangan Bagian 1",
    videoId: "ZZCBVzs0uSU",
    quizzes: [
      {
        pauseTime: 60,
        question: "Pengulangan digunakan untuk?",
        options: ["Mengulang instruksi", "Percabangan", "Input data"],
        answer: 0
      }
    ]
  },
  {
    title: "Pengulangan Bagian 2",
    videoId: "vUHm8C4-ZGE",
    quizzes: [
      {
        pauseTime: 55,
        question: "Contoh perulangan adalah?",
        options: ["If", "For", "Input"],
        answer: 1
      }
    ]
  },
  {
    title: "Array",
    videoId: "DwiFq0CCJKg",
    quizzes: [
      {
        pauseTime: 50,
        question: "Array digunakan untuk?",
        options: [
          "Menyimpan banyak data sejenis",
          "Percabangan",
          "Perulangan"
        ],
        answer: 0
      }
    ]
  },
  {
    title: "Prosedur",
    videoId: "Y5lCSy2_Ou0",
    quizzes: [
      {
        pauseTime: 55,
        question: "Prosedur berfungsi untuk?",
        options: [
          "Mengelompokkan instruksi",
          "Menyimpan data",
          "Percabangan logika"
        ],
        answer: 0
      }
    ]
  }
];


/* ===================== VARIABEL ===================== */
let player = null;
let currentVideo = null;
let currentQuizIndex = 0;
let quizActive = false;

let progress = JSON.parse(localStorage.getItem("progress")) || [];

/* ===================== AMBIL CONTAINER ===================== */
const materiList = document.getElementById("materiList");

/* ===================== BUAT ACCORDION ===================== */
videos.forEach((v, i) => {
  const locked = i !== 0 && !progress.includes(i - 1);

  const materi = document.createElement("div");
  materi.className = "materi";

  materi.innerHTML = `
    <div class="materi-header ${locked ? "locked" : ""}">
  <span>Topik ${i + 1}: ${v.title}</span>
  <span class="status">
    ${
      progress.includes(i)
        ? '<span class="status tuntas">✓ Tuntas</span>'
        : locked
        ? '<span class="status locked">🔒</span>'
        : "▾"
    }
  </span>
</div>

    <div class="materi-content">
      <p>
        Materi ini membahas <b>${v.title}</b> sebagai bagian dari pembelajaran
        algoritma untuk siswa SMP.
      </p>

      <div id="player-${i}" class="video-box"></div>

      <div id="quizBox-${i}" class="quiz-box" style="display:none;">
        <p class="question"></p>
        <div class="options"></div>
        <p class="feedback"></p>
      </div>

      <button onclick="loadVideo(${i})">Mulai Video</button>
    </div>
  `;

  materiList.appendChild(materi);

  const header = materi.querySelector(".materi-header");
  const content = materi.querySelector(".materi-content");

  header.onclick = () => {
    if (locked) {
      alert("Selesaikan materi sebelumnya terlebih dahulu!");
      return;
    }

    document.querySelectorAll(".materi-content").forEach(c => {
      if (c !== content) c.style.display = "none";
    });

    content.style.display =
      content.style.display === "block" ? "none" : "block";
  };
});

/* ===================== YOUTUBE API ===================== */
function onYouTubeIframeAPIReady() {}

function loadVideo(index) {
  currentVideo = index;
  currentQuizIndex = 0;
  quizActive = false;
  videoFinished = false;

  const playerDiv = document.getElementById(`player-${index}`);

  if (player) player.destroy();

  player = new YT.Player(playerDiv, {
    videoId: videos[index].videoId,
    events: {
      onReady: () => player.playVideo(),
      onStateChange: onPlayerStateChange
    }
  });
}

/* ===================== CEK WAKTU VIDEO ===================== */
function onPlayerStateChange(e) {
  if (e.data === YT.PlayerState.PLAYING) {
    checkTime();
  }

  if (e.data === YT.PlayerState.ENDED) {
    videoFinished = true;
    checkCompletion();
  }
}


function checkTime() {
  if (!player || quizActive) return;

  const quiz = videos[currentVideo].quizzes[currentQuizIndex];
  if (!quiz) return;

  if (player.getCurrentTime() >= quiz.pauseTime) {
    player.pauseVideo();
    showQuiz(currentVideo, quiz);
    quizActive = true;
  } else {
    setTimeout(checkTime, 1000);
  }
}

/* ===================== TAMPILKAN QUIZ ===================== */
function showQuiz(videoIndex, quiz) {
  const quizBox = document.getElementById(`quizBox-${videoIndex}`);
  const questionEl = quizBox.querySelector(".question");
  const optionsEl = quizBox.querySelector(".options");
  const feedbackEl = quizBox.querySelector(".feedback");

  quizBox.style.display = "block";
  questionEl.textContent = quiz.question;
  optionsEl.innerHTML = "";
  feedbackEl.textContent = "";

  quiz.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () =>
      checkAnswer(videoIndex, quiz, i, quizBox, feedbackEl);
    optionsEl.appendChild(btn);
  });
}

/* ===================== CEK JAWABAN ===================== */
function checkAnswer(videoIndex, quiz, selected, quizBox, feedbackEl) {
  if (selected === quiz.answer) {
    feedbackEl.textContent = "Jawaban benar!";
    feedbackEl.style.color = "green";

    setTimeout(() => {
      quizBox.style.display = "none";
      quizActive = false;
      currentQuizIndex++;

      player.playVideo();
      checkCompletion(); // cek apakah quiz + video sudah selesai
    }, 1200);
  } else {
    feedbackEl.textContent = "Jawaban salah! Video diulang.";
    feedbackEl.style.color = "red";

    setTimeout(() => {
      quizBox.style.display = "none";
      quizActive = false;
      currentQuizIndex = 0;
      player.seekTo(0);
      player.playVideo();
    }, 1500);
  }
}


function checkCompletion() {
  if (
    videoFinished &&
    currentQuizIndex >= videos[currentVideo].quizzes.length
  ) {
    if (!progress.includes(currentVideo)) {
      progress.push(currentVideo);
      localStorage.setItem("progress", JSON.stringify(progress));
    }

    alert("Materi selesai. Silakan lanjut ke materi berikutnya.");
    location.reload();
  }
}
