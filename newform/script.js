const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');

const validators = {
    name: (val) => val.length >= 3,
    email: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
    password: (val) => val.length >= 8 && /[A-Z]/.test(val) && /\d/.test(val),
    confirmPassword: (val) => val === passwordInput.value && val !== ''
};

const showError = (input, messageId, isValid) => {
    const errorMsg = document.getElementById(messageId);
    if (!isValid && input.value !== '') {
        input.classList.add('invalid');
        input.classList.remove('valid');
        errorMsg.classList.add('visible');
    } else if (isValid) {
        input.classList.remove('invalid');
        input.classList.add('valid');
        errorMsg.classList.remove('visible');
    } else {
        input.classList.remove('invalid', 'valid');
        errorMsg.classList.remove('visible');
    }
};

const validateField = (input, type) => {
    const isValid = validators[type](input.value);
    showError(input, `${type}Error`, isValid);
    return isValid;
};

// Real-time validation
nameInput.addEventListener('input', () => validateField(nameInput, 'name'));
emailInput.addEventListener('input', () => validateField(emailInput, 'email'));
passwordInput.addEventListener('input', () => {
    validateField(passwordInput, 'password');
    if (confirmPasswordInput.value !== '') {
        validateField(confirmPasswordInput, 'confirmPassword');
    }
});
confirmPasswordInput.addEventListener('input', () => validateField(confirmPasswordInput, 'confirmPassword'));

// Form submission
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameValid = validateField(nameInput, 'name');
    const isEmailValid = validateField(emailInput, 'email');
    const isPasswordValid = validateField(passwordInput, 'password');
    const isConfirmValid = validateField(confirmPasswordInput, 'confirmPassword');

    if (isNameValid && isEmailValid && isPasswordValid && isConfirmValid) {
        const btn = document.getElementById('submitBtn');
        btn.innerText = 'Creating Account...';
        btn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            alert('Registration Successful! 🎉');
            form.reset();
            document.querySelectorAll('input').forEach(input => {
                input.classList.remove('valid');
            });
            btn.innerText = 'Register Now';
            btn.disabled = false;
        }, 1500);
    } else {
        // Shake form on error
        form.classList.add('shake');
        setTimeout(() => form.classList.remove('shake'), 400);
        
        // Force show all errors for empty fields that are invalid
        [
            {input: nameInput, type: 'name'},
            {input: emailInput, type: 'type'}, // wait, type is email
            {input: passwordInput, type: 'password'},
            {input: confirmPasswordInput, type: 'confirmPassword'}
        ].forEach(item => {
            const isValid = validators[item.type === 'type' ? 'email' : item.type](item.input.value);
            const errorMsg = document.getElementById(`${item.type === 'type' ? 'email' : item.type}Error`);
            if (!isValid) {
                item.input.classList.add('invalid');
                errorMsg.classList.add('visible');
            }
        });
    }
});
