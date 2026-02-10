document.addEventListener('DOMContentLoaded', function () {
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        emailjs.sendForm(
            'service_rnaqznn',
            'template_foeaffa',
            this
        ).then(() => {
            submitBtn.textContent = '✓ Message Sent!';
            submitBtn.style.background = '#2E7D32';
            contactForm.reset();

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
            }, 2500);

        }).catch((error) => {
            submitBtn.textContent = 'Send Failed';
            submitBtn.disabled = false;
            alert('Error sending message. Please try again.');
            console.error(error);
        });
    });
});
