/**
 * NCS High-Performance Data Forwarding & UI Controller
 */

// Live Verification Endpoint Connected to Your Personal Dashboard
const FORMSPREE_API_URL = "https://formspree.io/f/mojbwrqw"; 

document.addEventListener('DOMContentLoaded', () => {
    initLayoutNav();
    initViewportAnimations();
    initDigitalNumbersCounter();
    initGridArchiveFilters();
    initSystemFormsSecurity();
});

function initLayoutNav() {
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    menuBtn?.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
    document.getElementById('year').textContent = new Date().getFullYear();

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            const hashTarget = this.getAttribute('href');
            if (hashTarget.length > 1) {
                const targetDomNode = document.querySelector(hashTarget);
                if (targetDomNode) {
                    e.preventDefault();
                    window.scrollTo({ top: targetDomNode.getBoundingClientRect().top + window.scrollY - 64, behavior: 'smooth' });
                    mobileMenu?.classList.add('hidden');
                }
            }
        });
    });
}

function initViewportAnimations() {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });
    document.querySelectorAll('.fade-up').forEach(item => revealObserver.observe(item));
}

function initDigitalNumbersCounter() {
    const coreCounters = document.querySelectorAll('.counter');
    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counterNode = entry.target;
                const finalTargetVal = +counterNode.dataset.target;
                const timeSpan = 1500;
                const startTick = performance.now();

                function triggerStep(nowTimestamp) {
                    const progressRatio = Math.min(1, (nowTimestamp - startTick) / timeSpan);
                    const quinticFactor = 1 - Math.pow(1 - progressRatio, 5);
                    counterNode.textContent = Math.floor(finalTargetVal * quinticFactor).toLocaleString('en-IN');
                    if (progressRatio < 1) requestAnimationFrame(triggerStep);
                }
                requestAnimationFrame(triggerStep);
                countObserver.unobserve(counterNode);
            }
        });
    }, { threshold: 0.2 });
    coreCounters.forEach(counter => countObserver.observe(counter));
}

function initGridArchiveFilters() {
    const sortingButtons = document.querySelectorAll('.filter-btn');
    const dynamicCards = document.querySelectorAll('.archive-card');

    sortingButtons.forEach(button => {
        button.addEventListener('click', () => {
            sortingButtons.forEach(b => b.className = 'filter-btn px-4 h-9 border-2 border-black bg-white text-black shadow-brutal-sm');
            button.className = 'filter-btn active px-4 h-9 border-2 border-black bg-black text-white';
            const criteria = button.dataset.filter;
            dynamicCards.forEach(card => {
                card.style.display = (criteria === 'all' || card.dataset.cat === criteria) ? 'block' : 'none';
            });
        });
    });
}

/**
 * LIVE DATA TRANSMISSION MODULE (Direct to your Dashboard)
 */
function initSystemFormsSecurity() {
    const joinForm = document.getElementById('joinForm');
    const joinMessage = document.getElementById('formMsg');

    joinForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const dataSet = Object.fromEntries(new FormData(joinForm).entries());

        // Trim values to accurately check for empty strings
        if (!dataSet.Student_Name?.trim() || !dataSet.Operating_State?.trim() || !dataSet.Contact_Number?.trim()) {
            joinMessage.textContent = 'ERROR: ALL FIELDS REQUIRED';
            joinMessage.className = "font-oswald text-xs uppercase text-red-500 mt-2 block tracking-widest font-bold";
            return;
        }

        joinMessage.textContent = 'TRANSMITTING RECON PROFILE...';
        joinMessage.className = "font-oswald text-xs uppercase text-orange-500 mt-2 block tracking-widest font-bold";

        try {
            const response = await fetch(FORMSPREE_API_URL, {
                method: 'POST',
                body: JSON.stringify(dataSet),
                headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }
            });
            if (response.ok) {
                joinMessage.textContent = 'PROFILE RECORDED SUCCESSFULLY • DATA DEPLOYED TO HQ';
                joinMessage.className = "font-oswald text-xs uppercase text-ncs-green mt-2 block tracking-widest font-bold";
                joinForm.reset();
            } else {
                throw new Error();
            }
        } catch (err) {
            joinMessage.textContent = 'TRANSMISSION ERROR • CHECK NETWORK CONNECTION';
            joinMessage.className = "font-oswald text-xs uppercase text-red-500 mt-2 block tracking-widest font-bold";
        }
    });

    const reportForm = document.getElementById('grievanceForm');
    const reportMessage = document.getElementById('grievanceMsg');

    reportForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const dataSet = Object.fromEntries(new FormData(reportForm).entries());

        // FIX: Reads 'Target_Council' and 'Intel_Details' directly from input 'name' attributes
        if (!dataSet.Target_Council?.trim() || !dataSet.Intel_Details?.trim()) {
            reportMessage.textContent = 'SUBMISSION REJECTED: DETAILS EMPTY';
            reportMessage.className = "font-oswald text-xs uppercase text-center mt-2 text-red-500 block tracking-widest font-bold";
            return;
        }

        reportMessage.textContent = 'LAUNCHING ENCRYPTED BURST PACKET...';
        reportMessage.className = "font-oswald text-xs uppercase text-center mt-2 text-orange-500 block tracking-widest font-bold";

        try {
            const response = await fetch(FORMSPREE_API_URL, {
                method: 'POST',
                body: JSON.stringify(dataSet),
                headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }
            });
            if (response.ok) {
                reportMessage.textContent = 'DATA BURST DISPATCHED CLEAN • INTEL LOGGED IN SECURE VAULT';
                reportMessage.className = "font-oswald text-xs uppercase text-center mt-2 text-ncs-green block tracking-widest font-bold";
                reportForm.reset();
            } else {
                throw new Error();
            }
        } catch (err) {
            reportMessage.textContent = 'NETWORK TIMEOUT • VAULT SECURED';
            reportMessage.className = "font-oswald text-xs uppercase text-center mt-2 text-red-500 block tracking-widest font-bold";
        }
    });
}
