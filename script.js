document.getElementById('contact-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const formMessage = document.getElementById('form-message');
    formMessage.textContent = 'Thank you for contacting me! I will get back to you soon.';

    // Optionally reset the form
    e.target.reset();
});