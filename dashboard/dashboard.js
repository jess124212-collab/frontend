function goBuku() {
    window.location.href = "../buku/buku.html";
}

function goPeminjaman() {
    window.location.href = "../peminjaman/peminjaman.html";
}

function logoutUser() {
    // Hapus session
    localStorage.clear();
    
    alert('Logout berhasil!');
    
    // Redirect ke login dengan replace (gak bisa back)
    window.location.replace("../login/index.html");
}
