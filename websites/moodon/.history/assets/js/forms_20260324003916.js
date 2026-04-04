document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Simulate form submission to backend
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            submitBtn.innerText = 'Submitting...';
            submitBtn.disabled = true;

            setTimeout(() => {
                // Hide form, show success
                contactForm.classList.add('hidden');
                formSuccess.classList.remove('hidden');

                // In a real application, you handle fetch('PHP/Node backend') here
                // fetch('/api/submit', { method: 'POST', body: new FormData(this) }) ...
            }, 1000);
        });
    }
});