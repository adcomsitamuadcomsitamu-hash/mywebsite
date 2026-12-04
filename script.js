
function welcomeMessage() {
    alert("Welcome to My Website!");
}

function addNumbers() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);
    let sum = a + b;

    document.getElementById("result").innerText = "Result: " + sum;
}

function loginUser(event) {
    event.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    if (email && password) {
        document.getElementById("loginResult").innerText =
            "Login Form Submitted Successfully!";
    }
}

function registerUser(event) {
    event.preventDefault();

    let password = document.getElementById("regPassword").value;
    let confirm = document.getElementById("confirmPassword").value;
    let result = document.getElementById("registerResult");

    if (password.length < 6) {
        result.innerText = "Password must be at least 6 characters!";
        result.style.color = "red";
    } else if (password === confirm) {
        result.innerText = "Registration Successful!";
        result.style.color = "green";
    } else {
        result.innerText = "Passwords do not match!";
        result.style.color = "red";
    }
}

console.log("Dark Mode JavaScript Loaded");

function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    let button = document.getElementById("themeToggle");

    if (document.body.classList.contains("dark-mode")) {
        button.innerHTML = "☀️ Light Mode";
    } else {
        button.innerHTML = "🌙 Dark Mode";
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Hide Loading Screen
window.addEventListener("load", function() {
    let loader = document.getElementById("loader");

    if (loader) {
        loader.style.display = "none";
    }
});

// Typing Animation
const typingWords = [
    "Welcome to My Website",
    "Professional Web Developer",
    "Creative IT Engineer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const typingElement = document.getElementById("typingText");

    if (!typingElement) return;

    const currentWord = typingWords[wordIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent = currentWord.substring(0, charIndex);

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        speed = 1500;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % typingWords.length;
    }

    setTimeout(typeEffect, speed);
}

document.addEventListener("DOMContentLoaded", typeEffect);

// Animated Statistics Counter
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    const target = Number(counter.getAttribute("data-target"));
    let count = 0;

    const updateCounter = () => {
        const increment = Math.ceil(target / 100);

        if (count < target) {
            count = Math.min(count + increment, target);
            counter.innerText = count + "+";
            setTimeout(updateCounter, 30);
        } else {
            counter.innerText = target + "+";
        }
    };

    updateCounter();
});
