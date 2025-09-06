document.addEventListener("DOMContentLoaded", function () {
  let isMuted     = false;
  let stepProses  = 0;
  let audio       = document.getElementById("audio");
  let isTyping    = false; // Menandakan apakah efek typewriter sedang berjalan
  let stopTyping  = false; // Flag untuk menghentikan efek typewriter

  // Perbaiki container
  const container = document.createElement("h3");
  container.id = "text-container";
  document.body.appendChild(container);

  const textSteps = [
    [
      "Haloo, ini agak too much sih..\nTerus juga tadinya tuh mau kasih ucapan lewat WhatsApp doang\nTapi yaudah lah yaa, semoga enjoy"
    ],
    ["Gue gatau mau nulis apa HAHAHAHAHA 😭"],
    [
      "Gue juga gatau ini lo ulang tahun yang ke berapa\nTapi kayaknya sih yang ke-25\nSemoga tebakan gue bener lah yaa",
    ],
    ["Dan kalo salah, anggap aja bener wkwkwk"],
    [
      "Jadi Selamat ulang tahun yang ke-25\nSelamat menghadapi fase quarter life crisis\nSaran gua kurangin gula sama...\nCEPETAN SELESAIN KULIAH LOOO!!!",
    ],
    [
      "Mungkin ini bukan kado spesial\nKarna biasanya yang spesial telornya dua ✌\nDoa aja gapapa kan?",
    ],
    [
      "Semoga panjang umur, sehat selalu, dan\nsemoga yang disemogakan tersemogakan 👍\nKalo lo ngerasa capek atau feeling lonely...",
    ],
    [
      "Kata Perunggu 'Panggil aku kapanpun kutemani,\nPastikan riuh akhiri malammu lagi'",
    ],
    ["Sekali lagi, selamat ulang tahun Atika Dwi Septianti\nKalo bingung nanti nikah sama siapa, sama gua aja wkwkwk\nJangan lupa bahagia. 🎂"],
  ];

  playSong("music/Pastikan_Riuh_Akhiri_Malammu.mp3");

  document.getElementById("mute-button").addEventListener("click", function () {
    isMuted = !isMuted;
    audio.muted = isMuted;
    this.innerHTML = isMuted
      ? '<i class="fas fa-volume-mute"></i>'
      : '<i class="fas fa-volume-up"></i>';
  });

  document.getElementById("next-button").addEventListener("click", function () {
    if (isTyping) {
      finishText();
      return;
    } else {
      if (stepProses < textSteps.length) {
        stopTyping = false; // Reset flag saat berpindah ke teks baru
        showText(textSteps[stepProses]);
        stepProses++;
      }

      document
        .getElementById("prev-button")
        .classList.toggle("show", stepProses > 1);

      if (stepProses >= textSteps.length) {
        setTimeout(animationTimeline, 3500);
        document.getElementById("cl-animation").classList.add("show");
        document.getElementById("prev-button").classList.remove("show");
        document.getElementById("prev-button").classList.add("hidden");
        document.body.classList.add("blackout");
      }

      // Pastikan tombol "Next" hilang saat mencapai teks terakhir
      this.classList.toggle("hidden", stepProses >= textSteps.length);
    }
  });

  document.getElementById("prev-button").addEventListener("click", function () {
    if (isTyping) {
      finishText();
      return;
    }

    if (stepProses > 1) {
      stepProses--; // Kembali ke step sebelumnya
      showText(textSteps[stepProses - 1]); // Tampilkan teks sebelumnya
    }

    document
      .getElementById("next-button")
      .classList.toggle("hidden", stepProses >= textSteps.length);

    this.classList.toggle("show", stepProses > 1);
  });

  function playSong(song) {
    stepProses = 1;

    document.getElementById("controls").classList.add("hidden");

    setTimeout(() => {
      document.querySelector(".navigation-buttons").classList.add("show");
      document.getElementById("controls").classList.add("show");

      audio.src = song;
      audio.load();
      audio.play();

      showText(textSteps[0]);
    }, 1000);
  }

  function showText(textArray) {
    if (isTyping) return; // Hindari pemanggilan ganda

    isTyping = true;
    container.classList.add("fade-out");

    setTimeout(() => {
      container.innerHTML = ""; // Reset teks sebelum mulai ngetik lagi
      container.classList.remove("fade-out");

      let fullText = textArray.join("\n");
      typeWriter(fullText);
    }, 500);
  }

  function typeWriter(text) {
    let i = 0; // Reset setiap kali fungsi dipanggil
    container.innerHTML = ""; // Bersihin teks biar gak nabrak

    function typing() {
      if (stopTyping) {
        container.innerHTML = text.includes("\n")
          ? text.replace(/\n/g, "<br>")
          : text;
        isTyping = false;
        return;
      }

      if (i < text.length) {
        container.innerHTML += text[i] === "\n" ? "<br>" : text[i];
        i++;
        setTimeout(typing, 50);
      } else {
        isTyping = false;
      }
    }

    typing();
  }

  function finishText() {
    stopTyping = true; // Set flag untuk menghentikan efek mengetik
    isTyping = false;
  }

  const animationTimeline = () => {
    const tl = new TimelineMax();

    tl.to(".container", 0.1, { visibility: "visible" })

      .call(() => {
        console.log("Animasi .one dimulai!");
        // Bisa tambahkan efek lain atau event listener di sini
      })
      .from(".one", 0.7, { opacity: 0, y: 20 })

      .call(() => {
        console.log("Animasi .two dimulai!");
      })
      .staggerTo(
        ".two svg",
        1.5,
        {
          visibility: "visible",
          opacity: 0,
          scale: 80,
          repeat: 3,
          repeatDelay: 1.4,
        },
        0.3
      )

      .call(() => {
        console.log("Animasi baloons dimulai!");
      })
      .staggerFromTo(
        ".baloons img",
        2.5,
        {
          opacity: 0.9,
          y: 1400,
        },
        {
          opacity: 1,
          y: -1000,
        },
        0.2
      );
  };

  window.addEventListener("popstate", function () {
    location.reload(); // Refresh halaman ketika tombol "Back" ditekan
  });
});
