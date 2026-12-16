let totalLaporan = 0;
let jumlahMenunggu = 0;
let jumlahSelesai = 0;

function updateStatistik() {
  document.getElementById("statTotal").innerHTML = totalLaporan;
  document.getElementById("statMenunggu").innerHTML = jumlahMenunggu;
  document.getElementById("statSelesai").innerHTML = jumlahSelesai;
}

function toggleForm() {
  let formBox = document.getElementById("formSection");
  let tombol = document.getElementById("btnToggle");

  if (formBox.style.display === "none") {
    formBox.style.display = "block";
    tombol.innerHTML = "Sembunyikan Form";
  } else {
    formBox.style.display = "none";
    tombol.innerHTML = "+ Buat Laporan Baru";
  }
}

function resetForm() {
  document.getElementById("namaPelapor").value = "";
  document.getElementById("noHp").value = "";
  document.getElementById("kelurahan").selectedIndex = 0;
  document.getElementById("kategori").selectedIndex = 0;
  document.getElementById("deskripsi").value = "";
}

function buatBaris(label, isi) {
  let p = document.createElement("p");
  let b = document.createElement("strong");
  b.textContent = label + ": ";
  p.appendChild(b);
  p.appendChild(document.createTextNode(isi));
  return p;
}

function tambahLaporan() {
  // 1. Ambil nilai input
  let nama = document.getElementById("namaPelapor").value.trim();
  let noHp = document.getElementById("noHp").value.trim();
  let kelurahan = document.getElementById("kelurahan").value;
  let kategori = document.getElementById("kategori").value;
  let deskripsi = document.getElementById("deskripsi").value.trim();

  // 2. Validasi input kosong
  if (nama === "" || noHp === "" || deskripsi === "") {
    alert("Nama pelapor, nomor HP, dan deskripsi wajib diisi!");
    return;
  }

  // 3. Buat kartu laporan
  let kartu = document.createElement("div");
  kartu.className = "laporan-card";
  kartu.appendChild(buatBaris("Nama Pelapor", nama));
  kartu.appendChild(buatBaris("No. HP", noHp));
  kartu.appendChild(buatBaris("Kelurahan", kelurahan));
  kartu.appendChild(buatBaris("Kategori", kategori));
  kartu.appendChild(buatBaris("Deskripsi", deskripsi));

  let status = document.createElement("span");
  status.className = "status";
  status.textContent = "Status: Menunggu";
  kartu.appendChild(status);

  // 4. Tombol Tandai Selesai dan Hapus
  let aksi = document.createElement("div");
  aksi.className = "laporan-aksi";

  let btnSelesai = document.createElement("button");
  btnSelesai.className = "btn btn-selesai";
  btnSelesai.textContent = "Tandai Selesai";
  btnSelesai.onclick = function () {
    tandaiSelesai(kartu, status, btnSelesai);
  };

  let btnHapus = document.createElement("button");
  btnHapus.className = "btn btn-hapus";
  btnHapus.textContent = "Hapus";
  btnHapus.onclick = function () {
    hapusLaporan(kartu);
  };

  aksi.appendChild(btnSelesai);
  aksi.appendChild(btnHapus);
  kartu.appendChild(aksi);

  // 5. Masukkan ke daftar
  document.getElementById("daftarLaporan").appendChild(kartu);

  // 6. Perbarui statistik dan kosongkan form
  totalLaporan++;
  jumlahMenunggu++;
  updateStatistik();
  resetForm();
}

function tandaiSelesai(kartu, status, tombol) {
  if (kartu.classList.contains("selesai")) {
    return; // cegah hitung ganda
  }
  kartu.classList.add("selesai");
  status.textContent = "Status: Selesai";
  tombol.disabled = true;

  jumlahMenunggu--;
  jumlahSelesai++;
  updateStatistik();
}

function hapusLaporan(kartu) {
  if (kartu.classList.contains("selesai")) {
    jumlahSelesai--;
  } else {
    jumlahMenunggu--;
  }
  totalLaporan--;
  kartu.remove();
  updateStatistik();
}