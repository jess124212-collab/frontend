    const API_URL = "http://localhost:8080/api/buku";

    const messageList = document.getElementById("messageList");
    const messageForm = document.getElementById("messageForm");

    //ambil semua pesan saat halaman dimuat
    async function loadMessages() {
        messageList.innerHTML = "<li> Memuat pesan... </li>";
        try {
            const res = await fetch(API_URL);
            const messages = await res.json();
            messageList.innerHTML = "";

            messages.forEach(msg => {
                const li = document.createElement("li");
                li.innerHTML = `<strong>${msg.nama_buku}:</strong> ${msg.penerbit}
                <button onclick="editMessage(${msg.id}, '${msg.nama_buku}', '${msg.penerbit}')">Edit</button>
                <button onclick="deleteMessage(${msg.id})">Hapus</button>`;
                messageList.appendChild(li);
            });
        } catch (error) {
            messageList.innerHTML = "<li> Gagal memuat pesan </li>";
        }
    }

    //kirim pesan baru
    messageForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const nama_buku = document.getElementById("nama_buku").value.trim();
        const penerbit = document.getElementById("penerbit").value.trim();

        if (!nama_buku || !penerbit) {
            alert("Nama buku dan penerbit tidak boleh kosong");
            return;
        }
        const newMessage = { nama_buku, penerbit };
        try {
            const res = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newMessage)
            });

            console.log("Status:", res.status);

            if (res.ok) {
                alert("Pesan berhasil dikirim");
                messageForm.reset();
                loadMessages();
            } else {
                alert("Gagal mengirim pesan (status: " + res.status + ")");
            }

        } catch (error) {
            console.error("Error:", error);
            alert("Gagal Koneksi ke API Backend");
        }       
    });

    // function update
    async function editMessage(id, oldNama_buku, oldPenerbit) {
        const nama_buku = prompt("Edit Nama buku :", oldNama_buku);
        if (nama_buku === null) return; //batal

        const penerbit = prompt("Edit Penerbit :", oldPenerbit);
        if (penerbit === null) return; //batal

        const updateData = {nama_buku, penerbit};
        try {
            const res = await fetch(`${API_URL}/${id}`,{
                method: "PUT",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(updateData)
            });
            if (res.ok) {
                alert("Pesan berhasil diperbarui");
                loadMessages();
            } else {
                alert("Gagal memperbarui pesan (status: " + res.status + ")");
            }
        } catch (error) {
            alert("Gagal Koneksi ke API Backend");
        }
    }

    // function delete
    async function deleteMessage(id) {
        if (!confirm("Apakah Anda yakin ingin menghapus pesan ini?")) 
            return;
        try {
            const res = await fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            });

            if (res.ok) {
                alert("Pesan berhasil dihapus");
                loadMessages();
            } else {
                alert("Gagal menghapus pesan (status: " + res.status + ")");
            }
        } catch (error) {
            alert("Gagal Koneksi ke API Backend");
        }
    }

    //jalankan fungsi saat halaman dimuat
    loadMessages();