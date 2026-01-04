const certificatesHTML = this.certificates.map(cert => {
    const previewHTML = cert.downloadUrl
        ? `<img src="${cert.downloadUrl}" alt="${cert.name}" loading="lazy">`
        : `<div style="display:flex;align-items:center;justify-content:center;height:100%;flex-direction:column;">
             <span style="font-size:1.5rem;color:var(--accent);margin-bottom:10px;">DOCUMENT</span>
             <span style="font-size:0.8rem;color:var(--text);">PDF FILE</span>
           </div>`;

    return `<div class="certificate-card" onclick="window.open('${cert.url}', '_blank')">
                <div class="cert-preview">
                    ${previewHTML}
                </div>
                <span class="org-tag">${cert.org.toUpperCase()}</span>
                <h4>${cert.name}</h4>
                <span class="cert-type">${cert.type.toUpperCase()}</span>
            </div>`;
}).join('');

this.slider.innerHTML = certificatesHTML + certificatesHTML;
this.updateAnimation();
}

updateAnimation() {
    this.slider.style.animation = `slideRTL ${this.speed}s linear infinite`;
    this.slider.style.animationPlayState = this.isPaused ? 'paused' : 'running';
}
}

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
let scrollPosition = 0;
hamburger.addEventListener('click', () => {
    const isMenuOpening = !navLinks.classList.contains('active');

    if (isMenuOpening) {
        // وقتی منو رو باز می‌کنه
        scrollPosition = window.pageYOffset; // موقعیت فعلی رو ذخیره کن
        document.body.classList.add('menu-open'); // کلاس اضافه کن
    } else {
        // وقتی منو رو می‌بنده
        document.body.classList.remove('menu-open'); // کلاس رو حذف کن
        window.scrollTo(0, scrollPosition); // برگرد به موقعیت قبلی
    }

    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// وقتی روی لینک منو کلیک می‌کنه
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.body.classList.remove('menu-open');
        window.scrollTo(0, scrollPosition); // برگرد به موقعیت قبلی
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

document.addEventListener('DOMContentLoaded', () => {
    console.log("✅ DOM ready, starting CertificateSlider...");
    new CertificateSlider();
});