/* =========================================
   LADY FIRST SHOP - SCRIPT PRINCIPAL
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {

    /* -----------------------------------------
       0. COMPTEUR PANIER (session en mémoire)
       ----------------------------------------- */
    let cartCount = 0;
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCount = parseInt(cartCountElement.textContent, 10) || 0;
    }

    function updateCartBadge(step) {
        if (!cartCountElement) return;
        cartCount += step;
        cartCountElement.textContent = cartCount;
        cartCountElement.style.transform = 'scale(1.5)';
        setTimeout(() => { cartCountElement.style.transform = 'scale(1)'; }, 200);
    }

    /* -----------------------------------------
       0bis. NOTIFICATION (TOAST)
       ----------------------------------------- */
    let toastEl = document.querySelector('.toast');
    let toastTimer = null;

    function showToast(message) {
        if (!toastEl) {
            toastEl = document.createElement('div');
            toastEl.className = 'toast';
            document.body.appendChild(toastEl);
        }
        toastEl.textContent = message;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
    }

    /* -----------------------------------------
       1. AJOUT RAPIDE (grille produits)
       ----------------------------------------- */
    document.querySelectorAll('.quick-add').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const productName = button.getAttribute('data-name') || 'Article';
            const productPrice = button.getAttribute('data-price') || '';
            updateCartBadge(1);
            showToast(`✨ "${productName}"${productPrice ? ' — ' + productPrice + ' FCFA' : ''} ajouté au panier`);
        });
    });

    /* -----------------------------------------
       2. MENU MOBILE
       ----------------------------------------- */
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => navMenu.classList.remove('active'));
        });
    }

    /* -----------------------------------------
       3. OMBRE DU HEADER AU SCROLL
       ----------------------------------------- */
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.06)';
                header.style.backgroundColor = 'rgba(250, 248, 246, 0.96)';
                header.style.backdropFilter = 'blur(10px)';
            } else {
                header.style.boxShadow = 'none';
                header.style.backgroundColor = 'var(--blanc-casse)';
                header.style.backdropFilter = 'none';
            }
        });
    }

    /* -----------------------------------------
       4. ANIMATION D'APPARITION AU SCROLL
       ----------------------------------------- */
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', () => { img.style.visibility = 'hidden'; });
    });

    const elementsToAnimate = document.querySelectorAll('.product-card, .category-card, .section-header, .info-card, .value-card');
    if ('IntersectionObserver' in window && elementsToAnimate.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        elementsToAnimate.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            observer.observe(el);
        });
    }

    /* -----------------------------------------
       5. FICHE PRODUIT
       ----------------------------------------- */
    const sizeBtns = document.querySelectorAll('.size-btn');
    sizeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            sizeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    document.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.parentElement.querySelector('input');
            if (!input) return;
            let val = parseInt(input.value, 10) || 1;
            if (btn.classList.contains('plus')) val++;
            if (btn.classList.contains('minus') && val > 1) val--;
            input.value = val;
        });
    });

    const addToCartBtn = document.querySelector('.add-to-cart-btn');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const qtyInput = document.getElementById('qty');
            const qty = qtyInput ? parseInt(qtyInput.value, 10) || 1 : 1;
            const productName = addToCartBtn.getAttribute('data-name') || 'Article';
            updateCartBadge(qty);
            showToast(`✨ ${qty}x "${productName}" ajouté(s) au panier`);
        });
    }

    const thumbnails = document.querySelectorAll('.thumbnail-list img');
    const mainImage = document.querySelector('.main-image img');
    if (thumbnails.length && mainImage) {
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', function () {
                thumbnails.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                mainImage.src = this.src.replace('w=200', 'w=1000');
            });
        });
    }

    /* -----------------------------------------
       6. FAVORIS (coeur)
       ----------------------------------------- */
    document.querySelectorAll('.wishlist-toggle, .wishlist-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            btn.classList.toggle('active');
            const icon = btn.querySelector('i');
            const active = btn.classList.contains('active');
            if (icon) {
                icon.classList.toggle('fa-solid', active);
                icon.classList.toggle('fa-regular', !active);
            }
            showToast(active ? '❤️ Ajouté à vos favoris' : 'Retiré de vos favoris');
        });
    });

    /* -----------------------------------------
       7. FORMULAIRES (newsletter / contact)
       ----------------------------------------- */
    document.querySelectorAll('.newsletter-form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Merci ! Votre inscription est confirmée 💌');
            form.reset();
        });
    });

    document.querySelectorAll('.js-form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const msg = form.getAttribute('data-success') || 'Message envoyé ! Merci 🌸';
            showToast(msg);
            form.reset();
        });
    });

    /* -----------------------------------------
       8. BOUTIQUE : FILTRES, TRI, RECHERCHE
       ----------------------------------------- */
    const shopGrid = document.querySelector('.shop-grid');
    if (shopGrid) {
        const cards = Array.from(shopGrid.querySelectorAll('.product-card'));
        const categoryBoxes = document.querySelectorAll('.filter-category');
        const priceRange = document.querySelector('.price-range');
        const priceLabel = document.querySelector('.price-label');
        const sortSelect = document.querySelector('.sort-select');
        const resultsCount = document.querySelector('.results-count');
        const filterToggle = document.querySelector('.filter-toggle-btn');
        const filtersPanel = document.querySelector('.filters');
        const searchInput = document.querySelector('.js-shop-search');
        const urlParams = new URLSearchParams(window.location.search);
        const urlQuery = (urlParams.get('q') || '').toLowerCase();

        if (searchInput && urlQuery) searchInput.value = urlParams.get('q');

        // Pré-sélection de la catégorie (liens de l'accueil : ?categorie=robes)
        const urlCategory = urlParams.get('categorie');
        categoryBoxes.forEach(cb => { if (cb.value === urlCategory) cb.checked = true; });

        function formatFCFA(n) {
            return n.toLocaleString('fr-FR') + ' FCFA';
        }

        function applyFilters() {
            const activeCats = Array.from(categoryBoxes)
                .filter(cb => cb.checked)
                .map(cb => cb.value);

            const maxPrice = priceRange ? parseInt(priceRange.value, 10) : 200000;
            const query = searchInput ? searchInput.value.trim().toLowerCase() : urlQuery;

            if (priceLabel && priceRange) {
                priceLabel.textContent = '0 FCFA - ' + formatFCFA(maxPrice);
            }

            let visible = 0;
            cards.forEach(card => {
                const cat = card.getAttribute('data-category') || '';
                const price = parseInt(card.getAttribute('data-price'), 10) || 0;
                const name = (card.getAttribute('data-name') || '').toLowerCase();

                const matchCat = activeCats.length === 0 || activeCats.includes(cat);
                const matchPrice = price <= maxPrice;
                const matchQuery = !query || name.includes(query);

                if (matchCat && matchPrice && matchQuery) {
                    card.style.display = '';
                    card.style.opacity = '1';
                    card.style.transform = 'none';
                    visible++;
                } else {
                    card.style.display = 'none';
                }
            });

            // Tri
            if (sortSelect) {
                const sorted = [...cards].sort((a, b) => {
                    const pa = parseInt(a.getAttribute('data-price'), 10) || 0;
                    const pb = parseInt(b.getAttribute('data-price'), 10) || 0;
                    const na = a.getAttribute('data-name') || '';
                    const nb = b.getAttribute('data-name') || '';
                    if (sortSelect.value === 'price-asc') return pa - pb;
                    if (sortSelect.value === 'price-desc') return pb - pa;
                    if (sortSelect.value === 'name') return na.localeCompare(nb);
                    return 0;
                });
                sorted.forEach(el => shopGrid.appendChild(el));
            }

            let empty = shopGrid.querySelector('.no-results');
            if (visible === 0) {
                if (!empty) {
                    empty = document.createElement('p');
                    empty.className = 'no-results';
                    empty.textContent = 'Aucun article ne correspond à votre recherche.';
                    shopGrid.appendChild(empty);
                }
            } else if (empty) {
                empty.remove();
            }

            if (resultsCount) {
                resultsCount.textContent = visible + (visible > 1 ? ' articles' : ' article');
            }
        }

        categoryBoxes.forEach(cb => cb.addEventListener('change', applyFilters));
        if (priceRange) priceRange.addEventListener('input', applyFilters);
        if (sortSelect) sortSelect.addEventListener('change', applyFilters);
        if (searchInput) searchInput.addEventListener('input', applyFilters);

        if (filterToggle && filtersPanel) {
            filterToggle.addEventListener('click', () => {
                filtersPanel.classList.toggle('open');
            });
        }

        applyFilters();
    }

    /* -----------------------------------------
       9. PAGE RECHERCHE : liste autonome
       ----------------------------------------- */
    const searchResults = document.querySelector('.js-search-results');
    const bigSearchInput = document.querySelector('.js-big-search');
    const bigSearchForm = document.querySelector('.search-bar');
    if (searchResults && bigSearchInput) {
        const items = Array.from(searchResults.querySelectorAll('.product-card'));
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('q')) bigSearchInput.value = urlParams.get('q');

        function runSearch() {
            const query = bigSearchInput.value.trim().toLowerCase();
            let visible = 0;
            items.forEach(item => {
                const name = (item.getAttribute('data-name') || '').toLowerCase();
                if (!query || name.includes(query)) {
                    item.style.display = '';
                    item.style.opacity = '1';
                    item.style.transform = 'none';
                    visible++;
                } else {
                    item.style.display = 'none';
                }
            });
            let empty = searchResults.querySelector('.no-results');
            if (visible === 0) {
                if (!empty) {
                    empty = document.createElement('p');
                    empty.className = 'no-results';
                    empty.textContent = 'Aucun article trouvé. Essayez un autre mot-clé.';
                    searchResults.appendChild(empty);
                }
            } else if (empty) {
                empty.remove();
            }
        }

        if (bigSearchForm) {
            bigSearchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                runSearch();
            });
        }
        bigSearchInput.addEventListener('input', runSearch);
        runSearch();
    }

});
