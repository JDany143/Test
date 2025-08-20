document.addEventListener('DOMContentLoaded', () => {

    // Menambahkan tombol scroll-to-top
    const scrollUpBtn = document.createElement('button');
    scrollUpBtn.innerHTML = '&#9650;'; // Panah ke atas
    scrollUpBtn.classList.add('scroll-up-btn');
    document.body.appendChild(scrollUpBtn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollUpBtn.style.display = 'block';
        } else {
            scrollUpBtn.style.display = 'none';
        }
    });

    scrollUpBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Smooth scrolling untuk navigasi
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Menangani pengiriman formulir kontak
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            // Di sini kamu bisa menambahkan kode untuk mengirim data formulir ke server
            // Untuk saat ini, kita hanya akan menampilkan alert
            alert('Terima kasih! Pesan Anda telah kami terima.');
            contactForm.reset();
        });
    }

});
