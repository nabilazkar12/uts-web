document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.getElementById('navbar');
    const toTopBtn = document.getElementById('toTopBtn');

    // 1. Ubah background navbar saat di-scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Tampilkan/Sembunyikan tombol "Kembali ke Atas"
    window.addEventListener('scroll', () => {
        if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
            toTopBtn.style.display = "block";
        } else {
            toTopBtn.style.display = "none";
        }
    });

    // 3. Fungsi klik untuk tombol "Kembali ke Atas"
    toTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 4. Fungsionalitas Carousel (BARU DITAMBAHKAN)
    const carouselInner = document.querySelector('.carousel-inner');
    if (carouselInner) {
        const items = document.querySelectorAll('.carousel-item');
        const totalItems = items.length;
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        let currentIndex = 0;
        let slideInterval; // Variabel untuk menyimpan interval

        // Fungsi untuk menggeser carousel
        function updateCarousel() {
            const offset = -currentIndex * 100;
            carouselInner.style.transform = `translateX(${offset}%)`;
        }

        // Fungsi untuk slide berikutnya
        function showNextSlide() {
            currentIndex = (currentIndex + 1) % totalItems;
            updateCarousel();
        }

        // Fungsi untuk slide sebelumnya
        function showPrevSlide() {
            currentIndex = (currentIndex - 1 + totalItems) % totalItems;
            updateCarousel();
        }

        // Fungsi untuk memulai dan mereset timer otomatis
        function startSlideTimer() {
            clearInterval(slideInterval);
            slideInterval = setInterval(showNextSlide, 5000); // Ganti slide setiap 5 detik
        }

        // Tambahkan event listener untuk tombol next
        nextBtn.addEventListener('click', () => {
            showNextSlide();
            startSlideTimer(); // Reset timer setiap kali tombol diklik
        });

        // Tambahkan event listener untuk tombol prev
        prevBtn.addEventListener('click', () => {
            showPrevSlide();
            startSlideTimer(); // Reset timer setiap kali tombol diklik
        });

        // Mulai timer otomatis saat halaman dimuat
        startSlideTimer();
    }

    // 5. Fungsionalitas Menu Hamburger
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('#navbar nav');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

});