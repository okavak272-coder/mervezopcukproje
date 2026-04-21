// DOM yüklendiğinde çalışacak kodlar

// 0. Sayfa Açılış Animasyonunu (Preloader) Yönetme
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    const elegantLoader = document.querySelector('.elegant-loader');
    const preloaderOverlay = document.querySelector('.preloader-overlay');
    
    // 1. Yazıları gizle
    setTimeout(() => {
        if(elegantLoader) elegantLoader.classList.add('text-hide');
    }, 2500);

    // 2. Patlayan Daire (Blob) Büyüsün
    setTimeout(() => {
        if(preloaderOverlay) preloaderOverlay.classList.add('expand');
    }, 2800);

    // 3. Preloader Tümüyle Yukarı Kayıp Sahneyi Açsın
    setTimeout(() => {
        if(preloader) preloader.classList.add('slide-up');
    }, 3600);
});

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Header (Navigasyon Menüsü) Scroll Efekti (Glassmorphism)
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Intersection Observer ile Aşağıya Kaydırırken Elemanların Belirmesi (Fade-in)
    const faders = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.15, // Elemanın %15'i görününce animasyonu tetikle
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target); // Bir kere görününce takibi bırak
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // 3. Menü Linklerine Tıklandığında Yumuşak Geçiş
    const links = document.querySelectorAll('.nav-links a');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if(targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Kartlara Tıklayınca Modal (Açılır Pencere) Açma Mantığı
    const cards = document.querySelectorAll('.card');
    const modal = document.getElementById('projectModal');
    const modalBody = document.querySelector('.modal-body');
    const closeBtn = document.querySelector('.close-btn');

    cards.forEach(card => {
        card.style.cursor = 'pointer'; // Kartın tıklanabilir olduğunu göster
        
        card.addEventListener('click', () => {
            // Kartın içindeki resim, başlık, rozet(badge) ve detayları alalım
            const imgSrc = card.querySelector('img').src;
            const badgeText = card.querySelector('.badge').textContent;
            const title = card.querySelector('h3').textContent;
            
            // "card-details" kısmındaki detaylı yazıyı çek
            const detailsHtml = card.querySelector('.card-details').innerHTML;
            
            // Modal içini bu bilgilerle doldur
            modalBody.innerHTML = `
                <div class="modal-image-container">
                    <img src="${imgSrc}" alt="${title}">
                    <span class="modal-badge">${badgeText}</span>
                </div>
                <h2>${title}</h2>
                <div class="modal-text">
                    ${detailsHtml}
                </div>
            `;
            
            // Modalı göster
            modal.style.display = 'flex';
            
            // Sayfanın arkasının kaymasını engelle (isteğe bağlı)
            document.body.style.overflow = 'hidden';
        });
    });

    // Çarpı butonuna basınca modalı kapat
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Kaydırmayı geri aç
    });

    // Pencerenin dışına (siyah alana) tıklayınca modalı kapat
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // 5. Yukarı Çık Butonu İşlevselliği
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 6. Blog (Makale) Kartlarına Modal Ekleme Mantığı
    const blogCards = document.querySelectorAll('.blog-card');
    
    blogCards.forEach(blog => {
        blog.addEventListener('click', (e) => {
            e.preventDefault(); // Sayfayı yukarı scroll etmeyi (boş linke basmayı) durdur
            
            const title = blog.querySelector('h3').textContent;
            const date = blog.querySelector('.blog-date').textContent;
            const detailsHtml = blog.querySelector('.blog-details').innerHTML;
            
            // Modal içini, bu sefer bir resim yerine yazıları öne çıkaracak bir Makale formatında doldur
            modalBody.innerHTML = `
                <h2 style="margin-top: 10px; font-size: 2rem;">${title}</h2>
                <div style="padding: 0 25px 5px;">
                    <span style="display: inline-block; padding: 5px 12px; background: var(--secondary-color); color: #fff; border-radius: 20px; font-size: 0.85rem; font-weight: bold;">Yayın Tarihi: ${date}</span>
                </div>
                <div class="modal-text" style="margin-top: 15px;">
                    ${detailsHtml}
                </div>
            `;
            
            // Modalı göster ve arkadaki sayfanın kaymasını kitle
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });

    // --- YENİ EKLENEN 6 ÖZELLİK ---

    // 1. Dark Mode Mantığı
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;
    let moonIcon = null;
    if (darkModeToggle) {
        moonIcon = darkModeToggle.querySelector('i');
        
        if (localStorage.getItem('darkMode') === 'enabled') {
            body.classList.add('dark-mode');
            if(moonIcon) moonIcon.classList.replace('bx-moon', 'bx-sun');
        }

        darkModeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('darkMode', 'enabled');
                if(moonIcon) moonIcon.classList.replace('bx-moon', 'bx-sun');
            } else {
                localStorage.setItem('darkMode', null);
                if(moonIcon) moonIcon.classList.replace('bx-sun', 'bx-moon');
            }
        });
    }

    // 2. Custom Cursor Takibi
    const cursor = document.querySelector('.cursor');
    if (cursor && window.innerWidth >= 900) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        const hoverElements = document.querySelectorAll('a, button, input, textarea, .card');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('cursor-grow'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-grow'));
        });
    }

    // 3. Ripple (Su Dalgalanma) Efekti
    const rippleButtons = document.querySelectorAll('.ripple');
    rippleButtons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            let x = e.clientX - e.target.getBoundingClientRect().left;
            let y = e.clientY - e.target.getBoundingClientRect().top;
            
            let ripples = document.createElement('span');
            ripples.className = 'ripple-span';
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';
            this.appendChild(ripples);
            
            setTimeout(() => {
                ripples.remove();
            }, 600);
        });
    });


    // 5. Sayaç Animasyonları
    const counters = document.querySelectorAll('.counter');
    let hasCounted = false;

    if (counters.length > 0) {
        const counterObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !hasCounted) {
                hasCounted = true;
                counters.forEach(counter => {
                    const updateCount = () => {
                        const target = +counter.getAttribute('data-target');
                        const count = +counter.innerText;
                        const inc = target / 50; 
                        
                        if (count < target) {
                            counter.innerText = Math.ceil(count + inc);
                            setTimeout(updateCount, 40);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    updateCount();
                });
            }
        }, { threshold: 0.5 });
        
        const statsContainer = document.getElementById('stats');
        if (statsContainer) {
            counterObserver.observe(statsContainer);
        }
    }

    // 6. Basit Parallax (Arka plan küreleri için)
    const orbs = document.querySelectorAll('.orb');
    if (orbs.length > 0) {
        window.addEventListener('scroll', () => {
            let scrollValue = window.scrollY;
            orbs.forEach((orb, index) => {
                let speed = (index + 1) * 0.15;
                // Mevcut css animasyonunu ezmemek için translate3d kullanıyoruz
                orb.style.transform = `translate3d(0, ${scrollValue * speed}px, 0)`;
            });
        });
    }

    // 7. Okuma İlerleme Çubuğu
    const progressBar = document.getElementById('progressBar');
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const totalHeight = document.body.scrollHeight - window.innerHeight;
            const progress = (window.scrollY / totalHeight) * 100;
            progressBar.style.width = progress + '%';
        });
    }

    // =========================================
    // AŞAMA 2: İLERİ SEVİYE OZELLİKLER
    // =========================================


    // 8. Sayfa Geçişi Overlay (Blob Wipe Transition) Yönetimi
    const transitionOverlay = document.querySelector('.page-transition-overlay');
    const allLinks = document.querySelectorAll('a');

    allLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetHref = link.getAttribute('href');
            
            // Eğer link bir hash ise (#about gibi), js fonksiyonu ise, yeni sekme ise veya overlay yoksa standart işleyiş
            if (!targetHref || targetHref.startsWith('#') || targetHref.startsWith('javascript') || link.getAttribute('target') === '_blank' || !transitionOverlay) {
                return;
            }

            e.preventDefault();
            
            // Animasyonu tetikle
            transitionOverlay.classList.add('active');
            
            // Animasyon bitiminde (600ms) sayfaya git
            setTimeout(() => {
                window.location.href = targetHref;
            }, 550);
        });
    });

    // Geri tuşuyla dönüldüğünde (bfcache) overlay takılı kalmasın diye temizleme
    window.addEventListener('pageshow', (e) => {
        if(transitionOverlay && transitionOverlay.classList.contains('active')) {
            transitionOverlay.classList.remove('active');
        }
    });

});
