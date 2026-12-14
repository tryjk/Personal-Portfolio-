/* assets/js/main.js — Customized for Jainil Dipakkumar Khatri */

const translations = {
    "en": {
        "nav_intro": "Intro",
        "nav_about": "About",
        "nav_exp": "Experience",
        "nav_projects": "Projects",
        "nav_beyond": "Off-Clock",
        "nav_contact": "Contact",
        "about_title": "About Me",
        "about_text": "Hi, I am <b>Jainil</b>.<br><br>I professionally tell people to restart their machines—except I actually know why it broke in the first place. Armed with an M.Sc. in Cyber Security and too much black coffee, I spend my days babysitting Windows Servers, arguing with Sophos &amp; WatchGuard firewalls, automating patches so I don’t have to click the same button twice, and keeping overseas clients at 99.9% uptime. Off-duty, I’m either perfecting my cooking skill ratio in the kitchen, shouting at cricket umpires, or daily-driving Linux.",
        "exp_title": "Experience",
        "job1_title": "IT System / Security Administrator",
        "job1_desc": "• Administer Windows Server (2012–2019), ADDS, GPO, and Entra ID controls across 40+ integrated enterprise platforms.<br>• Harden perimeter networks with Sophos, WatchGuard Firebox, and pfSense UTM firewalls, Site-to-Site VPNs, and VLAN segmentation.<br>• Automate endpoint patching and health reporting via Tactical RMM &amp; Action1, alongside M365 governance, RingCentral/Aircall VoIP, and international L1/L2 SLA support.",
        "job2_title": "System Administrator Intern",
        "job2_desc": "• Acted as first point of contact for technical support, tracking tickets and delivering direct client assistance.<br>• Conducted weekly on-site client visits for hands-on troubleshooting and infrastructure documentation.<br>• Led IT Asset Management (ITAM), hardware provisioning, and escalated L2 troubleshooting with Senior Engineers.",
        "job3_title": "Cyber Security Research Intern",
        "job3_desc": "• Monitored system logs and detected malicious traffic patterns using Splunk SIEM and Snort IDS.<br>• Configured pfSense firewall rules to secure inbound and outbound LAN traffic across client environments.<br>• Authored analytical security visibility reports and collaborated on threat-hunting workflows.",
        "proj_title": "Projects &amp; Leadership",
        "beyond_title": "Beyond The Terminal",
        "footer_title": "Let's Connect",
        "footer_text": "Open to L2 Infrastructure / Security Team Lead roles and remote RMM, M365, and Firewall operations consulting.",
        "footer_copyright": "© 2026 Jainil Dipakkumar Khatri • welcometojk.work.gd"
    },
    "hi": {
        "nav_intro": "परिचय",
        "nav_about": "मेरे बारे में",
        "nav_exp": "अनुभव",
        "nav_projects": "प्रोजेक्ट्स",
        "nav_beyond": "व्यक्तित्व",
        "nav_contact": "संपर्क",
        "about_title": "मेरे बारे में",
        "about_text": "नमस्ते, मैं <b>जैनिल</b> हूँ।<br><br>मैं पेशेवर तौर पर लोगों से मशीन रीस्टार्ट करने को कहता हूँ—फ़र्क बस इतना है कि मुझे पता होता है कि वह खराब हुई ही क्यों थी। साइबर सिक्योरिटी में M.Sc. और ढेर सारी ब्लैक कॉफ़ी के साथ, मैं दिन भर Windows Servers संभालता हूँ, Sophos और WatchGuard फ़ायरवॉल से बहस करता हूँ, पैचिंग ऑटोमेट करता हूँ ताकि एक ही बटन बार-बार न दबाना पड़े, और विदेशी क्लाइंट्स के लिए 99.9% अपटाइम बनाए रखता हूँ। ऑफ-ड्यूटी मैं या तो किचन में अपनी कुकिंग स्किल्स निखारता हूँ, क्रिकेट अंपायरों पर चिल्लाता हूँ, या Linux चलाता हूँ।",
        "exp_title": "कार्य अनुभव",
        "job1_title": "IT System / Security Administrator",
        "job1_desc": "• 40+ एंटरप्राइज प्लेटफ़ॉर्म के लिए Windows Server, ADDS, GPO और Entra ID का प्रबंधन।<br>• Sophos, WatchGuard Firebox और pfSense फ़ायरवॉल, VPN और VLAN नेटवर्क सुरक्षा।<br>• Tactical RMM और Action1 के साथ पैच ऑटोमेशन और अंतर्राष्ट्रीय L1/L2 तकनीकी सहायता।",
        "job2_title": "System Administrator Intern",
        "job2_desc": "• क्लाइंट तकनीकी सहायता, टिकट ट्रैकिंग और ऑन-साइट इंफ्रास्ट्रक्चर ट्रबलशूटिंग।<br>• IT Asset Management (ITAM), हार्डवेयर प्रोविज़निंग और L2 एस्केलेशन समाधान।",
        "job3_title": "Cyber Security Research Intern",
        "job3_desc": "• Splunk SIEM और Snort IDS के माध्यम से लॉग मॉनिटरिंग और थ्रेट डिटेक्शन।<br>• क्लाइंट LAN ट्रैफ़िक को सुरक्षित करने के लिए pfSense फ़ायरवॉल नियम कॉन्फ़िगरेशन।",
        "proj_title": "प्रोजेक्ट्स और नेतृत्व",
        "beyond_title": "टर्मिनल से परे (कुकिंग और क्रिकेट)",
        "footer_title": "संपर्क करें",
        "footer_text": "L2 Infrastructure / Security Team Lead भूमिकाओं और रिमोट RMM, M365 व फ़ायरवॉल कंसल्टिंग के लिए उपलब्ध।",
        "footer_copyright": "© 2026 जैनिल दीपककुमार खत्री • welcometojk.work.gd"
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const langToggleBtn = document.getElementById('lang-toggle');
    const themeToggleBtn = document.getElementById('theme-toggle');
    const langText = langToggleBtn ? langToggleBtn.querySelector('.lang-text') : null;
    const backToTopBtn = document.getElementById('back-to-top');

    // Initialize Particles.js if loaded
    if (window.particlesJS) {
        particlesJS('particles-js', {
            particles: {
                number: { value: 45, density: { enable: true, value_area: 900 } },
                color: { value: '#38bdf8' },
                shape: { type: 'circle' },
                opacity: { value: 0.25, random: true },
                size: { value: 3, random: true },
                line_linked: { enable: true, distance: 150, color: '#38bdf8', opacity: 0.15, width: 1 },
                move: { enable: true, speed: 1.4, direction: 'none', out_mode: 'out' }
            },
            interactivity: {
                detect_on: 'canvas',
                events: { onhover: { enable: true, mode: 'grab' }, resize: true },
                modes: { grab: { distance: 140, line_linked: { opacity: 0.35 } } }
            },
            retina_detect: true
        });
    }

    let currentLang = localStorage.getItem('site-lang') || 'en';
    applyLanguage(currentLang);

    let currentTheme = localStorage.getItem('site-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            currentLang = currentLang === 'en' ? 'hi' : 'en';
            applyLanguage(currentLang);
            localStorage.setItem('site-lang', currentLang);
        });
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', currentTheme);
            updateThemeIcon(currentTheme);
            localStorage.setItem('site-theme', currentTheme);
        });
    }

    window.addEventListener('scroll', () => {
        if (!backToTopBtn) return;
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    function applyLanguage(lang) {
        if (langText) langText.textContent = lang === 'en' ? 'EN' : 'हि';
        const elements = document.querySelectorAll('[data-lang]');
        elements.forEach(el => {
            const key = el.getAttribute('data-lang');
            if (translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });
    }

    function updateThemeIcon(theme) {
        if (!themeToggleBtn) return;
        const icon = themeToggleBtn.querySelector('i');
        if (icon) icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }

    // 3D Avatar Sway + Interactive Spotlight
    const heroSection = document.querySelector('.hero-section');
    const spotlightMask = document.querySelector('.spotlight-mask');
    

    if (heroSection && spotlightMask) {

        heroSection.addEventListener('mousemove', (e) => {
            const rect = heroSection.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            spotlightMask.style.setProperty('--x', `${x}px`);
            spotlightMask.style.setProperty('--y', `${y}px`);
        });

        heroSection.addEventListener('mouseenter', () => {
            heroSection.classList.add('is-active');
        });

        heroSection.addEventListener('mouseleave', () => {
            heroSection.classList.remove('is-active');
            spotlightMask.style.setProperty('--x', '50%');
            spotlightMask.style.setProperty('--y', '50%');
        });
    }

    const sloganObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const typingText = document.querySelector('.typing-text');
            if (!typingText) return;
            if (entry.isIntersecting) {
                setTimeout(() => typingText.classList.add('animate-type'), 100);
            } else {
                typingText.classList.remove('animate-type');
            }
        });
    }, { threshold: 0.1 });

    if (heroSection) {
        sloganObserver.observe(heroSection);
    }
});

