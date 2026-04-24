// Tentukan nama folder tempat gambar disimpan
const imageFolder = 'images/';

// Daftarkan nama file gambar yang ada di dalam folder 'images' Anda.
// Anda harus mengubah daftar ini sesuai dengan nama file asli Anda (misal: 'foto1.jpg', 'design.png').
const images = [
    '1.jpg',
    '2.jpg',
    '3.jpg',
    '4.jpg',
    '5.jpg',
    '6.jpg',
    '7.jpg',
    '8.jpg',
    '9.jpg',
    '10.jpg',
    '11.png',
    '12.png'
];

const grid = document.getElementById('grid');

function renderImages() {
    images.forEach((imgFile, index) => {
        // 1. Buat kontainer kartu
        const card = document.createElement('div');
        card.className = 'card';

        // 2. Buat elemen gambar
        const img = document.createElement('img');
        img.src = imageFolder + imgFile;
        img.alt = `GanzoPack Image ${index + 1}`;
        
        /* * CATATAN: Jika Anda ingin menguji tampilannya tapi belum memiliki gambar lokal, 
         * Anda bisa mematikan kode `img.src` di atas dan menyalakan kode di bawah ini 
         * untuk mengambil gambar acak dari internet dengan tinggi yang bervariasi:
         * * img.src = `https://picsum.photos/400/${Math.floor(Math.random() * 300) + 300}?random=${index}`;
         */

        // 3. Buat overlay dan tombol simpan (Efek Hover)
        const overlay = document.createElement('div');
        overlay.className = 'overlay';
        
        const saveBtn = document.createElement('button');
        saveBtn.className = 'save-btn';
        saveBtn.innerText = 'Simpan';
        
        // 4. Susun elemen ke dalam DOM
        overlay.appendChild(saveBtn);
        card.appendChild(img);
        card.appendChild(overlay);
        grid.appendChild(card);
    });
}

// Jalankan fungsi saat struktur HTML selesai dimuat
document.addEventListener('DOMContentLoaded', renderImages);