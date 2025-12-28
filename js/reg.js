// --- Simple Form Validation (Example for Sign Up) ---
const signupForm = document.getElementById('signup-form');
if (signupForm) {
    signupForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent actual submission for demo
        let isValid = true;
        // Clear previous errors
        this.querySelectorAll('.error-message').forEach(span => span.textContent = '');
        this.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
        // Helper to show error
        const showError = (inputId, message) => {
            const input = this.querySelector(`#${inputId}`);
            const errorSpan = input.nextElementSibling; // Assumes error span is immediate sibling
            if (input && errorSpan && errorSpan.classList.contains('error-message')) {
                input.classList.add('error');
                errorSpan.textContent = message;
                isValid = false; // Mark form as invalid
            } else {
                console.error(`Could not find input or error span for ${inputId}`);
            }
        };
        // --- Validation Checks ---
        const fullname = this.querySelector('#fullname');
        if (fullname && fullname.value.trim() === '') {
            showError('fullname', 'Full Name is required.');
        }
        const gender = this.querySelector('#gender');
        if (gender && gender.value === '') {
            showError('gender', 'Please select your gender.');
        }
        const dob = this.querySelector('#dob');
         if (dob && dob.value === '') {
            showError('dob', 'Date of Birth is required.');
        }
         const religion = this.querySelector('#religion');
         if (religion && religion.value === '') {
            showError('religion', 'Please select your religion.');
        }
         const language = this.querySelector('#language');
         if (language && language.value.trim() === '') {
            showError('language', 'Mother Tongue is required.');
        }
        const email = this.querySelector('#email');
        if (email && email.value.trim() === '') {
            showError('email', 'Email is required.');
        } else if (email && !/\S+@\S+\.\S+/.test(email.value)) { // Basic email format
            showError('email', 'Please enter a valid email address.');
        }
        const phone = this.querySelector('#phone');
        if (phone && phone.value.trim() === '') {
            showError('phone', 'Phone Number is required.');
        } else if (phone && !/^\+91 [0-9]{10}$/.test(phone.value)) { // Indian phone format
            showError('phone', 'Please enter a valid phone number in format +91 XXXXXXXXXX.');
        }
        const password = this.querySelector('#password');
        if (password && password.value.trim() === '') {
            showError('password', 'Password is required.');
        } else if (password && password.value.length < 6) {
            showError('password', 'Password must be at least 6 characters long.');
        }
        const repassword = this.querySelector('#repassword');
        if (repassword && repassword.value.trim() === '') {
            showError('repassword', 'Please re-enter your password.');
        } else if (repassword && password && repassword.value !== password.value) {
            showError('repassword', 'Passwords do not match.');
        }
        // --- If Valid (For Demo) ---
        if (isValid) {
            alert('Sign Up form submitted successfully! (Demo)');
            // In a real app, you would send data to the server here
            // this.submit(); // Uncomment to allow actual submission if needed
        } else {
            alert('Please correct the errors in the form.');
        }
    });
}