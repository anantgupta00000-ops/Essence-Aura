document.addEventListener('DOMContentLoaded', () => {
    activateNavLinks();
    initSearchFilter();
    initBuyNowButtons();
    initContactForm();
    initCartCheckout();
});

function activateNavLinks() {
    const links = document.querySelectorAll('#nav1 a');
    const current = window.location.pathname.split('/').pop().toLowerCase();
    links.forEach(link => {
        const href = link.getAttribute('href').split('/').pop().toLowerCase();
        if (href === current || (href === 'perfume.html' && !current)) {
            link.classList.add('active');
        }
    });
}

function initSearchFilter() {
    const search = document.querySelector('.nav input[type="text"]');
    if (!search) return;
    search.addEventListener('input', event => {
        const query = event.target.value.toLowerCase().trim();
        const cards = document.querySelectorAll('.card[data-product]');
        cards.forEach(card => {
            const product = card.dataset.product.toLowerCase();
            card.style.display = product.includes(query) ? 'flex' : 'none';
        });
    });
}

function initBuyNowButtons() {
    const buttons = document.querySelectorAll('.buy-btn');
    if (!buttons.length) return;
    buttons.forEach(button => {
        button.addEventListener('click', event => {
            event.preventDefault();
            const product = button.closest('.card')?.dataset.product || 'Product';
            showToast(`${product} added to cart!`);
        });
    });
}

function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    form.addEventListener('submit', event => {
        event.preventDefault();
        showToast('Thank you! Your message has been sent.');
        form.reset();
    });
}

function initCartCheckout() {
    const checkoutButton = document.getElementById('checkoutButton');
    if (!checkoutButton) return;
    checkoutButton.addEventListener('click', event => {
        event.preventDefault();
        showToast('Checkout is ready. Thank you for shopping with Optizen!');
    });
}

function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(window.toastTimeout);
    window.toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}
