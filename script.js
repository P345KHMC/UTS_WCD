const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const successMsg = document.getElementById('successMessage');

// 1. Cek isi Local Storage saat halaman pertama kali dibuka/di-refresh
window.addEventListener('load', () => {
    if(localStorage.getItem('savedName')) {
        nameInput.value = localStorage.getItem('savedName');
    }
    if(localStorage.getItem('savedEmail')) {
        emailInput.value = localStorage.getItem('savedEmail');
    }
    if(localStorage.getItem('savedMessage')) {
        messageInput.value = localStorage.getItem('savedMessage');
    }
});

// 2. Simpan data saat tombol Kirim ditekan
form.addEventListener('submit', (event) => {
    // Mencegah halaman refresh otomatis saat form dikirim
    event.preventDefault(); 
    
    // Menyimpan value dari inputan ke Local Storage
    localStorage.setItem('savedName', nameInput.value);
    localStorage.setItem('savedEmail', emailInput.value);
    localStorage.setItem('savedMessage', messageInput.value);

    // Menampilkan pesan sukses
    successMsg.style.display = 'block';
    
    // Pesan sukses hilang otomatis setelah 3 detik
    setTimeout(() => {
        successMsg.style.display = 'none';
    }, 3000);
});