/* === Upgrade: reveal, tilt, glow, progress, counters, scrollspy === */
document.addEventListener('DOMContentLoaded', () => {
    const $$ = s => [...document.querySelectorAll(s)];
    const root = document.documentElement;

    // Reveal on scroll (staggered inside card grids)
    $$('.section-title, .about-content, .card, .stat, .contact-links a').forEach(el => el.classList.add('reveal'));
    $$('.cards-grid, .stats-grid, .contact-links').forEach(g => [...g.children].forEach((c, i) => c.style.setProperty('--d', i * 0.12 + 's')));
    const io = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in'); io.unobserve(e.target);
        e.target.querySelectorAll('[data-count]').forEach(countUp);
        if (e.target.dataset.count) countUp(e.target);
    }), { threshold: 0.15 });
    $$('.reveal').forEach(el => io.observe(el));

    function countUp(el) {
        if (el.dataset.done) return; el.dataset.done = 1;
        const end = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, suf = el.dataset.suffix || '', t0 = performance.now();
        (function tick(t) {
            const p = Math.min((t - t0) / 1400, 1), v = end * (1 - Math.pow(1 - p, 3));
            el.textContent = v.toFixed(dec) + suf;
            if (p < 1) requestAnimationFrame(tick);
        })(t0);
    }

    // Card tilt + cursor-follow glow
    $$('.card').forEach(c => {
        c.addEventListener('mousemove', e => {
            const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
            c.style.setProperty('--mx', x + 'px'); c.style.setProperty('--my', y + 'px');
            c.style.setProperty('--ry', ((x / r.width - 0.5) * 8).toFixed(2) + 'deg');
            c.style.setProperty('--rx', ((0.5 - y / r.height) * 8).toFixed(2) + 'deg');
        });
        c.addEventListener('mouseleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
    });

    // Page-wide cursor glow
    window.addEventListener('mousemove', e => { root.style.setProperty('--cx', e.clientX + 'px'); root.style.setProperty('--cy', e.clientY + 'px'); });

    // Scroll progress + scrollspy
    const links = $$('.nav-links a'), secs = links.map(a => document.querySelector(a.getAttribute('href')));
    const onScroll = () => {
        root.style.setProperty('--p', (scrollY / Math.max(1, root.scrollHeight - innerHeight)).toFixed(4));
        let cur = 0; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.4) cur = i; });
        links.forEach((a, i) => a.classList.toggle('active', i === cur));
    };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
});

/* Avatar: eyes + head follow the cursor */
document.addEventListener('DOMContentLoaded', () => {
    const av = document.getElementById('avatar');
    if (!av) return;
    addEventListener('mousemove', e => {
        const r = av.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / innerWidth, dy = (e.clientY - (r.top + r.height * 0.4)) / innerHeight;
        av.style.setProperty('--ex', Math.max(-1, Math.min(1, dx * 2.5)).toFixed(3));
        av.style.setProperty('--ey', Math.max(-1, Math.min(1, dy * 2.5)).toFixed(3));
    }, { passive: true });
});
