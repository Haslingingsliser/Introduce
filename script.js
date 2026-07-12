document.addEventListener("DOMContentLoaded", function () {
    const navItems = document.querySelectorAll(".hoverboard-nav .nav-item");
    const sections = document.querySelectorAll("section");

    // 1. Efek Smooth Scroll untuk Navigasi Hoverboard
    navItems.forEach(item => {
        item.addEventListener("click", function (e) {
            e.preventDefault();
            const targetId = this.getAttribute("href").substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 40,
                    behavior: "smooth"
                });
            }
        });
    });

    // 2. Highlight Navigasi Aktif berdasarkan Posisi Scroll
    function updateActiveNav() {
        let currentScroll = window.scrollY;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute("id");

            if (currentScroll >= sectionTop && currentScroll < sectionTop + sectionHeight) {
                navItems.forEach(item => {
                    item.classList.remove("active");
                    if (item.getAttribute("href") === `#${sectionId}`) {
                        item.classList.add("active");
                    }
                });
            }
        });
    }

    // Jalankan fungsi saat layar digulir (scroll)
    window.addEventListener("scroll", updateActiveNav);

    // 3. Efek Interaktif: Hoverboard Magnificence Effect
    // Memberikan skala halus pada ikon di sebelah ikon yang sedang di-hover
    navItems.forEach((item, index) => {
        item.addEventListener("mouseenter", () => {
            if (index > 0) {
                navItems[index - 1].style.transform = "translateY(-2px) scale(1.05)";
            }
            if (index < navItems.length - 1) {
                navItems[index + 1].style.transform = "translateY(-2px) scale(1.05)";
            }
        });

        item.addEventListener("mouseleave", () => {
            if (index > 0) {
                navItems[index - 1].style.transform = "";
            }
            if (index < navItems.length - 1) {
                navItems[index + 1].style.transform = "";
            }
        });
    });
});