"use strict";
const form = document.querySelector(".register-form");
const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm_password");
const genderInputs = document.getElementsByName("gender");
const roleSelect = document.getElementById("account_type");
const interestInputs = document.getElementsByName("interests");
const errorsDiv = document.getElementById("errors");
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const errors = [];
    // Username
    if (!usernameInput.value.trim() || usernameInput.value.trim().length < 3) {
        errors.push("Username-ul trebuie sa aiba minim 3 caractere.");
    }
    // Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value)) {
        errors.push("Adresa de email nu este valida.");
    }
    // Password
    if (!passwordInput.value || passwordInput.value.length < 6) {
        errors.push("Parola trebuie sa aiba minim 6 caractere.");
    }
    // Confirm Password
    if (passwordInput.value !== confirmInput.value) {
        errors.push("Parolele nu coincid.");
    }
    // Gender
    let genderSelected = false;
    genderInputs.forEach(input => {
        if (input.checked) {
            genderSelected = true;
        }
    });
    if (!genderSelected) {
        errors.push("Selecteaza genul.");
    }
    // Role
    if (!roleSelect.value) {
        errors.push("Selecteaza un rol.");
    }
    // Interests
    let interestsSelected = 0;
    interestInputs.forEach((input) => {
        if (input.checked) {
            interestsSelected++;
        }
    });
    if (interestsSelected === 0) {
        errors.push("Selecteaza cel putin un interes.");
    }
    // Show errors of success
    if (errors.length > 0) {
        if (errorsDiv) {
            errorsDiv.innerHTML = errors.map((e) => `<p>${e}</p>`).join("");
        }
        else {
            alert(errors.join("\n"));
        }
    }
    else {
        if (errorsDiv)
            errorsDiv.innerHTML = "";
        alert("Formular trimis cu succes!");
        form.reset();
    }
});
