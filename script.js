// Grab form and input fields
const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');

// Error elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');

// Form submit event
form.addEventListener('submit', function (e) {
    e.preventDefault(); // prevent default submit
    validateForm();
});

// Validate all fields
function validateForm() {
    let isValid = true;

    // Validate Name
    const name = nameInput.value.trim();
    if (name.length < 5) {
        nameError.textContent = "Full name must be at least 5 characters";
        isValid = false;
    } else {
        nameError.textContent = "";
    }

    // Validate Email
    const email = emailInput.value.trim();
    if (!email.includes("@")) {
        emailError.textContent = "Enter a valid email with @";
        isValid = false;
    } else {
        emailError.textContent = "";
    }

    // Validate Phone
    const phone = phoneInput.value.trim();
    if (phone === "1234567890" || !/^\d{10}$/.test(phone)) {
        phoneError.textContent = "Enter a valid 10-digit phone number";
        isValid = false;
    } else {
        phoneError.textContent = "";
    }

    // Validate Password
    const password = passwordInput.value.trim().toLowerCase();
    const originalPassword = passwordInput.value.trim();
    if (
        originalPassword.length < 8 ||
        password === "password" ||
        password === name.toLowerCase()
    ) {
        passwordError.textContent = "Password is not strong enough";
        isValid = false;
    } else {
        passwordError.textContent = "";
    }

    // Validate Confirm Password
    if (confirmPasswordInput.value !== passwordInput.value) {
        confirmPasswordError.textContent = "Passwords do not match";
        isValid = false;
    } else {
        confirmPasswordError.textContent = "";
    }

    // If all valid
    if (isValid) {
        alert("Registration Successful!");
        form.reset(); // Clear form
    }
}
