const generatePasswordButton = document.getElementById("generatePassword");

const passwordOutput = document.getElementById("passwordOutput")
const passwordLength = document.getElementById("passwordLength")
const lengthValue = document.getElementById("lengthValue")

const uppercase = document.getElementById("uppercase")
const lowercase = document.getElementById("lowercase")
const numbers = document.getElementById("numbers")
const symbols = document.getElementById("symbols")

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
})