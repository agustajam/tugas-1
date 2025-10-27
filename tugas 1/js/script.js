// Validasi login
const loginForm = document.getElementById("login");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = this.email.value.trim();
    const password = this.password.value.trim();

    if (email !== "user@email.com" || password !== "password123") {
      alert("email/password yang anda masukkan salah");
    } else {
      window.location.href = "dashboard.html";
    }
  });
}

// Modal logic
function openModal(id) {
  document.getElementById(id).style.display = "block";
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

const forgotLink = document.getElementById("forgot-link");
const registerLink = document.getElementById("register-link");

if (forgotLink) {
  forgotLink.onclick = function (e) {
    e.preventDefault();
    openModal("forgot-modal");
  };
}

if (registerLink) {
  registerLink.onclick = function (e) {
    e.preventDefault();
    openModal("register-modal");
  };
}

document.querySelectorAll(".close").forEach(function (el) {
  el.onclick = function () {
    closeModal(this.getAttribute("data-modal"));
  };
});

window.onclick = function (event) {
  if (event.target.classList.contains("modal")) {
    event.target.style.display = "none";
  }
};

// Script untuk menampilkan greeting sesuai waktu lokal
const greeting = document.getElementById("greeting");
if (greeting) {
  // tambahkan pengecekan agar tidak error di halaman lain
  const now = new Date();
  const hour = now.getHours();

  let message = "";

  if (hour < 12) {
    message = "Selamat pagi";
  } else if (hour < 18) {
    message = "Selamat siang";
  } else {
    message = "Selamat sore";
  }

  greeting.textContent = message;
}

document.addEventListener("DOMContentLoaded", function () {
  const btnCari = document.getElementById("btnCari");
  const hasil = document.getElementById("hasilTracking");
  const input = document.getElementById("noDO");

  btnCari.addEventListener("click", function () {
    const noDO = input.value.trim();

    if (noDO === "") {
      alert("Silakan masukkan nomor DO/Billing!");
      return;
    }

    // simulasi pencarian
    if (noDO === "18503984974") {
      hasil.style.display = "block";
    } else {
      alert("Nomor DO tidak ditemukan. Coba masukkan: 18503984974");
      hasil.style.display = "none";
    }
  });
});

// Data dummy bahan ajar
const dataBahanAjar = [
  {
    kodeLokasi: "0TMP01",
    kodeBarang: "ASIP4301",
    namaBarang: "Pengantar Ilmu Komunikasi",
    jenisBarang: "BMP",
    edisi: 2,
    stok: 548,
    gambar: "assets/logo-ut.png",
  },
  {
    kodeLokasi: "0TMP02",
    kodeBarang: "EKMA4116",
    namaBarang: "Pengantar Ekonomi Mikro",
    jenisBarang: "BMP",
    edisi: 3,
    stok: 420,
    gambar: "assets/logo-ut.png",
  },
];

// --- Menampilkan data stok bahan ajar secara dinamis ---
document.addEventListener("DOMContentLoaded", function () {
  const stokContainer = document.getElementById("stokContainer");
  const formTambah = document.getElementById("formTambah");

  if (stokContainer && typeof dataBahanAjar !== "undefined") {
    renderData();
  }

  function renderData() {
    stokContainer.innerHTML = "";
    dataBahanAjar.forEach((item) => {
      const card = document.createElement("div");
      card.classList.add("stok-card");
      card.innerHTML = `
        <img src="${item.gambar}" alt="${item.namaBarang}" class="cover-buku"/>
        <div class="stok-info">
          <p><strong>Kode Lokasi:</strong> ${item.kodeLokasi}</p>
          <p><strong>Kode Barang:</strong> ${item.kodeBarang}</p>
          <p><strong>Nama Barang:</strong> ${item.namaBarang}</p>
          <p><strong>Jenis Barang:</strong> ${item.jenisBarang}</p>
          <p><strong>Edisi:</strong> ${item.edisi}</p>
          <p><strong>Stok:</strong> ${item.stok}</p>
        </div>
      `;
      stokContainer.appendChild(card);
    });
  }

  // Tambah data baru
  if (formTambah) {
    formTambah.addEventListener("submit", function (e) {
      e.preventDefault();

      const newItem = {
        kodeLokasi: document.getElementById("kodeLokasi").value,
        kodeBarang: document.getElementById("kodeBarang").value,
        namaBarang: document.getElementById("namaBarang").value,
        jenisBarang: document.getElementById("jenisBarang").value,
        edisi: document.getElementById("edisi").value,
        stok: document.getElementById("stok").value,
        gambar: "assets/logo-ut.png", // default
      };

      dataBahanAjar.push(newItem);
      renderData();
      formTambah.reset();
      alert("Data baru berhasil ditambahkan!");
    });
  }
});
