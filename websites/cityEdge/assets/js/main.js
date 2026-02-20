function toggleModal() {
    const modal = document.getElementById('contactModal');
    if (modal) {
        modal.classList.toggle('hidden');
        modal.classList.toggle('flex');
    }
}
window.toggleModal = toggleModal;

document.addEventListener('DOMContentLoaded', () => {
    // Show modal after 10 seconds automatically on the home page
    if (window.location.pathname.endsWith('/') || window.location.pathname.endsWith('index.html')) {
        setTimeout(() => {
            const modal = document.getElementById('contactModal');
            if (modal && modal.classList.contains('hidden')) {
                toggleModal();
            }
        }, 10000);
    }
});
