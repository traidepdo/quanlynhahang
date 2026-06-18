document.addEventListener('DOMContentLoaded', () => {
            
            // 1. HIỆU ỨNG NAVBAR ĐỔI MÀU KHI CUỘN CHUỘT
            const navbar = document.querySelector('.navbar');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });

            // 2. HIỆU ỨNG REVEAL ELEMENTS KHI CUỘN ĐẾN KHUNG NHÌN
            const observerOptions = {
                root: null,
                rootMargin: '0px',
                threshold: 0.15 // Kích hoạt khi 15% phần tử lọt vào màn hình
            };

            const scrollObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                        observer.unobserve(entry.target); // Chạy hiệu ứng 1 lần duy nhất
                    }
                });
            }, observerOptions);

            const revealElements = document.querySelectorAll('.reveal');
            revealElements.forEach(el => scrollObserver.observe(el));
        });