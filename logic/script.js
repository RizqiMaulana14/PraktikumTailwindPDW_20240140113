//katalog baca daftar json
async function loadKatalog() {
    const container = document.getElementById("daftarMobil");
    if (!container) return; 

    try {
        const response = await fetch('../data/daftarMobil.json');
        const data = await response.json();

        container.innerHTML = ""; 

        data.forEach(mobil => {
            container.innerHTML += `
                <div class="bg-gray-900 border border-gray-800 rounded-lg shadow-lg overflow-hidden transition hover:shadow-2xl">
                    <img src="${mobil.image}" alt="${mobil.nama}" class="h-48 w-full object-cover">
                    <div class="p-6">
                        <h3 class="font-bold text-xl mb-2">${mobil.nama}</h3>
                        <p class="text-gray-300 text-sm mb-4">${mobil.deskripsi}</p>
                        <p class="text-blue-400 font-bold mb-4">${mobil.harga}</p>
                        <a href="booking.html" class="block text-center bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
                            Pesan Sekarang
                        </a>
                    </div>
                </div>
            `;
        });
    } catch (error) {
        console.error("Gagal memuat data mobil:", error);
    }
}

// load halamannya
document.addEventListener('DOMContentLoaded', loadKatalog);

// buat DOM form nya
function kirimData() {
    var nama = document.getElementById("nama").value;
    var mobil = document.getElementById("pilihanMobil").value;
    var tanggal = document.getElementById("tanggal").value;

    if (!nama || !mobil || !tanggal) {
        alert("Mohon lengkapi semua data ya!");
        return;
    }

    alert(
        "Konfirmasi Pemesanan:" +
        "\n-------------------" +
        "\nNama Lengkap  : " + nama +
        "\nMobil Dipilih : " + mobil +
        "\nPertemuan      : " + tanggal
    );

    clearForm();
}

function clearForm() {
    document.getElementById("nama").value = "";
    document.getElementById("pilihanMobil").selectedIndex = 0; // Kembali ke pilihan pertama
    document.getElementById("tanggal").value = "";
}