const loginForm = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const email = emailInput.value;
    const password = passwordInput.value;
    const emailRegex = /^[a-z]+\.[a-z]+\d*@e-uvt\.ro$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{7,}$/;

    if (!emailRegex.test(email)) {
        alert('Email invalid');
        return;
    }

    if (!passwordRegex.test(password)) {
        alert('Parolă invalidă');
        return;
    }

    alert('Login reușit!');
    window.location.href = 'home.html';
});