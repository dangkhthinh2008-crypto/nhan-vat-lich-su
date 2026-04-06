document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Hiệu ứng đổi màu Navbar khi cuộn trang
    const navbar = document.getElementById("navbar");
    
    window.addEventListener("scroll", function() {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // 2. Hiệu ứng Smooth Scroll khi click vào menu
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            window.scrollTo({
                top: targetSection.offsetTop - 60, // Trừ đi chiều cao navbar
                behavior: 'smooth'
            });
        });
    });

    // 3. Hiệu ứng Fade-in và Slide-in khi cuộn tới phần tử (Intersection Observer API)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Kích hoạt khi phần tử hiện 15% trên màn hình
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                // Tắt theo dõi sau khi đã xuất hiện để tối ưu hiệu suất
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Kích hoạt theo dõi các phần tử có class fade-in và slide-in
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in');
    animatedElements.forEach(el => observer.observe(el));
});document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Navbar đổi màu khi cuộn
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", function() {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // 2. Smooth Scroll khi click menu
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            window.scrollTo({
                top: targetSection.offsetTop - 60,
                behavior: 'smooth'
            });
        });
    });

    // 3. Hiệu ứng Fade-in & Slide-in khi cuộn chuột tới
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in, .slide-in');
    animatedElements.forEach(el => observer.observe(el));

    // ==========================================
    // 4. CODE MỚI: Logic cho Slider lướt ảnh
    // ==========================================
    const sliderWrapper = document.querySelector('.slider-wrapper');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    
    let slideIndex = 0;
    const totalSlides = slides.length;
    let autoSlideInterval;

    function showSlide(index) {
        // Vòng lặp: nếu quá slide cuối thì quay lại 0, nếu lùi quá 0 thì tới slide cuối
        if (index >= totalSlides) slideIndex = 0;
        if (index < 0) slideIndex = totalSlides - 1;
        
        // Dịch chuyển khối wrapper để lướt ảnh
        sliderWrapper.style.transform = `translateX(-${slideIndex * 100}%)`;
    }

    // Sự kiện bấm nút
    nextBtn.addEventListener('click', () => {
        slideIndex++;
        showSlide(slideIndex);
        resetAutoSlide(); // Bấm tay thì reset đồng hồ tự động lướt
    });

    prevBtn.addEventListener('click', () => {
        slideIndex--;
        showSlide(slideIndex);
        resetAutoSlide();
    });

    // Tự động lướt ảnh sau mỗi 5 giây
    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            slideIndex++;
            showSlide(slideIndex);
        }, 5000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    // Khởi động chế độ tự lướt
    if(slides.length > 0) {
        startAutoSlide();
    }
});