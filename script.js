// UNIVERSITAS MUHAMMADIYAH SUMATERA UTARA - SCRIPT.JS

// 1. DARK MODE + LOCALSTORAGE
const navbar = document.querySelector("#navbar");
const darkToggle = document.querySelector("#dark-toggle");
const menuLinks = document.querySelectorAll(".menu-link");

const modeTersimpan = localStorage.getItem("darkMode");
if (modeTersimpan === "aktif") {
    document.body.classList.add("dark-mode");
    darkToggle.textContent = "☀️ Light Mode";
}

darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const aktif = document.body.classList.contains("dark-mode");
    darkToggle.textContent = aktif ? "☀️ Light Mode" : "🌙 Dark Mode";
    localStorage.setItem("darkMode", aktif ? "aktif" : "nonaktif");
});

// 2. STICKY NAVBAR SCROLL
window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
        navbar.classList.add("navbar-scroll");
    } else {
        navbar.classList.remove("navbar-scroll");
    }
});

// 3. SMOOTH SCROLL DARI NAVBAR
menuLinks.forEach(link => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        const targetId = link.getAttribute("href");
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
            targetEl.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// 4. ANIMASI COUNTER ANGKA (Statistik)
const semuaAngka = document.querySelectorAll(".stat-angka");

const animasiCounter = (element, target) => {
    let angkaSaatIni = 0;
    const kenaikan = Math.ceil(target / 80);
    const timer = setInterval(() => {
        angkaSaatIni += kenaikan;
        if (angkaSaatIni >= target) {
            element.textContent = target.toLocaleString("id-ID");
            clearInterval(timer);
        } else {
            element.textContent = angkaSaatIni.toLocaleString("id-ID");
        }
    }, 20);
};

// Intersection Observer
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const element = entry.target;
            const target = parseInt(element.dataset.target);
            animasiCounter(element, target);
            observer.unobserve(element);
        }
    });
}, { threshold: 0.5 });

semuaAngka.forEach(angka => observer.observe(angka));