document.addEventListener('DOMContentLoaded', () => {
    // 1. Ambil elemen DOM
    const carList = document.getElementById('car-list');
    const motorcycleList = document.getElementById('motorcycle-list');
    const modal = document.getElementById('detail-modal');
    const closeButton = document.querySelector('.close-button');
    const modalTitle = document.getElementById('modal-title');
    const modalImage = document.getElementById('modal-image');
    const modalDetails = document.getElementById('modal-details');

    // 2. Fungsi untuk mengambil dan memproses data
    async function fetchVehicles() {
        try {
            // Asumsikan data/vehicles.json ada di root folder
            const response = await fetch('data/vehicles.json'); 
            const vehicles = await response.json();
            
            // Render kendaraan ke grid yang sesuai
            renderVehicles(vehicles);
        } catch (error) {
            console.error('Gagal memuat data kendaraan:', error);
            carList.innerHTML = '<p>Gagal memuat daftar mobil.</p>';
            motorcycleList.innerHTML = '<p>Gagal memuat daftar motor.</p>';
        }
    }

    // 3. Fungsi untuk merender kartu kendaraan
    function renderVehicles(vehicles) {
        vehicles.forEach(vehicle => {
            // Buat elemen kartu
            const card = document.createElement('div');
            card.className = 'vehicle-card';
            card.dataset.id = vehicle.id; // Simpan ID untuk fungsi klik

            // Konten kartu (menggunakan data dari JSON)
            card.innerHTML = `
                <img src="${vehicle.image}" alt="${vehicle.name}">
                <div class="vehicle-info">
                    <h3>${vehicle.name}</h3>
                    <p>Mulai dari: <strong>${vehicle.price}</strong></p>
                </div>
            `;
            
            // Tambahkan event listener untuk menampilkan modal
            card.addEventListener('click', () => showVehicleDetails(vehicle));

            // Masukkan ke container yang sesuai
            if (vehicle.type === 'car') {
                carList.appendChild(card);
            } else if (vehicle.type === 'motorcycle') {
                motorcycleList.appendChild(card);
            }
        });
    }

    // 4. Fungsi untuk menampilkan detail kendaraan di Modal
    function showVehicleDetails(vehicle) {
        modalTitle.textContent = vehicle.name;
        modalImage.src = vehicle.image;
        
        // Buat daftar detail
        let detailsHtml = '';
        for (const key in vehicle.details) {
            detailsHtml += `<p><strong>${key}:</strong> ${vehicle.details[key]}</p>`;
        }
        
        // Tambahkan harga
        detailsHtml += `<hr><p><strong>Harga Jual:</strong> <span style="color: var(--color-accent); font-size: 1.2em;">${vehicle.price}</span></p>`;

        modalDetails.innerHTML = detailsHtml;
        modal.style.display = 'block'; // Tampilkan modal
    }

    // 5. Event Listeners untuk Modal
    // Tutup Modal saat tombol X diklik
    closeButton.onclick = function() {
        modal.style.display = 'none';
    }

    // Tutup Modal saat mengklik di luar area modal
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    }

    // 6. Mulai proses pemuatan data
    fetchVehicles();
});