document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.getElementById("namaUser").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch("http://localhost:8080/api/user", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const result = await response.json();

        if (!response.ok) {
            alert("Login gagal: " + (result.message || "Cek username/password"));
            return;
        }

        // Simpan data user ke localStorage (sebagai session)
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userData', JSON.stringify(result.user));

        alert("Login berhasil!");

        // Redirect ke halaman dashboard
        window.location.href = "../dashboard/dashboard.html";

    } catch (err) {
        console.error(err);
        alert("Terjadi kesalahan koneksi ke server.");
    }
});


