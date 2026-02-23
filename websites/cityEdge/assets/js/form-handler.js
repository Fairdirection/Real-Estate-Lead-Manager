const API_URL = 'https://seashell-koala-848874.hostingersite.com/api/v1/forms';

async function submitForm(data) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const result = await response.json();

        if (response.ok) {
            alert('بمجرد رؤية طلبك سيتم التواصل معك قريبا');
            return true;
        } else {
            console.error('Submission failed:', result);
            alert('حدث خطأ أثناء إرسال البيانات. يرجى المحاولة مرة أخرى.');
            return false;
        }
    } catch (error) {
        console.error('Error submitting form:', error);
        alert('تعذر الاتصال بالخادم. يرجى التحقق من اتصالك بالإنترنت.');
        return false;
    }
}

// Global handler for forms
document.addEventListener('submit', async (e) => {
    const form = e.target;

    // Check if form has name and phone inputs
    const nameInput = form.querySelector('input[name="name"]');
    const phoneInput = form.querySelector('input[name="phone"]');

    if (nameInput && phoneInput) {
        e.preventDefault();

        const submitBtn = form.querySelector('button[type="submit"]');
        if (!submitBtn) return;

        const originalBtnText = submitBtn.innerText;
        submitBtn.disabled = true;
        submitBtn.innerText = 'جاري الإرسال...';

        const formData = new FormData(form);
        const name = formData.get('name');
        const phone = formData.get('phone');

        let provider = 'City Edge';

        // Detect project details if on project-details.html
        const projectName = document.getElementById('projectName')?.innerText;
        if (projectName && (window.location.pathname.includes('project-details.html') || window.location.search.includes('id='))) {
            provider = `City Edge - ${projectName}`;
        } else if (form.id === 'modalForm') {
            provider = 'City Edge - Modal Form';
        } else if (form.id === 'heroForm') {
            provider = 'City Edge - Hero Section';
        } else if (form.id === 'footerContactForm') {
            provider = 'City Edge - Footer Contact';
        }

        const success = await submitForm({ name, phone, provider });

        if (success) {
            form.reset();
            // Close modal if open
            if (typeof toggleModal === 'function') {
                const modal = document.getElementById('contactModal');
                if (modal && !modal.classList.contains('hidden')) {
                    toggleModal();
                }
            }
        }

        submitBtn.disabled = false;
        submitBtn.innerText = originalBtnText;
    }
});
