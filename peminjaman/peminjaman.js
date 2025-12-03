const API_URL = 'http://localhost:8080/api';

// Array untuk menyimpan buku yang dipilih
let bukuDipilih = [];
let allBuku = [];

// Load data saat halaman dibuka
document.addEventListener('DOMContentLoaded', function() {
    loadUsers();
    loadBuku();
    loadPeminjaman();
    setTodayDate();
});

// Set tanggal hari ini sebagai default
function setTodayDate() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('tanggalPinjam').value = today;
}

// Load daftar user
async function loadUsers() {
    try {
        const response = await fetch(`${API_URL}/user`);
        const users = await response.json();
        
        const selectUser = document.getElementById('selectUser');
        selectUser.innerHTML = '<option value="">-- Pilih User --</option>';
        
        users.forEach(user => {
            const option = document.createElement('option');
            option.value = user.id_user;
            option.textContent = user.username;
            selectUser.appendChild(option);
        });
    } catch (error) {
        console.error('Error loading users:', error);
        showAlert('Gagal memuat data user', 'error');
    }
}

// Load daftar buku
async function loadBuku() {
    try {
        const response = await fetch(`${API_URL}/buku`);
        allBuku = await response.json();
        
        updateSelectBuku();
    } catch (error) {
        console.error('Error loading buku:', error);
        showAlert('Gagal memuat data buku', 'error');
    }
}

// Update dropdown buku (exclude yang sudah dipilih)
function updateSelectBuku() {
    const selectBuku = document.getElementById('selectBuku');
    selectBuku.innerHTML = '<option value="">-- Pilih Buku --</option>';
    
    allBuku.forEach(buku => {
        // Jangan tampilkan buku yang sudah dipilih
        if (!bukuDipilih.find(b => b.id == buku.id)) {
            const option = document.createElement('option');
            option.value = buku.id;
            option.textContent = `${buku.nama_buku} - ${buku.penerbit}`;
            selectBuku.appendChild(option);
        }
    });
}

// Tambah buku ke list
function tambahBuku() {
    const selectBuku = document.getElementById('selectBuku');
    const selectedId = selectBuku.value;
    
    if (!selectedId) {
        showAlert('Pilih buku terlebih dahulu', 'error');
        return;
    }
    
    const buku = allBuku.find(b => b.id == selectedId);
    
    if (buku) {
        bukuDipilih.push(buku);
        updateListBukuDipilih();
        updateSelectBuku();
        selectBuku.value = '';
    }
}

// Update tampilan list buku yang dipilih
function updateListBukuDipilih() {
    const container = document.getElementById('listBukuDipilih');
    
    if (bukuDipilih.length === 0) {
        container.innerHTML = '<p class="empty-list">Belum ada buku dipilih</p>';
        return;
    }
    
    container.innerHTML = '';
    bukuDipilih.forEach((buku, index) => {
        const div = document.createElement('div');
        div.className = 'buku-item';
        div.innerHTML = `
            <span>${buku.nama_buku} - ${buku.penerbit}</span>
            <button type="button" class="btn-remove" onclick="hapusBuku(${index})">Hapus</button>
        `;
        container.appendChild(div);
    });
}

// Hapus buku dari list
function hapusBuku(index) {
    bukuDipilih.splice(index, 1);
    updateListBukuDipilih();
    updateSelectBuku();
}

// Load daftar peminjaman
async function loadPeminjaman() {
    try {
        const response = await fetch(`${API_URL}/peminjaman`);
        const peminjamanList = await response.json();
        
        const container = document.getElementById('listPeminjaman');
        
        if (peminjamanList.length === 0) {
            container.innerHTML = '<p class="empty">Belum ada data peminjaman</p>';
            return;
        }
        
        container.innerHTML = '';
        peminjamanList.forEach(item => {
            const card = createPeminjamanCard(item);
            container.appendChild(card);
        });
    } catch (error) {
        console.error('Error loading peminjaman:', error);
        document.getElementById('listPeminjaman').innerHTML = 
            '<p class="empty">Gagal memuat data peminjaman</p>';
    }
}

// Buat card peminjaman
function createPeminjamanCard(item) {
    const div = document.createElement('div');
    div.className = 'peminjaman-item';
    
    const tanggal = new Date(item.tanggal_pinjam).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
    
    div.innerHTML = `
        <div class="peminjaman-info">
            <h3>${item.nama_buku}</h3>
            <p><strong>Penerbit:</strong> ${item.penerbit}</p>
            <p class="username"><strong>Peminjam:</strong> ${item.username}</p>
            <p class="date"><strong>Tanggal Pinjam:</strong> ${tanggal}</p>
            <p><strong>Jumlah Buku:</strong> ${item.jumlah_buku} buku</p>
        </div>
    `;
    
    return div;
}

// Handle form submit
document.getElementById('formPeminjaman').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Validasi: harus ada minimal 1 buku
    if (bukuDipilih.length === 0) {
        showAlert('Tambahkan minimal 1 buku untuk dipinjam', 'error');
        return;
    }
    
    // Ambil ID buku yang dipilih
    const idBukuArray = bukuDipilih.map(buku => buku.id);
    
    const data = {
        id_user: document.getElementById('selectUser').value,
        id_buku: idBukuArray, // Kirim array ID buku
        tanggal_pinjam: document.getElementById('tanggalPinjam').value
    };
    
    try {
        const response = await fetch(`${API_URL}/peminjaman`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (response.ok) {
            showAlert(`Peminjaman berhasil disimpan! (${bukuDipilih.length} buku)`, 'success');
            document.getElementById('formPeminjaman').reset();
            bukuDipilih = [];
            updateListBukuDipilih();
            updateSelectBuku();
            setTodayDate();
            loadPeminjaman();
        } else {
            showAlert(result.messages?.error || 'Gagal menyimpan peminjaman', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('Terjadi kesalahan saat menyimpan data', 'error');
    }
});

// Show alert message
function showAlert(message, type) {
    const existingAlert = document.querySelector('.alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    
    const container = document.querySelector('.container');
    container.insertBefore(alert, container.firstChild);
    
    setTimeout(() => {
        alert.remove();
    }, 3000);
}
