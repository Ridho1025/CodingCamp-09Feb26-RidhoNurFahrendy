// 1. Fungsi Ganti Nama (Welcoming Speech)
function replaceName() {
    let name = prompt("Halo! Siapakah nama Anda?", "");
    if (name) {
        document.getElementById("user-name").innerText = name;
    } else {
        document.getElementById("user-name").innerText = "Pengunjung";
    }
}

// Jalankan fungsi saat website dimuat
document.addEventListener("DOMContentLoaded", function() {
    replaceName();
});


// 2. Fungsi Validasi Form & Tampilkan Hasil
function validateForm() {
    // Mencegah form reload halaman (default behavior)
    event.preventDefault();

    // Ambil value dari input
    const nama = document.getElementById("nama").value;
    const tanggal = document.getElementById("tanggal").value;
    const pesan = document.getElementById("pesan").value;
    
    // Ambil value radio button
    let gender = "";
    if(document.getElementById("laki").checked) {
        gender = "Laki-Laki";
    } else if(document.getElementById("perempuan").checked) {
        gender = "Perempuan";
    }

    // Validasi sederhana (Cek jika kosong)
    if (nama == "" || tanggal == "" || gender == "" || pesan == "") {
        alert("Mohon lengkapi semua data!");
        return false;
    }

    // Tampilkan data ke dalam kotak result
    document.getElementById("result-nama").innerText = nama;
    document.getElementById("result-tanggal").innerText = tanggal;
    document.getElementById("result-gender").innerText = gender;
    document.getElementById("result-pesan").innerText = pesan;

    // Tampilkan waktu saat ini
    const now = new Date();
    document.getElementById("time-output").innerText = now.toString();
    
    return false; // Pastikan form tidak reload
}