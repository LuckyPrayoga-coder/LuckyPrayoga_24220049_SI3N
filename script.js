function resetBg() {
  document.getElementById("statistik-area").style.backgroundColor = "";
  document.getElementById("progress-area").style.backgroundColor = "";
  document.getElementById("activity-area").style.backgroundColor = "";
  document.getElementById("lampiran-area").style.backgroundColor = "";
}

function home() {
  document.getElementById("nama").innerText = "Nama Mahasiswa";
  document.getElementById("kelas").innerText = "SI-3X";
  resetBg();
}

function mahasiswa() {
  document.getElementById("nama").innerText = "Lucky Prayoga";
  resetBg();
}

function kelas() {
  document.getElementById("kelas").innerText = "SI-3N";
  resetBg();
}

function statistik() {
  resetBg();
  document.getElementById("statistik-area").style.backgroundColor = "rgba(86, 170, 248, 1)";
}

function aktivitas() {
  resetBg();
  document.getElementById("progress-area").style.backgroundColor = "rgba(86, 170, 248, 1)";
  document.getElementById("activity-area").style.backgroundColor = "rgba(86, 170, 248, 1)";
}

function dokumen() {
  resetBg();
  document.getElementById("lampiran-area").style.backgroundColor = "rgba(86, 170, 248, 1)";
}
