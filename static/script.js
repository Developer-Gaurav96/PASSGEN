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