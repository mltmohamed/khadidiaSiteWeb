/* =========================================
   LADY FIRST SHOP - GALERIE VIDÉO (accueil)
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {

    const cards = document.querySelectorAll('.video-card');
    const modal = document.querySelector('.video-modal');
    if (!cards.length || !modal) return;

    const modalVideo = modal.querySelector('video');
    const closeBtn = modal.querySelector('.video-modal-close');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* -----------------------------------------
       1. APERÇU MUET : lecture seulement quand la vidéo est visible
       ----------------------------------------- */
    if (!reduceMotion && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const video = entry.target.querySelector('video');
                if (entry.isIntersecting) {
                    video.play().then(() => entry.target.classList.add('is-playing')).catch(() => {});
                } else {
                    video.pause();
                }
            });
        }, { threshold: 0.5 });
        cards.forEach(card => observer.observe(card));
    }

    /* -----------------------------------------
       2. LECTEUR PLEIN ÉCRAN AVEC LE SON
       ----------------------------------------- */
    let lastFocused = null;

    function openModal(src) {
        lastFocused = document.activeElement;
        modalVideo.src = src;
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
        modalVideo.play().catch(() => {});
        closeBtn.focus();
    }

    function closeModal() {
        modalVideo.pause();
        modalVideo.removeAttribute('src');
        modalVideo.load();
        modal.hidden = true;
        document.body.style.overflow = '';
        if (lastFocused) lastFocused.focus();
    }

    cards.forEach(card => {
        card.addEventListener('click', () => openModal(card.getAttribute('data-video')));
    });

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) closeModal();
    });

});
