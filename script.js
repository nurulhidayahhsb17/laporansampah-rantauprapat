const STORAGE_KEY = "laporsampah_rantauprapat_v1";

// Muat data dari Local Storage saat aplikasi dibuka
let daftarData = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function simpanData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(daftarData));
}

function toggleForm() {
  let formBox = document.getElementById("formSection");
  let tombol = document.getElementById("btnToggle");

  if (formBox.style.display === "none") {
    formBox.style.display = "block";
    tombol.textContent = "Sembunyikan Form";
  } else {
    formBox.style.display = "none";
    tombol.textContent = "+ Buat Laporan Baru";
  }
}

function buatBaris(label, isi) {
  let p = document.createElement("p");
  let b = document.createElement("strong");
  b.textContent = label + ": ";
  p.appendChild(b);
  p.appendChild(document.createTextNode(isi));
  return p;
}

function buatTombol(teks, kelas, aksi) {
  let tombol = document.createElement("button");
  tombol.className = kelas;
  tombol.textContent = teks;
  tombol.onclick = aksi;
  return tombol;
}

// Tampilkan semua laporan dan statistik dari daftarData
function renderLaporan() {
  let wadah = document.getElementById("daftarLaporan");
  wadah.innerHTML = "";

  daftarData.forEach(function (item) {
    let selesai = item.status === "Selesai";
    let kartu = document.createElement("div");
    kartu.className = selesai ? "report-card selesai" : "report-card";

    kartu.appendChild(buatBaris("Nama Pelapor", item.nama));
    kartu.appendChild(buatBaris("No. HP", item.noHp));
    kartu.appendChild(buatBaris("Kelurahan", item.kelurahan));
    kartu.appendChild(buatBaris("Kategori", item.kategori));
    kartu.appendChild(buatBaris("Deskripsi", item.deskripsi));
    kartu.appendChild(buatBaris("Waktu", item.waktu));

    let status = document.createElement("span");
    status.className = "status";
    status.textContent = "Status: " + item.status;
    kartu.appendChild(status);

    let aksi = document.createElement("div");
    aksi.className = "tombol-aksi";
    if (!selesai) {
      aksi.appendChild(buatTombol("Tandai Selesai", "btn-selesai", function () {
        tandaiSelesai(item.id);
      }));
    }
    aksi.appendChild(buatTombol("Hapus", "btn-hapus", function () {
      hapusLaporan(item.id);
    }));
    kartu.appendChild(aksi);

    wadah.appendChild(kartu);
  });

  let jumlahSelesai = daftarData.filter(function (item) {
    return item.status === "Selesai";
  }).length;

  document.getElementById("statTotal").textContent = daftarData.length;
  document.getElementById("statMenunggu").textContent = daftarData.length - jumlahSelesai;
  document.getElementById("statSelesai").textContent = jumlahSelesai;

  let kosong = daftarData.length === 0;
  document.getElementById("emptyMessage").style.display = kosong ? "block" : "none";
  document.getElementById("btnBersihkan").style.display = kosong ? "none" : "block";
}

document.getElementById("formLaporan").addEventListener("submit", function (event) {
  event.preventDefault();

  let nama = document.getElementById("namaPelapor").value.trim();
  let noHp = document.getElementById("noHp").value.trim();
  let kelurahan = document.getElementById("kelurahan").value;
  let kategori = document.getElementById("kategori").value;
  let deskripsi = document.getElementById("deskripsi").value.trim();

  if (nama === "" || noHp === "" || deskripsi === "") {
    alert("Nama pelapor, nomor HP, dan deskripsi wajib diisi!");
    return;
  }

  daftarData.push({
    id: Date.now(),
    nama: nama,
    noHp: noHp,
    kelurahan: kelurahan,
    kategori: kategori,
    deskripsi: deskripsi,
    status: "Menunggu",
    waktu: new Date().toLocaleString("id-ID")
  });

  simpanData();
  renderLaporan();
  this.reset();
});

function tandaiSelesai(id) {
  daftarData.forEach(function (item) {
    if (item.id === id) item.status = "Selesai";
  });
  simpanData();
  renderLaporan();
}

function hapusLaporan(id) {
  daftarData = daftarData.filter(function (item) {
    return item.id !== id;
  });
  simpanData();
  renderLaporan();
}

document.getElementById("btnBersihkan").addEventListener("click", function () {
  if (!confirm("Yakin ingin menghapus semua laporan?")) return;
  localStorage.removeItem(STORAGE_KEY);
  daftarData = [];
  renderLaporan();
});

renderLaporan();