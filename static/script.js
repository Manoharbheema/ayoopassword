document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    const passwordResult = document.querySelector('.password-result');
    const errorDiv = document.querySelector('.error');

    // Initially hide password result
    if (passwordResult) {
        passwordResult.style.display = 'none';
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(form);

        fetch('/', {
            method: 'POST',
            body: formData,
            headers: {
                'X-Requested-With': 'XMLHttpRequest'
            }
        })
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                if (errorDiv) {
                    errorDiv.textContent = data.error;
                    errorDiv.style.display = 'block';
                }
                if (passwordResult) {
                    passwordResult.style.display = 'none';
                }
            } else {
                if (errorDiv) {
                    errorDiv.style.display = 'none';
                }
                if (passwordResult) {
                    passwordResult.querySelector('p').textContent = data.password;
                    passwordResult.style.display = 'block';
                }
            }
        })
        .catch(error => {
            console.error('Error:', error);
            if (errorDiv) {
                errorDiv.textContent = 'An error occurred. Please try again.';
                errorDiv.style.display = 'block';
            }
        });
    });
});
