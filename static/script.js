const generatePasswordButton = document.getElementById("generatePassword");

const passwordOutput = document.getElementById("passwordOutput")
const passwordLength = document.getElementById("passwordLength")
const lengthValue = document.getElementById("lengthValue")

const uppercase = document.getElementById("uppercase")
const lowercase = document.getElementById("lowercase")
const numbers = document.getElementById("numbers")
const symbols = document.getElementById("symbols")

const strengthLabel = document.getElementById("strengthLabel");
const strengthBar = document.getElementById("strengthBar")

const generatePassphraseButton = document.getElementById("generatePassphrase");
const passphraseOutput = document.getElementById("passphraseOutput");
const passphraseWordCount = document.getElementById("passphraseWordCount");

const copyPasswordButton = document.getElementById("copyPassword");
const copyPassphraseButton = document.getElementById("copyPassphrase");

const clearPasswordButton = document.getElementById("clearPassword");
const clearPassphraseButton = document.getElementById("clearPassphrase");

const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector(".icon");

function calculatePasswordStrength(password) {
    let score = 0;

    if (password.length >= 8) score += 1;
    if (password.length >= 12) score += 1;
    if (password.length >= 16) score += 1;
    if (password.length >= 24) score += 1;

    if (/[A-Z]/.test(password)) score += 1;
    if (/[a-z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    return score;
}

function updatePasswordStrength(password) {
    const score = calculatePasswordStrength(password);

    let label = "";
    let percentage = 0;
    let color = "";

    if (score <= 2) {
        label = "Weak";
        percentage = 25;
        color = "#EF4444";
    } else if (score <= 4) {
        label = "Fair";
        percentage = 50;
        color = "#F59E0B";
    } else if (score <= 6) {
        label = "Strong";
        percentage = 75;
        color = "#22C785";
    } else {
        label = "Very Strong";
        percentage = 100;
        color = "#16A36A";
    }

    strengthLabel.textContent = label;
    strengthBar.style.width = `${percentage}%`;
    strengthBar.style.backgroundColor = color;
}

function saveGeneratedValues() {
    sessionStorage.setItem("passgen_password", passwordOutput.textContent.trim());
    sessionStorage.setItem("passgen_passphrase", passphraseOutput.textContent.trim());
}

function restoreGeneratedValues() {
    const savedPassword = sessionStorage.getItem("passgen_password");
    const savedPassphrase = sessionStorage.getItem("passgen_passphrase");

    if (savedPassword) {
        passwordOutput.textContent = savedPassword;
        updatePasswordStrength(savedPassword);
    }

    if (savedPassphrase) {
        passphraseOutput.textContent = savedPassphrase;
    }
}

restoreGeneratedValues();

updateClearButton(
    clearPasswordButton,
    passwordOutput,
    "Password will appear here"
);

updateClearButton(
    clearPassphraseButton,
    passphraseOutput,
    "Your passphrase will appear here"
);

async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (error) {
        return false;
    }
}

function showCopyFeedback(button) {
    const originalIcon = button.innerHTML;

    button.innerHTML = `
        <img src="/static/icons/check-rounded.svg" alt="">
    `;

    setTimeout(() => {
        button.innerHTML = originalIcon;
    }, 1500);
}

function updateOutputStyle(output, placeholder) {
    const hasValue = output.textContent.trim() !== placeholder;
    output.classList.toggle("has-value", hasValue);
}

function updateClearButton(button, output, placeholder) {
    const hasValue = output.textContent.trim() !== placeholder;
    button.classList.toggle("has-value", hasValue);
}

function applyTheme(theme) {
    const isLight = theme === "light";

    document.documentElement.dataset.theme = theme;

    themeIcon.classList.toggle("icon-sun", !isLight);
    themeIcon.classList.toggle("icon-moon", isLight);

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
    );
}

function initializeTheme() {
    const savedTheme = localStorage.getItem("passgen_theme");

    applyTheme(savedTheme === "light" ? "light" : "dark");
}

initializeTheme();

themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.dataset.theme;
    const newTheme = currentTheme === "light" ? "dark" : "light";

    localStorage.setItem("passgen_theme", newTheme);
    applyTheme(newTheme);
});

passwordLength.addEventListener("input", () => {
    lengthValue.textContent = passwordLength.value;
})

generatePasswordButton.addEventListener("click", async () => {
    const settings = {
        length: Number(passwordLength.value),
        uppercase: uppercase.checked,
        lowercase: lowercase.checked,
        numbers: numbers.checked,
        symbols: symbols.checked
    };

    const response = await fetch("/generate-password", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(settings)
    });

    const data = await response.json();

    if (!response.ok) {
        alert(data.error);
        return;
    }

    passwordOutput.textContent = data.password;
    updatePasswordStrength(data.password)
    saveGeneratedValues();

    updateClearButton(
        clearPasswordButton,
        passwordOutput,
        "Password will appear here"
    );
})

generatePassphraseButton.addEventListener("click", async () => {
    const settings = {
        word_count: Number(passphraseWordCount.value)
    };

    const response = await fetch("/generate-passphrase", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(settings)
    });

    const data = await response.json();

    if (!response.ok) {
        alert(data.error);
        return;
    }

    passphraseOutput.textContent = data.passphrase;
    saveGeneratedValues();

    updateClearButton(
        clearPassphraseButton,
        passphraseOutput,
        "Your passphrase will appear here"
    );

});

copyPasswordButton.addEventListener("click", async () => {
    const password = passwordOutput.textContent.trim();

    if (!password || password === "Password will appear here") {
        return;
    }

    const copied = await copyToClipboard(password);

    if (copied) {
        showCopyFeedback(copyPasswordButton);
    } else {
        alert("Unable to copy password.");
    }
});

copyPassphraseButton.addEventListener("click", async () => {
    const passphrase = passphraseOutput.textContent.trim();

    if (!passphrase || passphrase === "Your passphrase will appear here") {
        return;
    }

    const copied = await copyToClipboard(passphrase);

    if (copied) {
        showCopyFeedback(copyPassphraseButton);
    } else {
        alert("Unable to copy passphrase.");
    }
});

clearPasswordButton.addEventListener("click", () => {
    passwordOutput.textContent = "Password will appear here";

    sessionStorage.removeItem("passgen_password");

    strengthLabel.textContent = "Not generated";
    strengthBar.style.width = "0%";
    strengthBar.style.backgroundColor = "transparent";

    updateClearButton(
        clearPasswordButton,
        passwordOutput,
        "Password will appear here"
    );

});

clearPassphraseButton.addEventListener("click", () => {
    passphraseOutput.textContent = "Your passphrase will appear here";

    sessionStorage.removeItem("passgen_passphrase");

    updateClearButton(
        clearPassphraseButton,
        passphraseOutput,
        "Your passphrase will appear here"
    );
});
