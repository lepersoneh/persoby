
const supabaseClient = window.persobySupabase;

// Switch between signup and login
const signupTab = document.getElementById("show-signup");
const loginTab = document.getElementById("show-login");

const signupForm = document.getElementById("signup-form");
const loginForm = document.getElementById("login-form");

signupTab.addEventListener("click", () => {
    signupForm.style.display = "block";
    loginForm.style.display = "none";

    signupTab.classList.add("active");
    loginTab.classList.remove("active");

    animateAuthForm(signupForm);
});

loginTab.addEventListener("click", () => {
    signupForm.style.display = "none";
    loginForm.style.display = "block";

    loginTab.classList.add("active");
    signupTab.classList.remove("active");

    animateAuthForm(loginForm);
});

// CREATE ACCOUNT
signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("signup-email").value.trim();
    const password = document.getElementById("signup-password").value;
    const message = document.getElementById("signup-message");

    message.textContent = "Creating your account...";

    const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
            emailRedirectTo: "https://lepersoneh.github.io/persoby/index.html"
        }
    });

    if (error) {
        message.textContent = error.message;
        return;
    }

    message.textContent =
        "Account created! Check your email for a confirmation link.";
});

// LOG IN
loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    const message = document.getElementById("login-message");

    message.textContent = "Signing you in...";

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        message.textContent = error.message;
        return;
    }

    window.location.href = "index.html#profile";
});

// PERSOBY FORM TRANSITIONS

[signupForm, loginForm].forEach((form) => {
    form.style.transition = "opacity 0.3s ease, transform 0.3s ease";
});

function animateAuthForm(form) {
    form.style.opacity = "0";
    form.style.transform = "translateY(10px)";

    requestAnimationFrame(() => {
        form.style.opacity = "1";
        form.style.transform = "translateY(0)";
    });
}
